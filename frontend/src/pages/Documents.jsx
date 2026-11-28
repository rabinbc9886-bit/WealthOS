import "./Dashboard.css";

export default function Documents() {
  return (
    <div className="dashboard-page">
      <div className="page-header">
        <h1>Documents 📁</h1>
        <p>Store and manage your important documents</p>
      </div>

      <div className="page-actions">
        <button className="btn btn-primary">Upload Document</button>
      </div>

      <section className="dashboard-section">
        <h2>Your Documents</h2>
        <div className="empty-state">
          <p>No documents uploaded yet. Upload your first document to get started.</p>
        </div>
      </section>
    </div>
  );
}
