import React, { useState } from "react";
import "./App.css";

function App() {
  const [loan, setLoan] = useState("");
  const [interest, setInterest] = useState("");
  const [years, setYears] = useState("");

  const [emi, setEmi] = useState("");
  const [totalPayment, setTotalPayment] = useState("");
  const [totalInterest, setTotalInterest] = useState("");

  const calculateEMI = () => {
    const principal = parseFloat(loan);
    const monthlyRate = parseFloat(interest) / 12 / 100;
    const months = parseFloat(years) * 12;

    const emiValue =
      (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) /
      (Math.pow(1 + monthlyRate, months) - 1);

    const totalPay = emiValue * months;
    const totalInt = totalPay - principal;

    setEmi(emiValue.toFixed(2));
    setTotalPayment(totalPay.toFixed(2));
    setTotalInterest(totalInt.toFixed(2));
  };

  return (
    <div className="container">
      <h1>EMI Calculator</h1>

      <p>Loan Amount</p>
      <input
        type="number"
        value={loan}
        onChange={(e) => setLoan(e.target.value)}
      />

      <p>Interest Rate (%)</p>
      <input
        type="number"
        value={interest}
        onChange={(e) => setInterest(e.target.value)}
      />

      <p>Loan Tenure (Years)</p>
      <input
        type="number"
        value={years}
        onChange={(e) => setYears(e.target.value)}
      />

      <br />
      <br />

      <button onClick={calculateEMI}>Calculate EMI</button>

      <h2>Result</h2>

      {emi && (
        <>
          <p>Monthly EMI: ₹{emi}</p>
          <p>Total Payment: ₹{totalPayment}</p>
          <p>Total Interest: ₹{totalInterest}</p>
        </>
      )}

      <hr />

      <p>Name: Kusuma Bhajantri</p>
      <p>Email: kusumabhajantri350@gmail.com</p>

      <a href="https://digitalheroesco.com" target="_blank" rel="noreferrer">
        <button>Built for Digital Heroes</button>
      </a>
    </div>
  );
}

export default App;