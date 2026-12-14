import {useEffect, useState} from 'react';
import {formatDateVN} from '../utils/date.js';

export default function MyBookingsView() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [confirmTarget, setConfirmTarget] = useState(null);
  const [cancelling, setCancelling] = useState(false);
  const [cancelError, setCancelError] = useState('');

  const loadBookings = () => {
    setLoading(true);
    setError('');
    fetch('/api/bookings?owner=Nam')
      .then((res) => {
        if (!res.ok) throw new Error('Không thể tải lịch của tôi');
        return res.json();
      })
      .then((data) => {
        setBookings(data);
      })
      .catch((err) => {
        setError(err.message || 'Đã xảy ra lỗi khi tải lịch');
      })
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    loadBookings();
  }, []);

  const handleConfirmCancel = async () => {
    if (!confirmTarget) return;
    setCancelling(true);
    setCancelError('');
    try {
      const res = await fetch(`/api/bookings/${confirmTarget.id}/cancel`, {
        method: 'PATCH',
      });
      const result = await res.json();
      if (!res.ok) {
        setCancelError(result.error || 'Không thể hủy lịch');
        return;
      }
      setBookings((prev) =>
        prev.map((item) => (item.id === confirmTarget.id ? {...item, status: 'cancelled'} : item)),
      );
      setConfirmTarget(null);
    } catch {
      setCancelError('Không thể kết nối máy chủ để hủy lịch');
    } finally {
      setCancelling(false);
    }
  };

  return (
    <section>
      {error && <p className="feedback feedback-error">{error}</p>}
      {loading && <p className="empty-state">Đang tải lịch của bạn...</p>}

      {!loading && !error && bookings.length === 0 && (
        <p className="empty-state">Bạn chưa có lịch đặt phòng nào.</p>
      )}

      {!loading && !error && bookings.length > 0 && (
        <div className="card-grid">
          {bookings.map((booking) => {
            const isCancelled = booking.status === 'cancelled';
            return (
              <article key={booking.id} className="card">
                <div className="card-body">
                  <h2 className="card-title">{booking.title}</h2>
                  <p className="card-meta">{booking.roomName}</p>
                  <p className="card-meta">
                    {formatDateVN(booking.date)} · {booking.startTime}–{booking.endTime}
                  </p>
                  <div className="badge-row">
                    <span className={isCancelled ? 'badge badge-cancelled' : 'badge badge-booked'}>
                      {isCancelled ? 'Đã hủy' : 'Đã đặt'}
                    </span>
                  </div>
                </div>
                {!isCancelled && (
                  <div className="card-actions">
                    <button
                      type="button"
                      className="btn-outline"
                      onClick={() => {
                        setCancelError('');
                        setConfirmTarget(booking);
                      }}
                    >
                      Hủy lịch
                    </button>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}

      {confirmTarget && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="confirm-cancel-title">
          <div className="modal-card">
            <h2 id="confirm-cancel-title" className="modal-title">
              Xác nhận hủy lịch
            </h2>
            <p className="modal-message">
              Bạn có chắc chắn muốn hủy lịch &ldquo;{confirmTarget.title}&rdquo; tại{' '}
              {confirmTarget.roomName} ({formatDateVN(confirmTarget.date)} ·{' '}
              {confirmTarget.startTime}–{confirmTarget.endTime}) không?
            </p>
            {cancelError && <p className="feedback feedback-error">{cancelError}</p>}
            <div className="modal-actions">
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setConfirmTarget(null)}
                disabled={cancelling}
              >
                Quay lại
              </button>
              <button
                type="button"
                className="btn-primary"
                onClick={handleConfirmCancel}
                disabled={cancelling}
              >
                {cancelling ? 'Đang hủy...' : 'Xác nhận hủy'}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
