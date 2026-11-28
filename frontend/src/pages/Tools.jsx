import { useMemo, useState } from "react";
import AppLayout from "../layouts/AppLayout";
import "./Dashboard.css";

export default function Tools() {
  const [activeCalculator, setActiveCalculator] = useState("emi");
  const [emiValues, setEmiValues] = useState({
    principal: "",
    annualRate: "",
    months: "",
  });
  const [interestValues, setInterestValues] = useState({
    principal: "",
    annualRate: "",
    years: "",
  });

  const emiResult = useMemo(() => {
    const principal = Number(emiValues.principal) || 0;
    const annualRate = Number(emiValues.annualRate) || 0;
    const months = Number(emiValues.months) || 0;
    const monthlyRate = annualRate / 12 / 100;

    if (principal <= 0 || months <= 0) {
      return { monthlyEmi: 0, totalPayment: 0, totalInterest: 0 };
    }

    if (monthlyRate === 0) {
      const monthlyEmi = principal / months;
      return {
        monthlyEmi,
        totalPayment: monthlyEmi * months,
        totalInterest: 0,
      };
    }

    const multiplier = Math.pow(1 + monthlyRate, months);
    const monthlyEmi = principal * monthlyRate * multiplier / (multiplier - 1);
    const totalPayment = monthlyEmi * months;

    return {
      monthlyEmi,
      totalPayment,
      totalInterest: totalPayment - principal,
    };
  }, [emiValues]);

  const interestResult = useMemo(() => {
    const principal = Number(interestValues.principal) || 0;
    const annualRate = Number(interestValues.annualRate) || 0;
    const years = Number(interestValues.years) || 0;
    const interestAmount = principal * annualRate * years / 100;

    return {
      interestAmount,
      totalAmount: principal + interestAmount,
    };
  }, [interestValues]);

  const formatCurrency = (value) =>
    `Rs. ${value.toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  return (
    <AppLayout>
      <div className="dashboard-page">
        <div className="page-header">
          <h1>Tools & Calculators 🛠️</h1>
          <p>Financial planning tools to help you make better decisions</p>
        </div>

        <div className="calculator-tabs">
          <button
            type="button"
            className={activeCalculator === "emi" ? "active" : ""}
            onClick={() => setActiveCalculator("emi")}
          >
            <span>🧮</span>
            EMI Calculator
          </button>
          <button
            type="button"
            className={activeCalculator === "interest" ? "active" : ""}
            onClick={() => setActiveCalculator("interest")}
          >
            <span>💰</span>
            Interest Calculator
          </button>
        </div>

        {activeCalculator === "emi" ? (
          <section className="calculator-panel">
            <div className="calculator-heading">
              <h2>EMI Calculator</h2>
              <p>Loan amount, interest rate and tenure राख्दा monthly EMI स्वतः calculate हुन्छ।</p>
            </div>

            <div className="calculator-grid">
              <div className="calculator-inputs">
                <label>
                  Loan Amount (Rs.)
                  <input
                    type="number"
                    min="0"
                    value={emiValues.principal}
                    onChange={(event) =>
                      setEmiValues((current) => ({ ...current, principal: event.target.value }))
                    }
                    placeholder="Example: 500000"
                  />
                </label>
                <label>
                  Annual Interest Rate (%)
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={emiValues.annualRate}
                    onChange={(event) =>
                      setEmiValues((current) => ({ ...current, annualRate: event.target.value }))
                    }
                    placeholder="Example: 12"
                  />
                </label>
                <label>
                  Loan Tenure (Months)
                  <input
                    type="number"
                    min="1"
                    value={emiValues.months}
                    onChange={(event) =>
                      setEmiValues((current) => ({ ...current, months: event.target.value }))
                    }
                    placeholder="Example: 36"
                  />
                </label>
              </div>

              <div className="calculator-results">
                <div className="primary-result">
                  <span>Monthly EMI</span>
                  <strong>{formatCurrency(emiResult.monthlyEmi)}</strong>
                </div>
                <div className="result-row">
                  <span>Total Interest</span>
                  <strong>{formatCurrency(emiResult.totalInterest)}</strong>
                </div>
                <div className="result-row">
                  <span>Total Payment</span>
                  <strong>{formatCurrency(emiResult.totalPayment)}</strong>
                </div>
              </div>
            </div>
          </section>
        ) : (
          <section className="calculator-panel">
            <div className="calculator-heading">
              <h2>Interest Amount Calculator</h2>
              <p>Principal, interest rate र time राख्दा ब्याज रकम स्वतः calculate हुन्छ।</p>
            </div>

            <div className="calculator-grid">
              <div className="calculator-inputs">
                <label>
                  Principal Amount (Rs.)
                  <input
                    type="number"
                    min="0"
                    value={interestValues.principal}
                    onChange={(event) =>
                      setInterestValues((current) => ({
                        ...current,
                        principal: event.target.value,
                      }))
                    }
                    placeholder="Example: 100000"
                  />
                </label>
                <label>
                  Interest Rate (% per year)
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={interestValues.annualRate}
                    onChange={(event) =>
                      setInterestValues((current) => ({
                        ...current,
                        annualRate: event.target.value,
                      }))
                    }
                    placeholder="Example: 10"
                  />
                </label>
                <label>
                  Time (Years)
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={interestValues.years}
                    onChange={(event) =>
                      setInterestValues((current) => ({
                        ...current,
                        years: event.target.value,
                      }))
                    }
                    placeholder="Example: 2"
                  />
                </label>
              </div>

              <div className="calculator-results">
                <div className="primary-result">
                  <span>Interest Amount</span>
                  <strong>{formatCurrency(interestResult.interestAmount)}</strong>
                </div>
                <div className="result-row">
                  <span>Principal Amount</span>
                  <strong>{formatCurrency(Number(interestValues.principal) || 0)}</strong>
                </div>
                <div className="result-row">
                  <span>Total Amount</span>
                  <strong>{formatCurrency(interestResult.totalAmount)}</strong>
                </div>
              </div>
            </div>
          </section>
        )}
      </div>
    </AppLayout>
  );
}
