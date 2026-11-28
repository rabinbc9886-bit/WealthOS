import { useEffect, useState } from "react";
import { collection, onSnapshot, orderBy, query, where } from "firebase/firestore";
import AppLayout from "../layouts/AppLayout";
import { useAuth } from "../context/AuthContext";
import { db } from "../firebase/firebase";
import "./Dashboard.css";

export default function Notice() {
  const { currentUser } = useAuth();
  const [liveNotices, setLiveNotices] = useState([]);

  useEffect(() => {
    if (!currentUser) return;

    const noticesQuery = query(
      collection(db, "notifications"),
      where("toUid", "==", currentUser.uid),
      orderBy("createdAt", "desc"),
    );

    return onSnapshot(
      noticesQuery,
      (snapshot) => {
        setLiveNotices(
          snapshot.docs.map((item) => ({
            id: item.id,
            ...item.data(),
          })),
        );
      },
      (error) => {
        console.error("Unable to load notifications:", error);
      },
    );
  }, [currentUser]);

  const staticNotices = [
    {
      title: "Welcome to WealthOS",
      description: "Thanks for joining our platform",
      date: "Today",
      priority: "high",
    },
    {
      title: "New Feature Released",
      description: "Check out our new investment calculator",
      date: "Yesterday",
      priority: "medium",
    },
  ];

  return (
    <AppLayout>
      <div className="dashboard-page">
        <div className="page-header">
          <h1>Notices & Announcements 📢</h1>
          <p>Stay updated with friend requests and account announcements</p>
        </div>

        <section className="dashboard-section">
          <div className="notices-list">
            {liveNotices.map((notice) => (
              <div key={notice.id} className={`notice-item priority-${notice.priority || "medium"}`}>
                <h3>{notice.title}</h3>
                <p>{notice.description}</p>
                <span className="notice-date">
                  {notice.createdAt?.toDate
                    ? notice.createdAt.toDate().toLocaleString()
                    : "Just now"}
                </span>
              </div>
            ))}

            {staticNotices.map((notice, index) => (
              <div key={index} className={`notice-item priority-${notice.priority}`}>
                <h3>{notice.title}</h3>
                <p>{notice.description}</p>
                <span className="notice-date">{notice.date}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </AppLayout>
  );
}
