import { useAuth } from "../hooks/useAuth";
import Button from "../components/Button/Button";
import "./Dashboard.css";

export default function Me() {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    window.location.href = "/";
  };

  return (
    <div className="dashboard-page">
      <div className="page-header">
        <h1>Profile Settings ⚙️</h1>
        <p>Manage your account and preferences</p>
      </div>

      <div className="profile-container">
        <section className="profile-section">
          <h2>Account Information</h2>
          <div className="profile-info">
            <div className="info-group">
              <label>Full Name</label>
              <p>{user?.name || "Not set"}</p>
            </div>
            <div className="info-group">
              <label>Email</label>
              <p>{user?.email || "Not set"}</p>
            </div>
            <div className="info-group">
              <label>Member Since</label>
              <p>{new Date().toLocaleDateString()}</p>
            </div>
          </div>
        </section>

        <section className="profile-section">
          <h2>Account Actions</h2>
          <div className="profile-actions">
            <Button variant="secondary" size="md">
              Edit Profile
            </Button>
            <Button variant="secondary" size="md">
              Change Password
            </Button>
            <Button variant="danger" size="md" onClick={handleLogout}>
              Logout
            </Button>
          </div>
        </section>

        <section className="profile-section">
          <h2>Preferences</h2>
          <div className="preferences-list">
            <div className="preference-item">
              <div>
                <h4>Email Notifications</h4>
                <p>Receive updates about your account</p>
              </div>
              <input type="checkbox" defaultChecked />
            </div>
            <div className="preference-item">
              <div>
                <h4>Two-Factor Authentication</h4>
                <p>Add an extra layer of security</p>
              </div>
              <input type="checkbox" />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
