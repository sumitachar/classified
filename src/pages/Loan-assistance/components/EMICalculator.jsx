import React, { useState, useEffect } from 'react';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import '../Loan.css';

ChartJS.register(ArcElement, Tooltip, Legend);

const InputSlider = ({ label, min, max, step, unit, value, setValue }) => {
  const [inputValue, setInputValue] = useState(value.toString());

  useEffect(() => {
    // Preserve decimal places for fields with step < 1 (e.g., Interest Rate)
    setInputValue(Number(value).toFixed(step < 1 ? 1 : 0));
  }, [value, step]);

  const handleBlur = () => {
    const numericValue = parseFloat(inputValue);
    if (!isNaN(numericValue)) {
      // Ensure value is within min/max bounds
      const clampedValue = Math.min(Math.max(numericValue, min), max);
      // Round to appropriate decimal places based on step
      const roundedValue = step < 1 ? Number(clampedValue.toFixed(1)) : Math.round(clampedValue);
      setValue(roundedValue);
      setInputValue(roundedValue.toString());
    } else {
      // Revert to the last valid value if input is invalid
      setInputValue(value.toString());
    }
  };

  const handleInputChange = (e) => {
    const rawValue = e.target.value;
    // Allow digits, decimal point, and negative sign (if applicable)
    if (/^-?\d*\.?\d*$/.test(rawValue) || rawValue === '') {
      setInputValue(rawValue);
      const numericValue = parseFloat(rawValue);
      if (!isNaN(numericValue) && numericValue >= min && numericValue <= max) {
        // Round to appropriate decimal places for fields with step < 1
        const roundedValue = step < 1 ? Number(numericValue.toFixed(1)) : Math.round(numericValue);
        setValue(roundedValue);
      }
    }
  };

  // Calculate progress percentage for the range slider
  const progress = ((value - min) / (max - min)) * 100;

  return (
    <div className="form-group">
      <label>{label}</label>
      <div className="input-group">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => setValue(Number(e.target.value))}
          className="form-control-range"
          style={{ '--range-progress': `${progress}%` }}
        />
        <input
          type="text"
          value={inputValue}
          onChange={handleInputChange}
          onBlur={handleBlur}
          className="form-control-input"
        />
        {unit && <span className="input-unit">{unit}</span>}
      </div>
    </div>
  );
};

const EMICalculator = () => {
  // EMI Calculator section states
  const [loanAmount, setLoanAmount] = useState(1_000_000);
  const [emiTenure, setEmiTenure] = useState(5);
  const [emiInterestRate, setEmiInterestRate] = useState(9);

  // Loan Eligibility section states
  const [netIncome, setNetIncome] = useState(2_000_000);
  const [otherEMI, setOtherEMI] = useState(0);
  const [eligibilityTenure, setEligibilityTenure] = useState(5);
  const [eligibilityInterestRate, setEligibilityInterestRate] = useState(9);

  const calculateEMI = () => {
    const r = emiInterestRate / 1200;
    const n = emiTenure * 12;
    const emi = (loanAmount * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    return emi.toFixed(2);
  };

  const calculateTotalPayable = () => (calculateEMI() * emiTenure * 12).toFixed(2);
  const calculateInterestPayable = () => (calculateTotalPayable() - loanAmount).toFixed(2);

  const calculateLoanEligibility = () => {
    const monthlyInterestRate = eligibilityInterestRate / 12 / 100;
    const totalMonths = eligibilityTenure * 12;
    const maxEMI = Math.max(netIncome * 0.5 - otherEMI, 0);
    if (monthlyInterestRate === 0 || totalMonths === 0) return 0;

    const factor = (1 - Math.pow(1 + monthlyInterestRate, -totalMonths)) / monthlyInterestRate;
    const eligibility = maxEMI * factor;

    return Math.round(eligibility);
  };

  const principal = loanAmount;
  const interest = Number(calculateInterestPayable());

  const chartData = {
    labels: ['Principal', 'Interest'],
    datasets: [
      {
        data: [principal, interest],
        backgroundColor: ['#f4a261', '#2a9d8f'],
        borderWidth: 0,
      },
    ],
  };

  const chartOptions = {
    cutout: '70%',
    plugins: { legend: { display: false } },
  };

  return (
    <div className="emi-app-container">
      <div className="Calculatorcard">
        <h2 className="calculator-title">EMI Calculator</h2>
        <div className="calculator-section">
          <div className="inputbox">
            <InputSlider
              label="Loan Amount (₹)"
              min={100_000}
              max={10_000_000}
              step={10_000}
              value={loanAmount}
              setValue={setLoanAmount}
            />
            <div className="amount-buttons">
              <button onClick={() => setLoanAmount(100_000)}>₹1 Lakh</button>
              <button onClick={() => setLoanAmount(5_000_000)}>₹50 Lakh</button>
              <button onClick={() => setLoanAmount(10_000_000)}>₹1 Crore</button>
            </div>

            <InputSlider
              label="Tenure (yr)"
              min={1}
              max={50}
              step={1}
              value={emiTenure}
              setValue={setEmiTenure}
            />

            <InputSlider
              label="Interest Rate (% p.a.)"
              min={1}
              max={30}
              step={0.1}
              value={emiInterestRate}
              setValue={setEmiInterestRate}
            />
          </div>

          <div className="result-box">
            <div className="result-item">
              <span className="result-label">Monthly EMI</span>
              <h3 className="result-value">₹{parseInt(calculateEMI()).toLocaleString('en-IN')}</h3>
            </div>
            <div className="result-item">
              <span className="result-label">Total Payable</span>
              <h3 className="result-value">₹{parseInt(calculateTotalPayable()).toLocaleString('en-IN')}</h3>
            </div>
            <div className="chart-container">
              <Doughnut data={chartData} options={chartOptions} />
              <div className="chart-legend">
                <div className="legend-item">
                  <span className="legend-color principal" />Principal
                </div>
                <div className="legend-item">
                  <span className="legend-color interest" />Interest
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="Calculatorcard">
        <h2 className="calculator-title">Loan Eligibility</h2>
        <div className="calculator-section">
          <div className="inputbox">
            <InputSlider
              label="Net Income (₹/mo)"
              min={10_000}
              max={10_000_000}
              step={10_000}
              value={netIncome}
              setValue={setNetIncome}
            />
            <div className="amount-buttons">
              <button onClick={() => setNetIncome(10_000)}>₹10k</button>
              <button onClick={() => setNetIncome(500_000)}>₹5 Lakh</button>
              <button onClick={() => setNetIncome(1_000_000)}>₹10 Lakh</button>
            </div>

            <InputSlider
              label="Tenure (yr)"
              min={1}
              max={50}
              step={1}
              // unit="Yr"
              value={eligibilityTenure}
              setValue={setEligibilityTenure}
            />

            <InputSlider
              label="Interest Rate (% p.a.)"
              min={1}
              max={30}
              step={0.1}
              // unit="%"
              value={eligibilityInterestRate}
              setValue={setEligibilityInterestRate}
            />

            <InputSlider
              label="Other EMIs (₹/mo)"
              min={0}
              max={1_000_000}
              step={10_000}
              value={otherEMI}
              setValue={setOtherEMI}
            />
          </div>

          <div className="result-box">
            <div className="result-item">
              <span className="result-label">Loan Eligibility</span>
              <h3 className="result-value">₹{calculateLoanEligibility().toLocaleString('en-IN')}</h3>
              <span className="result-label">Your Home Loan EMI will be </span>
              <h3 className="result-value">₹{Math.round(calculateLoanEligibility() > 0 ? (calculateLoanEligibility() * eligibilityInterestRate / 1200) / (1 - Math.pow(1 + eligibilityInterestRate / 1200, -eligibilityTenure * 12)) : 0).toLocaleString('en-IN')}</h3>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EMICalculator;