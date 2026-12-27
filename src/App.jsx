import { useCallback, useEffect, useState } from 'react'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080'

function App() {
  const [payments, setPayments] = useState([])
  const [amount, setAmount] = useState('499.00')
  const [currency, setCurrency] = useState('INR')
  const [description, setDescription] = useState('Demo order payment')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  const loadPayments = useCallback(async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/payments`)
      if (!response.ok) throw new Error(`API returned ${response.status}`)
      setPayments(await response.json())
      setError('')
    } catch (err) {
      setError(`Could not load payments. Is the backend running? ${err.message}`)
    }
  }, [])

  useEffect(() => {
    loadPayments()
  }, [loadPayments])

  async function handleSubmit(event) {
    event.preventDefault()
    setLoading(true)
    setError('')
    setMessage('')

    try {
      const response = await fetch(`${API_BASE_URL}/api/payments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: Number(amount),
          currency,
          description,
        }),
      })

      const result = await response.json()
      if (!response.ok) {
        throw new Error(result.message || 'Unable to create payment')
      }

      setMessage(`Demo payment created: ${result.id}`)
      await loadPayments()
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="page">
      <header className="header">
        <div>
          <p className="eyebrow">DEVOPS PRACTICE APPLICATION</p>
          <h1>Payment Service</h1>
          <p className="subtitle">A simple React frontend connected to a Spring Boot REST API.</p>
        </div>
        <span className="environment">LOCAL DEMO</span>
      </header>

      <section className="panel">
        <h2>Create a payment</h2>
        <p className="muted">This form creates a simulated payment. No money is charged.</p>
        <form onSubmit={handleSubmit}>
          <label>
            Amount
            <input
              type="number"
              min="0.01"
              step="0.01"
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
              required
            />
          </label>
          <label>
            Currency
            <select value={currency} onChange={(event) => setCurrency(event.target.value)}>
              <option value="INR">INR</option>
              <option value="USD">USD</option>
              <option value="EUR">EUR</option>
            </select>
          </label>
          <label className="full">
            Description
            <input
              value={description}
              maxLength="120"
              onChange={(event) => setDescription(event.target.value)}
              required
            />
          </label>
          <button disabled={loading}>{loading ? 'Submitting…' : 'Create demo payment'}</button>
        </form>
        {message && <p className="success" role="status">{message}</p>}
        {error && <p className="error" role="alert">{error}</p>}
      </section>

      <section className="panel">
        <div className="section-heading">
          <div>
            <h2>Recent payments</h2>
            <p className="muted">Loaded from the Spring Boot backend.</p>
          </div>
          <button className="secondary" onClick={loadPayments}>Refresh</button>
        </div>

        {payments.length === 0 ? (
          <p className="empty">No payments yet. Create a demo payment above.</p>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Payment ID</th>
                  <th>Description</th>
                  <th>Amount</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {payments.map((payment) => (
                  <tr key={payment.id}>
                    <td className="id">{payment.id.slice(0, 8)}…</td>
                    <td>{payment.description}</td>
                    <td>{payment.currency} {Number(payment.amount).toFixed(2)}</td>
                    <td><span className="status">{payment.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
      <footer>Frontend: React + Vite · Backend: Java + Spring Boot</footer>
    </main>
  )
}

export default App
