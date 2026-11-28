import { useMemo, useState } from "react";
import "./Dashboard.css";

const initialAssets = [
  { id: 1, name: "Cash & Liquidity", invested: 450000, current: 510000 },
  { id: 2, name: "Total Shares Value", invested: 720000, current: 890000 },
  { id: 3, name: "Gold/Silver", invested: 260000, current: 330000 },
  { id: 4, name: "Land", invested: 600000, current: 760000 },
  { id: 5, name: "Hotel", invested: 180000, current: 240000 },
  { id: 6, name: "Liabilities", invested: 350000, current: 350000, isLiability: true },
];

const currencyFormatter = new Intl.NumberFormat("en-US", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const formatCurrency = (value) => `Rs. ${currencyFormatter.format(value)}`;

export default function Finance() {
  const [assets, setAssets] = useState(initialAssets);
  const [isManageOpen, setIsManageOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("Cash & Liquidity");
  const [customCategory, setCustomCategory] = useState("");
  const [investmentAmount, setInvestmentAmount] = useState("");
  const [currentValue, setCurrentValue] = useState("");
  const [selectedAsset, setSelectedAsset] = useState(null);

  const totals = useMemo(() => {
    const totalInvestment = assets.reduce((sum, asset) => sum + Number(asset.invested || 0), 0);
    const totalCurrent = assets.reduce((sum, asset) => {
      if (asset.isLiability) return sum;
      return sum + Number(asset.current || 0);
    }, 0);
    const totalLiabilities = assets.reduce(
      (sum, asset) => (asset.isLiability ? sum + Number(asset.current || 0) : sum),
      0,
    );
    const totalPL = totalCurrent - totalInvestment;
    const netProfit = totalPL - totalLiabilities;

    return {
      totalInvestment,
      totalCurrent,
      totalPL,
      totalLiabilities,
      netProfit,
      netWorth: totalCurrent - totalLiabilities,
    };
  }, [assets]);

  const handleCategoryChange = (event) => {
    setSelectedCategory(event.target.value);
  };

  const handleAddAsset = () => {
    const finalCategory =
      selectedCategory === "Other" ? customCategory.trim() || "Other" : selectedCategory;
    const parsedInvestment = Number(investmentAmount) || 0;
    const parsedCurrent = Number(currentValue) || 0;

    if (!finalCategory || (!parsedInvestment && !parsedCurrent)) {
      return;
    }

    const newAsset = {
      id: Date.now(),
      name: finalCategory,
      invested: parsedInvestment,
      current: parsedCurrent,
      isLiability: finalCategory === "Liabilities",
    };

    setAssets((previous) => [...previous, newAsset]);
    setSelectedCategory("Cash & Liquidity");
    setCustomCategory("");
    setInvestmentAmount("");
    setCurrentValue("");
    setIsManageOpen(false);
  };

  return (
    <div className="fin-page">
      <section className="fin-section">
        <div className="fin-heading-box">
          <h2 className="fin-title">Personal Finance</h2>
          <p className="fin-subtitle">
            Track your net worth, manage your asset allocations, and monitor profits or losses.
          </p>
        </div>

        <div className="fin-networth-card">
          <span className="fin-networth-label">TOTAL NET WORTH (2026)</span>
          <h1 id="finTotalNetWorth">{formatCurrency(totals.netWorth)}</h1>
        </div>

        <div className="fin-container-grid">
          <div className="fin-table-card summary-table-card">
            <div className="fin-table-responsive">
              <table className="fin-tracker-table summary-table">
                <thead>
                  <tr>
                    <th>Total Investment Amount</th>
                    <th>Total Current Value</th>
                    <th>Total P/L</th>
                    <th>Total Liabilities</th>
                    <th>Net Profit</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>{formatCurrency(totals.totalInvestment)}</td>
                    <td>{formatCurrency(totals.totalCurrent)}</td>
                    <td className={totals.totalPL >= 0 ? "profit-positive" : "profit-negative"}>
                      {formatCurrency(totals.totalPL)}
                    </td>
                    <td>{formatCurrency(totals.totalLiabilities)}</td>
                    <td className={totals.netProfit >= 0 ? "profit-positive" : "profit-negative"}>
                      {formatCurrency(totals.netProfit)}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="fin-table-card">
            <div className="fin-table-header-row">
              <h3>Net Worth Tracker 2026</h3>
            </div>
            <div className="fin-table-responsive">
              <table className="fin-tracker-table">
                <thead>
                  <tr>
                    <th>Asset Allocation</th>
                    <th>Investment Amount</th>
                    <th>Current Value</th>
                    <th>Profit &amp; Loss Account</th>
                    <th style={{ width: "50px" }}>Action</th>
                  </tr>
                </thead>
                <tbody id="financeTableBody">
                  {assets.map((asset) => {
                    const profitLoss = asset.current - asset.invested;

                    return (
                      <tr key={asset.id}>
                        <td>{asset.name}</td>
                        <td>{formatCurrency(asset.invested)}</td>
                        <td>{formatCurrency(asset.current)}</td>
                        <td className={profitLoss >= 0 ? "profit-positive" : "profit-negative"}>
                          {formatCurrency(profitLoss)}
                        </td>
                        <td>
                          <button
                            type="button"
                            className="fin-row-btn"
                            onClick={() => setSelectedAsset(asset)}
                          >
                            View
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <div className="summary-toggle-button">
            <button
              type="button"
              onClick={() => setIsManageOpen((previous) => !previous)}
              className="fin-primary-btn"
              style={{ background: "#6c757d", cursor: "pointer" }}
            >
              ⚙️ Manage Asset Categories (Toggle)
            </button>
          </div>

          {isManageOpen && (
            <div className="fin-control-card" id="manageAssetSection">
              <h3>Manage Asset Categories</h3>
              <div className="fin-form-group">
                <label htmlFor="assetCategorySelect">Select or Create Category</label>
                <select
                  id="assetCategorySelect"
                  value={selectedCategory}
                  onChange={handleCategoryChange}
                >
                  <option value="Cash & Liquidity">Cash & Liquidity</option>
                  <option value="Total Shares Value">Total Shares Value</option>
                  <option value="Gold/Silver">Gold/Silver</option>
                  <option value="Land">Land</option>
                  <option value="Hotel">Hotel</option>
                  <option value="Liabilities">Liabilities (ऋण/दायित्व)</option>
                  <option value="Other">Other (Specify...)</option>
                </select>

                {selectedCategory === "Other" && (
                  <div className="fin-form-group custom-category-group">
                    <label htmlFor="customCategoryInput">Specify Asset Name</label>
                    <input
                      id="customCategoryInput"
                      type="text"
                      placeholder="e.g., Bike, Livestock, Crypto"
                      value={customCategory}
                      onChange={(event) => setCustomCategory(event.target.value)}
                    />
                  </div>
                )}
              </div>

              <div className="fin-form-group" id="assetInvestGroup">
                <label htmlFor="assetInvestInput">Investment Amount (Rs.)</label>
                <input
                  id="assetInvestInput"
                  type="number"
                  placeholder="Enter investment amount"
                  value={investmentAmount}
                  onChange={(event) => setInvestmentAmount(event.target.value)}
                />
              </div>

              <div className="fin-form-group">
                <label htmlFor="assetCurrentInput">Current Value (Rs.)</label>
                <input
                  id="assetCurrentInput"
                  type="number"
                  placeholder="Enter current market value"
                  value={currentValue}
                  onChange={(event) => setCurrentValue(event.target.value)}
                />
              </div>

              <button type="button" className="fin-primary-btn" onClick={handleAddAsset}>
                Update / Add Asset
              </button>
            </div>
          )}
        </div>
      </section>

      {selectedAsset && (
        <section className="fin-section asset-detail-section">
          <button
            type="button"
            className="fin-primary-btn"
            onClick={() => setSelectedAsset(null)}
            style={{ width: "auto", padding: "5px 15px" }}
          >
            ← Back
          </button>
          <h2 id="detailTitle">{selectedAsset.name} Details</h2>

          <div className="fin-table-card">
            <table className="fin-tracker-table">
              <thead>
                <tr>
                  <th>Field</th>
                  <th>Value</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Asset Allocation</td>
                  <td>{selectedAsset.name}</td>
                </tr>
                <tr>
                  <td>Investment Amount</td>
                  <td>{formatCurrency(selectedAsset.invested)}</td>
                </tr>
                <tr>
                  <td>Current Value</td>
                  <td>{formatCurrency(selectedAsset.current)}</td>
                </tr>
                <tr>
                  <td>Profit &amp; Loss</td>
                  <td className={selectedAsset.current - selectedAsset.invested >= 0 ? "profit-positive" : "profit-negative"}>
                    {formatCurrency(selectedAsset.current - selectedAsset.invested)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}
