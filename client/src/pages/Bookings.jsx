import { useState, useMemo, useCallback } from 'react';
import Badge from '../components/ui/Badge.jsx';
import EmptyState from '../components/ui/EmptyState.jsx';
import ConfirmModal from '../components/ui/ConfirmModal.jsx';
import { FormTextarea } from '../components/ui/FormField.jsx';
import { useConfirm } from '../hooks/useConfirm.js';
import { uid, pad, fmt, calcNights } from '../utils/helpers.js';

const DEFAULT_FORM = {
  guestId: '', roomId: '', checkIn: '', checkOut: '',
  adults: 1, children: 0, notes: '',
};

function BookingModal({ editId, form, setForm, guests, rooms, onSave, onClose }) {
  const set = (field) => (val) => setForm((p) => ({ ...p, [field]: val }));

  const availRooms = editId ? rooms : rooms.filter((r) => r.status === 'Available');

  const room    = rooms.find((r) => r.id === +form.roomId);
  const nights  = calcNights(form.checkIn, form.checkOut);
  const amount  = room && nights ? nights * room.price : 0;

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <h2 className="modal-title">{editId ? 'Edit' : 'New'} Booking</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        <div className="modal-body">
          {/* Guest + Room */}
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Guest *</label>
              <select className="form-select" value={form.guestId} onChange={(e) => set('guestId')(e.target.value)}>
                <option value="">Select guest…</option>
                {guests.map((g) => <option key={g.id} value={g.id}>{g.name}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Room *</label>
              <select className="form-select" value={form.roomId} onChange={(e) => set('roomId')(e.target.value)}>
                <option value="">Select room…</option>
                {availRooms.map((r) => (
                  <option key={r.id} value={r.id}>
                    Room {r.number} — {r.type} ({fmt(r.price)}/night)
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Dates */}
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Check-In *</label>
              <input className="form-input" type="date" value={form.checkIn} onChange={(e) => set('checkIn')(e.target.value)} />
            </div>
            <div className="form-group">
              <label className="form-label">Check-Out *</label>
              <input className="form-input" type="date" value={form.checkOut} onChange={(e) => set('checkOut')(e.target.value)} />
            </div>
          </div>

          {/* Adults + Children */}
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Adults</label>
              <input className="form-input" type="number" min="1" value={form.adults} onChange={(e) => set('adults')(e.target.value)} />
            </div>
            <div className="form-group">
              <label className="form-label">Children</label>
              <input className="form-input" type="number" min="0" value={form.children} onChange={(e) => set('children')(e.target.value)} />
            </div>
          </div>

          <div className="amount-preview">Total Amount: {fmt(amount)}</div>

          <FormTextarea
            label="Special Requests"
            value={form.notes}
            onChange={set('notes')}
            placeholder="Any special requests…"
          />
        </div>
        <div className="modal-footer">
          <button className="btn-secondary" onClick={onClose}>Cancel</button>
          <button className="btn-primary"   onClick={() => onSave(amount)}>Confirm Booking</button>
        </div>
      </div>
    </div>
  );
}

export default function Bookings({ bookings, setBookings, guests, rooms, setRooms, toast }) {
  const [filter, setFilter] = useState('');
  const [modal,  setModal]  = useState(false);
  const [form,   setForm]   = useState(DEFAULT_FORM);
  const [editId, setEditId] = useState(null);
  const { confirm, ask, close } = useConfirm();

  const filtered = useMemo(() => {
    if (!filter) return bookings;
    const f = filter.toLowerCase();
    return bookings.filter((b) => {
      const g = guests.find((g) => g.id === b.guestId);
      const r = rooms.find((r)  => r.id === b.roomId);
      return (
        (g?.name || '').toLowerCase().includes(f) ||
        (r?.number || '').includes(f) ||
        b.status.toLowerCase().includes(f)
      );
    });
  }, [bookings, guests, rooms, filter]);

  const openAdd  = () => { setEditId(null); setForm(DEFAULT_FORM); setModal(true); };
  const openEdit = (b) => {
    setEditId(b.id);
    setForm({ ...b, guestId: String(b.guestId), roomId: String(b.roomId) });
    setModal(true);
  };

  const save = (amount) => {
    if (!form.guestId || !form.roomId || !form.checkIn || !form.checkOut)
      return toast('Fill all required fields', 'error');
    if (new Date(form.checkOut) <= new Date(form.checkIn))
      return toast('Check-out must be after check-in', 'error');

    const bk = {
      ...form,
      id:       editId || uid(),
      guestId:  +form.guestId,
      roomId:   +form.roomId,
      adults:   +form.adults,
      children: +form.children,
      amount,
      status:   editId
        ? bookings.find((b) => b.id === editId)?.status || 'Confirmed'
        : 'Confirmed',
    };

    if (editId) {
      setBookings(bookings.map((b) => (b.id === editId ? bk : b)));
      toast('Booking updated', 'success');
    } else {
      setBookings([...bookings, bk]);
      setRooms(rooms.map((r) => (r.id === +form.roomId ? { ...r, status: 'Occupied' } : r)));
      toast('Booking confirmed!', 'success');
    }
    setModal(false);
  };

  const del = (id) =>
    ask('Cancel & delete this booking?', () => {
      const b = bookings.find((b) => b.id === id);
      if (b) setRooms(rooms.map((r) => (r.id === b.roomId && r.status === 'Occupied' ? { ...r, status: 'Available' } : r)));
      setBookings(bookings.filter((b) => b.id !== id));
      toast('Booking deleted', 'info');
    });

  return (
    <div className="section">
      <div className="section-header">
        <h1 className="section-title">Room Booking</h1>
        <button className="btn-primary" onClick={openAdd}>+ New Booking</button>
      </div>

      <div className="card">
        <div className="card-toolbar">
          <input
            className="filter-input"
            placeholder="Filter bookings…"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          />
        </div>

        {filtered.length ? (
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th><th>Guest</th><th>Room</th>
                <th>Check-In</th><th>Check-Out</th>
                <th>Amount</th><th>Status</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((b) => {
                const guest = guests.find((g) => g.id === b.guestId);
                const room  = rooms.find((r)  => r.id === b.roomId);
                return (
                  <tr key={b.id}>
                    <td><span className="mono">{pad(b.id, 'BK')}</span></td>
                    <td style={{ fontWeight: 500 }}>{guest?.name || '—'}</td>
                    <td>{room ? `Room ${room.number}` : '—'}</td>
                    <td style={{ color: 'var(--text-dim)' }}>{b.checkIn}</td>
                    <td style={{ color: 'var(--text-dim)' }}>{b.checkOut}</td>
                    <td><span className="gold-mono">{fmt(b.amount)}</span></td>
                    <td><Badge status={b.status} /></td>
                    <td>
                      <div className="action-btns">
                        <button className="btn-icon edit" onClick={() => openEdit(b)}>✏</button>
                        <button className="btn-icon del"  onClick={() => del(b.id)}>🗑</button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        ) : (
          <EmptyState label="bookings" />
        )}
      </div>

      {modal && (
        <BookingModal
          editId={editId}
          form={form}
          setForm={setForm}
          guests={guests}
          rooms={rooms}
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
