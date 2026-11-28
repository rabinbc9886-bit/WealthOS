import "./Dashboard.css";

export default function Notice() {
  const notices = [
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
    <div className="dashboard-page">
      <div className="page-header">
        <h1>Notices & Announcements 📢</h1>
        <p>Stay updated with the latest news and announcements</p>
      </div>

      <section className="dashboard-section">
        <div className="notices-list">
          {notices.map((notice, index) => (
            <div key={index} className={`notice-item priority-${notice.priority}`}>
              <h3>{notice.title}</h3>
              <p>{notice.description}</p>
              <span className="notice-date">{notice.date}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
