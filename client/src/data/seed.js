export const SEED = {
  rooms: [
    { id: 1, number: '101', type: 'Standard',     floor: 1, capacity: 2, price: 2500,  status: 'Available',   amenities: 'WiFi, AC, TV' },
    { id: 2, number: '102', type: 'Standard',     floor: 1, capacity: 2, price: 2500,  status: 'Occupied',    amenities: 'WiFi, AC, TV' },
    { id: 3, number: '201', type: 'Deluxe',       floor: 2, capacity: 2, price: 4500,  status: 'Available',   amenities: 'WiFi, AC, TV, Mini-bar' },
    { id: 4, number: '202', type: 'Deluxe',       floor: 2, capacity: 3, price: 5000,  status: 'Maintenance', amenities: 'WiFi, AC, TV, Mini-bar' },
    { id: 5, number: '301', type: 'Suite',        floor: 3, capacity: 4, price: 9000,  status: 'Available',   amenities: 'WiFi, AC, TV, Jacuzzi' },
    { id: 6, number: '401', type: 'Presidential', floor: 4, capacity: 6, price: 18000, status: 'Available',   amenities: 'WiFi, AC, TV, Jacuzzi, Bar' },
  ],
  guests: [
    { id: 1, name: 'Arjun Sharma',  email: 'arjun@example.com', phone: '+91 9811001100', idType: 'Aadhaar',  idNum: '1234-5678-9012', address: '12 MG Road, Bangalore' },
    { id: 2, name: 'Priya Mehta',   email: 'priya@example.com', phone: '+91 9822002200', idType: 'Passport', idNum: 'Z1234567',       address: '34 Linking Road, Mumbai' },
    { id: 3, name: 'Ravi Krishnan', email: 'ravi@example.com',  phone: '+91 9833003300', idType: 'PAN Card', idNum: 'ABCDE1234F',     address: '56 Anna Nagar, Chennai' },
  ],
  bookings: [
    { id: 1, guestId: 1, roomId: 2, checkIn: '2025-07-01', checkOut: '2025-07-04', adults: 2, children: 0, amount: 7500,  status: 'Checked-In',  notes: '' },
    { id: 2, guestId: 2, roomId: 3, checkIn: '2025-07-05', checkOut: '2025-07-08', adults: 2, children: 1, amount: 13500, status: 'Confirmed',   notes: 'Sea-view please' },
    { id: 3, guestId: 3, roomId: 5, checkIn: '2025-06-28', checkOut: '2025-07-02', adults: 3, children: 0, amount: 36000, status: 'Checked-Out', notes: '' },
  ],
  payments: [
    { id: 1, bookingId: 1, amount: 7500,  method: 'UPI',         txn: 'UPI20250701001', status: 'Paid',    date: '2025-07-01' },
    { id: 2, bookingId: 2, amount: 5000,  method: 'Credit Card', txn: 'CC20250705001',  status: 'Pending', date: '2025-07-05' },
    { id: 3, bookingId: 3, amount: 36000, method: 'Net Banking', txn: 'NB20250628001',  status: 'Paid',    date: '2025-06-28' },
  ],
  staff: [
    { id: 1, name: 'Sunita Rao',   role: 'Manager',      email: 'sunita@hotel.com',  phone: '+91 9900001111', shift: 'Morning',   salary: 65000, status: 'Active' },
    { id: 2, name: 'Mohan Das',    role: 'Receptionist', email: 'mohan@hotel.com',   phone: '+91 9900002222', shift: 'Morning',   salary: 28000, status: 'Active' },
    { id: 3, name: 'Lakshmi Nair', role: 'Housekeeping', email: 'lakshmi@hotel.com', phone: '+91 9900003333', shift: 'Afternoon', salary: 22000, status: 'Active' },
    { id: 4, name: 'Imran Khan',   role: 'Security',     email: 'imran@hotel.com',   phone: '+91 9900004444', shift: 'Night',     salary: 25000, status: 'Active' },
    { id: 5, name: 'Deepa Pillai', role: 'Chef',         email: 'deepa@hotel.com',   phone: '+91 9900005555', shift: 'Morning',   salary: 40000, status: 'On Leave' },
  ],
};

export const NAV = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'guests',    label: 'Guests' },
  { id: 'rooms',     label: 'Rooms' },
  { id: 'bookings',  label: 'Bookings' },
  { id: 'payments',  label: 'Payments' },
  { id: 'staff',     label: 'Staff' },
];

export const ROOM_TYPES   = ['Standard', 'Deluxe', 'Suite', 'Presidential'];
export const ROOM_STATUSES= ['Available', 'Occupied', 'Maintenance'];
export const ID_TYPES     = ['Aadhaar', 'Passport', 'PAN Card', 'Driver License'];
export const PAY_METHODS  = ['Cash', 'Credit Card', 'Debit Card', 'UPI', 'Net Banking'];
export const PAY_STATUSES = ['Paid', 'Pending', 'Refunded'];
export const STAFF_ROLES  = ['Receptionist', 'Housekeeping', 'Maintenance', 'Security', 'Manager', 'Chef'];
export const STAFF_SHIFTS = ['Morning', 'Afternoon', 'Night'];
export const STAFF_STATUSES = ['Active', 'On Leave', 'Inactive'];
export const BOOKING_STATUSES = ['Confirmed', 'Checked-In', 'Checked-Out', 'Cancelled'];
