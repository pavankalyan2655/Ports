import { useState } from 'react'
import toast from 'react-hot-toast'

async function postContact(data: { name: string; email: string; message: string }) {
  const res = await fetch('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  const json = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(json?.message || 'Failed to send message')
  return json
}

export function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [loading, setLoading] = useState(false)

  function update<K extends keyof typeof form>(key: K, value: string) {
    setForm((f) => ({ ...f, [key]: value }))
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    if (!form.name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) || !form.message) {
      toast.error('Please provide a valid name, email, and message.')
      return
    }
    setLoading(true)
    try {
      await postContact(form)
      toast.success('Message sent successfully!')
      setForm({ name: '', email: '', message: '' })
    } catch (err: any) {
      toast.error(err?.message || 'Failed to send message')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="contact">
      <header className="container">
        <h2>Contact</h2>
        <p>Send me a message — I’ll get back soon.</p>
      </header>
      <div className="container">
        <form onSubmit={submit} className="card" style={{ padding: 18, borderRadius: 14, display: 'grid', gap: 12, maxWidth: 720 }}>
          <label>
            <div style={{ marginBottom: 6 }}>Name</div>
            <input value={form.name} onChange={(e) => update('name', e.target.value)} placeholder="Your name" required style={inputStyle} />
          </label>
          <label>
            <div style={{ marginBottom: 6 }}>Email</div>
            <input value={form.email} onChange={(e) => update('email', e.target.value)} placeholder="you@example.com" type="email" required style={inputStyle} />
          </label>
          <label>
            <div style={{ marginBottom: 6 }}>Message</div>
            <textarea value={form.message} onChange={(e) => update('message', e.target.value)} placeholder="How can I help?" required rows={5} style={{ ...inputStyle, resize: 'vertical' }} />
          </label>
          <div>
            <button className="btn primary" disabled={loading}>{loading ? 'Sending…' : 'Submit'}</button>
          </div>
        </form>
      </div>
    </section>
  )
}

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '12px 14px',
  borderRadius: 12,
  border: '1px solid color-mix(in srgb, var(--text) 14%, transparent)',
  background: 'var(--card)'
}
