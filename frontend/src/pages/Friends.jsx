import { useEffect, useMemo, useState } from "react";
import {
  addDoc,
  collection,
  doc,
  getDocs,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from "firebase/firestore";
import AppLayout from "../layouts/AppLayout";
import { useAuth } from "../context/AuthContext";
import { db } from "../firebase/firebase";
import "./Dashboard.css";

const getFriendshipId = (uidA, uidB) =>
  [uidA, uidB].sort((a, b) => a.localeCompare(b)).join("_");

const getChatId = (uidA, uidB) =>
  [uidA, uidB].sort((a, b) => a.localeCompare(b)).join("__");

const getProfileName = (profile) =>
  profile?.fullName ||
  `${profile?.firstName || ""} ${profile?.lastName || ""}`.trim() ||
  profile?.email ||
  "Unknown User";

const getProfileImage = (profile) =>
  profile?.profilePhoto ||
  profile?.photoURL ||
  profile?.avatar ||
  "";

const getPhoneLink = (profile, type) => {
  const phone = (profile?.phoneNumber || "").replace(/[^\d+]/g, "");
  if (!phone) return "";
  return type === "call" ? `tel:${phone}` : `sms:${phone}`;
};

function ProfileAvatar({ profile, size = "default" }) {
  const name = getProfileName(profile);
  const image = getProfileImage(profile);

  return image ? (
    <img
      className={`friend-avatar friend-avatar-image friend-avatar-${size}`}
      src={image}
      alt={name}
    />
  ) : (
    <span className={`friend-avatar friend-avatar-${size}`}>
      {name.charAt(0).toUpperCase()}
    </span>
  );
}

export default function Friends() {
  const { currentUser } = useAuth();
  const [users, setUsers] = useState([]);
  const [incomingRequests, setIncomingRequests] = useState([]);
  const [outgoingRequests, setOutgoingRequests] = useState([]);
  const [friends, setFriends] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchEmail, setSearchEmail] = useState("");
  const [selectedFriend, setSelectedFriend] = useState(null);
  const [messages, setMessages] = useState([]);
  const [messageText, setMessageText] = useState("");
  const [statusMessage, setStatusMessage] = useState("");
  const [usersLoading, setUsersLoading] = useState(true);
  const [usersError, setUsersError] = useState("");

  useEffect(() => {
    if (!currentUser) return;

    getDocs(collection(db, "users"))
      .then((snapshot) => {
        setUsers(
          snapshot.docs
            .map((item) => ({ uid: item.id, ...item.data() }))
            .filter((item) => item.uid !== currentUser.uid),
        );
        setUsersError("");
      })
      .catch((error) => {
        setUsersError(
          error.code === "permission-denied"
            ? "User search is unavailable until Firebase permissions are enabled."
            : "Unable to load users right now.",
        );
      })
      .finally(() => setUsersLoading(false));

    const incomingQuery = query(
      collection(db, "friendRequests"),
      where("toUid", "==", currentUser.uid),
      where("status", "==", "pending"),
    );
    const unsubscribeIncoming = onSnapshot(incomingQuery, (snapshot) => {
      setIncomingRequests(snapshot.docs.map((item) => ({ id: item.id, ...item.data() })));
    });

    const outgoingQuery = query(
      collection(db, "friendRequests"),
      where("fromUid", "==", currentUser.uid),
      where("status", "==", "pending"),
    );
    const unsubscribeOutgoing = onSnapshot(outgoingQuery, (snapshot) => {
      setOutgoingRequests(snapshot.docs.map((item) => ({ id: item.id, ...item.data() })));
    });

    const friendsQuery = query(
      collection(db, "friendships"),
      where("members", "array-contains", currentUser.uid),
    );
    const unsubscribeFriends = onSnapshot(friendsQuery, (snapshot) => {
      setFriends(snapshot.docs.map((item) => ({ id: item.id, ...item.data() })));
    });

    return () => {
      unsubscribeIncoming();
      unsubscribeOutgoing();
      unsubscribeFriends();
    };
  }, [currentUser]);

  useEffect(() => {
    if (!currentUser || !selectedFriend) {
      return;
    }

    const chatId = getChatId(currentUser.uid, selectedFriend.uid);
    const messagesQuery = query(
      collection(db, "chats", chatId, "messages"),
      orderBy("createdAt", "asc"),
    );

    return onSnapshot(messagesQuery, (snapshot) => {
      setMessages(snapshot.docs.map((item) => ({ id: item.id, ...item.data() })));
    });
  }, [currentUser, selectedFriend]);

  const incomingByUid = useMemo(
    () => new Map(incomingRequests.map((request) => [request.fromUid, request])),
    [incomingRequests],
  );
  const outgoingByUid = useMemo(
    () => new Map(outgoingRequests.map((request) => [request.toUid, request])),
    [outgoingRequests],
  );
  const friendUids = useMemo(
    () =>
      new Set(
        friends.map((friendship) =>
          friendship.members.find((uid) => uid !== currentUser?.uid),
        ),
      ),
    [friends, currentUser],
  );

  const friendProfiles = useMemo(
    () => users.filter((user) => friendUids.has(user.uid)),
    [users, friendUids],
  );

  const filteredUsers = useMemo(() => {
    const queryName = searchQuery.trim().toLowerCase();
    const queryEmail = searchEmail.trim().toLowerCase();
    if (!queryName && !queryEmail) return [];

    return users.filter((user) => {
      const nameMatches =
        Boolean(queryName) &&
        getProfileName(user).trim().toLowerCase().startsWith(queryName);
      const emailMatches =
        Boolean(queryEmail) &&
        (user.email || "").trim().toLowerCase().startsWith(queryEmail);

      return nameMatches || emailMatches;
    });
  }, [users, searchQuery, searchEmail]);

  const sendFriendRequest = async (targetUser) => {
    if (!currentUser) return;
    if (incomingByUid.has(targetUser.uid) || outgoingByUid.has(targetUser.uid) || friendUids.has(targetUser.uid)) {
      return;
    }

    try {
      await addDoc(collection(db, "friendRequests"), {
        fromUid: currentUser.uid,
        fromName: currentUser.displayName || "WealthOS User",
        toUid: targetUser.uid,
        toName: getProfileName(targetUser),
        status: "pending",
        createdAt: serverTimestamp(),
      });
      await addDoc(collection(db, "notifications"), {
        toUid: targetUser.uid,
        title: "New Friend Request",
        description: `${currentUser.displayName || "A WealthOS user"} sent you a friend request.`,
        type: "friend_request",
        priority: "high",
        read: false,
        createdAt: serverTimestamp(),
      });
      setStatusMessage(`Friend request sent to ${getProfileName(targetUser)}`);
    } catch (error) {
      setStatusMessage(error.message || "Unable to send friend request.");
    }
  };

  const sendRequestsToMatches = async () => {
    if (!currentUser || filteredUsers.length === 0) return;

    const candidates = filteredUsers.filter(
      (user) =>
        !incomingByUid.has(user.uid) &&
        !outgoingByUid.has(user.uid) &&
        !friendUids.has(user.uid),
    );

    if (candidates.length === 0) {
      setStatusMessage("There are no new users to add.");
      return;
    }

    try {
      await Promise.all(
        candidates.map(async (targetUser) => {
          await addDoc(collection(db, "friendRequests"), {
            fromUid: currentUser.uid,
            fromName: currentUser.displayName || "WealthOS User",
            toUid: targetUser.uid,
            toName: getProfileName(targetUser),
            status: "pending",
            createdAt: serverTimestamp(),
          });
          await addDoc(collection(db, "notifications"), {
            toUid: targetUser.uid,
            title: "New Friend Request",
            description: `${currentUser.displayName || "A WealthOS user"} sent you a friend request.`,
            type: "friend_request",
            priority: "high",
            read: false,
            createdAt: serverTimestamp(),
          });
        }),
      );
      setStatusMessage(`Friend requests sent to ${candidates.length} matching user(s).`);
    } catch (error) {
      setStatusMessage(error.message || "Unable to send friend requests.");
    }
  };

  const acceptRequest = async (request) => {
    try {
      const batch = writeBatch(db);
      batch.update(doc(db, "friendRequests", request.id), {
        status: "accepted",
        updatedAt: serverTimestamp(),
      });
      batch.set(
        doc(db, "friendships", getFriendshipId(request.fromUid, request.toUid)),
        {
          members: [request.fromUid, request.toUid],
          createdAt: serverTimestamp(),
        },
      );

      await batch.commit();
      await addDoc(collection(db, "notifications"), {
        toUid: request.fromUid,
        title: "Friend Request Accepted",
        description: `${currentUser.displayName || "A WealthOS user"} accepted your friend request.`,
        type: "friend_accepted",
        priority: "medium",
        read: false,
        createdAt: serverTimestamp(),
      });
      setStatusMessage("Friend request accepted.");
    } catch (error) {
      setStatusMessage(error.message || "Unable to accept friend request.");
    }
  };

  const rejectRequest = async (request) => {
    try {
      await updateDoc(doc(db, "friendRequests", request.id), {
        status: "rejected",
        updatedAt: serverTimestamp(),
      });
      await addDoc(collection(db, "notifications"), {
        toUid: request.fromUid,
        title: "Friend Request Rejected",
        description: `${currentUser.displayName || "A WealthOS user"} rejected your friend request.`,
        type: "friend_rejected",
        priority: "low",
        read: false,
        createdAt: serverTimestamp(),
      });
      setStatusMessage("Friend request rejected.");
    } catch (error) {
      setStatusMessage(error.message || "Unable to reject friend request.");
    }
  };

  const sendMessage = async (event) => {
    event.preventDefault();
    if (!currentUser || !selectedFriend || !messageText.trim()) return;

    const chatId = getChatId(currentUser.uid, selectedFriend.uid);
    try {
      await setDoc(doc(db, "chats", chatId), {
        members: [currentUser.uid, selectedFriend.uid],
        updatedAt: serverTimestamp(),
      }, { merge: true });
      await addDoc(collection(db, "chats", chatId, "messages"), {
        senderUid: currentUser.uid,
        senderName: currentUser.displayName || currentUser.email,
        text: messageText.trim(),
        createdAt: serverTimestamp(),
      });
      setMessageText("");
    } catch (error) {
      setStatusMessage(error.message || "Unable to send message.");
    }
  };

  return (
    <AppLayout>
      <div className="dashboard-page friends-page">
        <div className="page-header">
          <h1>Friends 🤝</h1>
          <p>Find people, manage friend requests, and send messages.</p>
          <div className="friends-top-search">
            <span aria-hidden="true">🔍</span>
            <label>
              <span className="friends-search-label">Name</span>
              <input
                type="search"
                value={searchQuery}
                onChange={(event) => {
                  setSearchQuery(event.target.value);
                  setSelectedFriend(null);
                }}
                placeholder="Name, e.g. L or Laxmi"
              />
            </label>
            <label>
              <span className="friends-search-label">Email</span>
              <input
                type="email"
                value={searchEmail}
                onChange={(event) => {
                  setSearchEmail(event.target.value);
                  setSelectedFriend(null);
                }}
                placeholder="Email, e.g. laxmi@"
              />
            </label>
          </div>
        </div>

        {statusMessage && (
          <div className="friends-status" role="status">
            {statusMessage}
            <button type="button" onClick={() => setStatusMessage("")}>×</button>
          </div>
        )}

        <div className="friends-layout">
          <aside className="friends-sidebar">
            <section className="friends-section">
              <h2>Friends</h2>
              {friendProfiles.length === 0 ? (
                <p className="friends-empty">No friends added yet.</p>
              ) : (
                <div className="friend-list">
                  {friendProfiles.map((friend) => (
                    <button
                      type="button"
                      key={friend.uid}
                      className={selectedFriend?.uid === friend.uid ? "friend-row active" : "friend-row"}
                      onClick={() => setSelectedFriend(friend)}
                    >
                      <ProfileAvatar profile={friend} />
                      <span>
                        <strong>{getProfileName(friend)}</strong>
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </section>

            <section className="friends-section">
              <h2>Requests</h2>
              {incomingRequests.length === 0 ? (
                <p className="friends-empty">No pending requests.</p>
              ) : (
                incomingRequests.map((request) => (
                  <div className="request-row" key={request.id}>
                    <span>{request.fromName || "Friend request"}</span>
                    <div>
                      <button type="button" className="friend-action accept" onClick={() => acceptRequest(request)}>
                        Accept
                      </button>
                      <button type="button" className="friend-action reject" onClick={() => rejectRequest(request)}>
                        Reject
                      </button>
                    </div>
                  </div>
                ))
              )}
            </section>
          </aside>

          <main className="friends-main">
            {selectedFriend ? (
              <section className="chat-panel">
                <div className="chat-header">
                  <ProfileAvatar profile={selectedFriend} />
                  <div>
                    <h2>{getProfileName(selectedFriend)}</h2>
                  </div>
                  {getPhoneLink(selectedFriend, "call") && (
                    <div className="chat-contact-actions">
                      <a href={getPhoneLink(selectedFriend, "call")} className="chat-action call-action">
                        📞 Call
                      </a>
                      <a href={getPhoneLink(selectedFriend, "sms")} className="chat-action sms-action">
                        💬 SMS
                      </a>
                    </div>
                  )}
                </div>

                <div className="chat-messages">
                  {messages.length === 0 ? (
                    <p className="friends-empty">Start your conversation.</p>
                  ) : (
                    messages.map((message) => (
                      <div
                        key={message.id}
                        className={message.senderUid === currentUser.uid ? "chat-bubble mine" : "chat-bubble"}
                      >
                        {message.text}
                      </div>
                    ))
                  )}
                </div>

                <form className="chat-compose" onSubmit={sendMessage}>
                  <input
                    type="text"
                    value={messageText}
                    onChange={(event) => setMessageText(event.target.value)}
                    placeholder="Type a message..."
                  />
                  <button type="submit">Send</button>
                </form>
              </section>
            ) : (
              <section className="find-friends-panel">
                <div className="find-friends-heading">
                  <h2>{searchQuery.trim() || searchEmail.trim() ? "Search Results" : "Find Friends"}</h2>
                  {filteredUsers.length > 0 && (
                    <button
                      type="button"
                      className="friend-action accept add-all-button"
                      onClick={sendRequestsToMatches}
                    >
                      Add All Matches
                    </button>
                  )}
                </div>

                <div className="people-list">
                  {usersLoading ? (
                    <p className="friends-empty">Loading users...</p>
                  ) : usersError ? (
                    <p className="friends-empty friends-error">{usersError}</p>
                  ) : !searchQuery.trim() && !searchEmail.trim() ? (
                    <p className="friends-empty">Enter a name or email to find users.</p>
                  ) : filteredUsers.length === 0 ? (
                    <p className="friends-empty">No users found.</p>
                  ) : (
                    filteredUsers.map((user) => {
                      const incoming = incomingByUid.has(user.uid);
                      const outgoing = outgoingByUid.has(user.uid);
                      const isFriend = friendUids.has(user.uid);
                      const name = getProfileName(user);

                      return (
                        <div className="person-row" key={user.uid}>
                          <ProfileAvatar profile={user} size="large" />
                          <span className="person-info">
                            <strong>{name}</strong>
                          </span>
                          {isFriend ? (
                            <button type="button" className="friend-action" onClick={() => setSelectedFriend(user)}>
                              Message
                            </button>
                          ) : incoming ? (
                            <button type="button" className="friend-action accept" onClick={() => acceptRequest(incomingByUid.get(user.uid))}>
                              Accept
                            </button>
                          ) : outgoing ? (
                            <button type="button" className="friend-action" disabled>
                              Requested
                            </button>
                          ) : (
                            <button type="button" className="friend-action accept" onClick={() => sendFriendRequest(user)}>
                              Add Friend
                            </button>
                          )}
                        </div>
                      );
                    })
                  )}
                </div>
              </section>
            )}
          </main>
        </div>
      </div>
    </AppLayout>
  );
}
