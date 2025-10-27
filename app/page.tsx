import Image from "next/image";
import Link from "next/link";

const menuItems = [
  {
    name: "San Marzano Margherita",
    description: "DOP San Marzano tomatoes, hand-pulled fior di latte, garden basil, 36-hour fermented dough.",
    price: "$18",
    tag: "Signature"
  },
  {
    name: "Black Truffle Funghi",
    description: "Foraged mushrooms, taleggio crema, roasted garlic, black truffle honey drizzle.",
    price: "$22",
    tag: "Chef's Pick"
  },
  {
    name: "Calabrian Fire",
    description: "House fennel sausage, charred peppers, smoked provolone, Calabrian chili oil finish.",
    price: "$21",
    tag: "Spicy"
  },
  {
    name: "Heirloom Burrata Caprese",
    description: "Early harvest heirloom tomatoes, basil pistou, balsamic pearls, imported burrata.",
    price: "$16",
    tag: "Antipasti"
  }
];

const experienceHighlights = [
  {
    title: "Wood-Fired Craft",
    description: "Our custom Acunto oven from Naples fires each pizza at 900°F, creating the perfect leopard-spotted crust in just 90 seconds."
  },
  {
    title: "Seasonal Ingredients",
    description: "Menus evolve weekly with farmer's market produce, house-cured meats, and sustainable seafood flown in overnight."
  },
  {
    title: "Wine & Cocktail Program",
    description: "Curated Italian natural wines, amaro-forward cocktails, and zero-proof pairings designed alongside our kitchen."
  }
];

const testimonials = [
  {
    quote:
      "The crust is the perfect balance of char and chew, and the seasonal toppings are always a delightful surprise. Fiamma is my go-to for celebrations.",
    author: "Elena Rossi",
    role: "Food Critic, The Weekly Tribune"
  },
  {
    quote:
      "From the moment you walk in, the aromas transport you straight to Italy. The sommelier's pairings elevate every dish to something unforgettable.",
    author: "David Chen",
    role: "Sommelier & Culinary Enthusiast"
  },
  {
    quote:
      "Their chef's tasting menu with wine pairings is a masterclass in contemporary Italian cuisine. Easily the best pizza program in the city.",
    author: "Priya Singh",
    role: "Founder, Epicurean Society"
  }
];

const hours = [
  { day: "Monday - Thursday", time: "4:00 pm – 10:00 pm" },
  { day: "Friday", time: "4:00 pm – Midnight" },
  { day: "Saturday", time: "11:00 am – Midnight" },
  { day: "Sunday", time: "11:00 am – 9:00 pm" }
];

export default function Home() {
  return (
    <div>
      <header className="nav" aria-label="Primary navigation">
        <div className="nav-content">
          <Link href="#hero" className="pill" aria-label="Return to homepage">
            <Image src="/logo.svg" alt="Fiamma" width={26} height={26} priority />
            Fiamma
          </Link>
          <nav aria-label="Site sections">
            <div className="nav-links">
              <Link className="nav-link" href="#menu">
                Menu
              </Link>
              <Link className="nav-link" href="#experience">
                Experience
              </Link>
              <Link className="nav-link" href="#testimonials">
                Stories
              </Link>
              <Link className="nav-link" href="#reserve">
                Reserve
              </Link>
            </div>
          </nav>
          <Link className="primary-button" href="#reserve">
            Book a Table
          </Link>
        </div>
      </header>

      <main>
        <section id="hero" className="hero">
          <div className="container hero-grid">
            <div>
              <span className="pill">Wood-Fired Pizza &amp; Craft Kitchen</span>
              <h1 style={{ fontSize: "clamp(2.5rem, 4vw + 1rem, 4.5rem)", lineHeight: 1.1 }}>
                Neapolitan soul, reimagined with California produce.
              </h1>
              <p className="hero-tagline">
                Discover Fiamma&apos;s modern Italian dining room where heritage recipes meet innovative technique.
                Gather around the wood-fired hearth, savor charred artisan crusts, and linger over amaro cocktails.
              </p>
              <div className="cta-group">
                <Link className="primary-button" href="#menu">
                  Explore The Menu
                </Link>
                <Link className="secondary-button" href="#reserve">
                  Reserve a Chef&apos;s Table
                </Link>
              </div>
              <div className="hero-stats" role="list">
                <div className="hero-stat" role="listitem">
                  <span>36h</span>
                  <span>Fermented dough</span>
                </div>
                <div className="hero-stat" role="listitem">
                  <span>900°F</span>
                  <span>Acunto oven heat</span>
                </div>
                <div className="hero-stat" role="listitem">
                  <span>120+</span>
                  <span>Italian wine labels</span>
                </div>
              </div>
            </div>

            <div className="hero-media">
              <div className="floating-image">
                <Image
                  src="https://images.unsplash.com/photo-1548365328-9f5472d38d80?auto=format&fit=crop&w=900&q=80"
                  alt="Wood-fired pizza being pulled from the oven"
                  width={720}
                  height={900}
                  priority
                />
              </div>
              <div className="floating-badge" aria-label="Oven temperature and craft">
                <span>Chef&apos;s Counter</span>
                <span>Watch our pizzaiolos craft each pie in 90 seconds.</span>
              </div>
              <div className="leaves-decoration" aria-hidden="true" />
            </div>
          </div>
        </section>

        <section id="menu">
          <div className="container">
            <div className="section-header">
              <span className="pill">Seasonal Signatures</span>
              <h2>Artisan pizzas and antipasti crafted for the moment.</h2>
              <p>
                Every dough ball is hand-kneaded, cold fermented for depth of flavor, and baked in our imported oven.
                Explore the dishes our guests crave season after season.
              </p>
            </div>
            <div className="menu-grid" role="list">
              {menuItems.map((item) => (
                <article key={item.name} className="glass-card menu-card" role="listitem">
                  <div className="badge">{item.tag}</div>
                  {item.tag === "Signature" && <div className="signature-dish">Chef&apos;s Fave</div>}
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                  <div className="menu-card-price">
                    <span>{item.price}</span>
                    <Link href="#reserve" className="secondary-button" aria-label={`Reserve to enjoy ${item.name}`}>
                      Reserve
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="experience">
          <div className="container">
            <div className="section-header">
              <span className="pill">Beyond Pizza</span>
              <h2>An immersive dining experience built around the hearth.</h2>
              <p>
                From the open kitchen to the curated soundtrack, every detail is designed to bring people together over
                unforgettable flavors.
              </p>
            </div>
            <div className="experience-grid">
              {experienceHighlights.map((highlight) => (
                <article key={highlight.title} className="experience-card glass-card">
                  <h3>{highlight.title}</h3>
                  <p>{highlight.description}</p>
                  <Link href="#reserve" className="nav-link" aria-label={`Reserve to experience ${highlight.title}`}>
                    Reserve your evening →
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="testimonials">
          <div className="container">
            <div className="section-header">
              <span className="pill">Guest Stories</span>
              <h2>Beloved by critics, perfected for our community.</h2>
              <p>
                Fiamma has been recognized by culinary guides and local diners alike for redefining contemporary Italian
                dining.
              </p>
            </div>
            <div className="testimonials-grid" role="list">
              {testimonials.map((testimonial) => (
                <article key={testimonial.author} className="testimonial-card" role="listitem">
                  <p className="testimonial-quote">“{testimonial.quote}”</p>
                  <div className="testimonial-author">
                    <span>{testimonial.author}</span>
                    <span>{testimonial.role}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="reserve" className="reservation-section">
          <div className="container reservation-container">
            <div className="reservation-form glass-card" aria-labelledby="reservation-heading">
              <span className="pill">Reserve Your Table</span>
              <h2 id="reservation-heading">Let us set the table for your next gathering.</h2>
              <p style={{ color: "var(--color-muted)" }}>
                Join us for dinner, late-night bites, or weekend brunch. Parties of six or more, call for a personalized
                tasting menu.
              </p>
              <form action="#" method="post">
                <div>
                  <label htmlFor="name">Name</label>
                  <input type="text" id="name" name="name" placeholder="Giulia Rossi" required />
                </div>
                <div>
                  <label htmlFor="email">Email</label>
                  <input type="email" id="email" name="email" placeholder="you@example.com" required />
                </div>
                <div>
                  <label htmlFor="date">Date</label>
                  <input type="date" id="date" name="date" required />
                </div>
                <div>
                  <label htmlFor="time">Time</label>
                  <select id="time" name="time" required>
                    <option value="">Select a seating</option>
                    <option value="6pm">6:00 pm</option>
                    <option value="7pm">7:00 pm</option>
                    <option value="8pm">8:00 pm</option>
                    <option value="9pm">9:00 pm</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="party">Party Size</label>
                  <select id="party" name="party" required>
                    <option value="">Guests</option>
                    {Array.from({ length: 10 }, (_, index) => index + 1).map((size) => (
                      <option key={size} value={size}>
                        {size} {size === 1 ? "guest" : "guests"}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="notes">Celebrating something?</label>
                  <textarea id="notes" name="notes" rows={3} placeholder="Anniversary, dietary notes, celebration" />
                </div>
                <button type="submit" className="primary-button">
                  Request Reservation
                </button>
              </form>
            </div>
            <div className="location-card">
              <span className="pill">Visit Us</span>
              <h3 style={{ fontFamily: "var(--font-family-display)", fontSize: "1.8rem" }}>Fiamma</h3>
              <p style={{ color: "var(--color-muted)", maxWidth: "28rem" }}>
                1212 Ember Lane, San Francisco, CA · Nestled in the historic Cannery District. Valet and street parking
                available.
              </p>
              <ul aria-label="Hours of operation">
                {hours.map((hour) => (
                  <li key={hour.day}>
                    <span style={{ minWidth: "140px", fontWeight: 600 }}>{hour.day}</span>
                    <span>{hour.time}</span>
                  </li>
                ))}
              </ul>
              <a href="tel:+14155551234" className="secondary-button">
                Call (415) 555-1234
              </a>
              <a
                href="https://maps.app.goo.gl/ZgS1PzaDemo"
                target="_blank"
                rel="noreferrer"
                className="primary-button"
              >
                Get Directions
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-content">
          <div className="footer-brand">
            <span className="pill">Fiamma</span>
            <p>
              Contemporary Italian cuisine honoring tradition. Follow us for chef collaborations, live jazz, and new
              seasonal menus.
            </p>
          </div>
          <div className="footer-links" aria-label="Footer navigation">
            <Link href="#menu">Menu</Link>
            <Link href="#experience">Experience</Link>
            <Link href="#testimonials">Guest Stories</Link>
            <Link href="#reserve">Reservations</Link>
          </div>
          <div className="footer-links" aria-label="Social links">
            <a href="https://instagram.com" target="_blank" rel="noreferrer">
              Instagram
            </a>
            <a href="https://tiktok.com" target="_blank" rel="noreferrer">
              TikTok
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer">
              Facebook
            </a>
            <a href="https://opentable.com" target="_blank" rel="noreferrer">
              OpenTable
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Fiamma Hospitality Group. All rights reserved.</span>
          <span>Designed with fire &amp; flavor in San Francisco.</span>
        </div>
      </footer>
    </div>
  );
}
