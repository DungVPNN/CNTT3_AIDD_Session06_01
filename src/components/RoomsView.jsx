import {useEffect, useState} from 'react';
import {formatDateVN} from '../utils/date.js';

export default function RoomsView({onBookRoom}) {
  const [selectedDate, setSelectedDate] = useState('2026-12-14');
  const [rooms, setRooms] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError('');

    Promise.all([
      fetch('/api/rooms').then((res) => {
        if (!res.ok) throw new Error('Không thể tải danh sách phòng');
        return res.json();
      }),
      fetch(`/api/bookings?date=${encodeURIComponent(selectedDate)}`).then((res) => {
        if (!res.ok) throw new Error('Không thể tải lịch đặt phòng');
        return res.json();
      }),
    ])
      .then(([roomsData, bookingsData]) => {
        if (cancelled) return;
        setRooms(roomsData);
        setBookings(bookingsData.filter((b) => b.status !== 'cancelled'));
      })
      .catch((err) => {
        if (!cancelled) setError(err.message || 'Đã xảy ra lỗi khi tải dữ liệu');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [selectedDate]);

  return (
    <section>
      <div className="filter-bar">
        <label className="date-filter" htmlFor="rooms-date-filter">
          <span>Ngày: {formatDateVN(selectedDate)}</span>
          <input
            id="rooms-date-filter"
            type="date"
            value={selectedDate}
            onChange={(event) => setSelectedDate(event.target.value)}
          />
        </label>
      </div>

      {error && <p className="feedback feedback-error">{error}</p>}
      {loading && <p className="empty-state">Đang tải danh sách phòng...</p>}

      {!loading && !error && (
        <div className="card-grid">
          {rooms.map((room) => {
            const roomSlots = bookings.filter((b) => b.roomId === room.id);
            return (
              <article key={room.id} className="card">
                <div className="card-body">
                  <h2 className="card-title">{room.name}</h2>
                  <p className="card-meta">Sức chứa: {room.capacity} người</p>
                  {roomSlots.length === 0 ? (
                    <p className="card-slots-empty">Còn trống cả ngày</p>
                  ) : (
                    <ul className="slot-list">
                      {roomSlots.map((slot) => (
                        <li key={slot.id} className="slot-item">
                          {slot.startTime}–{slot.endTime} đã đặt
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                <div className="card-actions">
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => onBookRoom(String(room.id), selectedDate)}
                  >
                    Đặt phòng này
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
