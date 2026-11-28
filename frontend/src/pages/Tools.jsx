import "./Dashboard.css";

export default function Tools() {
  const tools = [
    {
      name: "EMI Calculator",
      description: "Calculate your monthly EMI payments",
      icon: "🧮",
    },
    {
      name: "Investment Calculator",
      description: "Calculate investment returns",
      icon: "📈",
    },
    {
      name: "Tax Calculator",
      description: "Estimate your tax liability",
      icon: "💱",
    },
    {
      name: "Savings Calculator",
      description: "Plan your savings goals",
      icon: "🏦",
    },
  ];

  return (
    <div className="dashboard-page">
      <div className="page-header">
        <h1>Tools & Calculators 🛠️</h1>
        <p>Financial planning tools to help you make better decisions</p>
      </div>

      <div className="tools-grid">
        {tools.map((tool, index) => (
          <div key={index} className="tool-card">
            <div className="tool-icon">{tool.icon}</div>
            <h3>{tool.name}</h3>
            <p>{tool.description}</p>
            <button className="btn btn-secondary btn-sm">Open Tool</button>
          </div>
        ))}
      </div>
    </div>
  );
}
