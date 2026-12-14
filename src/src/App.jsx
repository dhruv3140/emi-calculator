import { useState } from 'react'
import { calculateEmi, validateInputs, formatRupees } from './emi.js'

const EMPTY_FORM = { principal: '', annualRate: '', months: '' }

const FIELDS = [
  { name: 'principal', label: 'Loan amount', suffix: '₹', placeholder: 'e.g. 500000' },
  { name: 'annualRate', label: 'Interest rate (per year)', suffix: '%', placeholder: 'e.g. 10.5' },
  { name: 'months', label: 'Tenure', suffix: 'months', placeholder: 'e.g. 60' },
]

export default function App() {
  const [form, setForm] = useState(EMPTY_FORM)
  const [touched, setTouched] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [result, setResult] = useState(null)

  function handleChange(event) {
    const { name, value } = event.target
    setForm((previous) => ({ ...previous, [name]: value }))
    setResult(null) // the old numbers no longer match the inputs
  }

  function handleBlur(event) {
    setTouched((previous) => ({ ...previous, [event.target.name]: true }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    setSubmitted(true)
    const { isValid, values, errors } = validateInputs(form)
    if (!isValid) {
      setResult(null)
      setTouched({ principal: true, annualRate: true, months: true })
      return
    }
    setResult(calculateEmi(values.amount, values.rate, values.months))
  }

  function handleReset() {
    setForm(EMPTY_FORM)
    setTouched({})
    setSubmitted(false)
    setResult(null)
  }

  const { errors } = validateInputs(form)
  const showError = (name) => (submitted || touched[name]) && errors[name]

  return (
    <main className="page">
      <section className="card">
        <h1>Loan EMI Calculator</h1>
        <p className="subtitle">
          Enter the loan amount, the yearly interest rate and the tenure to see the monthly EMI and
          the total interest you will pay.
        </p>

        <form onSubmit={handleSubmit} noValidate>
          {FIELDS.map((field) => {
            const error = showError(field.name)
            return (
              <div className="field" key={field.name}>
                <label htmlFor={field.name}>{field.label}</label>
                <div className={`input-row${error ? ' has-error' : ''}`}>
                  <input
                    id={field.name}
                    name={field.name}
                    type="text"
                    inputMode="decimal"
                    placeholder={field.placeholder}
                    value={form[field.name]}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? `${field.name}-error` : undefined}
                  />
                  <span className="suffix">{field.suffix}</span>
                </div>
                {error && (
                  <p className="error" id={`${field.name}-error`} role="alert">
                    {error}
                  </p>
                )}
              </div>
            )
          })}

          <div className="actions">
            <button type="submit">Calculate</button>
            <button type="button" className="secondary" onClick={handleReset}>
              Reset
            </button>
          </div>
        </form>

        {result && (
          <div className="result" aria-live="polite">
            <div className="result-item highlight">
              <span className="result-label">Monthly EMI</span>
              <span className="result-value">{formatRupees(result.emi)}</span>
            </div>
            <div className="result-item">
              <span className="result-label">Total interest</span>
              <span className="result-value">{formatRupees(result.totalInterest)}</span>
            </div>
            <div className="result-item">
              <span className="result-label">Total payment</span>
              <span className="result-value">{formatRupees(result.totalPayment)}</span>
            </div>
          </div>
        )}
      </section>
      <p className="footnote">Figures are rounded to the nearest rupee. EMI assumes a reducing-balance loan.</p>
    </main>
  )
}
