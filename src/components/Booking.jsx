"use client";

import { useState } from "react";
import "./Style/booking.css";

const Booking = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    guests: "",
    date: "",
  });

  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:8000/api/book-table/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        throw new Error("Yuborishda xatolik yuz berdi");
      }

      await res.json();
      setSuccess(true);
      setError(null);

      setFormData({
        name: "",
        phone: "",
        guests: "",
        date: "",
      });
    } catch (err) {
      console.error("Xatolik:", err);
      setError(err.message || "Server xatosi yuz berdi");
    }
  };

  return (
    <div className="booking-form">
      <h2 className="form-title">Stol bron qilish</h2>

      {success && <p className="success-message">✅ Buyurtma muvaffaqiyatli yuborildi!</p>}
      {error && <p className="error-message">❌ {error}</p>}

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Ismingiz"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <input
          type="tel"
          name="phone"
          placeholder="Telefon raqam"
          value={formData.phone}
          onChange={handleChange}
          pattern="^\+998[0-9]{9}$"
          title="Telefon raqamni +998 bilan kiriting"
          required
        />
        <input
          type="number"
          name="guests"
          placeholder="Mehmonlar soni"
          value={formData.guests}
          onChange={handleChange}
          min="1"
          required
        />
        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          required
        />
        <button type="submit" className="btn-submit">Bron qilish</button>
      </form>
    </div>
  );
};

export default Booking;
