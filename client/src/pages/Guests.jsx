import { useState, useMemo } from 'react';
import Badge from '../components/ui/Badge.jsx';
import EmptyState from '../components/ui/EmptyState.jsx';
import ConfirmModal from '../components/ui/ConfirmModal.jsx';
import { FormInput, FormSelect, FormTextarea } from '../components/ui/FormField.jsx';
import { useConfirm } from '../hooks/useConfirm.js';
import { uid, pad } from '../utils/helpers.js';
import { ID_TYPES } from '../data/seed.js';

const DEFAULT_FORM = { name: '', email: '', phone: '', idType: 'Aadhaar', idNum: '', address: '' };

function GuestModal({ editId, form, setForm, onSave, onClose }) {
  const set = (field) => (val) => setForm((p) => ({ ...p, [field]: val }));

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <h2 className="modal-title">{editId ? 'Edit' : 'Add'} Guest</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        <div className="modal-body">
          <div className="form-row">
            <FormInput label="Full Name *"  value={form.name}  onChange={set('name')}  placeholder="John Doe" />
            <FormInput label="Email *"      value={form.email} onChange={set('email')} type="email" placeholder="john@example.com" />
          </div>
          <div className="form-row">
            <FormInput  label="Phone *"        value={form.phone}  onChange={set('phone')}  placeholder="+91 9876543210" />
            <FormSelect label="ID Proof Type"  value={form.idType} onChange={set('idType')} options={ID_TYPES} />
          </div>
          <FormInput label="ID Number" value={form.idNum} onChange={set('idNum')} placeholder="XXXX-XXXX-XXXX" />
          <FormTextarea label="Address" value={form.address} onChange={set('address')} placeholder="Full address…" />
        </div>
        <div className="modal-footer">
          <button className="btn-secondary" onClick={onClose}>Cancel</button>
          <button className="btn-primary"   onClick={onSave}>Save Guest</button>
        </div>
      </div>
    </div>
  );
}

export default function Guests({ guests, setGuests, toast }) {
  const [filter, setFilter] = useState('');
  const [modal,  setModal]  = useState(false);
  const [form,   setForm]   = useState(DEFAULT_FORM);
  const [editId, setEditId] = useState(null);
  const { confirm, ask, close } = useConfirm();

  const filtered = useMemo(() => {
    if (!filter) return guests;
    const f = filter.toLowerCase();
    return guests.filter((g) =>
      [g.name, g.email, g.phone].some((v) => v.toLowerCase().includes(f))
    );
  }, [guests, filter]);

  const openAdd  = () => { setEditId(null); setForm(DEFAULT_FORM); setModal(true); };
  const openEdit = (g) => { setEditId(g.id); setForm({ ...g }); setModal(true); };

  const save = () => {
    if (!form.name || !form.email || !form.phone) return toast('Fill required fields', 'error');
    const guest = { ...form, id: editId || uid() };
    if (editId) {
      setGuests(guests.map((g) => (g.id === editId ? guest : g)));
      toast('Guest updated', 'success');
    } else {
      setGuests([...guests, guest]);
      toast('Guest added', 'success');
    }
    setModal(false);
  };

  const del = (id) =>
    ask('Delete this guest record?', () => {
      setGuests(guests.filter((g) => g.id !== id));
      toast('Guest deleted', 'info');
    });

  return (
    <div className="section">
      <div className="section-header">
        <h1 className="section-title">Guest Management</h1>
        <button className="btn-primary" onClick={openAdd}>+ Add Guest</button>
      </div>

      <div className="card">
        <div className="card-toolbar">
          <input
            className="filter-input"
            placeholder="Filter guests…"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          />
        </div>

        {filtered.length ? (
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th><th>Name</th><th>Email</th>
                <th>Phone</th><th>ID Proof</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((g) => (
                <tr key={g.id}>
                  <td><span className="mono">{pad(g.id, 'G')}</span></td>
                  <td style={{ fontWeight: 500 }}>{g.name}</td>
                  <td style={{ color: 'var(--text-dim)' }}>{g.email}</td>
                  <td>{g.phone}</td>
                  <td><Badge status={g.idType} /></td>
                  <td>
                    <div className="action-btns">
                      <button className="btn-icon edit" onClick={() => openEdit(g)} title="Edit">✏</button>
                      <button className="btn-icon del"  onClick={() => del(g.id)}   title="Delete">🗑</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <EmptyState label="guests" />
        )}
      </div>

      {modal && (
        <GuestModal
          editId={editId}
          form={form}
          setForm={setForm}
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
