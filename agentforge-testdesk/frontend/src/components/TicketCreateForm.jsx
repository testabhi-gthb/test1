import { useState } from 'react';

export default function TicketCreateForm({ onCreate }) {
  const [form, setForm] = useState({
    customerName: '',
    subject: '',
    description: '',
    priority: 'medium',
  });
  const [message, setMessage] = useState('');

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage('');

    try {
      const result = await onCreate(form);
      if (result.ok) {
        setForm({ customerName: '', subject: '', description: '', priority: 'medium' });
        setMessage('Ticket created successfully.');
      } else {
        setMessage(result.error || 'Failed to create ticket.');
      }
    } catch {
      setMessage('Failed to create ticket.');
    }
  }

  return (
    <form className="ticket-create-form" onSubmit={handleSubmit}>
      <h3>Create Ticket</h3>

      <div className="form-row">
        <label>
          Customer Name
          <input
            name="customerName"
            value={form.customerName}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Priority
          <select name="priority" value={form.priority} onChange={handleChange}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </label>
      </div>

      <label>
        Subject
        <input name="subject" value={form.subject} onChange={handleChange} required />
      </label>

      <label>
        Description
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          rows={3}
          required
        />
      </label>

      <button type="submit">Create Ticket</button>
      {message && <p className="form-message">{message}</p>}
    </form>
  );
}
