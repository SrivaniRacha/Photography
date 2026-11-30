
import { useState } from "react";
import {
  Camera, Menu, X, Moon, Sun, ArrowUpRight,
  Mail, MapPin, Phone, ChevronLeft, ChevronRight,
  Send, Heart, Aperture
} from "lucide-react";
import "./App.css";

const photos = [
  { id: 1, title: "Golden Hour", category: "Nature", location: "The countryside", image: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=1000&q=85" },
  { id: 2, title: "Timeless Love", category: "Wedding", location: "A beautiful celebration", image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=1000&q=85" },
  { id: 3, title: "Quiet Moments", category: "Portrait", location: "Natural light studio", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=1000&q=85" },
  { id: 4, title: "Into the Wild", category: "Nature", location: "Mountain landscape", image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1000&q=85" },
  { id: 5, title: "Urban Stories", category: "Architecture", location: "City streets", image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=1000&q=85" },
  { id: 6, title: "The Details", category: "Wedding", location: "Wedding collection", image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=1000&q=85" },
  { id: 7, title: "Soft Light", category: "Portrait", location: "Portrait collection", image: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=1000&q=85" },
  { id: 8, title: "Open Roads", category: "Nature", location: "Travel collection", image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1000&q=85" },
  { id: 9, title: "Modern Lines", category: "Architecture", location: "Design collection", image: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=1000&q=85" }
];

const categories = ["All", "Wedding", "Portrait", "Nature", "Architecture"];

export default function App() {
  const [dark, setDark] = useState(false);
  const [rtl, setRtl] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [formSent, setFormSent] = useState(false);

  const filteredPhotos =
    activeCategory === "All"
      ? photos
      : photos.filter(p => p.category === activeCategory);

  const scrollTo = id => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileMenu(false);
  };

  const handleSubmit = e => {
    e.preventDefault();
    setFormSent(true);
    e.target.reset();
  };

  const movePhoto = step => {
    const index = photos.findIndex(p => p.id === selectedPhoto.id);
    setSelectedPhoto(photos[(index + step + photos.length) % photos.length]);
  };

  return (
    <div className={`site-shell ${dark ? "dark-mode" : ""}`} dir={rtl ? "rtl" : "ltr"}>

      {/* HEADER */}
      <header className="site-header">
        <div className="header-inner">

          <button className="brand" onClick={() => scrollTo("home")}>
            <span className="brand-icon"><Aperture size={25} /></span>
            <span>FRAME<span className="brand-light">STORY</span></span>
          </button>

          <nav className={`main-nav ${mobileMenu ? "nav-open" : ""}`}>
            {["Home", "About", "Gallery", "Categories", "Portfolio", "Contact"].map((item, i) => (
              <button
                key={item}
                onClick={() =>
                  scrollTo(["home", "about", "gallery", "categories", "portfolio", "contact"][i])
                }
              >
                {item}
              </button>
            ))}
          </nav>

          <div className="header-actions">
            <button
              className="header-icon"
              onClick={() => setDark(v => !v)}
              title="Toggle dark mode"
              aria-label="Toggle dark mode"
            >
              {dark ? <Sun size={19} /> : <Moon size={19} />}
            </button>

            <button
              className="direction-toggle"
              onClick={() => setRtl(v => !v)}
              title="Switch text direction"
              aria-label="Switch text direction"
              aria-pressed={rtl}
            >
              {rtl ? "LTR" : "RTL"}
            </button>

            <button
              className="mobile-menu-button"
              onClick={() => setMobileMenu(v => !v)}
              aria-label="Toggle navigation"
            >
              {mobileMenu ? <X size={23} /> : <Menu size={23} />}
            </button>
          </div>

        </div>
      </header>

      <main>

        {/* HOME */}
        <section className="hero-section" id="home">
          <div className="hero-image" />
          <div className="hero-overlay" />

          <div className="hero-content">
            <span className="eyebrow light-eyebrow">
              <Camera size={15} /> VISUAL STORIES · REAL MOMENTS
            </span>

            <h1>Every frame<br />tells a <em>story.</em></h1>

            <p>
              Capturing the beauty of life, one meaningful moment at a time.
              Explore a collection of photographs made to be remembered.
            </p>

            <div className="hero-buttons">
              <button className="button-primary" onClick={() => scrollTo("gallery")}>
                Explore Gallery <ArrowUpRight size={17} />
              </button>

              <button className="button-outline" onClick={() => scrollTo("about")}>
                Discover My Story
              </button>
            </div>

            <div className="hero-caption">
              <span>01 — 09</span>
              <span>THE ART OF SEEING</span>
            </div>
          </div>

          <div className="hero-side-text">
            PHOTOGRAPHY · STORIES · MEMORIES
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="intro-section">
          <div>
            <span className="eyebrow">WELCOME TO FRAMESTORY</span>
          </div>

          <div className="intro-content">
            <h2>
              Photography is the art of <em>noticing</em> what others might miss.
            </h2>

            <p>
              From intimate portraits to breathtaking landscapes, every image
              is an opportunity to preserve a feeling, a place, and a moment in time.
            </p>
          </div>
        </section>

        {/* ABOUT */}
        <section className="about-section section-pad" id="about">
          <div className="about-image-wrap">
            <img
              src="https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=1000&q=85"
              alt="Camera and photography equipment"
              loading="lazy"
            />

            <div className="about-image-note">
              <Aperture size={24} />
              <span>SEE THE WORLD<br />A LITTLE DIFFERENTLY</span>
            </div>
          </div>

          <div className="about-content">
            <span className="eyebrow">BEHIND THE LENS</span>

            <h2>
              Hello, I'm the eye behind <em>the camera.</em>
            </h2>

            <p>
              I believe the best photographs are more than beautiful images.
              They hold emotions, tell honest stories, and bring us back to
              the moments we never want to forget.
            </p>

            <p>
              My approach is simple: notice the little details, find the
              natural light, and let every story unfold in its own way.
            </p>

            <button className="text-link" onClick={() => scrollTo("contact")}>
              Let's create something together <ArrowUpRight size={17} />
            </button>

            <div className="about-signature">
              With an eye for moments.
            </div>
          </div>
        </section>

        {/* GALLERY */}
        <section className="gallery-section section-pad" id="gallery">
          <div className="section-heading">
            <div>
              <span className="eyebrow">A CURATED COLLECTION</span>
              <h2>Selected <em>Frames</em></h2>
            </div>

            <p>
              A little collection of the places, people and moments that inspire me.
            </p>
          </div>

          <div className="filter-row">
            {categories.map(category => (
              <button
                key={category}
                className={`filter-button ${activeCategory === category ? "active" : ""}`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="gallery-grid">
            {filteredPhotos.map(photo => (
              <button
                className="gallery-card"
                key={photo.id}
                onClick={() => setSelectedPhoto(photo)}
                aria-label={`View ${photo.title}`}
              >
                <img src={photo.image} alt={photo.title} loading="lazy" />

                <span className="gallery-hover">
                  <span className="gallery-info">
                    <small>{photo.category}</small>
                    <strong>{photo.title}</strong>
                  </span>

                  <span className="gallery-arrow">
                    <ArrowUpRight size={21} />
                  </span>
                </span>
              </button>
            ))}
          </div>

          <div className="gallery-bottom">
            <span>SHOWING {filteredPhotos.length} PHOTOGRAPHS</span>

            <button onClick={() => setActiveCategory("All")}>
              View all photographs <ArrowUpRight size={16} />
            </button>
          </div>
        </section>

        {/* CATEGORIES - SEPARATE SECTION */}
        <section className="category-section" id="categories">
          <div className="category-heading">
            <span className="eyebrow light-eyebrow">EXPLORE BY CATEGORY</span>
            <h2>Different worlds.<br /><em>One perspective.</em></h2>
          </div>

          <div className="category-cards">
            {[
              ["Wedding", photos[1].image],
              ["Portrait", photos[2].image],
              ["Nature", photos[3].image],
              ["Architecture", photos[4].image]
            ].map(([name, image], i) => (
              <button
                className="category-card"
                key={name}
                onClick={() => {
                  setActiveCategory(name);
                  scrollTo("gallery");
                }}
              >
                <img src={image} alt={`${name} photography`} loading="lazy" />
                <span>0{i + 1}</span>
                <strong>{name}</strong>
                <ArrowUpRight size={21} />
              </button>
            ))}
          </div>
        </section>

        {/* PORTFOLIO - ITS OWN SEPARATE SECTION */}
        <section className="gallery-section section-pad" id="portfolio">
          <div className="section-heading">
            <div>
              <span className="eyebrow">FEATURED PHOTOGRAPHY</span>
              <h2>My <em>Portfolio</em></h2>
            </div>

            <p>
              A selection of memorable stories, carefully captured through my lens.
            </p>
          </div>

          <div className="gallery-grid">
            {[photos[1], photos[2], photos[4], photos[5], photos[7], photos[8]].map(photo => (
              <button
                className="gallery-card"
                key={`portfolio-${photo.id}`}
                onClick={() => setSelectedPhoto(photo)}
                aria-label={`View ${photo.title}`}
              >
                <img src={photo.image} alt={photo.title} loading="lazy" />

                <span className="gallery-hover">
                  <span className="gallery-info">
                    <small>{photo.category}</small>
                    <strong>{photo.title}</strong>
                  </span>

                  <span className="gallery-arrow">
                    <ArrowUpRight size={21} />
                  </span>
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* QUOTE */}
        <section className="quote-section">
          <span className="quote-mark">“</span>
          <h2>
            We take photographs as a return ticket to a moment otherwise gone.
          </h2>
          <span className="quote-author">— THE BEAUTY OF REMEMBERING</span>
        </section>

        {/* CONTACT */}
        <section className="contact-section section-pad" id="contact">
          <div className="contact-info">
            <span className="eyebrow">LET'S CONNECT</span>

            <h2>Have a story<br />to <em>capture?</em></h2>

            <p>
              Have a project in mind, want to collaborate, or simply want
              to say hello? I'd love to hear from you.
            </p>

            <div className="contact-detail">
              <Mail size={18} />
              <span>hello@framestory.com</span>
            </div>

            <div className="contact-detail">
              <Phone size={18} />
              <span>+91 98765 43210</span>
            </div>

            <div className="contact-detail">
              <MapPin size={18} />
              <span>Warangal, Telangana, India</span>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <h3>Send an enquiry</h3>
            <p>Tell me a little about what you have in mind.</p>

            <div className="form-row">
              <label>
                Your name
                <input type="text" name="name" placeholder="Your full name" required />
              </label>

              <label>
                Email address
                <input type="email" name="email" placeholder="you.com" required />
              </label>
            </div>

            <label>
              What are you interested in?
              <select name="service" required defaultValue="">
                <option value="" disabled>Select a photography service</option>
                <option>Wedding Photography</option>
                <option>Portrait Photography</option>
                <option>Nature Photography</option>
                <option>Architecture Photography</option>
                <option>Other Enquiry</option>
              </select>
            </label>

            <label>
              Your message
              <textarea
                name="message"
                rows="5"
                placeholder="Share your ideas, event details or questions..."
                required
              />
            </label>

            <button type="submit" className="button-primary submit-button">
              Send Message <Send size={17} />
            </button>

            {formSent && (
              <p className="success-message">
                “Thank you for reaching out! Your enquiry has been submitted successfully.”
              </p>
            )}
          </form>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="site-footer">
        <div className="footer-top">
          <button className="brand footer-brand" onClick={() => scrollTo("home")}>
            <span className="brand-icon"><Aperture size={24} /></span>
            <span>FRAME<span className="brand-light">STORY</span></span>
          </button>

          <p>Collecting moments. Creating memories.</p>

          <button className="back-top" onClick={() => scrollTo("home")}>
            Back to top ↑
          </button>
        </div>

        <div className="footer-bottom">
          <span>© 2026 FrameStory Photography. All rights reserved.</span>
          <span>MADE WITH <Heart size={13} /> FOR THE LOVE OF PHOTOGRAPHY</span>
        </div>
      </footer>

      {/* LIGHTBOX */}
      {selectedPhoto && (
        <div className="lightbox" onClick={() => setSelectedPhoto(null)}>
          <button
            className="lightbox-close"
            onClick={() => setSelectedPhoto(null)}
            aria-label="Close image"
          >
            <X size={25} />
          </button>

          <button
            className="lightbox-prev"
            onClick={e => {
              e.stopPropagation();
              movePhoto(-1);
            }}
            aria-label="Previous image"
          >
            <ChevronLeft size={28} />
          </button>

          <div className="lightbox-content" onClick={e => e.stopPropagation()}>
            <img src={selectedPhoto.image} alt={selectedPhoto.title} />

            <div className="lightbox-caption">
              <span>{selectedPhoto.category}</span>
              <strong>{selectedPhoto.title}</strong>
              <small>{selectedPhoto.location}</small>
            </div>
          </div>

          <button
            className="lightbox-next"
            onClick={e => {
              e.stopPropagation();
              movePhoto(1);
            }}
            aria-label="Next image"
          >
            <ChevronRight size={28} />
          </button>
        </div>
      )}

    </div>
  );
}
