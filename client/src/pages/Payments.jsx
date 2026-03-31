import { useState, useMemo } from 'react';
import Badge from '../components/ui/Badge.jsx';
import EmptyState from '../components/ui/EmptyState.jsx';
import ConfirmModal from '../components/ui/ConfirmModal.jsx';
import { FormInput, FormSelect } from '../components/ui/FormField.jsx';
import { useConfirm } from '../hooks/useConfirm.js';
import { uid, pad, fmt } from '../utils/helpers.js';
import { PAY_METHODS, PAY_STATUSES } from '../data/seed.js';
import StatCard from '../components/ui/StatCard.jsx';

const DEFAULT_FORM = { bookingId: '', amount: '', method: 'Cash', status: 'Paid', txn: '' };

function PaymentModal({ editId, form, setForm, bookings, guests, onSave, onClose }) {
  const set = (field) => (val) => setForm((p) => ({ ...p, [field]: val }));

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <h2 className="modal-title">{editId ? 'Edit' : 'Record'} Payment</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        <div className="modal-body">
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Booking *</label>
              <select
                className="form-select"
                value={form.bookingId}
                onChange={(e) => set('bookingId')(e.target.value)}
              >
                <option value="">Select booking…</option>
                {bookings.map((b) => {
                  const g = guests.find((g) => g.id === b.guestId);
                  return (
                    <option key={b.id} value={b.id}>
                      {pad(b.id, 'BK')} — {g?.name || '?'} ({fmt(b.amount)})
                    </option>
                  );
                })}
              </select>
            </div>
            <FormInput
              label="Amount (₹) *"
              value={form.amount}
              onChange={set('amount')}
              type="number"
              placeholder="0"
            />
          </div>
          <div className="form-row">
            <FormSelect label="Payment Method" value={form.method} onChange={set('method')} options={PAY_METHODS} />
            <FormSelect label="Status"         value={form.status} onChange={set('status')} options={PAY_STATUSES} />
          </div>
          <FormInput label="Transaction ID" value={form.txn} onChange={set('txn')} placeholder="TXN123456789" />
        </div>
        <div className="modal-footer">
          <button className="btn-secondary" onClick={onClose}>Cancel</button>
          <button className="btn-primary"   onClick={onSave}>Save Payment</button>
        </div>
      </div>
    </div>
  );
}

export default function Payments({ payments, setPayments, bookings, guests, toast }) {
  const [filter, setFilter] = useState('');
  const [modal,  setModal]  = useState(false);
  const [form,   setForm]   = useState(DEFAULT_FORM);
  const [editId, setEditId] = useState(null);
  const { confirm, ask, close } = useConfirm();

  const paid    = payments.filter((p) => p.status === 'Paid').reduce((a, p) => a + p.amount, 0);
  const pending = payments.filter((p) => p.status === 'Pending').reduce((a, p) => a + p.amount, 0);
  const refund  = payments.filter((p) => p.status === 'Refunded').reduce((a, p) => a + p.amount, 0);

  const filtered = useMemo(() => {
    if (!filter) return payments;
    const f = filter.toLowerCase();
    return payments.filter((p) => {
      const b = bookings.find((b) => b.id === p.bookingId);
      const g = b ? guests.find((g) => g.id === b.guestId) : null;
      return (
        (g?.name || '').toLowerCase().includes(f) ||
        p.method.toLowerCase().includes(f) ||
        p.status.toLowerCase().includes(f) ||
        (p.txn || '').toLowerCase().includes(f)
      );
    });
  }, [payments, bookings, guests, filter]);

  const guestName = (pay) => {
    const b = bookings.find((b) => b.id === pay.bookingId);
    return b ? guests.find((g) => g.id === b.guestId)?.name || '—' : '—';
  };

  const openAdd  = () => { setEditId(null); setForm(DEFAULT_FORM); setModal(true); };
  const openEdit = (p) => { setEditId(p.id); setForm({ ...p, bookingId: String(p.bookingId) }); setModal(true); };

  const save = () => {
    if (!form.bookingId || !form.amount) return toast('Fill required fields', 'error');
    const pay = {
      ...form,
      id:        editId || uid(),
      bookingId: +form.bookingId,
      amount:    +form.amount,
      date:      new Date().toISOString().split('T')[0],
    };
    if (editId) {
      setPayments(payments.map((p) => (p.id === editId ? pay : p)));
      toast('Payment updated', 'success');
    } else {
      setPayments([...payments, pay]);
      toast('Payment recorded', 'success');
    }
    setModal(false);
  };

  const del = (id) =>
    ask('Delete this payment record?', () => {
      setPayments(payments.filter((p) => p.id !== id));
      toast('Payment deleted', 'info');
    });

  return (
    <div className="section">
      <div className="section-header">
        <h1 className="section-title">Payment Management</h1>
        <button className="btn-primary" onClick={openAdd}>+ Record Payment</button>
      </div>

      <div className="stats-grid cols3">
        <StatCard label="Paid"     value={fmt(paid)}    accent="#4caf8a" icon="✅" />
        <StatCard label="Pending"  value={fmt(pending)} accent="#d47a6e" icon="⚠️" />
        <StatCard label="Refunded" value={fmt(refund)}  accent="#c9a84c" icon="↩️" />
      </div>

      <div className="card">
        <div className="card-toolbar">
          <input
            className="filter-input"
            placeholder="Filter payments…"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          />
        </div>

        {filtered.length ? (
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th><th>Booking</th><th>Guest</th>
                <th>Amount</th><th>Method</th><th>Date</th>
                <th>Status</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <tr key={p.id}>
                  <td><span className="mono">{pad(p.id, 'PY')}</span></td>
                  <td><span className="mono">{pad(p.bookingId, 'BK')}</span></td>
                  <td style={{ fontWeight: 500 }}>{guestName(p)}</td>
                  <td><span className="gold-mono">{fmt(p.amount)}</span></td>
                  <td>{p.method}</td>
                  <td style={{ color: 'var(--text-dim)' }}>{p.date}</td>
                  <td><Badge status={p.status} /></td>
                  <td>
                    <div className="action-btns">
                      <button className="btn-icon edit" onClick={() => openEdit(p)}>✏</button>
                      <button className="btn-icon del"  onClick={() => del(p.id)}>🗑</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <EmptyState label="payments" />
        )}
      </div>

      {modal && (
        <PaymentModal
          editId={editId}
          form={form}
          setForm={setForm}
          bookings={bookings}
          guests={guests}
          onSave={save}
          onClose={() => setModal(false)}
        />
      )}

      {confirm && (
        <ConfirmModal msg={confirm.msg} onConfirm={confirm.cb} onClose={close} />
      )}
    </div>
  );
}
