import { useState, useEffect, useRef } from "react";

const galleryImages = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&q=80",
    category: "Health Camp",
    title: "Medical Checkup Drive",
    location: "Uttar Pradesh",
    date: "2025",
    span: "wide",
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=800&q=80",
    category: "Awareness",
    title: "Community Awareness Rally",
    location: "Rural District",
    date: "2025",
    span: "normal",
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=800&q=80",
    category: "Education",
    title: "Health Education Session",
    location: "School Campus",
    date: "2025",
    span: "normal",
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1631815589968-fdb09a223b1e?w=800&q=80",
    category: "Consultation",
    title: "Free Doctor Consultation",
    location: "Village Center",
    date: "2025",
    span: "tall",
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1584515933487-779824d29309?w=800&q=80",
    category: "Women Health",
    title: "Women Wellness Program",
    location: "Community Hall",
    date: "2025",
    span: "normal",
  },
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1551190822-a9333d879b1f?w=800&q=80",
    category: "Screening",
    title: "Diagnostic Screening Camp",
    location: "Jan Swasthya Center",
    date: "2025",
    span: "normal",
  },
  {
    id: 7,
    src: "https://images.unsplash.com/photo-1527613426441-4da17471b66d?w=800&q=80",
    category: "Lab Services",
    title: "Mobile Lab Services",
    location: "Dogra Path Lab",
    date: "2025",
    span: "wide",
  },
  {
    id: 8,
    src: "https://images.unsplash.com/photo-1504813184591-01572f98c85f?w=800&q=80",
    category: "Outreach",
    title: "Rural Health Outreach",
    location: "Remote Villages",
    date: "2025",
    span: "normal",
  },
  {
    id: 9,
    src: "https://images.unsplash.com/photo-1666214280557-f1b5022eb634?w=800&q=80",
    category: "Consultation",
    title: "Blood Pressure Screening",
    location: "Urban Camp",
    date: "2025",
    span: "normal",
  },
  {
    id: 10,
    src: "https://images.unsplash.com/photo-1576765608866-5b51046452be?w=800&q=80",
    category: "Health Camp",
    title: "Full Body Checkup Camp",
    location: "Tent Facility",
    date: "2025",
    span: "normal",
  },
  {
    id: 11,
    src: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&q=80",
    category: "Awareness",
    title: "Disease Prevention Drive",
    location: "Open Ground",
    date: "2025",
    span: "normal",
  },
  {
    id: 12,
    src: "https://images.unsplash.com/photo-1588776814546-1ffbb172d936?w=800&q=80",
    category: "Women Health",
    title: "Maternal Health Initiative",
    location: "Primary Center",
    date: "2025",
    span: "wide",
  },
];

export default function GalleryPage() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [visibleCards, setVisibleCards] = useState(new Set());
  const [loaded, setLoaded] = useState(false);
  const cardRefs = useRef({});

  useEffect(() => {
    setTimeout(() => setLoaded(true), 80);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting)
            setVisibleCards((p) => new Set([...p, e.target.dataset.id]));
        }),
      { threshold: 0.08 },
    );
    Object.values(cardRefs.current).forEach((r) => r && observer.observe(r));
    return () => observer.disconnect();
  }, []);

  return (
    <div
      style={{
        fontFamily: "'Mukta', sans-serif",
        background: "#f5f5f5",
        minHeight: "100vh",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Mukta:wght@400;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        :root { --green: #2e8b00; --green-dark: #1e6000; --red: #c0392b; --red-dark: #96281b; --text: #1a1a1a; --text-muted: #555; }

        .gallery-wrap { padding: 24px 32px 48px; max-width: 1400px; margin: 0 auto; }
        .gallery-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; }

        .card { position: relative; overflow: hidden; border-radius: 4px; cursor: pointer; background: #ddd; aspect-ratio: 4/3; border: 2px solid transparent; opacity: 0; transform: translateY(24px); transition: opacity 0.5s ease, transform 0.5s ease, border-color 0.25s, box-shadow 0.25s; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
        .card.col-2 { grid-column: span 2; }
        .card.row-2 { grid-row: span 2; aspect-ratio: auto; }
        .card.visible { opacity: 1; transform: translateY(0); }
        .card:hover { border-color: var(--green); box-shadow: 0 6px 24px rgba(46,139,0,0.2); z-index: 2; }
        .card img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.5s ease; }
        .card:hover img { transform: scale(1.06); }

        .card-overlay { position: absolute; inset: 0; background: linear-gradient(to top, rgba(0,60,0,0.88) 0%, rgba(0,0,0,0.2) 55%, transparent 100%); opacity: 0; transition: opacity 0.3s ease; display: flex; flex-direction: column; justify-content: flex-end; padding: 16px; }
        .card:hover .card-overlay { opacity: 1; }
        .card-badge { display: inline-block; padding: 3px 10px; background: var(--green); color: #fff; font-size: 0.6rem; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; border-radius: 2px; margin-bottom: 6px; width: fit-content; }
        .card-title { font-size: 1rem; font-weight: 700; color: #fff; line-height: 1.3; margin-bottom: 3px; }
        .card-loc { font-size: 0.65rem; color: rgba(255,255,255,0.7); }
        .card-num { position: absolute; top: 8px; right: 10px; background: rgba(0,0,0,0.45); color: #fff; font-size: 0.6rem; font-weight: 700; padding: 2px 7px; border-radius: 2px; }
        .card::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 3px; background: var(--green); z-index: 1; transform: scaleX(0); transform-origin: left; transition: transform 0.3s ease; }
        .card:hover::before { transform: scaleX(1); }

        .lightbox { position: fixed; inset: 0; z-index: 9999; background: rgba(0,0,0,0.88); display: flex; align-items: center; justify-content: center; padding: 24px; animation: lbIn 0.25s ease; }
        @keyframes lbIn { from { opacity: 0; } to { opacity: 1; } }
        .lightbox-box { background: #fff; border-radius: 6px; overflow: hidden; max-width: 860px; width: 100%; box-shadow: 0 24px 80px rgba(0,0,0,0.5); animation: lbUp 0.3s ease; }
        @keyframes lbUp { from { transform: translateY(30px); opacity:0; } to { transform: translateY(0); opacity:1; } }
        .lightbox-img { width: 100%; max-height: 60vh; object-fit: contain; display: block; background: #111; }
        .lightbox-info { padding: 18px 24px; border-top: 3px solid var(--green); display: flex; justify-content: space-between; align-items: center; }
        .lb-badge { background: var(--green); color: #fff; font-size: 0.62rem; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; padding: 3px 10px; border-radius: 2px; display: inline-block; margin-bottom: 6px; }
        .lb-title { font-size: 1.15rem; font-weight: 700; color: var(--text); }
        .lb-meta { font-size: 0.72rem; color: var(--text-muted); margin-top: 3px; }
        .lb-close { background: var(--red); color: #fff; border: none; width: 36px; height: 36px; border-radius: 3px; font-size: 1rem; cursor: pointer; font-weight: 700; transition: background 0.2s; flex-shrink: 0; }
        .lb-close:hover { background: var(--red-dark); }

        .page-wrap { opacity: 0; transition: opacity 0.6s ease; }
        .page-wrap.loaded { opacity: 1; }

        @media(max-width: 768px) {
          .gallery-grid { grid-template-columns: repeat(2,1fr); }
          .card.col-2 { grid-column: span 2; }
        }
      `}</style>

      <div className={`page-wrap ${loaded ? "loaded" : ""}`}>
        <div className="gallery-wrap">
          <div className="gallery-grid">
            {galleryImages.map((img, idx) => (
              <div
                key={img.id}
                ref={(el) => {
                  cardRefs.current[img.id] = el;
                }}
                data-id={img.id}
                className={`card ${img.span === "wide" ? "col-2" : ""} ${img.span === "tall" ? "row-2" : ""} ${visibleCards.has(String(img.id)) ? "visible" : ""}`}
                style={{ transitionDelay: `${(idx % 8) * 0.06}s` }}
                onClick={() => setSelectedImage(img)}
              >
                <img src={img.src} alt={img.title} loading="lazy" />
                <div className="card-num">
                  {String(idx + 1).padStart(2, "0")}
                </div>
                <div className="card-overlay">
                  <div className="card-badge">{img.category}</div>
                  <div className="card-title">{img.title}</div>
                  <div className="card-loc">
                    📍 {img.location} · {img.date}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: 32 }}>
            <button
              style={{
                background: "var(--green)",
                color: "#fff",
                border: "none",
                padding: "12px 36px",
                fontSize: "0.8rem",
                fontWeight: 700,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                cursor: "pointer",
                borderRadius: 3,
                fontFamily: "'Mukta', sans-serif",
                boxShadow: "0 4px 16px rgba(46,139,0,0.3)",
              }}
            >
              Load More Photos
            </button>
          </div>
        </div>
      </div>

      {selectedImage && (
        <div className="lightbox" onClick={() => setSelectedImage(null)}>
          <div className="lightbox-box" onClick={(e) => e.stopPropagation()}>
            <img
              className="lightbox-img"
              src={selectedImage.src}
              alt={selectedImage.title}
            />
            <div className="lightbox-info">
              <div>
                <div className="lb-badge">{selectedImage.category}</div>
                <div className="lb-title">{selectedImage.title}</div>
                <div className="lb-meta">
                  📍 {selectedImage.location} &nbsp;·&nbsp; {selectedImage.date}
                </div>
              </div>
              <button
                className="lb-close"
                onClick={() => setSelectedImage(null)}
              >
                ✕
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
