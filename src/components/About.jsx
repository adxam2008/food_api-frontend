import "./Style/About.css";

const About = () => {
  const stats = [
    { number: "8+", label: "Yillik tajriba" },
    { number: "15", label: "Professional oshpaz" },
    { number: "1000+", label: "Mamnun mijozlar" },
    { number: "100%", label: "Halol mahsulotlar" },
  ];

  const testimonials = [
    {
      name: "Aziz Karimov",
      location: "Toshkent",
      text: "Eng yaxshi restoran! Taomlar juda mazali va xizmat a'lo darajada.",
      avatar: "/placeholder.svg?height=60&width=60",
    },
    {
      name: "Malika Tosheva",
      location: "Samarqand",
      text: "O'zbek oshi juda mazali edi. Albatta yana kelaman!",
      avatar: "/placeholder.svg?height=60&width=60",
    },
    {
      name: "Bobur Aliyev",
      location: "Buxoro",
      text: "Professional xizmat va ajoyib muhit. Tavsiya qilaman!",
      avatar: "/placeholder.svg?height=60&width=60",
    },
  ];

  return (
    <div className="about">

      {/* === Hero === */}
      <section className="about-hero">
        <div className="container about-hero-content">
          <div className="about-text">
            <h1>Bizning hikoyamiz</h1>
            <p>
              2015 yildan beri biz mijozlarimizga eng sifatli va mazali taomlarni taklif etib kelmoqdamiz.
              Maqsadimiz – har bir mijozni xursand qilish va unutilmas ta’m tajribasini yaratish.
            </p>
            <p>
              Oshpazlarimiz an’anaviy o‘zbek taomlarini zamonaviy uslubda pishiradi. Har bir taom sevgi bilan tayyorlanadi.
            </p>
          </div>
          <div className="about-image">
            <img src="/placeholder.svg?height=500&width=600" alt="Restoran" />
            <div className="about-card">
              <h4>Bizning oshpazlarimiz</h4>
              <p>Har kuni yangi va mazali taomlar tayyorlaydi</p>
            </div>
          </div>
        </div>
      </section>

      {/* === Statistikalar === */}
      <section className="stats">
        <div className="container stats-grid">
          {stats.map((stat, i) => (
            <div key={i} className="stat-card">
              <span className="stat-number">{stat.number}</span>
              <span className="stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* === Missiya === */}
      <section className="mission">
        <div className="container mission-content">
          <div className="mission-image">
            <img src="/placeholder.svg?height=400&width=500" alt="Oshxona" />
          </div>
          <div className="mission-text">
            <h2>Bizning missiyamiz</h2>
            <p>
              Har bir mijozga eng yaxshi xizmat ko‘rsatish va sifatli taomlar taklif qilish bizning maqsadimiz.
              Jamoamiz har doim mijoz ehtiyojlarini ustun qo‘yadi.
            </p>
            <div className="mission-features">
              <div className="mission-feature">✅ Sifatli mahsulotlar</div>
              <div className="mission-feature">✅ Professional xizmat</div>
              <div className="mission-feature">✅ Qulay narxlar</div>
            </div>
          </div>
        </div>
      </section>

      {/* === Fikrlar === */}
      <section className="testimonials">
        <div className="container">
          <h2 className="section-title">Mijozlarimiz fikri</h2>
          <p className="section-description">Biz haqimizda ular nima deydi?</p>
          <div className="testimonials-grid">
            {testimonials.map((t, i) => (
              <div key={i} className="testimonial-card">
                <p>"{t.text}"</p>
                <div className="testimonial-author">
                  <img src={t.avatar} alt={t.name} />
                  <div>
                    <strong>{t.name}</strong>
                    <span>{t.location}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
