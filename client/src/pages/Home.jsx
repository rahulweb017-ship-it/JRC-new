import React, { useState, useRef } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import C3DRectangularCubeSlider from '../components/about/C3DRectangularCubeSlider';
import YouTubeLite from '../components/common/YouTubeLite';
import useParallaxImages from '../hooks/useParallaxImages';
import '../styles/home.css';

const heroServiceSlides = [
  {
    id: 'home-remodeling',
    label: 'Home Remodeling',
    title: 'Transform Your Home With Expert Remodeling Services',
    desc: 'From kitchen upgrades to full-home renovations, we deliver high-quality craftsmanship and stress-free project management from start to finish.',
    images: [
      {
        src: '/assets/images/hero-home-remodeling-2.webp',
        alt: 'Original brick home exterior before remodeling'
      },
      {
        src: '/assets/images/hero-home-remodeling-after.webp',
        alt: 'Remodeled white painted brick home exterior with black trim and front porch'
      }
    ],
    path: '/home-remodeling'
  },
  {
    id: 'kitchen',
    label: 'Kitchen',
    title: 'Custom Kitchen Remodeling Built For Everyday Living',
    desc: 'Upgrade your kitchen with custom cabinetry, quartz countertops, modern lighting, and functional layouts tailored to your home.',
    images: [
      {
        src: '/assets/images/hero-kitchen-slide-before.webp',
        alt: 'Kitchen wall opening and demolition in progress during remodel'
      },
      {
        src: '/assets/images/hero-kitchen-slide-after.webp',
        alt: 'Remodeled kitchen with white shaker cabinets, black hardware, and veined quartz peninsula'
      }
    ],
    path: '/kitchen-remodeling'
  },
  {
    id: 'bathroom',
    label: 'Bathroom',
    title: 'Spa-Inspired Bathroom Remodeling & Tile Craftsmanship',
    desc: 'Walk-in glass showers, custom vanities, freestanding tubs, and waterproof tilework designed for lasting comfort.',
    images: [
      {
        src: '/assets/images/hero-bathroom-slide-1.webp',
        alt: 'Luxury walk-in marble shower and floating double vanity with backlit mirror'
      },
      {
        src: '/assets/images/hero-bathroom-slide-2.webp',
        alt: 'Clean white subway tile tub and shower surround with wood vanity'
      }
    ],
    path: '/bathroom-remodeling'
  }
];

const servicesStackList = [
  { name: 'Home Remodeling', path: '/home-remodeling' },
  { name: 'Kitchen Remodeling', path: '/kitchen-remodeling' },
  { name: 'Basement Remodeling', path: '/basement-remodeling' },
  { name: 'Bathroom Remodeling', path: '/bathroom-remodeling' },
  { name: 'JRC Tile', path: '/jrc-tile' },
  { name: 'JRC Decks', path: '/jrc-decks' },
  { name: 'JRC Painting', path: '/jrc-painting' },
  { name: 'JRC Frame And Drywall', path: '/jrc-frame-and-drywall' },
  { name: 'Bathtub Shower Conversions', path: '/bathtub-shower-conversions' },
  { name: 'Junk Removal & Demolition', path: '/junk-removal-demolition' },
  { name: 'Landscape Design', path: '/landscape-design-near-me' },
  { name: 'Floor Installers', path: '/floor-installers' },
  { name: 'Roof Repair', path: '/roof-repair' },
  { name: 'Fast Countertop Services By JRC Countertops', path: '/countertop-services-near-me' }
];

const sec6WhyFeatures = [
  {
    title: 'Residential Renovation',
    desc: 'Residential renovation is transformative process that breathes new life into home enhancing both its functionality and aesthetic appeal single room',
    icon: '/assets/images/sec6-icon-residential-renovation.webp'
  },
  {
    title: 'Design & Planning',
    desc: 'Design & Planning is the foundation of any successful renovation or construction project It involves turning ideas into practical well structured solutions',
    icon: '/assets/images/sec6-icon-design-planning.webp'
  },
  {
    title: 'Turnkey Renovation',
    desc: 'Turnkey renovation offers a complete hassle free solution for transforming space from start to finish from initial design and planning to final execution',
    icon: '/assets/images/sec6-icon-turnkey-renovation.webp'
  }
];

const sec3AccordionItems = [
  {
    id: 'mission',
    title: 'Our Mission',
    body: 'Our mission is to provide high-quality kitchen, bathroom, basement, and full-home remodeling services through expert craftsmanship, transparent communication, and complete project management from start to finish.'
  },
  {
    id: 'vision',
    title: 'Our Vision',
    body: 'To become Colorado\u2019s most trusted home remodeling partner by transforming houses into comfortable, functional, and beautiful living spaces that families enjoy for years to come. We aim to deliver remodeling experiences that are as reliable and stress-free as the results themselves.'
  },
  {
    id: 'value',
    title: 'Our Value',
    body: 'To become Colorado\u2019s most trusted home remodeling partner by transforming houses into comfortable, functional, and beautiful living spaces that families enjoy for years to come. We aim to deliver remodeling experiences that are as reliable and stress-free as the results themselves.'
  }
];

const homeYouTubeShorts = [
  { id: 'qYmNisQRqJY', title: 'kitchen Remodeling | JRC Colorado | Testimonial' },
  { id: 'N2gZoxeZ-Do', title: 'Bathroom Remodeling Services | Colorado' },
  { id: 'QaoNyK-t6jE', title: 'BATH REMODLING' },
  { id: 'AzZqkkGm_OU', title: 'Transform Your Bathroom Starting at ' },
  { id: 'G425lEXqgPs', title: 'Bathroom Remodeling Starting at ' },
  { id: 'VtiwBycFHIo', title: 'Jrc hook' }
];

const homeShowcaseVideos = [
  {
    id: 'walkthrough',
    title: 'Project Walkthrough',
    caption: 'A completed JRC remodel, start to finish.',
    src: '/assets/videos/jrc-project-walkthrough.mp4',
    poster: '/assets/videos/posters/jrc-project-walkthrough.webp',
    length: '0:40'
  },
  {
    id: 'highlights',
    title: 'Project Highlights',
    caption: 'A closer look at the detail and craftsmanship.',
    src: '/assets/videos/jrc-project-highlights.mp4',
    poster: '/assets/videos/posters/jrc-project-highlights.webp',
    length: '0:25'
  }
];

const featureTabServices = [
  {
    id: "kitchen-remodel",
    title: "Kitchen Remodeling",
    desc: "At JRC Home Remodeling, we specialize in high-quality kitchen remodeling that enhances both style and functionality. Whether you're looking for custom cabinetry, luxury countertops, modern backsplashes, or a full kitchen makeover, our team delivers expert craftsmanship tailored to your vision.",
    image: "/assets/images/sec5-kitchen-tab.webp",
    path: "/kitchen-remodeling",
    highlights: [
      "Manufacturer Quality Equipment",
      "Use Premium Paints And Materials",
      "100% Satisfaction Guarantee"
    ]
  },
  {
    id: "bathroom-remodel",
    title: "Bathroom Remodeling",
    desc: "Do you want to make the most out of your basement? We are precisely who you are looking for when it comes to a full-service remodeling company. We've been remodeling, replacing, fixing, and repairing basements and other stuff for eight years now, and our Foreman has been in the business for 45 years. There is no need to keep searching the web for 'Basement Contractors near me' because you have found one of the best.",
    image: "/assets/images/sec5-bathroom-tab.webp",
    path: "/bathroom-remodeling",
    highlights: [
      "Manufacturer Quality Equipment",
      "Use Premium Paints And Materials",
      "100% Satisfaction Guarantee"
    ]
  },
  {
    id: "basement-remodel",
    title: "Basement Remodeling",
    desc: "Looking to add more living space, increase your home's value, or create the ultimate entertainment area? At JRC Home Remodeling, we specialize in high-quality basement remodels that turn underutilized spaces into beautiful, functional living areas.",
    image: "/assets/images/basement-renovation-scaffolding.webp",
    path: "/basement-remodeling",
    highlights: [
      "Manufacturer Quality Equipment",
      "Use Premium Paints And Materials",
      "100% Satisfaction Guarantee"
    ]
  },
  {
    id: "deck-installation",
    title: "Deck Installation",
    desc: "Affordable Deck Installers Near You: Enhance Your Outdoor Space in Just 2 Days! JRC Deck Builders is your premier destination for high-quality, affordable deck installations right in your neighborhood. Are you dreaming of transforming your outdoor space into a beautiful haven for relaxation and entertainment? Look no further! Our team of experienced professionals is here to turn your vision into reality, all within a timeframe that fits your schedule and budget.",
    image: "/assets/images/deck-installation-luxury.webp",
    path: "/jrc-decks",
    highlights: [
      "Manufacturer Quality Equipment",
      "Use Premium Paints And Materials",
      "100% Satisfaction Guarantee"
    ]
  },
  {
    id: "floor-installation",
    title: "Floor Installation",
    desc: "Looking for reliable floor installation near me? JRC Floor Installers is your go-to team for expert craftsmanship and high-quality flooring solutions. We specialize in installing laminate floors, luxury vinyl plank (LVP), ceramic flooring, and more?all with attention to detail and service you can count on.",
    image: "/assets/images/floor-installation-worker.webp",
    path: "/floor-installers",
    highlights: [
      "Manufacturer Quality Equipment",
      "Use Premium Paints And Materials",
      "100% Satisfaction Guarantee"
    ]
  },
  {
    id: "painting-service",
    title: "Painting Service",
    desc: "Looking for reliable floor installation near me? JRC Floor Installers is your go-to team for expert craftsmanship and high-quality flooring solutions. We specialize in installing laminate floors, luxury vinyl plank (LVP), ceramic flooring, and more?all with attention to detail and service you can count on.",
    image: "/assets/images/painting-electrical-scaffolding.webp",
    path: "/jrc-painting",
    highlights: [
      "Manufacturer Quality Equipment",
      "Use Premium Paints And Materials",
      "100% Satisfaction Guarantee"
    ]
  }
];



export default function Home() {
  const [activeTab, setActiveTab] = useState('kitchen-remodel');
  const [openSec3Accordion, setOpenSec3Accordion] = useState('mission');
  const pageRef = useRef(null);
  const heroSwiperRef = useRef(null);
  const [activeHeroSlide, setActiveHeroSlide] = useState(0);
  const [heroHasAnimated, setHeroHasAnimated] = useState(false);
  const [playingVideo, setPlayingVideo] = useState(null);
  const videoRefs = useRef({});
  const shortsSwiperRef = useRef(null);
  const playingShortRef = useRef(null);
  const [playingShort, setPlayingShort] = useState(null);

  const handleShortPlay = (id) => {
    playingShortRef.current = id;
    setPlayingShort(id);
    shortsSwiperRef.current?.autoplay?.stop();
  };

  // Swiper keeps the first handler it was given, so read the playing id from
  // a ref rather than from state captured in this closure.
  const handleShortsSlideChange = (swiper) => {
    const playingId = playingShortRef.current;
    if (!playingId) return;
    const total = homeYouTubeShorts.length;
    const index = homeYouTubeShorts.findIndex((clip) => clip.id === playingId);
    const perView = Math.max(1, Math.floor(Number(swiper.params.slidesPerView) || 1));
    const offset = (index - swiper.realIndex + total) % total;
    if (offset >= perView) {
      playingShortRef.current = null;
      setPlayingShort(null);
      swiper.autoplay?.start();
    }
  };

  // Only one clip runs at a time — starting one stops the other
  const handleVideoPlay = (id, startPlayback = false) => {
    Object.entries(videoRefs.current).forEach(([key, el]) => {
      if (el && key !== id) el.pause();
    });
    setPlayingVideo(id);
    if (startPlayback) {
      const el = videoRefs.current[id];
      if (el) {
        const started = el.play();
        if (started && typeof started.catch === 'function') started.catch(() => {});
      }
    }
  };

  // Drift every content photo against the scroll direction
  useParallaxImages(pageRef);

  const currentTabContent = featureTabServices.find((s) => s.id === activeTab) || featureTabServices[0];
  const currentHeroSlide = heroServiceSlides[activeHeroSlide] || heroServiceSlides[0];

  return (
    <>
      <Helmet>
        <title>Denver Home Remodeling | From Outdated to Outstanding By JRC</title>
        <meta name="description" content="Denver home remodelers. Transform your home with expert remodeling services. Get a free estimate!" />
        <link rel="canonical" href="https://jrchomeremodeling.com/" />
      </Helmet>

      <article className="home-page-mockup" ref={pageRef}>
        {/* ==========================================
            SECTION 1: FULL-WIDTH 50/50 HERO SLIDER
           ========================================== */}
        <section className="home-sec1-hero">
          <div className="home-hero-slider">
            <Swiper
              modules={[Navigation, Pagination, Autoplay]}
              loop={true}
              speed={800}
              grabCursor={true}
              autoplay={{
                delay: 5200,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }}
              onSwiper={(swiper) => {
                heroSwiperRef.current = swiper;
              }}
              onSlideChange={(swiper) => {
                setActiveHeroSlide((prev) => {
                  if (prev !== swiper.realIndex) setHeroHasAnimated(true);
                  return swiper.realIndex;
                });
              }}
              className="home-hero-swiper"
            >
              {heroServiceSlides.map((slide, idx) => (
                <SwiperSlide key={slide.id}>
                  <div className="home-hero-slide-split">
                    {slide.images.map((photo, photoIdx) => (
                      <div className="home-hero-slide-half" key={`${slide.id}-${photoIdx}`}>
                        <img
                          src={photo.src}
                          alt={photo.alt}
                          className="home-hero-slide-img"
                          loading={idx === 0 ? 'eager' : 'lazy'}
                          fetchPriority={idx === 0 ? 'high' : undefined}
                          decoding="async"
                        />
                        <span
                          className={`home-hero-ba-badge ${photoIdx === 0 ? 'is-before' : 'is-after'}`}
                        >
                          {photoIdx === 0 ? (
                            <>
                              <span className="home-hero-ba-dot" aria-hidden="true" />
                              <span>BEFORE</span>
                            </>
                          ) : (
                            <>
                              <svg
                                className="home-hero-ba-icon"
                                viewBox="0 0 24 24"
                                width="13"
                                height="13"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="3"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                              >
                                <polyline points="20 6 9 17 4 12" />
                              </svg>
                              <span>AFTER</span>
                            </>
                          )}
                        </span>
                      </div>
                    ))}
                    <div className="home-hero-slide-scrim" aria-hidden="true" />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>

            {/* Bottom Overlay: Left-Bottom Content + Two Buttons, Right-Bottom Prev/Next Arrows */}
            <div className="home-hero-overlay">
              <div className="home-hero-fluid-container home-hero-overlay-inner">
                <div className="home-hero-left-content">
                  <div
                    className={heroHasAnimated ? 'home-hero-text-anim' : undefined}
                    key={heroHasAnimated ? currentHeroSlide.id : 'initial'}
                  >
                    <div className="home-hero-pill">
                      <span>WELCOME TO JRC</span>
                      <span className="home-hero-pill-sep" aria-hidden="true">&bull;</span>
                      <span>{currentHeroSlide.label}</span>
                    </div>
                    <h1 className="home-hero-overlay-title">{currentHeroSlide.title}</h1>
                    <p className="home-hero-overlay-desc">{currentHeroSlide.desc}</p>
                  </div>
                  <div className="home-sec1-cta-group">
                    <Link to="/contact-us" className="home-btn-orange">
                      <span>Get Free Estimate</span>
                      <span className="home-btn-arrow">➔</span>
                    </Link>
                    <a href="tel:3034182167" className="home-btn-blue">
                      <span>Call Now 303-418-2167</span>
                    </a>
                  </div>
                </div>

                <div className="home-hero-right-controls">
                  <div className="home-hero-nav">
                    <button
                      type="button"
                      className="home-hero-arrow-btn"
                      onClick={() => heroSwiperRef.current?.slidePrev()}
                      aria-label="Previous service slide"
                    >
                      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <polyline points="15 18 9 12 15 6" />
                      </svg>
                    </button>
                    <button
                      type="button"
                      className="home-hero-arrow-btn"
                      onClick={() => heroSwiperRef.current?.slideNext()}
                      aria-label="Next service slide"
                    >
                      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <polyline points="9 18 15 12 9 6" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==========================================
            SECTION 2: WHAT WE DO (EXPERT SERVICES & SHOWCASE)
           ========================================== */}
        <section className="home-sec2-navy">
          <div className="hr-container">
            <div className="home-sec-header text-center">
              <div className="home-pill-whatwedo">
                WHAT WE DO
              </div>
              <h2 className="home-sec-title text-white">
                Your Trusted Experts In <br />
                Professional Remodeling Services
              </h2>
            </div>

            {/* 3 Feature Cards */}
            <div className="home-sec2-features-grid">
              <div className="home-sec2-feature-card">
                <div className="home-sec2-icon-wrapper">
                  <img loading="lazy" decoding="async"
                    src="/assets/images/sec2-icon-remodel.webp"
                    alt="Remodel Refresh Reimagine"
                    className="home-sec2-icon-img"
                  />
                </div>
                <h3 className="home-sec2-feature-title">Remodel Refresh Reimagine</h3>
                <p className="home-sec2-feature-desc">
                  Upgrade comfort style and property value with expert remodeling solutions
                </p>
              </div>

              <div className="home-sec2-feature-card">
                <div className="home-sec2-icon-wrapper">
                  <img loading="lazy" decoding="async"
                    src="/assets/images/sec2-icon-bathroom.webp"
                    alt="Smart Bathroom Upgrades"
                    className="home-sec2-icon-img"
                  />
                </div>
                <h3 className="home-sec2-feature-title">Smart Bathroom Upgrades</h3>
                <p className="home-sec2-feature-desc">
                  Modern fixtures elegant finishes and functional improvements
                </p>
              </div>

              <div className="home-sec2-feature-card">
                <div className="home-sec2-icon-wrapper">
                  <img loading="lazy" decoding="async"
                    src="/assets/images/sec2-icon-home.webp"
                    alt="Full Home Transformations"
                    className="home-sec2-icon-img"
                  />
                </div>
                <h3 className="home-sec2-feature-title">Full Home Transformations</h3>
                <p className="home-sec2-feature-desc">
                  Custom renovation solutions designed around your lifestyle
                </p>
              </div>
            </div>

            {/* Construction Showcase Video Grid */}
            {/* Construction Showcase Video Slider */}
            <div className="home-sec2-showcase-slider-container">
              <Swiper
                loop={true}
                modules={[Navigation, Pagination, Autoplay]}
                spaceBetween={20}
                slidesPerView={1}
                navigation
                pagination={{ clickable: true }}
                autoplay={{ delay: 5000, disableOnInteraction: false }}
                breakpoints={{
                  640: { slidesPerView: 2 },
                  1024: { slidesPerView: 4 }
                }}
                className="home-sec2-video-swiper"
                onSwiper={(swiper) => {
                  shortsSwiperRef.current = swiper;
                }}
                onSlideChange={handleShortsSlideChange}
              >
                {homeYouTubeShorts.map((clip) => (
                  <SwiperSlide key={clip.id}>
                    <div className="home-sec2-iframe-wrapper">
                      <YouTubeLite
                        id={clip.id}
                        title={clip.title}
                        active={playingShort === clip.id}
                        onPlay={() => handleShortPlay(clip.id)}
                      />
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
        </section>

        {/* ==========================================
            SECTION 3: WELCOME & ABOUT NARRATIVE (3-COL SPLIT)
           ========================================== */}
        <section className="home-sec3-welcome">
          <div className="hr-container home-sec3-grid">
            {/* Col 1: Text Intro */}
            <div className="home-sec3-col1">
              <h2 className="home-sec3-title">Welcome To JRC Home Remodeling</h2>
              <p className="home-sec3-p">
                We specialize in kitchen bathroom and basement remodeling backed by experience from over 40 successful renovation projects.
              </p>
              <p className="home-sec3-p">
                Our project managers guide every step of your remodel so the stress stays with us not you.
              </p>
              <p className="home-sec3-p">
                Whether upgrading one room or your entire home our goal is to increase comfort function and long-term value.
              </p>
              <div style={{ marginTop: '28px' }}>
                <Link to="/contact-us" className="home-btn-orange">
                  <span>Request Free Estimate</span>
                  <span className="home-btn-arrow">&rarr;</span>
                </Link>
              </div>
            </div>

            {/* Col 2: Center Image Card */}
            <div className="home-sec3-col2">
              <div className="home-sec3-img-card">
                <img loading="lazy" decoding="async"
                  src="/assets/images/sec3-welcome-center.webp"
                  alt="Remodeled master bathroom with arched backlit mirrors, marble vanity, and walk-in shower"
                  className="home-sec3-img"
                  data-parallax
                />
              </div>
            </div>

            {/* Col 3: Accordion Menu (Mission, Vision, Value) */}
            <div className="home-sec3-col3">
              <div className="home-accordion-list">
                {sec3AccordionItems.map((item) => {
                  const isOpen = openSec3Accordion === item.id;
                  return (
                    <div
                      className={`home-accordion-item ${isOpen ? 'is-open' : ''}`}
                      key={item.id}
                    >
                      <button
                        type="button"
                        className="home-accordion-header"
                        aria-expanded={isOpen}
                        aria-controls={`sec3-panel-${item.id}`}
                        onClick={() => setOpenSec3Accordion(isOpen ? null : item.id)}
                      >
                        <span className="home-accordion-title">{item.title}</span>
                        <span className="home-accordion-toggle-btn" aria-hidden="true">
                          <svg
                            className="home-accordion-chevron"
                            viewBox="0 0 24 24"
                            width="14"
                            height="14"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="3"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <polyline points="6 9 12 15 18 9" />
                          </svg>
                        </span>
                      </button>

                      {/* Always rendered so the open/close height can animate */}
                      <div
                        className="home-accordion-panel"
                        id={`sec3-panel-${item.id}`}
                      >
                        <div className="home-accordion-panel-clip">
                          <div className="home-accordion-body">
                            <p>{item.body}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ==========================================
            SECTION 4: INFINITE MARQUEE SERVICES TICKER (76PX)
           ========================================== */}
        <section className="home-sec4-services-list">
          <div className="home-marquee-wrapper">
            <div className="home-marquee-track">
              {[...servicesStackList, ...servicesStackList].map((item, idx) => (
                <div key={idx} className="home-marquee-item">
                  <Link to={item.path} className="home-marquee-link">
                    {item.name}
                  </Link>
                  <span className="home-marquee-separator">&bull;</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ==========================================
            SECTION 5: FEATURE SHOWCASE (BEIGE INTERACTIVE TABS)
           ========================================== */}
        <section className="home-sec5-beige">
          <div className="hr-container">
            <div className="home-sec-header text-center">
              <div className="home-pill-beige">OUR SERVICES</div>
              <h2 className="home-sec-title">
                Your Trusted Experts In Professional Remodeling Services
              </h2>
            </div>

            <div className="home-sec5-tabs-grid">
              {/* Left Column: Vertical Tabs Menu */}
              <div className="home-sec5-tabs-menu">
                {featureTabServices.map((service) => (
                  <button
                    key={service.id}
                    type="button"
                    className={`home-tab-btn ${activeTab === service.id ? 'home-tab-active' : ''}`}
                    onClick={() => setActiveTab(service.id)}
                  >
                    <span>{service.title}</span>
                    <span className="home-tab-arrow">➔</span>
                  </button>
                ))}
              </div>

              {/* Right Column: Active Service Display Card */}
              <div className="home-sec5-card">
                <div className="home-card-left">
                  <img loading="lazy" decoding="async"
                    src={currentTabContent.image}
                    alt={currentTabContent.title}
                    className="home-card-img"
                    data-parallax
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = '/assets/images/33190.jpg';
                    }}
                  />
                </div>
                <div className="home-card-right">
                  <h3 className="home-card-title">{currentTabContent.title}</h3>
                  <p className="home-card-desc">{currentTabContent.desc}</p>
                  
                  <ul className="home-card-bullets">
                    {currentTabContent.highlights.map((h, i) => (
                      <li key={i} className="home-card-bullet-item">
                        <span className="home-check-icon">✓</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <Link to={currentTabContent.path || "/services"} className="loc-btn-orange" style={{ marginTop: '20px' }}>
                    <span>BROWSE MORE</span>
                    <span>➔</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==========================================
            SECTION 6: WHY CHOOSE JRC HOME REMODELING
           ========================================== */}
        <section className="home-sec6-why">
          <div className="hr-container">
            <div className="home-sec-header text-center">
              <div className="home-pill-gray">LATEST PROJECT</div>
              <h2 className="home-sec-title">
                Why Choose JRC Home Remodeling For Your Remodeling Services
              </h2>
            </div>

            <div className="home-sec6-grid">
              {/* Left Column: 3 Feature Items */}
              <div className="home-sec6-left">
                {sec6WhyFeatures.map((feature) => (
                  <div className="home-why-feature" key={feature.title}>
                    <img
                      src={feature.icon}
                      alt=""
                      aria-hidden="true"
                      className="home-why-icon"
                      loading="lazy"
                    />
                    <div className="home-why-feature-body">
                      <h3 className="home-why-feature-title">{feature.title}</h3>
                      <p className="home-why-feature-desc">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Right Column: Why Choose Us Photo */}
              <div className="home-sec6-right">
                <div className="home-why-img-card">
                  <img
                    src="/assets/images/sec6-why-choose.webp"
                    alt="JRC Home Remodeling craftsman finishing a kitchen remodel opening onto an outdoor dining area"
                    className="home-why-img"
                    data-parallax
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==========================================
            SECTION 7: PORTFOLIO SHOWCASE ("SEE THE DIFFERENCE...")
           ========================================== */}
        <section className="home-sec7-portfolio">
          <div className="hr-container">
            <div className="home-sec-header text-center">
              <div className="home-pill-gray">OUR PORTFOLIO</div>
              <h2 className="home-sec-title">
                See The Difference Professional Remodeling Makes
              </h2>
            </div>

            <div className="home-sec7-grid">
              <div className="home-portfolio-card">
                <img loading="lazy" decoding="async"
                  src="/assets/images/photo-1756079664354-34944e001f6d.webp"
                  alt="Master Bedroom Remodel"
                  className="home-portfolio-img"
                  data-parallax
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = '/assets/images/33190.jpg';
                  }}
                />
              </div>

              <div className="home-portfolio-card">
                <img loading="lazy" decoding="async"
                  src="/assets/images/photo-1765745518752-68a289300789.webp"
                  alt="Modern Kitchen Island Remodel"
                  className="home-portfolio-img"
                  data-parallax
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = '/assets/images/33190.jpg';
                  }}
                />
              </div>

              <div className="home-portfolio-card">
                <img loading="lazy" decoding="async"
                  src="/assets/images/photo-1769253523308-f7bff35c60b1.webp"
                  alt="Bathroom Vanity Remodel"
                  className="home-portfolio-img"
                  data-parallax
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = '/assets/images/33190.jpg';
                  }}
                />
              </div>
            </div>
          </div>
        </section>

        {/* ==========================================
            SECTION 8: VIDEO SHOWCASE ("SEE THE WORK IN MOTION")
           ========================================== */}
        <section className="home-sec8-video">
          <div className="hr-container">
            <div className="home-sec-header text-center">
              <div className="home-pill-gray">ON THE JOB</div>
              <h2 className="home-sec-title">See The Work In Motion</h2>
              <p className="home-sec8-sub">
                Step onto a JRC job site and see the craft behind the finished room.
              </p>
            </div>

            <div className="home-sec8-grid">
              {homeShowcaseVideos.map((clip) => {
                const isPlaying = playingVideo === clip.id;
                return (
                  <div
                    className={`home-sec8-card ${isPlaying ? 'is-playing' : ''}`}
                    key={clip.id}
                  >
                    <video
                      ref={(el) => { videoRefs.current[clip.id] = el; }}
                      className="home-sec8-video-el"
                      src={clip.src}
                      poster={clip.poster}
                      preload="none"
                      playsInline
                      controls={isPlaying}
                      onPlay={() => handleVideoPlay(clip.id)}
                      onPause={() => setPlayingVideo((current) => (current === clip.id ? null : current))}
                      onEnded={() => setPlayingVideo(null)}
                    />

                    {/* Poster overlay — hidden once the clip is running */}
                    <div className="home-sec8-overlay" aria-hidden={isPlaying}>
                      <span className="home-sec8-length">{clip.length}</span>

                      <button
                        type="button"
                        className="home-sec8-play"
                        onClick={() => handleVideoPlay(clip.id, true)}
                        aria-label={`Play ${clip.title}`}
                      >
                        <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
                          <path d="M8 5.14v13.72a.5.5 0 0 0 .77.42l10.4-6.86a.5.5 0 0 0 0-.84L8.77 4.72a.5.5 0 0 0-.77.42Z" />
                        </svg>
                      </button>

                      <div className="home-sec8-caption">
                        <h3 className="home-sec8-title">{clip.title}</h3>
                        <p className="home-sec8-text">{clip.caption}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
        {/* ==========================================
            SECTION 9: TESTIMONIALS (DARK NAVY 3D CUBE)
           ========================================== */}
        <section className="about-sec5-section" style={{ backgroundColor: "#132B45", color: "#FFFFFF" }}>
          <div
            className="hr-container"
            style={{
              width: '100%',
              maxWidth: '1650px',
              margin: '0 auto',
              padding: '0 24px'
            }}
          >
            <div style={{ marginBottom: '40px' }}>
              <div
                style={{
                  display: 'inline-block',
                  backgroundColor: 'rgba(255, 255, 255, 0.15)',
                  padding: '8px 20px',
                  borderRadius: '50px',
                  fontSize: '13px',
                  fontWeight: '600',
                  letterSpacing: '1.6px',
                  textTransform: 'uppercase',
                  color: '#FFFFFF',
                  marginBottom: '16px'
                }}
              >
                <span style={{ color: '#FFB800', marginRight: '6px' }}>●</span>
                LATEST PROJECT
              </div>

              <h2 className="about-sec5-heading">
                What Our Clients Say <br />
                About Our Painting Company
              </h2>
            </div>

            <div className="about-sec5-grid">
              {/* Left Column: Cityscape Photo Card with Avatar Stack */}
              <div
                className="about-sec5-left-card"
                style={{
                  position: 'relative',
                  borderRadius: '20px',
                  overflow: 'hidden',
                  minHeight: '380px',
                  height: '380px',
                  backgroundImage: "url('/assets/images/about/about-city-bg.webp')",
                  backgroundPosition: 'center center',
                  backgroundSize: 'cover',
                  boxShadow: '0 12px 30px rgba(0,0,0,0.25)',
                  display: 'flex',
                  alignItems: 'flex-end'
                }}
              >
                {/* Gradient tint over image */}
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 60%)'
                  }}
                />

                {/* Overlapping Avatars & Text Badge */}
                <div
                  style={{
                    position: 'relative',
                    zIndex: 2,
                    padding: '24px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '16px'
                  }}
                >
                  <div style={{ display: 'flex' }}>
                    <img loading="lazy" decoding="async"
                      src="/assets/images/about/user9.webp"
                      alt="Customer"
                      style={{
                        width: '44px',
                        height: '44px',
                        borderRadius: '50%',
                        border: '2px solid #FFFFFF',
                        objectFit: 'cover'
                      }}
                    />
                    <img loading="lazy" decoding="async"
                      src="/assets/images/about/user8.webp"
                      alt="Customer"
                      style={{
                        width: '44px',
                        height: '44px',
                        borderRadius: '50%',
                        border: '2px solid #FFFFFF',
                        objectFit: 'cover',
                        marginLeft: '-12px'
                      }}
                    />
                    <img loading="lazy" decoding="async"
                      src="/assets/images/about/user7.webp"
                      alt="Customer"
                      style={{
                        width: '44px',
                        height: '44px',
                        borderRadius: '50%',
                        border: '2px solid #FFFFFF',
                        objectFit: 'cover',
                        marginLeft: '-12px'
                      }}
                    />
                  </div>
                  <div style={{ fontSize: '15px', fontWeight: '600', color: '#FFFFFF', lineHeight: '1.35' }}>
                    Trusted By <span style={{ color: '#F45404' }}>1000+</span>
                    <br />
                    Satisfied Customers
                  </div>
                </div>
              </div>

              {/* Right Column: 3D Rectangular Cube Rotating Testimonial Slider */}
              <C3DRectangularCubeSlider />
            </div>
          </div>
        </section>
      </article>
    </>
  );
}

