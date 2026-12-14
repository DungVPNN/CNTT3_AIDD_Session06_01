import {useState} from 'react';
import BookingForm from './BookingForm.jsx';
import RoomsView from './components/RoomsView.jsx';
import MyBookingsView from './components/MyBookingsView.jsx';

const TABS = [
  {id: 'book', label: 'Đặt phòng'},
  {id: 'rooms', label: 'Phòng họp'},
  {id: 'my-bookings', label: 'Lịch của tôi'},
];

export default function App() {
  const [activeTab, setActiveTab] = useState('book');
  const [prefill, setPrefill] = useState(null);

  const handleBookRoom = (roomId, date) => {
    setPrefill({roomId, date});
    setActiveTab('book');
  };

  const currentTab = TABS.find((tab) => tab.id === activeTab) || TABS[0];

  return (
    <div className="app-shell">
      <header className="navbar">
        <div className="navbar-inner">
          <span className="brand">Đặt phòng họp</span>
          <nav className="nav-links" aria-label="Điều hướng chính">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={activeTab === tab.id ? 'nav-link active' : 'nav-link'}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="container">
        <h1 className="page-title">{currentTab.label}</h1>
        {activeTab === 'book' && <BookingForm prefill={prefill} />}
        {activeTab === 'rooms' && <RoomsView onBookRoom={handleBookRoom} />}
        {activeTab === 'my-bookings' && <MyBookingsView />}
      </main>
    </div>
  );
}
