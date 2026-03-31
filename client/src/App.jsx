import { useState, useMemo } from 'react';

import Sidebar   from './components/layout/Sidebar.jsx';
import Topbar    from './components/layout/Topbar.jsx';
import Toast     from './components/ui/Toast.jsx';

import Dashboard from './pages/Dashboard.jsx';
import Guests    from './pages/Guests.jsx';
import Rooms     from './pages/Rooms.jsx';
import Bookings  from './pages/Bookings.jsx';
import Payments  from './pages/Payments.jsx';
import Staff     from './pages/Staff.jsx';

import { useToast }  from './hooks/useToast.js';
import { SEED, NAV } from './data/seed.js';

import './styles/global.css';

export default function App() {
  // ── Navigation ──
  const [section,  setSection]  = useState('dashboard');
  const [sideOpen, setSideOpen] = useState(false);
  const [search,   setSearch]   = useState('');

  // ── Data ──
  const [guests,   setGuests]   = useState(SEED.guests);
  const [rooms,    setRooms]    = useState(SEED.rooms);
  const [bookings, setBookings] = useState(SEED.bookings);
  const [payments, setPayments] = useState(SEED.payments);
  const [staff,    setStaff]    = useState(SEED.staff);

  // ── Toast ──
  const { toast, show: showToast } = useToast();

  // ── Handlers ──
  const navigate = (sec) => {
    setSection(sec);
    setSideOpen(false);
    setSearch('');
  };

  const currentLabel = NAV.find((n) => n.id === section)?.label || '';

  // ── Page router ──
  const page = useMemo(() => {
    const props = { toast: showToast };
    switch (section) {
      case 'dashboard':
        return <Dashboard rooms={rooms} guests={guests} bookings={bookings} payments={payments} />;
      case 'guests':
        return <Guests guests={guests} setGuests={setGuests} {...props} />;
      case 'rooms':
        return <Rooms rooms={rooms} setRooms={setRooms} {...props} />;
      case 'bookings':
        return (
          <Bookings
            bookings={bookings} setBookings={setBookings}
            guests={guests}
            rooms={rooms}       setRooms={setRooms}
            {...props}
          />
        );
      case 'payments':
        return (
          <Payments
            payments={payments} setPayments={setPayments}
            bookings={bookings}
            guests={guests}
            {...props}
          />
        );
      case 'staff':
        return <Staff staff={staff} setStaff={setStaff} {...props} />;
      default:
        return null;
    }
  }, [section, rooms, guests, bookings, payments, staff]);

  return (
    <div className="hms-layout">
      {/* Mobile overlay */}
      {sideOpen && (
        <div
          style={{ position: 'fixed', inset: 0, zIndex: 99, background: 'rgba(0,0,0,.5)' }}
          onClick={() => setSideOpen(false)}
        />
      )}

      <Sidebar
        section={section}
        onNavigate={navigate}
        isOpen={sideOpen}
      />

      <main className="main-content">
        <Topbar
          title={currentLabel}
          search={search}
          onSearch={setSearch}
          onMenuToggle={() => setSideOpen((p) => !p)}
        />

        {page}
      </main>

      <Toast toast={toast} />
    </div>
  );
}
