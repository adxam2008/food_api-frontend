"use client";

import { useState } from "react";
import "./styles/contact.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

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
      // TODO: Real backend endpointga POST qilish (agar kerak bo‘lsa)
      // const response = await fetch("http://localhost:8000/api/contact/", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify(formData),
      // });

      // if (!response.ok) throw new Error("Xabar yuborilmadi");

      console.log("Form data:", formData);
      setSuccess(true);
      setError("");
      setFormData({
        name: "",
        email: "",
        phone: "",
        message: "",
      });
    } catch (err) {
      console.error("Xatolik:", err);
      setError("Xabar yuborishda xatolik yuz berdi");
    }
  };

  return (
    <div className="contact">
      {/* Hero Section */}
      <section className="contact-hero">
        <div className="container">
          <h1 className="contact-title">Biz bilan bog'laning</h1>
          <p className="contact-description">Savollaringiz bormi? Marhamat yozing!</p>
        </div>
      </section>

      {/* Main Contact Content */}
      <section className="contact-content">
        <div className="container">
          <div className="contact-grid">
            {/* Left - Contact Info */}
            <div className="contact-info">
              <h2>Aloqa ma'lumotlari</h2>
              <div className="contact-items">
                <div className="contact-item">
                  <div className="contact-icon">📍</div>
                  <div>
                    <h4>Manzil</h4>
                    <p>Toshkent, Chilonzor, Bunyodkor 1-uy</p>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-icon">📞</div>
                  <div>
                    <h4>Telefon</h4>
                    <p>+998 90 123 45 67</p>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-icon">📧</div>
                  <div>
                    <h4>Email</h4>
                    <p>info@bistrobliss.uz</p>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-icon">🕒</div>
                  <div>
                    <h4>Ish vaqti</h4>
                    <p>Har kuni: 09:00 - 23:00</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right - Contact Form */}
            <div className="contact-form-wrapper">
              <h2>Xabar yuborish</h2>

              {success && <p className="success-message">✅ Xabaringiz yuborildi!</p>}
              {error && <p className="error-message">❌ {error}</p>}

              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <input
                    type="text"
                    name="name"
                    placeholder="Ismingiz"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <input
                    type="email"
                    name="email"
                    placeholder="Email manzilingiz"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Telefon raqamingiz"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <textarea
                    name="message"
                    placeholder="Xabaringiz"
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>
                <button type="submit" className="btn-primary full-width">
                  Yuborish
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="map-section">
        <div className="container">
          <h2>Bizning joylashuvimiz</h2>
          <div className="map-placeholder">
            <p>🗺️ Xarita bu yerda ko‘rsatiladi</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
