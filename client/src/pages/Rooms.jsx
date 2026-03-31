import { useState, useMemo } from 'react';
import Badge from '../components/ui/Badge.jsx';
import EmptyState from '../components/ui/EmptyState.jsx';
import ConfirmModal from '../components/ui/ConfirmModal.jsx';
import { FormInput, FormSelect } from '../components/ui/FormField.jsx';
import { useConfirm } from '../hooks/useConfirm.js';
import { uid, fmt } from '../utils/helpers.js';
import { ROOM_TYPES, ROOM_STATUSES } from '../data/seed.js';

const DEFAULT_FORM = {
  number: '', type: 'Standard', floor: 1,
  capacity: 2, price: '', status: 'Available', amenities: '',
};

const CHIPS = ['all', 'Available', 'Occupied', 'Maintenance'];

function RoomCard({ room, onEdit, onDelete }) {
  return (
    <div className="room-card" data-status={room.status}>
      <div className="room-num">{room.number}</div>
      <div className="room-type">{room.type} · Floor {room.floor}</div>
      <div className="room-price">{fmt(room.price)}/night</div>
      <Badge status={room.status} />
      <div className="room-foot">
        <span className="room-amen" title={room.amenities}>{room.amenities}</span>
        <div className="action-btns">
          <button className="btn-icon edit" onClick={() => onEdit(room)}>✏</button>
          <button className="btn-icon del"  onClick={() => onDelete(room.id)}>🗑</button>
        </div>
      </div>
    </div>
  );
}

function RoomModal({ editId, form, setForm, onSave, onClose }) {
  const set = (field) => (val) => setForm((p) => ({ ...p, [field]: val }));

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <h2 className="modal-title">{editId ? 'Edit' : 'Add'} Room</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        <div className="modal-body">
          <div className="form-row">
            <FormInput  label="Room Number *"    value={form.number}   onChange={set('number')}   placeholder="101" />
            <FormSelect label="Type"             value={form.type}     onChange={set('type')}     options={ROOM_TYPES} />
          </div>
          <div className="form-row">
            <FormInput  label="Floor"     value={form.floor}    onChange={set('floor')}    type="number" placeholder="1" />
            <FormInput  label="Capacity"  value={form.capacity} onChange={set('capacity')} type="number" placeholder="2" />
          </div>
          <div className="form-row">
            <FormInput  label="Price / Night (₹) *" value={form.price}   onChange={set('price')}   type="number" placeholder="3000" />
            <FormSelect label="Status"              value={form.status} onChange={set('status')} options={ROOM_STATUSES} />
          </div>
          <FormInput label="Amenities" value={form.amenities} onChange={set('amenities')} placeholder="WiFi, AC, TV…" />
        </div>
        <div className="modal-footer">
          <button className="btn-secondary" onClick={onClose}>Cancel</button>
          <button className="btn-primary"   onClick={onSave}>Save Room</button>
        </div>
      </div>
    </div>
  );
}

export default function Rooms({ rooms, setRooms, toast }) {
  const [chip,   setChip]   = useState('all');
  const [modal,  setModal]  = useState(false);
  const [form,   setForm]   = useState(DEFAULT_FORM);
  const [editId, setEditId] = useState(null);
  const { confirm, ask, close } = useConfirm();

  const filtered = useMemo(
    () => (chip === 'all' ? rooms : rooms.filter((r) => r.status === chip)),
    [rooms, chip]
  );

  const openAdd  = () => { setEditId(null); setForm(DEFAULT_FORM); setModal(true); };
  const openEdit = (r) => { setEditId(r.id); setForm({ ...r }); setModal(true); };

  const save = () => {
    if (!form.number || !form.price) return toast('Fill required fields', 'error');
    const room = { ...form, id: editId || uid(), floor: +form.floor || 1, capacity: +form.capacity || 2, price: +form.price };
    if (editId) {
      setRooms(rooms.map((r) => (r.id === editId ? room : r)));
      toast('Room updated', 'success');
    } else {
      setRooms([...rooms, room]);
      toast('Room added', 'success');
    }
    setModal(false);
  };

  const del = (id) =>
    ask('Delete this room?', () => {
      setRooms(rooms.filter((r) => r.id !== id));
      toast('Room deleted', 'info');
    });

  return (
    <div className="section">
      <div className="section-header">
        <h1 className="section-title">Room Management</h1>
        <button className="btn-primary" onClick={openAdd}>+ Add Room</button>
      </div>

      <div className="rooms-filter-bar">
        {CHIPS.map((c) => (
          <button
            key={c}
            className={`filter-chip${chip === c ? ' active' : ''}`}
            onClick={() => setChip(c)}
          >
            {c === 'all' ? 'All' : c}
          </button>
        ))}
      </div>

      {filtered.length ? (
        <div className="rooms-grid">
          {filtered.map((r) => (
            <RoomCard key={r.id} room={r} onEdit={openEdit} onDelete={del} />
          ))}
        </div>
      ) : (
        <EmptyState label="rooms" />
      )}

      {modal && (
        <RoomModal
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
