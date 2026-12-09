import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  CalendarDays,
  CarFront,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleCheck,
  Compass,
  DoorOpen,
  ExternalLink,
  HeartHandshake,
  Images,
  MapPin,
  Menu,
  MessageCircle,
  Mountain,
  Navigation,
  Phone,
  Plus,
  Send,
  Sparkles,
  Utensils,
  Users,
  X,
} from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";

import hotelExterior from "@/assets/image-2.png";
import mountainMorning from "@/assets/image.png";
import mountainSunset from "@/assets/image-3.png";
import snowyPeaks from "@/assets/image-4.png";
import restaurantDining from "@/assets/image-5.png";
import guestRoomView from "@/assets/image-6.png";
import valleyView from "@/assets/image-7.png";
import himalayanHorizon from "@/assets/image-8.png";
import spaciousRoom from "@/assets/image-9.png";
import restaurantInterior from "@/assets/image-10.png";
import { saveBookingEnquiry, saveRestaurantEnquiry } from "@/lib/booking.functions";
import { createBookingSchema } from "@/lib/booking-validation";

export const Route = createFileRoute("/")({
  component: HotelHome,
});

type GalleryItem = {
  src: string;
  title: string;
  category: string;
  alt: string;
};

type FormState = "idle" | "sending" | "success" | "error";

const phoneNumber = "09528130471";
const telephoneLink = "tel:+919528130471";
const directionsLink = "https://maps.app.goo.gl/8v7Zh5T6YiaBEQ3u7";
const whatsappNumber = "919528130471";
const mapEmbedUrl =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3441.2465873188817!2d78.35006831118751!3d30.400744974640833!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3908e1424d4acc5d%3A0x3b3c6f18828e17a8!2sHotel%20Sunrise%20Inn%20%26%20Resturant%20Kanatal%20Chamba%20Tehri%20Gharwal!5e0!3m2!1sen!2sin!4v1796789931770!5m2!1sen!2sin";

const heroSlides = [
  { src: himalayanHorizon, label: "A wide Himalayan horizon" },
  { src: mountainMorning, label: "Morning over Kanatal" },
  { src: mountainSunset, label: "Sunset in the mountains" },
  { src: hotelExterior, label: "Hotel Sunrise Inn in winter" },
];

const galleryItems: GalleryItem[] = [
  {
    src: hotelExterior,
    title: "A warm welcome in every season",
    category: "Hotel Exterior",
    alt: "Hotel Sunrise Inn exterior beside a snowy mountain road",
  },
  {
    src: guestRoomView,
    title: "Wake up to mountain views",
    category: "Guest Rooms",
    alt: "Guest room with a view of the mountains",
  },
  {
    src: spaciousRoom,
    title: "A restful room to return to",
    category: "Guest Rooms",
    alt: "Spacious guest room with two beds and seating",
  },
  {
    src: restaurantDining,
    title: "A welcoming dining room",
    category: "Restaurant",
    alt: "Restaurant dining room with wooden tables and chairs",
  },
  {
    src: restaurantInterior,
    title: "Shared meals, mountain memories",
    category: "Restaurant",
    alt: "Restaurant interior with dining tables and ceiling fan",
  },
  {
    src: mountainMorning,
    title: "Kanatal in the morning light",
    category: "Mountain Views",
    alt: "Blue Himalayan mountains above green hills and rooftops",
  },
  {
    src: mountainSunset,
    title: "Quiet evenings above the valley",
    category: "Mountain Views",
    alt: "Mountain valley at sunset with a glowing orange sky",
  },
  {
    src: snowyPeaks,
    title: "Snow-dusted peaks",
    category: "Mountain Views",
    alt: "Snow-covered mountain range and trees",
  },
  {
    src: valleyView,
    title: "Layers of the Garhwal hills",
    category: "Hotel Surroundings",
    alt: "Layered blue mountain valleys under a cloudy sky",
  },
  {
    src: himalayanHorizon,
    title: "A horizon worth slowing down for",
    category: "Hotel Surroundings",
    alt: "Distant Himalayan peaks framed by a clear blue sky",
  },
];

const destinations = [
  {
    name: "Kanatal",
    text: "A peaceful Himalayan setting for slow mornings, fresh air, and unhurried mountain days.",
    image: mountainMorning,
  },
  {
    name: "Chamba",
    text: "Scenic hills and regional charm along the beautiful roads of Tehri Garhwal.",
    image: valleyView,
  },
  {
    name: "Dhanaulti",
    text: "A quiet forested escape known for its natural beauty and gentle mountain atmosphere.",
    image: snowyPeaks,
  },
  {
    name: "Mussoorie",
    text: "A much-loved hill station with a lively character and classic Himalayan views.",
    image: mountainSunset,
  },
  {
    name: "Tehri Lake",
    text: "A beautiful lake landscape and a memorable part of the wider Uttarakhand experience.",
    image: himalayanHorizon,
  },
  {
    name: "Surkanda Devi Temple",
    text: "A place of religious significance set within an evocative Himalayan landscape.",
    image: snowyPeaks,
  },
];

const faqs = [
  {
    question: "Where is Hotel Sunrise Inn & Restaurant located?",
    answer:
      "The hotel is at Jaripani, Chamba - Mussoorie Rd, near Kantal, Jadipani, Chamba, Sakalana Range, Uttarakhand 249145, India.",
  },
  {
    question: "How can I contact the hotel?",
    answer: `Call Hotel Sunrise Inn & Restaurant directly on ${phoneNumber}. You can also send an enquiry through the booking form or WhatsApp.`,
  },
  {
    question: "How can I enquire about room availability?",
    answer:
      "Use the Plan Your Stay form with your dates and guest details. The hotel will respond directly to confirm availability and the next steps.",
  },
  {
    question: "Does the hotel have a restaurant?",
    answer:
      "Yes. Hotel Sunrise Inn & Restaurant has an on-site restaurant. For dining information, please call or send a restaurant enquiry.",
  },
  {
    question: "How can I find directions to the hotel?",
    answer: "Use the Get directions button on this page to open the hotel's Google Maps location.",
  },
  {
    question: "How can I enquire about booking?",
    answer:
      "Complete the booking enquiry form, call the hotel, or send the same details through WhatsApp. An enquiry is not a confirmed booking until the hotel confirms it directly.",
  },
];

function getWhatsAppUrl(message: string): string {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

function scrollToSection(id: string): void {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function HotelHome() {
  const [activeSection, setActiveSection] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [slideIndex, setSlideIndex] = useState(0);
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);
  const [openFaq, setOpenFaq] = useState(0);
  const [bookingState, setBookingState] = useState<FormState>("idle");
  const [restaurantState, setRestaurantState] = useState<FormState>("idle");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 48);
      const sectionIds = [
        "home",
        "about",
        "rooms",
        "restaurant",
        "destinations",
        "gallery",
        "contact",
      ];
      const current = sectionIds.reduce((nearest, id) => {
        const element = document.getElementById(id);
        if (!element) return nearest;
        return element.getBoundingClientRect().top <= 150 ? id : nearest;
      }, "home");
      setActiveSection(current);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlideIndex((current) => (current + 1) % heroSlides.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!selectedImage) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedImage(null);
    };
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedImage]);

  const handleNavClick = (id: string): void => {
    scrollToSection(id);
    setMobileMenuOpen(false);
  };

  const handleBookingSubmit = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();
    setBookingState("sending");
    const form = event.currentTarget;
    const parsed = createBookingSchema().safeParse(
      Object.fromEntries(new FormData(form).entries()),
    );
    if (!parsed.success) {
      setBookingState("error");
      return;
    }
    try {
      await saveBookingEnquiry({ data: parsed.data });
      setBookingState("success");
      form.reset();
    } catch {
      setBookingState("error");
    }
  };

  const handleBookingWhatsApp = (event: FormEvent<HTMLFormElement>): void => {
    const data = Object.fromEntries(new FormData(event.currentTarget).entries());
    const message = [
      "Hello Hotel Sunrise Inn & Restaurant, I would like to enquire about a stay.",
      `Guest name: ${data.guestName || "Not provided"}`,
      `Phone: ${data.phoneNumber || "Not provided"}`,
      `Check-in: ${data.checkIn || "Not provided"}`,
      `Check-out: ${data.checkOut || "Not provided"}`,
      `Adults: ${data.adults || "Not provided"}`,
      `Children: ${data.children || "Not provided"}`,
      `Room preference: ${data.roomPreference || "Not specified"}`,
      `Message: ${data.message || "Not specified"}`,
      "Please confirm availability and booking details directly.",
    ].join("\n");
    window.open(getWhatsAppUrl(message), "_blank", "noopener,noreferrer");
  };

  const handleRestaurantSubmit = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();
    setRestaurantState("sending");
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    if (String(data.guestName).trim().length < 1 || String(data.phoneNumber).trim().length < 10) {
      setRestaurantState("error");
      return;
    }
    try {
      await saveRestaurantEnquiry({
        data: {
          guestName: String(data.guestName),
          phoneNumber: String(data.phoneNumber),
          message: String(data.message || ""),
        },
      });
      setRestaurantState("success");
      form.reset();
    } catch {
      setRestaurantState("error");
    }
  };

  const handleRestaurantWhatsApp = (event: FormEvent<HTMLFormElement>): void => {
    const data = Object.fromEntries(new FormData(event.currentTarget).entries());
    const message = [
      "Hello Hotel Sunrise Inn & Restaurant, I would like to enquire about dining.",
      `Name: ${data.guestName || "Not provided"}`,
      `Phone: ${data.phoneNumber || "Not provided"}`,
      `Message: ${data.message || "Please share dining information."}`,
    ].join("\n");
    window.open(getWhatsAppUrl(message), "_blank", "noopener,noreferrer");
  };

  return (
    <div className="hotel-site">
      <header className={`site-nav ${isScrolled ? "site-nav-scrolled" : ""}`}>
        <div className="nav-inner">
          <button
            className="brand-lockup"
            onClick={() => handleNavClick("home")}
            aria-label="Go to home"
          >
            <span className="brand-mark">
              <Mountain size={19} strokeWidth={1.5} />
            </span>
            <span>
              <strong>Sunrise Inn</strong>
              <small>Kanatal · Uttarakhand</small>
            </span>
          </button>
          <nav
            className={`desktop-nav ${mobileMenuOpen ? "mobile-nav-open" : ""}`}
            aria-label="Main navigation"
          >
            {["about", "rooms", "restaurant", "destinations", "gallery", "contact"].map((id) => (
              <button
                key={id}
                className={activeSection === id ? "nav-link active" : "nav-link"}
                onClick={() => handleNavClick(id)}
              >
                {id === "rooms" ? "Rooms" : id.charAt(0).toUpperCase() + id.slice(1)}
              </button>
            ))}
            <button className="nav-book" onClick={() => handleNavClick("booking")}>
              Book now <ArrowRight size={15} />
            </button>
          </nav>
          <button
            className="menu-toggle"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-media">
            {heroSlides.map((slide, index) => (
              <img
                key={slide.src}
                src={slide.src}
                alt={slide.label}
                className={`hero-slide ${index === slideIndex ? "hero-slide-visible" : ""}`}
              />
            ))}
          </div>
          <div className="hero-shade" />
          <div className="hero-content page-width">
            <p className="eyebrow hero-eyebrow">
              <span /> Kanatal · Chamba · Uttarakhand
            </p>
            <h1>
              Wake up to the
              <br />
              <em>beauty</em> of the Himalayas.
            </h1>
            <p className="hero-copy">
              Peaceful mountain living, warm hospitality, and memorable moments at Hotel Sunrise Inn
              & Restaurant.
            </p>
            <div className="hero-actions">
              <button className="button button-gold" onClick={() => handleNavClick("about")}>
                Explore our hotel <ArrowRight size={16} />
              </button>
              <a className="button button-outline-light" href={telephoneLink}>
                <Phone size={16} /> Call now
              </a>
              <a
                className="button button-ghost-light"
                href={directionsLink}
                target="_blank"
                rel="noreferrer"
              >
                <Navigation size={16} /> Get directions
              </a>
            </div>
          </div>
          <div className="hero-bottom page-width">
            <div className="hero-dots" aria-label="Hero slides">
              {heroSlides.map((slide, index) => (
                <button
                  key={slide.src}
                  onClick={() => setSlideIndex(index)}
                  className={index === slideIndex ? "hero-dot active" : "hero-dot"}
                  aria-label={`Show ${slide.label}`}
                />
              ))}
            </div>
            <button className="scroll-cue" onClick={() => handleNavClick("about")}>
              <span>Scroll to discover</span>
              <ArrowDown size={17} />
            </button>
            <span className="hero-index">
              0{slideIndex + 1} <i>/</i> 0{heroSlides.length}
            </span>
          </div>
        </section>

        <section className="intro-section section-pad" id="about">
          <div className="page-width intro-grid">
            <div className="section-photo photo-frame reveal-up">
              <img
                src={hotelExterior}
                alt="Hotel Sunrise Inn exterior on Chamba - Mussoorie Road"
                loading="lazy"
              />
              <span className="photo-stamp">
                EST. IN
                <br />
                KANATAL
              </span>
            </div>
            <div className="intro-content reveal-up">
              <p className="eyebrow">
                <span /> A place to pause
              </p>
              <h2>
                A beautiful mountain
                <br />
                <em>escape</em> in Kanatal.
              </h2>
              <p className="lead">
                Some places invite you to slow down. Hotel Sunrise Inn & Restaurant is one of them —
                a welcoming stay set among the peaceful landscapes of Kanatal.
              </p>
              <p>
                Conveniently located near the Chamba–Mussoorie Road, our hotel brings you closer to
                fresh mountain air, quiet surroundings, comfortable accommodation, and the ease of
                an on-site restaurant.
              </p>
              <p>
                Whether you are travelling with family, sharing a getaway with someone special, or
                exploring Uttarakhand at your own pace, we look forward to welcoming you.
              </p>
              <button className="text-link" onClick={() => handleNavClick("rooms")}>
                Discover your stay <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </section>

        <section className="rooms-section section-pad section-cream" id="rooms">
          <div className="page-width">
            <div className="section-heading split-heading">
              <div>
                <p className="eyebrow">
                  <span /> Rest easy
                </p>
                <h2>
                  Stay comfortably,
                  <br />
                  <em>wake up refreshed.</em>
                </h2>
              </div>
              <p className="section-note">
                A calm, comfortable base for mountain mornings and evenings spent looking out at the
                hills.
              </p>
            </div>
            <div className="room-grid">
              <article className="room-card room-card-large reveal-up">
                <div className="card-image">
                  <img
                    src={guestRoomView}
                    alt="Comfortable hotel guest room with Himalayan view"
                    loading="lazy"
                  />
                  <span className="image-label">Guest room</span>
                </div>
                <div className="room-card-body">
                  <h3>Mountain-facing comfort</h3>
                  <p>
                    A restful room with a sense of place, warm details, and a view that makes
                    mornings feel different.
                  </p>
                  <button className="text-link" onClick={() => handleNavClick("booking")}>
                    Enquire about a room <ArrowRight size={16} />
                  </button>
                </div>
              </article>
              <article className="room-card reveal-up">
                <div className="card-image">
                  <img src={spaciousRoom} alt="Spacious hotel room with two beds" loading="lazy" />
                  <span className="image-label">Guest room</span>
                </div>
                <div className="room-card-body">
                  <h3>Room to unwind</h3>
                  <p>
                    Settle into a welcoming space and make the most of quiet time in the mountains.
                  </p>
                  <button className="text-link" onClick={() => handleNavClick("booking")}>
                    Ask about availability <ArrowRight size={16} />
                  </button>
                </div>
              </article>
            </div>
            <div className="section-bottom-note">
              <DoorOpen size={19} />
              <span>
                For room availability, preferences, and booking details, please enquire directly
                with the hotel.
              </span>
            </div>
          </div>
        </section>

        <section className="restaurant-section section-pad" id="restaurant">
          <div className="page-width restaurant-grid">
            <div className="restaurant-copy reveal-up">
              <p className="eyebrow">
                <span /> Around the table
              </p>
              <h2>
                Good food, warm hospitality &<br />
                <em>beautiful moments.</em>
              </h2>
              <p className="lead">
                Our on-site restaurant is a comfortable place to gather after a day in the hills,
                share a meal, and enjoy the simple pleasure of being together.
              </p>
              <p>
                For dining information and enquiries, speak with our team directly. We will be happy
                to help you plan your visit.
              </p>
              <div className="restaurant-actions">
                <button
                  className="button button-dark"
                  onClick={() => scrollToSection("dining-enquiry")}
                >
                  Dining enquiry <ArrowRight size={16} />
                </button>
                <a className="button button-soft" href={telephoneLink}>
                  <Phone size={16} /> Call for information
                </a>
              </div>
            </div>
            <div className="restaurant-images reveal-up">
              <div className="restaurant-image-main">
                <img
                  src={restaurantDining}
                  alt="Hotel Sunrise Inn restaurant dining room"
                  loading="lazy"
                />
              </div>
              <div className="restaurant-image-small">
                <img
                  src={restaurantInterior}
                  alt="Restaurant tables and warm interior"
                  loading="lazy"
                />
                <span>
                  <Utensils size={18} /> On-site restaurant
                </span>
              </div>
            </div>
          </div>
        </section>

        <section className="views-band">
          <img src={mountainSunset} alt="Sunset over the Himalayan valley" loading="lazy" />
          <div className="views-overlay" />
          <div className="views-content page-width">
            <p className="eyebrow eyebrow-light">
              <span /> The view from here
            </p>
            <h2>
              Find your peace
              <br />
              <em>in the mountains.</em>
            </h2>
            <p>
              There is room here for quiet mornings, slow conversations, and the kind of stillness
              that stays with you.
            </p>
            <button
              className="button button-outline-light"
              onClick={() => handleNavClick("gallery")}
            >
              See the surroundings <Images size={16} />
            </button>
          </div>
        </section>

        <section className="destinations-section section-pad section-cream" id="destinations">
          <div className="page-width">
            <div className="section-heading">
              <p className="eyebrow">
                <span /> Go a little further
              </p>
              <h2>
                Explore the beauty
                <br />
                <em>of Uttarakhand.</em>
              </h2>
              <p className="section-note">
                From our mountain setting, discover the character, scenery, and spiritual places
                that make this region so special.
              </p>
            </div>
            <div className="destination-grid">
              {destinations.map((destination, index) => (
                <article
                  className={`destination-card destination-${index + 1}`}
                  key={destination.name}
                >
                  <img
                    src={destination.image}
                    alt={`${destination.name} in Uttarakhand`}
                    loading="lazy"
                  />
                  <div className="destination-shade" />
                  <div className="destination-copy">
                    <span>0{index + 1}</span>
                    <h3>{destination.name}</h3>
                    <p>{destination.text}</p>
                    <ArrowRight size={18} />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="amenities-section section-pad" id="amenities">
          <div className="page-width">
            <div className="section-heading centered-heading">
              <p className="eyebrow">
                <span /> The Sunrise way
              </p>
              <h2>
                Everything you need
                <br />
                <em>for a mountain stay.</em>
              </h2>
              <p className="section-note">
                A thoughtful base for discovering the hills, with the essentials close at hand.
              </p>
            </div>
            <div className="amenities-grid">
              <Amenity
                icon={<DoorOpen />}
                title="Comfortable accommodation"
                text="Welcoming spaces to rest between days in the hills."
              />
              <Amenity
                icon={<Utensils />}
                title="Restaurant & dining"
                text="An on-site restaurant for meals and dining enquiries."
              />
              <Amenity
                icon={<Mountain />}
                title="Mountain surroundings"
                text="A peaceful setting among the landscapes of Kanatal."
              />
              <Amenity
                icon={<CarFront />}
                title="Convenient location"
                text="Near the Chamba–Mussoorie Road in Jadipani."
              />
              <Amenity
                icon={<HeartHandshake />}
                title="Warm hospitality"
                text="A welcoming stay for families, couples, and travellers."
              />
              <Amenity
                icon={<Compass />}
                title="Travel enquiries"
                text="A helpful starting point for your Uttarakhand plans."
              />
            </div>
          </div>
        </section>

        <section className="experience-section section-pad section-forest">
          <div className="page-width experience-grid">
            <div className="experience-image">
              <img
                src={valleyView}
                alt="Himalayan valley beyond Hotel Sunrise Inn"
                loading="lazy"
              />
              <div className="experience-badge">
                <Sparkles size={17} />
                <span>
                  Slow down.
                  <br />
                  <em>Stay awhile.</em>
                </span>
              </div>
            </div>
            <div className="experience-copy">
              <p className="eyebrow eyebrow-light">
                <span /> The guest experience
              </p>
              <h2>
                Every stay,
                <br />
                <em>a special mountain memory.</em>
              </h2>
              <p className="lead">
                We believe a good stay is made of small things: a comfortable room, a welcoming
                meal, peaceful surroundings, and the ease of knowing you are in good hands.
              </p>
              <div className="experience-list">
                <div>
                  <CircleCheck size={18} />
                  <span>Comfortable accommodation for restful nights</span>
                </div>
                <div>
                  <CircleCheck size={18} />
                  <span>Warm hospitality throughout your stay</span>
                </div>
                <div>
                  <CircleCheck size={18} />
                  <span>Restaurant moments to share together</span>
                </div>
                <div>
                  <CircleCheck size={18} />
                  <span>A convenient base in the Himalayan hills</span>
                </div>
              </div>
              <button className="button button-gold" onClick={() => handleNavClick("booking")}>
                Plan your stay <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </section>

        <section className="gallery-section section-pad" id="gallery">
          <div className="page-width">
            <div className="section-heading split-heading">
              <div>
                <p className="eyebrow">
                  <span /> A glimpse of Sunrise
                </p>
                <h2>
                  See the feeling
                  <br />
                  <em>for yourself.</em>
                </h2>
              </div>
              <p className="section-note">
                Original moments from the hotel, restaurant, rooms, and landscapes around Kanatal.
                Select a photograph to view it larger.
              </p>
            </div>
            <div className="gallery-grid">
              {galleryItems.map((item, index) => (
                <button
                  key={item.src}
                  className={`gallery-item gallery-item-${index + 1}`}
                  onClick={() => setSelectedImage(item)}
                  aria-label={`Open ${item.title}`}
                >
                  <img src={item.src} alt={item.alt} loading="lazy" />
                  <span className="gallery-caption">
                    <small>{item.category}</small>
                    {item.title}
                    <Plus size={17} />
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="booking-section section-pad section-cream" id="booking">
          <div className="page-width booking-grid">
            <div className="booking-intro">
              <p className="eyebrow">
                <span /> Make it yours
              </p>
              <h2>
                Plan your stay
                <br />
                <em>at Hotel Sunrise Inn.</em>
              </h2>
              <p className="lead">
                Tell us a little about your plans and our team will get back to you directly with
                availability and next steps.
              </p>
              <div className="booking-assurance">
                <CalendarDays size={21} />
                <div>
                  <strong>Enquiry, not confirmation</strong>
                  <span>
                    Availability and final booking details must be confirmed directly by the hotel.
                  </span>
                </div>
              </div>
              <a className="direct-contact" href={telephoneLink}>
                <span className="contact-icon">
                  <Phone size={18} />
                </span>
                <span>
                  <small>Prefer to speak with us?</small>
                  <strong>{phoneNumber}</strong>
                </span>
                <ArrowRight size={17} />
              </a>
            </div>
            <BookingForm
              state={bookingState}
              onSubmit={handleBookingSubmit}
              onWhatsApp={handleBookingWhatsApp}
            />
          </div>
        </section>

        <section className="dining-enquiry section-pad" id="dining-enquiry">
          <div className="page-width dining-grid">
            <div>
              <p className="eyebrow">
                <span /> Come to the table
              </p>
              <h2>
                Enquire about
                <br />
                <em>dining with us.</em>
              </h2>
              <p className="lead">
                Planning a meal at the hotel? Send us your details and we will share the information
                you need.
              </p>
            </div>
            <RestaurantForm
              state={restaurantState}
              onSubmit={handleRestaurantSubmit}
              onWhatsApp={handleRestaurantWhatsApp}
            />
          </div>
        </section>

        <section className="contact-section section-pad section-forest" id="contact">
          <div className="page-width">
            <div className="contact-heading">
              <div>
                <p className="eyebrow eyebrow-light">
                  <span /> Find your way here
                </p>
                <h2>
                  See you in
                  <br />
                  <em>Kanatal.</em>
                </h2>
              </div>
              <p>
                Set among the hills of Tehri Garhwal, Hotel Sunrise Inn & Restaurant is ready to
                welcome you.
              </p>
            </div>
            <div className="contact-grid">
              <div className="contact-details">
                <div className="contact-card">
                  <MapPin size={20} />
                  <div>
                    <small>Address</small>
                    <p>
                      Jaripani, Chamba - Mussoorie Rd, near Kantal, Jadipani, Chamba, Sakalana
                      Range, Uttarakhand 249145, India.
                    </p>
                  </div>
                </div>
                <div className="contact-card">
                  <Phone size={20} />
                  <div>
                    <small>Call the hotel</small>
                    <a href={telephoneLink}>{phoneNumber}</a>
                  </div>
                </div>
                <div className="contact-actions">
                  <a className="button button-gold" href={telephoneLink}>
                    <Phone size={16} /> Call now
                  </a>
                  <a
                    className="button button-outline-light"
                    href={directionsLink}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <ExternalLink size={16} /> Get directions
                  </a>
                </div>
              </div>
              <div className="map-frame">
                <iframe
                  title="Map showing Hotel Sunrise Inn & Restaurant in Kanatal"
                  src={mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="faq-section section-pad" id="faq">
          <div className="page-width faq-grid">
            <div>
              <p className="eyebrow">
                <span /> Good to know
              </p>
              <h2>
                Questions,
                <br />
                <em>answered.</em>
              </h2>
              <p className="section-note">
                If you would like to know anything else, call us directly and our team will be happy
                to help.
              </p>
              <a className="text-link" href={telephoneLink}>
                Speak with the hotel <ArrowRight size={16} />
              </a>
            </div>
            <div className="faq-list">
              {faqs.map((faq, index) => (
                <div
                  className={`faq-item ${openFaq === index ? "faq-open" : ""}`}
                  key={faq.question}
                >
                  <button
                    onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
                    aria-expanded={openFaq === index}
                  >
                    <span>{faq.question}</span>
                    {openFaq === index ? <X size={18} /> : <Plus size={18} />}
                  </button>
                  <div className="faq-answer">
                    <p>{faq.answer}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="page-width footer-main">
          <div className="footer-brand">
            <button className="brand-lockup" onClick={() => handleNavClick("home")}>
              <span className="brand-mark">
                <Mountain size={19} strokeWidth={1.5} />
              </span>
              <span>
                <strong>Sunrise Inn</strong>
                <small>Kanatal · Uttarakhand</small>
              </span>
            </button>
            <p>A peaceful mountain stay with warm hospitality and beautiful surroundings.</p>
            <a href={telephoneLink}>
              <Phone size={15} /> {phoneNumber}
            </a>
          </div>
          <div className="footer-column">
            <h4>Explore</h4>
            <button onClick={() => handleNavClick("about")}>About the hotel</button>
            <button onClick={() => handleNavClick("rooms")}>Guest rooms</button>
            <button onClick={() => handleNavClick("restaurant")}>Restaurant</button>
            <button onClick={() => handleNavClick("destinations")}>Destinations</button>
          </div>
          <div className="footer-column">
            <h4>Connect</h4>
            <button onClick={() => handleNavClick("gallery")}>Gallery</button>
            <button onClick={() => handleNavClick("booking")}>Book now</button>
            <button onClick={() => handleNavClick("contact")}>Contact & location</button>
            <a href={directionsLink} target="_blank" rel="noreferrer">
              Google Maps <ExternalLink size={13} />
            </a>
          </div>
          <div className="footer-address">
            <h4>Find us</h4>
            <p>
              Jaripani, Chamba - Mussoorie Rd,
              <br />
              near Kantal, Jadipani,
              <br />
              Chamba, Uttarakhand 249145
            </p>
            <a
              href={directionsLink}
              target="_blank"
              rel="noreferrer"
              className="text-link footer-link"
            >
              Get directions <ArrowRight size={15} />
            </a>
          </div>
        </div>
        <div className="page-width footer-bottom">
          <span>© {new Date().getFullYear()} Hotel Sunrise Inn & Restaurant</span>
          <span>Made for slow mountain mornings.</span>
        </div>
      </footer>

      <a
        href={telephoneLink}
        className="floating-call"
        aria-label="Call Hotel Sunrise Inn & Restaurant"
      >
        <Phone size={19} />
      </a>
      {selectedImage && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={selectedImage.title}
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="lightbox-close"
            onClick={() => setSelectedImage(null)}
            aria-label="Close gallery"
          >
            <X size={22} />
          </button>
          <div className="lightbox-content" onClick={(event) => event.stopPropagation()}>
            <img src={selectedImage.src} alt={selectedImage.alt} />
            <div>
              <small>{selectedImage.category}</small>
              <h3>{selectedImage.title}</h3>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Amenity({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return (
    <article className="amenity-card">
      <span className="amenity-icon">{icon}</span>
      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  );
}

function BookingForm({
  state,
  onSubmit,
  onWhatsApp,
}: {
  state: FormState;
  onSubmit: (event: FormEvent<HTMLFormElement>) => Promise<void>;
  onWhatsApp: (event: FormEvent<HTMLFormElement>) => void;
}) {
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());
  return (
    <form className="enquiry-form" onSubmit={onSubmit} noValidate>
      <div className="form-row">
        <label>
          Guest name
          <input name="guestName" type="text" placeholder="Your full name" required />
        </label>
        <label>
          Phone number
          <input name="phoneNumber" type="tel" placeholder="e.g. 09528130471" required />
        </label>
      </div>
      <div className="form-row">
        <label>
          Check-in
          <input name="checkIn" type="date" min={today} required />
        </label>
        <label>
          Check-out
          <input name="checkOut" type="date" min={today} required />
        </label>
      </div>
      <div className="form-row">
        <label>
          Adults
          <select name="adults" defaultValue="2">
            <option value="1">1 adult</option>
            <option value="2">2 adults</option>
            <option value="3">3 adults</option>
            <option value="4">4 adults</option>
            <option value="5">5 adults</option>
          </select>
        </label>
        <label>
          Children
          <select name="children" defaultValue="0">
            <option value="0">No children</option>
            <option value="1">1 child</option>
            <option value="2">2 children</option>
            <option value="3">3 children</option>
            <option value="4">4 children</option>
          </select>
        </label>
      </div>
      <label>
        Room preference <span className="optional">Optional</span>
        <input name="roomPreference" type="text" placeholder="Tell us what you would prefer" />
      </label>
      <label>
        Additional message <span className="optional">Optional</span>
        <textarea name="message" rows={3} placeholder="Anything else we should know?" />
      </label>
      <div className="form-actions">
        <button className="button button-dark" type="submit" disabled={state === "sending"}>
          {state === "sending" ? "Sending enquiry..." : "Send booking enquiry"} <Send size={16} />
        </button>
        <button
          className="whatsapp-button"
          type="button"
          onClick={() => {
            const form = document.querySelector<HTMLFormElement>(".enquiry-form");
            if (form) onWhatsApp({ currentTarget: form } as FormEvent<HTMLFormElement>);
          }}
        >
          <MessageCircle size={17} /> Send via WhatsApp
        </button>
      </div>
      {state === "success" && (
        <p className="form-message success">
          <CircleCheck size={16} /> Your enquiry has been sent. The hotel will contact you to
          confirm availability.
        </p>
      )}
      {state === "error" && (
        <p className="form-message error">
          Please check your details and try again, or call the hotel directly.
        </p>
      )}
      <p className="form-note">
        Your enquiry is not a confirmed booking. The hotel will confirm availability and final
        details directly.
      </p>
    </form>
  );
}

function RestaurantForm({
  state,
  onSubmit,
  onWhatsApp,
}: {
  state: FormState;
  onSubmit: (event: FormEvent<HTMLFormElement>) => Promise<void>;
  onWhatsApp: (event: FormEvent<HTMLFormElement>) => void;
}) {
  return (
    <form className="enquiry-form dining-form" onSubmit={onSubmit} noValidate>
      <div className="form-row">
        <label>
          Your name
          <input name="guestName" type="text" placeholder="Your full name" required />
        </label>
        <label>
          Phone number
          <input name="phoneNumber" type="tel" placeholder="Your phone number" required />
        </label>
      </div>
      <label>
        What would you like to know? <span className="optional">Optional</span>
        <textarea name="message" rows={4} placeholder="Tell us about your dining enquiry" />
      </label>
      <div className="form-actions">
        <button className="button button-gold" type="submit" disabled={state === "sending"}>
          {state === "sending" ? "Sending..." : "Send dining enquiry"} <Send size={16} />
        </button>
        <button
          className="whatsapp-button whatsapp-dark"
          type="button"
          onClick={() => {
            const form = document.querySelector<HTMLFormElement>(".dining-form");
            if (form) onWhatsApp({ currentTarget: form } as FormEvent<HTMLFormElement>);
          }}
        >
          <MessageCircle size={17} /> WhatsApp us
        </button>
      </div>
      {state === "success" && (
        <p className="form-message success">
          <CircleCheck size={16} /> Thanks — the hotel will get back to you about dining.
        </p>
      )}
      {state === "error" && (
        <p className="form-message error">Please enter your name and a valid phone number.</p>
      )}
    </form>
  );
}
