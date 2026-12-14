import {useEffect, useState} from 'react';
import {formatDateVN} from './utils/date.js';

const empty = {roomId: '1', owner: 'Nam', title: '', date: '2026-12-16', startTime: '09:00', endTime: '10:00'};

export default function BookingForm({prefill}) {
  const [rooms, setRooms] = useState([]);
  const [form, setForm] = useState(() => ({
    ...empty,
    ...(prefill?.roomId ? {roomId: prefill.roomId} : {}),
    ...(prefill?.date ? {date: prefill.date} : {}),
  }));
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    fetch('/api/rooms').then((response) => response.json()).then(setRooms);
  }, []);

  useEffect(() => {
    if (!prefill) return;
    setForm((prev) => ({
      ...prev,
      ...(prefill.roomId ? {roomId: prefill.roomId} : {}),
      ...(prefill.date ? {date: prefill.date} : {}),
    }));
    setMessage('');
    setIsError(false);
  }, [prefill]);

  const field = (name) => ({value: form[name], onChange: (event) => setForm({...form, [name]: event.target.value})});

  const submit = async (event) => {
    event.preventDefault();
    setMessage('');
    setIsError(false);
    const response = await fetch('/api/bookings', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify(form),
    });
    const result = await response.json();
    if (response.ok) {
      setMessage('Đã đặt phòng');
      setIsError(false);
      setForm((prev) => ({...prev, title: ''}));
    } else {
      setMessage(result.error || 'Không thể đặt phòng');
      setIsError(true);
    }
  };

  return (
    <form className="booking-form card" onSubmit={submit}>
      <label className="form-field">
        <span>Phòng</span>
        <select {...field('roomId')}>
          {rooms.map((room) => (
            <option key={room.id} value={room.id}>
              {room.name} (Sức chứa: {room.capacity} người)
            </option>
          ))}
        </select>
      </label>
      <label className="form-field">
        <span>Nội dung</span>
        <input placeholder="Nhập tiêu đề cuộc họp" {...field('title')} />
      </label>
      <label className="form-field">
        <span>Ngày ({formatDateVN(form.date)})</span>
        <input type="date" {...field('date')} />
      </label>
      <div className="form-row">
        <label className="form-field">
          <span>Từ</span>
          <input type="time" {...field('startTime')} />
        </label>
        <label className="form-field">
          <span>Đến</span>
          <input type="time" {...field('endTime')} />
        </label>
      </div>
      <div className="form-actions">
        <button type="submit" className="btn-primary">
          Đặt phòng
        </button>
      </div>
      {message && (
        <p className={isError ? 'feedback feedback-error' : 'feedback feedback-success'}>{message}</p>
      )}
    </form>
  );
}
