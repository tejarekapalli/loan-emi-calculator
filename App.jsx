import React, { useState, useEffect, useMemo } from 'react';;
import { Calculator, IndianRupee, Percent, CalendarDays, RotateCcw, TrendingUp, Wallet, Clock3 } from 'lucide-react';

const money = (value) => new Intl.NumberFormat('en-IN', {
  style: 'currency', currency: 'INR', maximumFractionDigits: 0
}).format(Number.isFinite(value) ? value : 0);

function App() {
  const [amount, setAmount] = useState('1000000');
  const [rate, setRate] = useState('8.5');
  const [years, setYears] = useState('5');
  const [errors, setErrors] = useState({});

  const result = useMemo(() => {
    const principal = Number(amount);
    const annualRate = Number(rate);
    const months = Number(years) * 12;
    if (!(principal > 0) || !(annualRate >= 0) || !(months > 0)) return null;
    const monthlyRate = annualRate / 12 / 100;
    const emi = monthlyRate === 0
      ? principal / months
      : principal * monthlyRate * Math.pow(1 + monthlyRate, months) /
        (Math.pow(1 + monthlyRate, months) - 1);
    const totalPayment = emi * months;
    return { emi, totalPayment, totalInterest: totalPayment - principal, months, principal };
  }, [amount, rate, years]);

  const validate = () => {
    const next = {};
    const p = Number(amount), r = Number(rate), y = Number(years);
    if (!amount || !Number.isFinite(p) || p <= 0) next.amount = 'Enter a loan amount greater than ₹0.';
    if (rate === '' || !Number.isFinite(r) || r < 0 || r > 100) next.rate = 'Enter an interest rate between 0% and 100%.';
    if (!years || !Number.isFinite(y) || y <= 0 || y > 50) next.years = 'Enter a tenure between 0 and 50 years.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleCalculate = (event) => {
    event.preventDefault();
    validate();
  };

  const reset = () => {
    setAmount('1000000');
    setRate('8.5');
    setYears('5');
    setErrors({});
  };

  const principalPercent = result ? result.principal / result.totalPayment * 100 : 0;
  const interestPercent = 100 - principalPercent;

  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="brand" href="#" aria-label="Finwise home">
          <span className="brand-mark"><Calculator size={19} /></span>
          <span>finwise<span className="brand-dot">.</span></span>
        </a>
        <span className="topbar-note">Smart tools for smarter decisions</span>
      </header>

      <section className="intro">
        <div className="eyebrow"><span className="eyebrow-line" /> PERSONAL FINANCE TOOL</div>
        <h1>Loan EMI <span>Calculator</span></h1>
        <p>Plan your monthly payments with clarity. Adjust the details below to see what your loan could cost.</p>
      </section>

      <section className="calculator-layout" aria-label="Loan EMI calculator">
        <form className="input-panel" onSubmit={handleCalculate} noValidate>
          <div className="panel-heading">
            <div>
              <span className="section-kicker">YOUR DETAILS</span>
              <h2>Loan information</h2>
            </div>
            <span className="heading-icon"><Calculator size={20} /></span>
          </div>

          <div className="field">
            <label htmlFor="amount">Loan amount</label>
            <div className={`input-wrap ${errors.amount ? 'has-error' : ''}`}>
              <span className="input-prefix"><IndianRupee size={17} /></span>
              <input id="amount" type="number" min="1" step="1000" value={amount}
                onChange={(e) => { setAmount(e.target.value); setErrors(v => ({ ...v, amount: '' })); }}
                onBlur={validate} placeholder="e.g. 1000000" />
            </div>
            {errors.amount && <small className="error">{errors.amount}</small>}
            <div className="field-hint"><span>₹1,000</span><span>₹5 crore</span></div>
          </div>

          <div className="field">
            <label htmlFor="rate">Interest rate (per year)</label>
            <div className={`input-wrap ${errors.rate ? 'has-error' : ''}`}>
              <span className="input-prefix"><Percent size={17} /></span>
              <input id="rate" type="number" min="0" max="100" step="0.1" value={rate}
                onChange={(e) => { setRate(e.target.value); setErrors(v => ({ ...v, rate: '' })); }}
                onBlur={validate} placeholder="e.g. 8.5" />
              <span className="input-suffix">% p.a.</span>
            </div>
            {errors.rate && <small className="error">{errors.rate}</small>}
            <div className="field-hint"><span>0%</span><span>100%</span></div>
          </div>

          <div className="field">
            <label htmlFor="years">Loan tenure</label>
            <div className={`input-wrap ${errors.years ? 'has-error' : ''}`}>
              <span className="input-prefix"><CalendarDays size={17} /></span>
              <input id="years" type="number" min="0.1" max="50" step="0.5" value={years}
                onChange={(e) => { setYears(e.target.value); setErrors(v => ({ ...v, years: '' })); }}
                onBlur={validate} placeholder="e.g. 5" />
              <span className="input-suffix">Years</span>
            </div>
            {errors.years && <small className="error">{errors.years}</small>}
            <div className="field-hint"><span>1 month+</span><span>50 years</span></div>
          </div>

          <div className="form-actions">
            <button className="primary-button" type="submit"><Calculator size={17} /> Calculate EMI</button>
            <button className="reset-button" type="button" onClick={reset}><RotateCcw size={15} /> Reset</button>
          </div>
          <p className="disclaimer">This calculator provides an estimate. Actual loan terms may vary by lender.</p>
        </form>

        <section className="result-panel" aria-live="polite">
          <div className="result-top">
            <div>
              <span className="section-kicker light">YOUR ESTIMATE</span>
              <h2>Monthly repayment</h2>
            </div>
            <span className="result-icon"><TrendingUp size={21} /></span>
          </div>
          <div className="emi-block">
            <span className="emi-label">Your monthly EMI</span>
            <div className="emi-value">{result ? money(result.emi) : '—'}</div>
            <span className="emi-caption">for {result ? `${result.months} months` : 'your selected tenure'}</span>
          </div>

          <div className="result-divider" />
          <div className="summary-list">
            <div className="summary-row">
              <span className="summary-label"><span className="summary-dot principal-dot" /> Principal amount</span>
              <strong>{result ? money(result.principal) : '—'}</strong>
            </div>
            <div className="summary-row">
              <span className="summary-label"><span className="summary-dot interest-dot" /> Total interest</span>
              <strong>{result ? money(result.totalInterest) : '—'}</strong>
            </div>
            <div className="summary-row total-row">
              <span className="summary-label"><Wallet size={16} /> Total repayment</span>
              <strong>{result ? money(result.totalPayment) : '—'}</strong>
            </div>
          </div>

          <div className="breakdown">
            <div className="breakdown-heading"><span>Payment breakdown</span><span>100%</span></div>
            <div className="bar-track">
              <div className="bar-principal" style={{ width: `${result ? principalPercent : 0}%` }} />
              <div className="bar-interest" style={{ width: `${result ? interestPercent : 0}%` }} />
            </div>
            <div className="breakdown-legend">
              <span><i className="legend-principal" /> Principal <b>{result ? `${principalPercent.toFixed(1)}%` : '—'}</b></span>
              <span><i className="legend-interest" /> Interest <b>{result ? `${interestPercent.toFixed(1)}%` : '—'}</b></span>
            </div>
          </div>
          <div className="result-foot"><Clock3 size={15} /> Your EMI is calculated using the reducing balance method.</div>
        </section>
      </section>

      <footer className="footer">
        <span>© 2026 Finwise</span>
        <span>Simple calculations. Better planning.</span>
      </footer>
    </main>
  );
}

export default App;