import { useState } from "react";
import { motion } from "framer-motion";
import {
  Menu,
  X,
  ArrowUpRight,
  Star,
  Wifi,
  Waves,
  Utensils,
  Dumbbell,
  CalendarDays,
  Users,
  ChevronDown,
  MapPin,
  Phone,
  Mail,
  Check,
  Sparkles,
} from "lucide-react";
import "./App.css";

const rooms = [
  {
    name: "Deluxe Room",
    price: "₹8,500",
    detail: "A refined space designed for effortless comfort.",
    image:
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1000&q=85",
    features: ["King Bed", "City View", "2 Guests"],
  },
  {
    name: "Premier Suite",
    price: "₹14,500",
    detail: "More room to unwind, with a private lounge.",
    image:
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1000&q=85",
    features: ["King Bed", "Lounge", "3 Guests"],
  },
  {
    name: "Royal Penthouse",
    price: "₹24,000",
    detail: "An exceptional stay with breathtaking views.",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85",
    features: ["Private Terrace", "Luxury Bath", "4 Guests"],
  },
];

const amenities = [
  { icon: Waves, title: "Infinity Pool", text: "A peaceful escape above the city." },
  { icon: Utensils, title: "Fine Dining", text: "Seasonal menus and inspired cuisine." },
  { icon: Dumbbell, title: "Wellness & Spa", text: "Restore your balance, your way." },
  { icon: Wifi, title: "Personal Comfort", text: "Thoughtful essentials throughout your stay." },
];

const gallery = [
  "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1000&q=85",
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState(0);
  const [booking, setBooking] = useState({
    checkin: "",
    checkout: "",
    guests: "2 Guests",
  });
  const [submitted, setSubmitted] = useState(false);

  const updateBooking = (e) => {
    setBooking({ ...booking, [e.target.name]: e.target.value });
  };

  const handleBooking = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const faqs = [
    {
      q: "What time is check-in and check-out?",
      a: "Check-in begins at 2:00 PM and check-out is by 11:00 AM. Early check-in may be requested, subject to availability.",
    },
    {
      q: "Does the hotel offer airport transfers?",
      a: "Airport transfers can be arranged on request. Please contact our concierge with your travel details.",
    },
    {
      q: "Can I request a special occasion setup?",
      a: "Absolutely. Our team can help arrange thoughtful details for birthdays, anniversaries, and special celebrations.",
    },
  ];

  return (
    <div className="hotel-site">
      <div className="topbar">
        <span>AN EXCEPTIONAL STAY, EVERY TIME</span>
        <div className="topbar-right">
          <MapPin size={13} />
          <span>Mumbai, India</span>
        </div>
      </div>

      <header className="navbar">
        <a className="brand" href="#home">
          <span className="brand-mark">A</span>
          <span>
            <strong>AURELIA</strong>
            <small>GRAND HOTEL</small>
          </span>
        </a>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          <a href="#rooms" onClick={() => setMenuOpen(false)}>Stay</a>
          <a href="#experience" onClick={() => setMenuOpen(false)}>Experience</a>
          <a href="#gallery" onClick={() => setMenuOpen(false)}>Gallery</a>
          <a href="#reviews" onClick={() => setMenuOpen(false)}>Our Guests</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
          <a className="nav-book" href="#booking" onClick={() => setMenuOpen(false)}>
            Reserve Your Stay <ArrowUpRight size={15} />
          </a>
        </nav>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-image" />
          <div className="hero-overlay" />
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
          >
            <span className="eyebrow hero-eyebrow">
              <Sparkles size={14} /> A WORLD OF QUIET LUXURY
            </span>
            <h1>
              Stay somewhere
              <br />
              <em>extraordinary.</em>
            </h1>
            <p>
              Where timeless elegance meets thoughtful hospitality.
              Your next unforgettable escape begins here.
            </p>
            <div className="hero-actions">
              <a className="button button-gold" href="#rooms">
                Discover Our Rooms <ArrowUpRight size={17} />
              </a>
              <a className="text-link" href="#experience">
                Explore the experience
              </a>
            </div>
          </motion.div>

          <div className="hero-caption">
            <span>01 / 04</span>
            <span>THE ART OF A BEAUTIFUL STAY</span>
          </div>
        </section>

        <section className="booking-bar" id="booking">
          <div className="booking-heading">
            <span className="eyebrow">PLAN YOUR ESCAPE</span>
            <h3>Reserve your stay</h3>
          </div>

          <form className="booking-form" onSubmit={handleBooking}>
            <label>
              <CalendarDays size={18} />
              <span>
                <small>Check-in</small>
                <input
                  type="date"
                  name="checkin"
                  value={booking.checkin}
                  onChange={updateBooking}
                  required
                />
              </span>
            </label>

            <label>
              <CalendarDays size={18} />
              <span>
                <small>Check-out</small>
                <input
                  type="date"
                  name="checkout"
                  value={booking.checkout}
                  onChange={updateBooking}
                  min={booking.checkin}
                  required
                />
              </span>
            </label>

            <label>
              <Users size={18} />
              <span>
                <small>Guests</small>
                <select name="guests" value={booking.guests} onChange={updateBooking}>
                  <option>1 Guest</option>
                  <option>2 Guests</option>
                  <option>3 Guests</option>
                  <option>4 Guests</option>
                </select>
              </span>
            </label>

            <button className="button button-dark" type="submit">
              Check Availability <ArrowUpRight size={16} />
            </button>
          </form>

          {submitted && (
            <p className="booking-message">
              <Check size={16} /> Enquiry preview ready! This demo isn't connected to a live booking service.
            </p>
          )}
        </section>

        <section className="intro section-pad" id="experience">
          <div className="intro-image-wrap">
            <img
              src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85"
              alt="Elegant hotel interior"
            />
            <div className="image-note">
              <span>THE AURELIA EXPERIENCE</span>
              <strong>Luxury, thoughtfully reimagined.</strong>
            </div>
          </div>

          <div className="intro-copy">
            <span className="eyebrow">WELCOME TO AURELIA</span>
            <h2>More than a stay.<br /><em>A feeling.</em></h2>
            <div className="gold-line" />
            <p>
              Discover a sanctuary where every detail is considered and
              every moment feels personal. From serene interiors to
              attentive service, we make space for what matters most.
            </p>
            <p>
              Whether you're here for a quiet weekend, a special occasion,
              or a new adventure, your experience is always uniquely yours.
            </p>
            <a href="#rooms" className="text-link dark-link">
              Discover our story <ArrowUpRight size={16} />
            </a>
          </div>
        </section>

        <section className="rooms-section section-pad" id="rooms">
          <div className="section-heading">
            <div>
              <span className="eyebrow">YOUR PRIVATE RETREAT</span>
              <h2>Rooms & <em>Suites</em></h2>
            </div>
            <p>
              Beautifully appointed spaces made for rest, comfort,
              and moments worth remembering.
            </p>
          </div>

          <div className="room-grid">
            {rooms.map((room, index) => (
              <motion.article
                className="room-card"
                key={room.name}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12 }}
              >
                <div className="room-image">
                  <img src={room.image} alt={room.name} />
                  <span className="room-number">0{index + 1}</span>
                </div>
                <div className="room-info">
                  <div className="room-title-row">
                    <h3>{room.name}</h3>
                    <span>{room.price}<small> / night</small></span>
                  </div>
                  <p>{room.detail}</p>
                  <div className="room-features">
                    {room.features.map((feature) => (
                      <span key={feature}>{feature}</span>
                    ))}
                  </div>
                  <a href="#booking" className="room-link">
                    Explore room <ArrowUpRight size={16} />
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
          <p className="pricing-note">Sample prices for this demo website. Actual rates may vary.</p>
        </section>

        <section className="amenities-section section-pad">
          <div className="amenities-heading">
            <span className="eyebrow">EVERY MOMENT, ELEVATED</span>
            <h2>The art of <em>indulgence.</em></h2>
            <p>
              Little luxuries. Beautiful experiences.
              Everything you need to make your stay exceptional.
            </p>
          </div>

          <div className="amenities-grid">
            {amenities.map(({ icon: Icon, title, text }) => (
              <div className="amenity-card" key={title}>
                <div className="amenity-icon"><Icon size={25} /></div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="gallery-section section-pad" id="gallery">
          <div className="section-heading">
            <div>
              <span className="eyebrow">A GLIMPSE OF AURELIA</span>
              <h2>See it. <em>Feel it.</em></h2>
            </div>
            <a href="#contact" className="text-link dark-link">
              Plan your visit <ArrowUpRight size={16} />
            </a>
          </div>
          <div className="gallery-grid">
            {gallery.map((image, index) => (
              <div className={`gallery-item gallery-${index + 1}`} key={image}>
                <img src={image} alt={`Aurelia hotel gallery ${index + 1}`} />
              </div>
            ))}
          </div>
        </section>

        <section className="testimonial-section" id="reviews">
          <div className="testimonial-bg" />
          <div className="testimonial-content">
            <span className="eyebrow">KIND WORDS, BEAUTIFUL MEMORIES</span>
            <div className="stars">
              {[1, 2, 3, 4, 5].map((n) => <Star size={16} fill="currentColor" key={n} />)}
            </div>
            <blockquote>
              “A beautiful experience from beginning to end.
              The atmosphere, the thoughtful details, and the
              warm hospitality made our stay truly special.”
            </blockquote>
            <span className="guest-name">A GUEST EXPERIENCE — SAMPLE TESTIMONIAL</span>
          </div>
        </section>

        <section className="faq-section section-pad">
          <div className="faq-intro">
            <span className="eyebrow">GOOD TO KNOW</span>
            <h2>Before you <em>arrive.</em></h2>
            <p>Everything you need to know for a seamless stay.</p>
          </div>

          <div className="faq-list">
            {faqs.map((faq, index) => (
              <div className="faq-item" key={faq.q}>
                <button onClick={() => setFaqOpen(faqOpen === index ? -1 : index)}>
                  {faq.q}
                  <ChevronDown className={faqOpen === index ? "rotate" : ""} size={19} />
                </button>
                {faqOpen === index && <p>{faq.a}</p>}
              </div>
            ))}
          </div>
        </section>

        <section className="final-cta">
          <span className="eyebrow">YOUR NEXT ESCAPE AWAITS</span>
          <h2>Make room for<br /><em>something beautiful.</em></h2>
          <a className="button button-gold" href="#booking">
            Begin Your Stay <ArrowUpRight size={17} />
          </a>
        </section>
      </main>

      <footer className="footer" id="contact">
        <div className="footer-main">
          <a className="brand footer-brand" href="#home">
            <span className="brand-mark">A</span>
            <span>
              <strong>AURELIA</strong>
              <small>GRAND HOTEL</small>
            </span>
          </a>
          <p>Timeless elegance.<br />Thoughtful hospitality.</p>
          <div className="footer-contact">
            <span><MapPin size={15} /> Mumbai, India</span>
            <span><Phone size={15} /> +91 00000 00000</span>
            <span><Mail size={15} /> hello@aureliahotel.example</span>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Aurelia Grand Hotel. Demo website concept.</span>
          <span>Designed with care · Architaa Studio</span>
          <a href="#home">Back to top ↑</a>
        </div>
      </footer>
    </div>
  );
}

export default App;