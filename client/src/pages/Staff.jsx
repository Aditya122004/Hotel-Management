import { useState, useMemo } from 'react';
import Badge from '../components/ui/Badge.jsx';
import EmptyState from '../components/ui/EmptyState.jsx';
import ConfirmModal from '../components/ui/ConfirmModal.jsx';
import { FormInput, FormSelect } from '../components/ui/FormField.jsx';
import { useConfirm } from '../hooks/useConfirm.js';
import { uid, pad } from '../utils/helpers.js';
import { STAFF_ROLES, STAFF_SHIFTS, STAFF_STATUSES } from '../data/seed.js';

const DEFAULT_FORM = {
  name: '', role: 'Receptionist', email: '',
  phone: '', shift: 'Morning', salary: '', status: 'Active',
};

function StaffModal({ editId, form, setForm, onSave, onClose }) {
  const set = (field) => (val) => setForm((p) => ({ ...p, [field]: val }));

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <h2 className="modal-title">{editId ? 'Edit' : 'Add'} Staff</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        <div className="modal-body">
          <div className="form-row">
            <FormInput  label="Full Name *" value={form.name}  onChange={set('name')}  placeholder="Jane Smith" />
            <FormSelect label="Role"        value={form.role}  onChange={set('role')}  options={STAFF_ROLES} />
          </div>
          <div className="form-row">
            <FormInput label="Email *" value={form.email} onChange={set('email')} type="email" placeholder="jane@hotel.com" />
            <FormInput label="Phone *" value={form.phone} onChange={set('phone')} placeholder="+91 9876543210" />
          </div>
          <div className="form-row">
            <FormSelect label="Shift"       value={form.shift}  onChange={set('shift')}  options={STAFF_SHIFTS} />
            <FormInput  label="Salary (₹)"  value={form.salary} onChange={set('salary')} type="number" placeholder="25000" />
          </div>
          <FormSelect label="Status" value={form.status} onChange={set('status')} options={STAFF_STATUSES} />
        </div>
        <div className="modal-footer">
          <button className="btn-secondary" onClick={onClose}>Cancel</button>
          <button className="btn-primary"   onClick={onSave}>Save Staff</button>
        </div>
      </div>
    </div>
  );
}

export default function Staff({ staff, setStaff, toast }) {
  const [nameFilter, setNameFilter] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [modal,      setModal]      = useState(false);
  const [form,       setForm]       = useState(DEFAULT_FORM);
  const [editId,     setEditId]     = useState(null);
  const { confirm, ask, close } = useConfirm();

  const filtered = useMemo(
    () =>
      staff.filter(
        (s) =>
          (!nameFilter ||
            s.name.toLowerCase().includes(nameFilter.toLowerCase()) ||
            s.email.toLowerCase().includes(nameFilter.toLowerCase())) &&
          (!roleFilter || s.role === roleFilter)
      ),
    [staff, nameFilter, roleFilter]
  );

  const openAdd  = () => { setEditId(null); setForm(DEFAULT_FORM); setModal(true); };
  const openEdit = (s) => { setEditId(s.id); setForm({ ...s }); setModal(true); };

  const save = () => {
    if (!form.name || !form.email || !form.phone) return toast('Fill required fields', 'error');
    const member = { ...form, id: editId || uid(), salary: +form.salary || 0 };
    if (editId) {
      setStaff(staff.map((s) => (s.id === editId ? member : s)));
      toast('Staff updated', 'success');
    } else {
      setStaff([...staff, member]);
      toast('Staff added', 'success');
    }
    setModal(false);
  };

  const del = (id) =>
    ask('Remove this staff member?', () => {
      setStaff(staff.filter((s) => s.id !== id));
      toast('Staff removed', 'info');
    });

  return (
    <div className="section">
      <div className="section-header">
        <h1 className="section-title">Staff Management</h1>
        <button className="btn-primary" onClick={openAdd}>+ Add Staff</button>
      </div>

      <div className="card">
        <div className="card-toolbar">
          <input
            className="filter-input"
            placeholder="Filter staff…"
            value={nameFilter}
            onChange={(e) => setNameFilter(e.target.value)}
          />
          <select
            className="filter-select"
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
          >
            <option value="">All Roles</option>
            {STAFF_ROLES.map((r) => <option key={r}>{r}</option>)}
          </select>
        </div>

        {filtered.length ? (
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th><th>Name</th><th>Role</th><th>Email</th>
                <th>Phone</th><th>Shift</th><th>Status</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((s) => (
                <tr key={s.id}>
                  <td><span className="mono">{pad(s.id, 'ST')}</span></td>
                  <td style={{ fontWeight: 500 }}>{s.name}</td>
                  <td><Badge status={s.role} /></td>
                  <td style={{ color: 'var(--text-dim)' }}>{s.email}</td>
                  <td>{s.phone}</td>
                  <td>{s.shift}</td>
                  <td><Badge status={s.status} /></td>
                  <td>
                    <div className="action-btns">
                      <button className="btn-icon edit" onClick={() => openEdit(s)}>✏</button>
                      <button className="btn-icon del"  onClick={() => del(s.id)}>🗑</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <EmptyState label="staff" />
        )}
      </div>

      {modal && (
        <StaffModal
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
