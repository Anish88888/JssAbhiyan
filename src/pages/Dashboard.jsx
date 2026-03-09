// import { useState, useEffect } from "react";
// import myGovLogo from "../assets/jss1.png";
// import unicefLogo from "../assets/jss2.png";
// import nitiAayogLogo from "../assets/jss3.jpeg";
// import msmeLogo from "../assets/jss4.png";
// import logo from "../assets/img0.png";
// import swachhBharat from "../assets/Swachh.png";
// import appImg1 from "../assets/img2b.png";
// import appImg2 from "../assets/img1.png";
// import appImg3 from "../assets/img3a.png";
// import logo1 from "../assets/jss.png";
// import AboutPage from "./AboutPage";
// import MembershipPage from "./MembershipPage";
// import ServicesPage from "./ServicesPage";
// import JobsPage from "./JobsPage";
// import NotificationsPage from "./NotificationsPage";
// import GalleryPage from "./GalleryPage";
// import VerificationPage from "./VerificationPage";
// import ContactsPage from "./ContactsPage";

// const GREEN = "#3AB000";
// const BLUE_TEXT = "#1a56c4";

// const slides = [
//   "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1100&q=80",
//   "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=1100&q=80",
//   "https://images.unsplash.com/photo-1593491205049-7f032d28cf01?w=1100&q=80",
//   "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=1100&q=80",
// ];

// const navLinks = [
//   { label: "HOME", page: "home" },
//   { label: "ABOUT US", page: "about" },
//   { label: "MEMBERSHIPS & BENIFITS", page: "membership" },
//   { label: "SERVICES", page: "services" },
//   { label: "JOBS & CARRIERS", page: "jobs" },
//   { label: "NOTIFICATIONS", page: "notifications" },
//   { label: "GALLERY", page: "gallery" },
//   { label: "Verification", page: "verification" },
//   { label: "CONTACTS", page: "contacts" },
// ];

// const vacancies = [
//   "Recruitment for the Posts of District Manager Advt. No. JSSA/REQ/01/2025/P–III / जिला प्रबंधक पद हेतु भर्ती विज्ञप्ति संख्या: JSSA/REQ/01/2025/P–III",
//   "Recruitment for the Posts of Block Supervisor cum Panchayat Executive Advt. No. JSSA/REQ/02/2025/P–III / प्रखंड पर्यवेक्षक सह पंचायत कार्यपालक विज्ञप्ति संख्या",
//   "Panchayat Executive Advt. No. JSSA/REQ/03/2025/P–III / पंचायत कार्यपालक के पदों विज्ञप्ति संख्या – JSSA/REQ/03/2025/P–III",
// ];

// const results = [
//   ">> प्रथम मेधा सूची जिला प्रबंधक / First Merit List District Manager Advt.No: JSSA/REQ/01/2025/P–III",
//   ">> प्रथम मेधा सूची प्रखंड पर्यवेक्षक सह पंचायत कार्यपालक / First Merit List Block Supervisor Cum Panchayat Executive Advt.No: JSSA/REQ/02/2025/P–III",
//   ">> प्रथम मेधा सूची पंचायत कार्यपालक / First Merit List Panchayat Executive Advt.No: JSSA/REQ/03/2025/P–III",
// ];

// function Logo({ size = 100 }) {
//   return (
//     <img
//       src={logo}
//       alt="JSS Abhiyan Logo"
//       style={{
//         width: size * 3,
//         height: "auto",
//         objectFit: "contain",
//         flexShrink: 0,
//         marginLeft: 50,
//       }}
//     />
//   );
// }

// function SwachhBharat() {
//   return (
//     <img
//       src={swachhBharat}
//       alt="Swachh Bharat"
//       style={{ width: 220, height: "auto", objectFit: "contain" }}
//     />
//   );
// }

// function Marquee({ items }) {
//   return (
//     <div
//       style={{
//         overflow: "hidden",
//         whiteSpace: "nowrap",
//         padding: "8px 0",
//         flex: 1,
//       }}
//     >
//       <div
//         className="marquee-inner"
//         style={{ display: "inline-flex", gap: 64 }}
//       >
//         {[...items, ...items].map((item, i) => (
//           <a
//             key={i}
//             href="#"
//             style={{
//               color: "#1d4ed8",
//               fontWeight: 600,
//               fontSize: 14,
//               flexShrink: 0,
//               textDecoration: "none",
//             }}
//             onMouseEnter={(e) => (e.target.style.textDecoration = "underline")}
//             onMouseLeave={(e) => (e.target.style.textDecoration = "none")}
//           >
//             {item}
//           </a>
//         ))}
//       </div>
//     </div>
//   );
// }

// const PersonIcon = () => (
//   <svg width="48" height="48" viewBox="0 0 46 46" fill="#2a2a2a">
//     <circle cx="23" cy="14" r="9" />
//     <ellipse cx="23" cy="36" rx="14" ry="9" />
//   </svg>
// );

// const DoctorIcon = () => (
//   <svg width="48" height="48" viewBox="0 0 46 46" fill="#2a2a2a">
//     <circle cx="23" cy="11" r="8" />
//     <path d="M9 46 Q9 29 23 29 Q37 29 37 46Z" />
//     <circle
//       cx="31"
//       cy="39"
//       r="4"
//       fill="none"
//       stroke="#2a2a2a"
//       strokeWidth="2"
//     />
//     <path
//       d="M27 35 Q25 25 21 23"
//       fill="none"
//       stroke="#2a2a2a"
//       strokeWidth="2"
//     />
//   </svg>
// );

// const YogaIcon = () => (
//   <svg
//     width="48"
//     height="48"
//     viewBox="0 0 46 46"
//     fill="none"
//     stroke="#2a2a2a"
//     strokeWidth="2.2"
//     strokeLinecap="round"
//   >
//     <circle cx="23" cy="9" r="5" fill="#2a2a2a" stroke="none" />
//     <line x1="23" y1="14" x2="23" y2="27" />
//     <line x1="23" y1="19" x2="8" y2="25" />
//     <line x1="23" y1="19" x2="38" y2="25" />
//     <line x1="23" y1="27" x2="15" y2="38" />
//     <line x1="23" y1="27" x2="31" y2="38" />
//     <line x1="15" y1="38" x2="25" y2="33" />
//     <line x1="31" y1="38" x2="21" y2="33" />
//   </svg>
// );

// function CertSlider() {
//   const [current, setCurrent] = useState(0);
//   const certImages = [
//     "https://via.placeholder.com/400x200?text=Certificate+1",
//     "https://via.placeholder.com/400x200?text=Certificate+2",
//     "https://via.placeholder.com/400x200?text=Certificate+3",
//     "https://via.placeholder.com/400x200?text=Certificate+4",
//   ];
//   const total = certImages.length;
//   const visibleCount = 4;
//   const prev = () => setCurrent((c) => Math.max(0, c - 1));
//   const next = () => setCurrent((c) => Math.min(total - visibleCount, c + 1));

//   return (
//     <div
//       style={{
//         maxWidth: 1000,
//         margin: "0 auto 32px",
//         position: "relative",
//         padding: "0 40px",
//       }}
//     >
//       <div style={{ overflow: "hidden" }}>
//         <div
//           style={{
//             display: "flex",
//             gap: 16,
//             transform: `translateX(-${current * (100 / visibleCount)}%)`,
//             transition: "transform 0.4s ease",
//           }}
//         >
//           {certImages.map((src, i) => (
//             <div
//               key={i}
//               style={{
//                 flexShrink: 0,
//                 borderRadius: 12,
//                 overflow: "hidden",
//                 border: "1px solid #e5e7eb",
//                 boxShadow: "0 2px 8px #0001",
//                 background: "#fff",
//                 width: `calc(${100 / visibleCount}% - 12px)`,
//               }}
//             >
//               <img
//                 src={src}
//                 alt={`Certificate ${i + 1}`}
//                 style={{ width: "100%", objectFit: "cover", height: 200 }}
//               />
//             </div>
//           ))}
//         </div>
//       </div>
//       {current > 0 && (
//         <button
//           onClick={prev}
//           style={{
//             position: "absolute",
//             left: 0,
//             top: "50%",
//             transform: "translateY(-50%)",
//             background: "#fff",
//             borderRadius: "50%",
//             boxShadow: "0 2px 8px #0002",
//             border: "1px solid #e5e7eb",
//             width: 38,
//             height: 38,
//             fontSize: 22,
//             cursor: "pointer",
//             zIndex: 10,
//           }}
//         >
//           ‹
//         </button>
//       )}
//       {current < total - visibleCount && (
//         <button
//           onClick={next}
//           style={{
//             position: "absolute",
//             right: 0,
//             top: "50%",
//             transform: "translateY(-50%)",
//             background: "#fff",
//             borderRadius: "50%",
//             boxShadow: "0 2px 8px #0002",
//             border: "1px solid #e5e7eb",
//             width: 38,
//             height: 38,
//             fontSize: 22,
//             cursor: "pointer",
//             zIndex: 10,
//           }}
//         >
//           ›
//         </button>
//       )}
//     </div>
//   );
// }

// function HomePage({ onNavigate }) {
//   const [slide, setSlide] = useState(0);
//   useEffect(() => {
//     const t = setInterval(() => setSlide((s) => (s + 1) % slides.length), 4000);
//     return () => clearInterval(t);
//   }, []);

//   return (
//     <>
//       {/* Slider + Stats */}
//       <div style={{ display: "flex", minHeight: 440 }}>
//         <div
//           style={{
//             flex: "0 0 75%",
//             position: "relative",
//             overflow: "hidden",
//             maxHeight: 500,
//           }}
//         >
//           {slides.map((src, i) => (
//             <img
//               key={i}
//               src={src}
//               alt="slide"
//               style={{
//                 position: "absolute",
//                 inset: 0,
//                 width: "100%",
//                 height: "100%",
//                 objectFit: "cover",
//                 opacity: i === slide ? 1 : 0,
//                 transition: "opacity 0.8s ease",
//               }}
//             />
//           ))}
//           <button
//             onClick={() =>
//               setSlide((s) => (s - 1 + slides.length) % slides.length)
//             }
//             style={{
//               position: "absolute",
//               left: 8,
//               top: "50%",
//               transform: "translateY(-50%)",
//               background: "rgba(255,255,255,0.6)",
//               border: "none",
//               borderRadius: "50%",
//               width: 34,
//               height: 34,
//               fontSize: 24,
//               fontWeight: 300,
//               cursor: "pointer",
//             }}
//           >
//             ‹
//           </button>
//           <button
//             onClick={() => setSlide((s) => (s + 1) % slides.length)}
//             style={{
//               position: "absolute",
//               right: 8,
//               top: "50%",
//               transform: "translateY(-50%)",
//               background: "rgba(255,255,255,0.6)",
//               border: "none",
//               borderRadius: "50%",
//               width: 34,
//               height: 34,
//               fontSize: 24,
//               fontWeight: 300,
//               cursor: "pointer",
//             }}
//           >
//             ›
//           </button>
//           <div
//             style={{
//               position: "absolute",
//               bottom: 8,
//               left: "50%",
//               transform: "translateX(-50%)",
//               display: "flex",
//               gap: 8,
//             }}
//           >
//             {slides.map((_, i) => (
//               <button
//                 key={i}
//                 onClick={() => setSlide(i)}
//                 style={{
//                   width: 12,
//                   height: 12,
//                   borderRadius: "50%",
//                   border: "none",
//                   cursor: "pointer",
//                   background: i === slide ? "#fff" : "rgba(255,255,255,0.45)",
//                 }}
//               />
//             ))}
//           </div>
//         </div>
//         <div
//           style={{
//             flex: 1,
//             display: "grid",
//             gridTemplateColumns: "1fr 1fr",
//             borderLeft: "1px solid #eee",
//             background: "#fff",
//           }}
//         >
//           {[
//             { icon: <PersonIcon />, num: "2265", label: "Joined Us" },
//             { icon: <PersonIcon />, num: "2185", label: "Took Benifits" },
//             {
//               icon: <DoctorIcon />,
//               num: "2265",
//               label: "Medical Camps Organised",
//             },
//             { icon: <YogaIcon />, num: "2185", label: "Yoga Camps Organised" },
//           ].map((s, i) => (
//             <div
//               key={i}
//               style={{
//                 display: "flex",
//                 flexDirection: "column",
//                 alignItems: "center",
//                 justifyContent: "center",
//                 gap: 4,
//                 padding: 24,
//                 borderBottom: i < 2 ? "1px solid #eee" : "none",
//                 borderRight: i % 2 === 0 ? "1px solid #eee" : "none",
//               }}
//             >
//               <span style={{ fontWeight: 900, fontSize: 24, color: "#1a1a1a" }}>
//                 {s.num}
//               </span>
//               {s.icon}
//               <span
//                 style={{
//                   fontSize: 12,
//                   color: "#666",
//                   fontWeight: 600,
//                   textAlign: "center",
//                   lineHeight: 1.3,
//                 }}
//               >
//                 {s.label}
//               </span>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Vacancies Marquee */}
//       <div
//         style={{
//           display: "flex",
//           background: "#f0f0f0",
//           borderTop: "1px solid #ddd",
//           borderBottom: "1px solid #ddd",
//         }}
//       >
//         <div
//           style={{
//             minWidth: 110,
//             display: "flex",
//             alignItems: "center",
//             justifyContent: "center",
//             padding: "16px 12px",
//             borderRight: "2px solid #ccc",
//           }}
//         >
//           <span
//             style={{
//               fontWeight: 900,
//               fontSize: 13,
//               color: "#333",
//               textAlign: "center",
//               lineHeight: 1.4,
//             }}
//           >
//             LATEST
//             <br />
//             VACANCIES
//           </span>
//         </div>
//         <Marquee items={vacancies} />
//       </div>

//       {/* Notice Section */}
//       <div
//         style={{
//           padding: "24px 32px",
//           background: "#fff",
//           maxWidth: 1200,
//           margin: "0 auto",
//         }}
//       >
//         <p
//           style={{
//             fontSize: 14,
//             lineHeight: 1.8,
//             color: "#1a1a1a",
//             marginBottom: 16,
//           }}
//         >
//           <strong>NOTICE/सूचना:</strong> जिन अभ्यर्थियों का नाम जिला प्रबंधक पद
//           विज्ञापन सं: JSSA/REQ/01/2025/P–III तथा ब्लॉक सुपरवाइजर सह पंचायत
//           कार्यपालक विज्ञापन सं: JSSA/REQ/02/2025/P–III तथा पंचायत कार्यपालक
//           विज्ञापन सं: JSSA/REQ/03/2026/P–III के अंतर्गत प्रथम मेधा सूची में
//           जारी किया गया है वे अभ्यर्थी कृपया ऑनलाइन एमओयू और सहमति प्रपत्र अंतिम
//           तिथि 02/03/2026 से पहले भर लें।
//           <br />
//           <br />
//           Candidates whose name has been released in the first merit list under
//           District Manager Advt. No: JSSA/REQ/01/2025/P–III &amp; Block
//           Supervisor Cum Panchayat Executive Advt. No: JSSA/REQ/02/2025/P–III
//           &amp; Panchayat Executive Advt. No: JSSA/REQ/03/2025/P–III — please
//           fill the online MoU and consent form before last date 02/03/2026.
//         </p>
//         <div
//           style={{
//             background: "#fee2e2",
//             border: "1px solid #fca5a5",
//             padding: "12px 18px",
//             borderRadius: 6,
//             fontSize: 14,
//             fontWeight: 700,
//             color: "#1a1a1a",
//             marginBottom: 16,
//           }}
//         >
//           IMPORTANT NOTICE:– जन स्वास्थ्य सहायता अभियान के कार्यक्रमों को जमीनी
//           स्तर पर शुरुवात करने हेतु आवश्यक अधिसूचना।
//         </div>
//         <div style={{ display: "flex", gap: 12 }}>
//           {[
//             "Online Test & Interview",
//             "Online Mou & Consent Form",
//             "Authorized Login",
//           ].map((btn, i) => (
//             <button
//               key={i}
//               style={{
//                 flex: 1,
//                 background: GREEN,
//                 color: "#fff",
//                 fontWeight: 700,
//                 padding: "12px 8px",
//                 borderRadius: 4,
//                 border: "none",
//                 cursor: "pointer",
//                 fontSize: 14,
//               }}
//             >
//               {btn}
//             </button>
//           ))}
//         </div>
//       </div>

//       {/* App Images */}
//       <div
//         style={{
//           display: "flex",
//           alignItems: "center",
//           justifyContent: "space-around",
//           gap: 24,
//           padding: "64px 24px",
//           background: "#fce8f0",
//           flexWrap: "wrap",
//         }}
//       >
//         <img
//           src={appImg1}
//           alt="app1"
//           style={{
//             width: "28%",
//             minWidth: 120,
//             height: "auto",
//             objectFit: "contain",
//           }}
//         />
//         <img
//           src={appImg2}
//           alt="app2"
//           style={{
//             width: "28%",
//             minWidth: 120,
//             height: "auto",
//             objectFit: "contain",
//           }}
//         />
//         <img
//           src={appImg3}
//           alt="app3"
//           style={{
//             width: "28%",
//             minWidth: 120,
//             height: "auto",
//             objectFit: "contain",
//           }}
//         />
//       </div>

//       {/* Results Marquee */}
//       <div
//         style={{
//           display: "flex",
//           background: "#f4f4f4",
//           borderTop: "1px solid #ddd",
//           borderBottom: "1px solid #ddd",
//         }}
//       >
//         <div
//           style={{
//             minWidth: 110,
//             display: "flex",
//             alignItems: "center",
//             justifyContent: "center",
//             padding: "16px 12px",
//             borderRight: "2px solid #ccc",
//           }}
//         >
//           <span
//             style={{
//               fontWeight: 700,
//               fontSize: 13,
//               color: "#333",
//               textAlign: "center",
//               lineHeight: 1.4,
//             }}
//           >
//             Latest
//             <br />
//             Results
//           </span>
//         </div>
//         <Marquee items={results} />
//       </div>

//       {/* Legal Notice */}
//       <div
//         style={{
//           padding: "24px 32px",
//           background: "#f0fae8",
//           fontSize: 14,
//           color: "#555",
//           lineHeight: 1.7,
//           textAlign: "center",
//         }}
//       >
//         This project is organized Under social welfare organization 'NAC"
//         Registration No. : 053083 incorporated under [Pursuant to sub-section
//         (2) of section 7 and sub-section (1) of section 8 of the Companies Act,
//         2013].
//       </div>

//       {/* Public Notice */}
//       <div
//         style={{
//           padding: "32px 24px",
//           textAlign: "center",
//           background: "#fffde8",
//         }}
//       >
//         <div
//           style={{
//             display: "inline-block",
//             border: "2px solid #374151",
//             padding: "8px 28px",
//             fontWeight: 900,
//             fontSize: 18,
//             marginBottom: 20,
//           }}
//         >
//           सार्वजनिक सूचना / PUBLIC NOTICE:
//         </div>
//         <p
//           style={{
//             maxWidth: 700,
//             margin: "0 auto 12px",
//             fontSize: 14,
//             lineHeight: 1.8,
//             color: "#555",
//           }}
//         >
//           हमारे संस्था द्वारा सदस्यता शुल्क, जाद आवेदन शुल्क एवं एमओयू और सहमति
//           शुल्क के अलावा कोई अतिरिक्त शुल्क नहीं लिया जाता हैं। शुल्क सिर्फ
//           हमारे वेबसाइट के माध्यम से ऑनलाइन लिया जाता है।
//         </p>
//         <p
//           style={{
//             maxWidth: 700,
//             margin: "0 auto",
//             fontSize: 14,
//             lineHeight: 1.8,
//             color: "#555",
//           }}
//         >
//           No extra fee is charged by our organization other than membership fee,
//           job application fee and MOU and consent fee. This fee is charged
//           online only through our website.
//         </p>
//       </div>

//       {/* Notification + Cards */}
//       <div
//         style={{
//           display: "flex",
//           gap: 20,
//           padding: "24px",
//           background: "#fff",
//           flexWrap: "wrap",
//         }}
//       >
//         <div
//           style={{
//             flex: "1 1 340px",
//             borderRadius: 10,
//             padding: 20,
//             background: GREEN,
//           }}
//         >
//           <h2
//             style={{
//               color: "#fff",
//               fontWeight: 900,
//               fontSize: 20,
//               marginBottom: 16,
//             }}
//           >
//             Notification
//           </h2>
//           <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
//             {[
//               ">>प्रथम मेधा सूची जिला प्रबंधक/First Merit List District Manager Advt.No: JSSA/REQ/01/2025/P–III",
//               ">>प्रथम मेधा सूची प्रखंड पर्यवेक्षक सह पंचायत कार्यपालक/First Merit List Block Supervisor Cum Panchayat Executive Advt.No: JSSA/REQ/02/2025/P–III",
//               ">>प्रथम मेधा सूची पंचायत कार्यपालक/First Merit List Panchayat Executive Advt.No: JSSA/REQ/03/2025/P–III",
//             ].map((item, i) => (
//               <a
//                 key={i}
//                 href="#"
//                 style={{
//                   display: "block",
//                   background: "rgba(255,255,255,0.88)",
//                   color: "#1e40af",
//                   fontWeight: 600,
//                   fontSize: 13,
//                   padding: "12px 14px",
//                   borderRadius: 6,
//                   lineHeight: 1.6,
//                   textDecoration: "underline",
//                 }}
//               >
//                 {item}
//               </a>
//             ))}
//           </div>
//         </div>
//         <div
//           style={{
//             flex: "1 1 340px",
//             display: "flex",
//             flexDirection: "column",
//             gap: 16,
//           }}
//         >
//           {/* Card Front */}
//           <div
//             style={{
//               border: "2px solid #4ade80",
//               borderRadius: 10,
//               padding: 16,
//               boxShadow: "0 2px 12px #0001",
//             }}
//           >
//             <div
//               style={{
//                 display: "flex",
//                 alignItems: "center",
//                 gap: 10,
//                 marginBottom: 12,
//               }}
//             >
//               <Logo size={46} />
//               <div>
//                 <div
//                   style={{ fontWeight: 900, color: "#15803d", fontSize: 13 }}
//                 >
//                   JAN SWASTHYA SAHAYTA CARD
//                 </div>
//                 <div style={{ fontSize: 11, color: "#666" }}>
//                   A Project Of Healthcare Research & Development Board
//                 </div>
//                 <div style={{ fontSize: 10, color: "#999" }}>
//                   (HRDB is Division of social welfare organization "NAC India")
//                 </div>
//               </div>
//             </div>
//             <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
//               <img
//                 src="https://randomuser.me/api/portraits/men/32.jpg"
//                 alt="member"
//                 style={{
//                   width: 64,
//                   height: 76,
//                   objectFit: "cover",
//                   border: "1px solid #ddd",
//                   borderRadius: 2,
//                 }}
//               />
//               <div style={{ fontSize: 12, color: "#333", lineHeight: 2 }}>
//                 <div>
//                   <strong>NAME</strong> : Rahul Rajwanshi
//                 </div>
//                 <div>
//                   <strong>S/O</strong> : Shri Chandrakant Kumar
//                 </div>
//                 <div>
//                   <strong>DOB</strong> : 15/07/1947
//                 </div>
//                 <div>
//                   <strong>GENDER</strong>: MALE
//                 </div>
//                 <div>
//                   <strong>CARD NO.</strong>: JSSA/43/01
//                 </div>
//               </div>
//               <div
//                 style={{
//                   marginLeft: "auto",
//                   width: 50,
//                   height: 50,
//                   background: "#e5e7eb",
//                   display: "flex",
//                   alignItems: "center",
//                   justifyContent: "center",
//                   fontSize: 11,
//                   color: "#888",
//                   border: "1px solid #ccc",
//                 }}
//               >
//                 QR
//               </div>
//             </div>
//             <div
//               style={{
//                 background: GREEN,
//                 color: "#fff",
//                 fontSize: 10,
//                 textAlign: "center",
//                 padding: "6px 0",
//                 marginTop: 10,
//                 borderRadius: 4,
//               }}
//             >
//               website: www.jssabhiyan-nac.in | Email: support@jssabhiyan-nac.in
//             </div>
//           </div>
//           {/* Card Back */}
//           <div
//             style={{
//               border: "2px solid #4ade80",
//               borderRadius: 10,
//               padding: 16,
//               boxShadow: "0 2px 12px #0001",
//             }}
//           >
//             <div
//               style={{
//                 display: "flex",
//                 alignItems: "center",
//                 gap: 10,
//                 marginBottom: 10,
//               }}
//             >
//               <Logo size={46} />
//               <div>
//                 <div
//                   style={{ fontWeight: 900, color: "#15803d", fontSize: 13 }}
//                 >
//                   JAN SWASTHYA SAHAYTA CARD
//                 </div>
//                 <div style={{ fontSize: 11, color: "#666" }}>
//                   A Project Of Healthcare Research & Development Board
//                 </div>
//                 <div style={{ fontSize: 10, color: "#999" }}>
//                   (HRDB is Division of social welfare organization "NAC India")
//                 </div>
//                 <div
//                   style={{
//                     fontWeight: 700,
//                     fontSize: 11,
//                     color: "#333",
//                     marginTop: 4,
//                   }}
//                 >
//                   MEMBERSHIP'S BENIFITS/ सदस्यता का सुविधा
//                 </div>
//               </div>
//             </div>
//             <p style={{ fontSize: 12, color: "#555", lineHeight: 1.7 }}>
//               Benefits: Jan Swasthya sahayata card is provided by the
//               organization to each member. Through this card, you will get
//               better treatment by special doctor, medicines and medical
//               examination in health camps.
//             </p>
//           </div>
//         </div>
//       </div>

//       {/* About Section */}
//       <div
//         style={{
//           borderTop: `4px solid ${GREEN}`,
//           borderBottom: `4px solid ${GREEN}`,
//           padding: "32px 40px",
//           background: "#fff",
//         }}
//       >
//         <div
//           style={{
//             display: "flex",
//             gap: 32,
//             flexWrap: "wrap",
//             maxWidth: 1000,
//             margin: "0 auto",
//           }}
//         >
//           <div style={{ flex: "1 1 300px" }}>
//             <h3
//               style={{
//                 fontWeight: 900,
//                 color: "#1a1a1a",
//                 marginBottom: 12,
//                 fontSize: 16,
//               }}
//             >
//               JAN SWASTHYA SAHAYATA ABHIYAN
//             </h3>
//             <p
//               style={{
//                 fontSize: 14,
//                 lineHeight: 1.8,
//                 color: "#555",
//                 marginBottom: 10,
//               }}
//             >
//               <strong>Introduction:</strong> Jan Swasthya Sahayata Abhiyan has
//               been formed by the Healthcare Research and Development Board to
//               provide affordable, free & better treatment with health related
//               assistance.
//             </p>
//             <p style={{ fontSize: 14, lineHeight: 1.8, color: "#555" }}>
//               <strong>Purpose:</strong> To provide better treatment by special
//               doctors, medicines and medical tests...{" "}
//               <button
//                 onClick={() => onNavigate("about")}
//                 style={{
//                   color: BLUE_TEXT,
//                   background: "none",
//                   border: "none",
//                   cursor: "pointer",
//                   padding: 0,
//                   fontSize: 14,
//                 }}
//               >
//                 read more
//               </button>
//             </p>
//           </div>
//           <div style={{ flex: "1 1 300px" }}>
//             <h3
//               style={{
//                 fontWeight: 900,
//                 color: "#1a1a1a",
//                 marginBottom: 12,
//                 fontSize: 16,
//                 fontFamily: "serif",
//               }}
//             >
//               जन स्वास्थ्य सहायता अभियान
//             </h3>
//             <p
//               style={{
//                 fontSize: 14,
//                 lineHeight: 1.8,
//                 color: "#555",
//                 marginBottom: 10,
//               }}
//             >
//               <strong>परिचय:</strong> जन स्वास्थ्य सहायता अभियान का गठन
//               हेल्थकेयर रिसर्च एंड डेवलपमेंट बोर्ड द्वारा किया गया है।
//             </p>
//             <p style={{ fontSize: 14, lineHeight: 1.8, color: "#555" }}>
//               <strong>उद्देश्य:</strong> देश के गरीब और जरूरतमंद लोगों को बेहतर
//               उपचार प्रदान करना...{" "}
//               <button
//                 onClick={() => onNavigate("about")}
//                 style={{
//                   color: BLUE_TEXT,
//                   background: "none",
//                   border: "none",
//                   cursor: "pointer",
//                   padding: 0,
//                   fontSize: 14,
//                 }}
//               >
//                 अधिक पढ़ें
//               </button>
//             </p>
//           </div>
//         </div>
//       </div>

//       {/* Cert Slider + Buttons */}
//       <div style={{ padding: "40px 16px", background: "#f8f8f8" }}>
//         <CertSlider />
//         <div
//           style={{
//             display: "grid",
//             gridTemplateColumns: "repeat(4, 1fr)",
//             gap: 16,
//             maxWidth: 1000,
//             margin: "0 auto",
//           }}
//         >
//           {["Enquiry", "Broucher", "Membership", "Services"].map((btn, i) => (
//             <button
//               key={i}
//               style={{
//                 background: GREEN,
//                 color: "#fff",
//                 fontWeight: 900,
//                 padding: "20px 8px",
//                 borderRadius: 4,
//                 border: "none",
//                 cursor: "pointer",
//                 fontSize: 18,
//                 letterSpacing: "0.04em",
//               }}
//             >
//               {btn}
//             </button>
//           ))}
//         </div>
//       </div>

//       {/* Accreditations */}
//       <div
//         style={{
//           padding: "32px 24px",
//           textAlign: "center",
//           background: "#fff",
//           borderTop: "1px solid #eee",
//         }}
//       >
//         <p
//           style={{
//             fontSize: 12,
//             fontWeight: 700,
//             color: "#aaa",
//             letterSpacing: "0.1em",
//             textTransform: "uppercase",
//             marginBottom: 28,
//           }}
//         >
//           ACCREDITATIONS &amp; FOLLOWS GUIDELINES
//         </p>
//         <div
//           style={{
//             display: "flex",
//             flexWrap: "wrap",
//             justifyContent: "center",
//             alignItems: "center",
//             gap: 80,
//           }}
//         >
//           {[myGovLogo, unicefLogo, nitiAayogLogo, msmeLogo].map((src, i) => (
//             <img
//               key={i}
//               src={src}
//               alt={`accreditation-${i}`}
//               style={{ height: 110, width: "auto", objectFit: "contain" }}
//             />
//           ))}
//         </div>
//       </div>
//     </>
//   );
// }

// export default function JSSAbhiyan() {
//   const [activePage, setActivePage] = useState("home");

//   const renderPage = () => {
//     switch (activePage) {
//       case "about":
//         return <AboutPage onNavigate={setActivePage} />;
//       case "membership":
//         return <MembershipPage />;
//       case "services":
//         return <ServicesPage />;
//       case "jobs":
//         return <JobsPage />;
//       case "notifications":
//         return <NotificationsPage />;
//       case "gallery":
//         return <GalleryPage />;
//       case "verification":
//         return <VerificationPage />;
//       case "contacts":
//         return <ContactsPage />;
//       default:
//         return <HomePage onNavigate={setActivePage} />;
//     }
//   };

//   return (
//     <div
//       style={{
//         fontFamily: "'Segoe UI', sans-serif",
//         color: "#333",
//         background: "#fff",
//         overflowX: "hidden",
//       }}
//     >
//       {/* TOP BAR */}
//       <div
//         style={{
//           background: GREEN,
//           display: "flex",
//           flexWrap: "wrap",
//           alignItems: "center",
//           justifyContent: "space-between",
//           padding: "8px 16px",
//           gap: 8,
//         }}
//       >
//         <div
//           style={{
//             display: "flex",
//             flexWrap: "wrap",
//             alignItems: "center",
//             gap: 16,
//             color: "#fff",
//             fontSize: 14,
//             fontWeight: 600,
//           }}
//         >
//           <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
//             <svg
//               width="16"
//               height="16"
//               viewBox="0 0 24 24"
//               fill="none"
//               stroke="white"
//               strokeWidth="2"
//             >
//               <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z" />
//             </svg>
//             9471987611
//           </span>
//           <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
//             <svg
//               width="16"
//               height="16"
//               viewBox="0 0 24 24"
//               fill="none"
//               stroke="white"
//               strokeWidth="2"
//             >
//               <rect x="2" y="4" width="20" height="16" rx="2" />
//               <path d="M2 7l10 7 10-7" />
//             </svg>
//             support@jssabhiyan-nac.in
//           </span>
//         </div>
//         <div
//           style={{
//             display: "flex",
//             alignItems: "center",
//             gap: 12,
//             flexWrap: "wrap",
//           }}
//         >
//           <div
//             style={{
//               position: "relative",
//               display: "flex",
//               alignItems: "center",
//             }}
//           >
//             <input
//               style={{
//                 borderRadius: 4,
//                 padding: "6px 32px 6px 12px",
//                 fontSize: 13,
//                 border: "1px solid #ddd",
//                 background: "#fff",
//                 color: "#333",
//                 width: 260,
//               }}
//               placeholder="Type and hit enter..."
//             />
//             <svg
//               style={{ position: "absolute", right: 10 }}
//               width="14"
//               height="14"
//               viewBox="0 0 24 24"
//               fill="none"
//               stroke="#999"
//               strokeWidth="2.5"
//             >
//               <circle cx="11" cy="11" r="8" />
//               <line x1="21" y1="21" x2="16.65" y2="16.65" />
//             </svg>
//           </div>
//           <button
//             style={{
//               background: "#e53e3e",
//               color: "#fff",
//               fontSize: 13,
//               fontWeight: 700,
//               padding: "7px 20px",
//               borderRadius: 4,
//               border: "none",
//               cursor: "pointer",
//               whiteSpace: "nowrap",
//               marginRight: 40,
//             }}
//           >
//             Download Document
//           </button>
//         </div>
//       </div>

//       {/* HEADER */}
//       <div
//         style={{
//           display: "flex",
//           alignItems: "center",
//           justifyContent: "space-between",
//           padding: "16px 24px",
//           background: "#fff",
//           borderBottom: "1px solid #eee",
//           flexWrap: "wrap",
//           gap: 12,
//         }}
//       >
//         <button
//           onClick={() => setActivePage("home")}
//           style={{
//             background: "none",
//             border: "none",
//             cursor: "pointer",
//             padding: 0,
//           }}
//         >
//           <Logo size={220} />
//         </button>
//         <div
//           style={{
//             display: "flex",
//             flexDirection: "column",
//             alignItems: "flex-end",
//             gap: 12,
//           }}
//         >
//           <div style={{ display: "flex", gap: 12 }}>
//             <button
//               onClick={() => setActivePage("jobs")}
//               style={{
//                 background: "#8B1a1a",
//                 color: "#fff",
//                 fontWeight: 900,
//                 fontSize: 16,
//                 padding: "10px 64px",
//                 borderRadius: 4,
//                 border: "none",
//                 cursor: "pointer",
//               }}
//             >
//               RESULTS
//             </button>
//             <button
//               style={{
//                 background: GREEN,
//                 color: "#fff",
//                 fontWeight: 900,
//                 fontSize: 16,
//                 padding: "10px 64px",
//                 borderRadius: 4,
//                 border: "none",
//                 cursor: "pointer",
//               }}
//             >
//               BROUCHERS
//             </button>
//           </div>
//           <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
//             <SwachhBharat />
//             <div style={{ display: "flex", gap: 6 }}>
//               {[
//                 {
//                   bg: "#1877f2",
//                   content: (
//                     <span
//                       style={{
//                         fontWeight: 900,
//                         fontSize: 22,
//                         color: "#fff",
//                         lineHeight: 1,
//                       }}
//                     >
//                       f
//                     </span>
//                   ),
//                 },
//                 {
//                   bg: "radial-gradient(circle at 30% 107%, #fdf497 0%, #fd5949 45%, #d6249f 60%, #285aeb 90%)",
//                   content: (
//                     <svg
//                       viewBox="0 0 24 24"
//                       width="20"
//                       height="20"
//                       fill="none"
//                       stroke="white"
//                       strokeWidth="2.2"
//                     >
//                       <rect x="2" y="2" width="20" height="20" rx="5" />
//                       <circle cx="12" cy="12" r="5" />
//                       <circle
//                         cx="17.5"
//                         cy="6.5"
//                         r="1.5"
//                         fill="white"
//                         stroke="none"
//                       />
//                     </svg>
//                   ),
//                 },
//                 {
//                   bg: "#ff0000",
//                   content: (
//                     <svg
//                       viewBox="0 0 24 24"
//                       width="20"
//                       height="20"
//                       fill="white"
//                     >
//                       <polygon points="9.5,7 9.5,17 18,12" />
//                     </svg>
//                   ),
//                 },
//                 {
//                   bg: "#0077b5",
//                   content: (
//                     <span
//                       style={{ fontWeight: 900, fontSize: 15, color: "#fff" }}
//                     >
//                       in
//                     </span>
//                   ),
//                 },
//               ].map((s, i) => (
//                 <a
//                   key={i}
//                   href="#"
//                   style={{
//                     background: s.bg,
//                     borderRadius: 8,
//                     width: 38,
//                     height: 38,
//                     display: "flex",
//                     alignItems: "center",
//                     justifyContent: "center",
//                     textDecoration: "none",
//                     flexShrink: 0,
//                   }}
//                 >
//                   {s.content}
//                 </a>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* NAVBAR — wraps on small, full on desktop */}
//       <nav style={{ background: GREEN }}>
//         <ul
//           style={{
//             display: "flex",
//             flexWrap: "wrap",
//             margin: 0,
//             padding: 0,
//             listStyle: "none",
//           }}
//         >
//           {navLinks.map((item, i) => (
//             <li key={i}>
//               <button
//                 onClick={() => setActivePage(item.page)}
//                 style={{
//                   display: "block",
//                   color: "#fff",
//                   fontWeight: 700,
//                   fontSize: 13,
//                   padding: "12px 16px",
//                   letterSpacing: "0.04em",
//                   background:
//                     activePage === item.page
//                       ? "rgba(0,0,0,0.25)"
//                       : "transparent",
//                   borderRight: "1px solid rgba(255,255,255,0.2)",
//                   border: "none",
//                   borderRight: "1px solid rgba(255,255,255,0.2)",
//                   cursor: "pointer",
//                   whiteSpace: "nowrap",
//                 }}
//                 onMouseEnter={(e) =>
//                   (e.currentTarget.style.background = "rgba(0,0,0,0.2)")
//                 }
//                 onMouseLeave={(e) =>
//                   (e.currentTarget.style.background =
//                     activePage === item.page
//                       ? "rgba(0,0,0,0.25)"
//                       : "transparent")
//                 }
//               >
//                 {item.label}
//               </button>
//             </li>
//           ))}
//         </ul>
//       </nav>

//       {renderPage()}

//       {/* FOOTER */}
//       <footer
//         style={{ background: "#304865", color: "#fff", padding: "48px 20px 0" }}
//       >
//         <div
//           style={{
//             display: "flex",
//             flexWrap: "wrap",
//             justifyContent: "space-between",
//             gap: 40,
//             maxWidth: 1000,
//             margin: "0 auto",
//           }}
//         >
//           <div>
//             <h4
//               style={{
//                 fontWeight: 900,
//                 marginBottom: 20,
//                 fontSize: 14,
//                 color: "#5ecfcf",
//                 letterSpacing: "0.06em",
//               }}
//             >
//               QUICK LINKS
//             </h4>
//             <ul
//               style={{
//                 listStyle: "none",
//                 padding: 0,
//                 margin: 0,
//                 display: "flex",
//                 flexDirection: "column",
//                 gap: 12,
//               }}
//             >
//               {[
//                 { label: "About Us", page: "about" },
//                 { label: "MemberShip & Benifits", page: "membership" },
//                 { label: "View Jobs & Carrier", page: "jobs" },
//                 { label: "View Our Services", page: "services" },
//                 { label: "Notifications", page: "notifications" },
//                 { label: "Gallery", page: "gallery" },
//                 { label: "Contacts", page: "contacts" },
//               ].map((l, i) => (
//                 <li key={i}>
//                   <button
//                     onClick={() => {
//                       setActivePage(l.page);
//                       window.scrollTo(0, 0);
//                     }}
//                     style={{
//                       color: "#cbd5e0",
//                       background: "none",
//                       border: "none",
//                       cursor: "pointer",
//                       fontSize: 14,
//                       fontWeight: 600,
//                       textAlign: "left",
//                     }}
//                     onMouseEnter={(e) => (e.target.style.color = "#fff")}
//                     onMouseLeave={(e) => (e.target.style.color = "#cbd5e0")}
//                   >
//                     {l.label}
//                   </button>
//                 </li>
//               ))}
//             </ul>
//           </div>
//           <div
//             style={{
//               display: "flex",
//               alignItems: "center",
//               justifyContent: "center",
//             }}
//           >
//             <img
//               src={logo1}
//               alt="JSS Logo"
//               style={{ width: 220, height: "auto", objectFit: "contain" }}
//             />
//           </div>
//           <div>
//             <h4
//               style={{
//                 fontWeight: 900,
//                 marginBottom: 20,
//                 fontSize: 14,
//                 color: "#5ecfcf",
//                 letterSpacing: "0.06em",
//               }}
//             >
//               CONTACT INFO
//             </h4>
//             <div
//               style={{
//                 display: "flex",
//                 flexDirection: "column",
//                 gap: 12,
//                 fontSize: 14,
//                 color: "#cbd5e0",
//                 fontWeight: 600,
//               }}
//             >
//               <div>Helpline No. : +91-9471987611</div>
//               <div>Email : support@jssabhiyan-nac.in</div>
//               <div>Email : info@jssabhiyan-nac.in</div>
//               <button
//                 onClick={() => {
//                   setActivePage("contacts");
//                   window.scrollTo(0, 0);
//                 }}
//                 style={{
//                   color: "#5ecfcf",
//                   background: "none",
//                   border: "none",
//                   cursor: "pointer",
//                   fontSize: 14,
//                   fontWeight: 600,
//                   textAlign: "left",
//                   marginTop: 8,
//                 }}
//               >
//                 To know our all office branch address
//                 <br />
//                 click here
//               </button>
//             </div>
//           </div>
//         </div>
//         <div
//           style={{
//             textAlign: "center",
//             fontSize: 12,
//             padding: "16px 0",
//             marginTop: 40,
//             color: "#94a3b8",
//             borderTop: "1px solid #4a5a6c",
//             fontWeight: 600,
//           }}
//         >
//           © 2021 JSS Abhiyan. All Rights Reserved. Trademark &amp; Brands are
//           property of their respective owner.
//         </div>
//       </footer>

//       <style>{`
//         @keyframes marquee-scroll { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
//         .marquee-inner { animation: marquee-scroll 30s linear infinite; }
//         .marquee-inner:hover { animation-play-state: paused; }
//         * { box-sizing: border-box; }
//       `}</style>
//     </div>
//   );
// }
import { useState, useEffect } from "react";
import myGovLogo from "../assets/jss1.png";
import unicefLogo from "../assets/jss2.png";
import nitiAayogLogo from "../assets/jss3.jpeg";
import msmeLogo from "../assets/jss4.png";
import logo from "../assets/img0.png";
import swachhBharat from "../assets/Swachh.png";
import appImg1 from "../assets/img2b.png";
import appImg2 from "../assets/img1.png";
import appImg3 from "../assets/img3a.png";
import logo1 from "../assets/jss.png";
import AboutPage from "../pages/Aboutpage";
import MembershipPage from "../pages/Membershippage";
import ServicesPage from "../pages/Servicespage";
import JobsPage from "../pages/Jobspage";
import NotificationsPage from "../pages/Notificationspage";
import GalleryPage from "../pages/Gallerypage";
import VerificationPage from "../pages/Verificationpage";
import ContactsPage from "../pages/Contactspage";

const GREEN = "#3AB000";
const BLUE_TEXT = "#1a56c4";

const slides = [
  "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1100&q=80",
  "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=1100&q=80",
  "https://images.unsplash.com/photo-1593491205049-7f032d28cf01?w=1100&q=80",
  "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=1100&q=80",
];

const navLinks = [
  { label: "HOME", page: "home" },
  { label: "ABOUT US", page: "about" },
  { label: "MEMBERSHIPS & BENIFITS", page: "membership" },
  { label: "SERVICES", page: "services" },
  { label: "JOBS & CARRIERS", page: "jobs" },
  { label: "NOTIFICATIONS", page: "notifications" },
  { label: "GALLERY", page: "gallery" },
  { label: "Verification", page: "verification" },
  { label: "CONTACTS", page: "contacts" },
];

const vacancies = [
  "Recruitment for the Posts of District Manager Advt. No. JSSA/REQ/01/2025/P–III / जिला प्रबंधक पद हेतु भर्ती विज्ञप्ति संख्या: JSSA/REQ/01/2025/P–III",
  "Recruitment for the Posts of Block Supervisor cum Panchayat Executive Advt. No. JSSA/REQ/02/2025/P–III / प्रखंड पर्यवेक्षक सह पंचायत कार्यपालक विज्ञप्ति संख्या",
  "Panchayat Executive Advt. No. JSSA/REQ/03/2025/P–III / पंचायत कार्यपालक के पदों विज्ञप्ति संख्या – JSSA/REQ/03/2025/P–III",
];

const results = [
  ">> प्रथम मेधा सूची जिला प्रबंधक / First Merit List District Manager Advt.No: JSSA/REQ/01/2025/P–III",
  ">> प्रथम मेधा सूची प्रखंड पर्यवेक्षक सह पंचायत कार्यपालक / First Merit List Block Supervisor Cum Panchayat Executive Advt.No: JSSA/REQ/02/2025/P–III",
  ">> प्रथम मेधा सूची पंचायत कार्यपालक / First Merit List Panchayat Executive Advt.No: JSSA/REQ/03/2025/P–III",
];

function Logo({ size = 100 }) {
  return (
    <img
      src={logo}
      alt="JSS Abhiyan Logo"
      style={{
        width: size * 3,
        height: "auto",
        objectFit: "contain",
        flexShrink: 0,
        marginLeft: 50,
      }}
    />
  );
}

function SwachhBharat() {
  return (
    <img
      src={swachhBharat}
      alt="Swachh Bharat"
      style={{ width: 220, height: "auto", objectFit: "contain" }}
    />
  );
}

function Marquee({ items }) {
  return (
    <div
      style={{
        overflow: "hidden",
        whiteSpace: "nowrap",
        padding: "8px 0",
        flex: 1,
      }}
    >
      <div
        className="marquee-inner"
        style={{ display: "inline-flex", gap: 64 }}
      >
        {[...items, ...items].map((item, i) => (
          <a
            key={i}
            href="#"
            style={{
              color: "#1d4ed8",
              fontWeight: 600,
              fontSize: 14,
              flexShrink: 0,
              textDecoration: "none",
            }}
            onMouseEnter={(e) => (e.target.style.textDecoration = "underline")}
            onMouseLeave={(e) => (e.target.style.textDecoration = "none")}
          >
            {item}
          </a>
        ))}
      </div>
    </div>
  );
}

// ✅ COLORFUL ICONS
const PersonIcon = ({ color = "#2e8b00" }) => (
  <svg width="48" height="48" viewBox="0 0 46 46" fill={color}>
    <circle cx="23" cy="14" r="9" />
    <ellipse cx="23" cy="36" rx="14" ry="9" />
  </svg>
);

const DoctorIcon = () => (
  <svg width="48" height="48" viewBox="0 0 46 46" fill="#c0392b">
    <circle cx="23" cy="11" r="8" />
    <path d="M9 46 Q9 29 23 29 Q37 29 37 46Z" />
    <circle
      cx="31"
      cy="39"
      r="4"
      fill="none"
      stroke="#c0392b"
      strokeWidth="2"
    />
    <path
      d="M27 35 Q25 25 21 23"
      fill="none"
      stroke="#c0392b"
      strokeWidth="2"
    />
  </svg>
);

const YogaIcon = () => (
  <svg
    width="48"
    height="48"
    viewBox="0 0 46 46"
    fill="none"
    stroke="#e67e22"
    strokeWidth="2.2"
    strokeLinecap="round"
  >
    <circle cx="23" cy="9" r="5" fill="#e67e22" stroke="none" />
    <line x1="23" y1="14" x2="23" y2="27" />
    <line x1="23" y1="19" x2="8" y2="25" />
    <line x1="23" y1="19" x2="38" y2="25" />
    <line x1="23" y1="27" x2="15" y2="38" />
    <line x1="23" y1="27" x2="31" y2="38" />
    <line x1="15" y1="38" x2="25" y2="33" />
    <line x1="31" y1="38" x2="21" y2="33" />
  </svg>
);

function CertSlider() {
  const [current, setCurrent] = useState(0);
  const certImages = [
    "https://via.placeholder.com/400x200?text=Certificate+1",
    "https://via.placeholder.com/400x200?text=Certificate+2",
    "https://via.placeholder.com/400x200?text=Certificate+3",
    "https://via.placeholder.com/400x200?text=Certificate+4",
  ];
  const total = certImages.length;
  const visibleCount = 4;
  const prev = () => setCurrent((c) => Math.max(0, c - 1));
  const next = () => setCurrent((c) => Math.min(total - visibleCount, c + 1));

  return (
    <div
      style={{
        maxWidth: 1000,
        margin: "0 auto 32px",
        position: "relative",
        padding: "0 40px",
      }}
    >
      <div style={{ overflow: "hidden" }}>
        <div
          style={{
            display: "flex",
            gap: 16,
            transform: `translateX(-${current * (100 / visibleCount)}%)`,
            transition: "transform 0.4s ease",
          }}
        >
          {certImages.map((src, i) => (
            <div
              key={i}
              style={{
                flexShrink: 0,
                borderRadius: 12,
                overflow: "hidden",
                border: "1px solid #e5e7eb",
                boxShadow: "0 2px 8px #0001",
                background: "#fff",
                width: `calc(${100 / visibleCount}% - 12px)`,
              }}
            >
              <img
                src={src}
                alt={`Certificate ${i + 1}`}
                style={{ width: "100%", objectFit: "cover", height: 200 }}
              />
            </div>
          ))}
        </div>
      </div>
      {current > 0 && (
        <button
          onClick={prev}
          style={{
            position: "absolute",
            left: 0,
            top: "50%",
            transform: "translateY(-50%)",
            background: "#fff",
            borderRadius: "50%",
            boxShadow: "0 2px 8px #0002",
            border: "1px solid #e5e7eb",
            width: 38,
            height: 38,
            fontSize: 22,
            cursor: "pointer",
            zIndex: 10,
          }}
        >
          ‹
        </button>
      )}
      {current < total - visibleCount && (
        <button
          onClick={next}
          style={{
            position: "absolute",
            right: 0,
            top: "50%",
            transform: "translateY(-50%)",
            background: "#fff",
            borderRadius: "50%",
            boxShadow: "0 2px 8px #0002",
            border: "1px solid #e5e7eb",
            width: 38,
            height: 38,
            fontSize: 22,
            cursor: "pointer",
            zIndex: 10,
          }}
        >
          ›
        </button>
      )}
    </div>
  );
}

function HomePage({ onNavigate }) {
  const [slide, setSlide] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setSlide((s) => (s + 1) % slides.length), 4000);
    return () => clearInterval(t);
  }, []);

  return (
    <>
      {/* Slider + Stats */}
      <div style={{ display: "flex", minHeight: 440 }}>
        <div
          style={{
            flex: "0 0 75%",
            position: "relative",
            overflow: "hidden",
            maxHeight: 500,
          }}
        >
          {slides.map((src, i) => (
            <img
              key={i}
              src={src}
              alt="slide"
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                opacity: i === slide ? 1 : 0,
                transition: "opacity 0.8s ease",
              }}
            />
          ))}
          <button
            onClick={() =>
              setSlide((s) => (s - 1 + slides.length) % slides.length)
            }
            style={{
              position: "absolute",
              left: 8,
              top: "50%",
              transform: "translateY(-50%)",
              background: "rgba(255,255,255,0.6)",
              border: "none",
              borderRadius: "50%",
              width: 34,
              height: 34,
              fontSize: 24,
              fontWeight: 300,
              cursor: "pointer",
            }}
          >
            ‹
          </button>
          <button
            onClick={() => setSlide((s) => (s + 1) % slides.length)}
            style={{
              position: "absolute",
              right: 8,
              top: "50%",
              transform: "translateY(-50%)",
              background: "rgba(255,255,255,0.6)",
              border: "none",
              borderRadius: "50%",
              width: 34,
              height: 34,
              fontSize: 24,
              fontWeight: 300,
              cursor: "pointer",
            }}
          >
            ›
          </button>
          <div
            style={{
              position: "absolute",
              bottom: 8,
              left: "50%",
              transform: "translateX(-50%)",
              display: "flex",
              gap: 8,
            }}
          >
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setSlide(i)}
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: "50%",
                  border: "none",
                  cursor: "pointer",
                  background: i === slide ? "#fff" : "rgba(255,255,255,0.45)",
                }}
              />
            ))}
          </div>
        </div>

        {/* ✅ STATS WITH COLORFUL ICONS */}
        <div
          style={{
            flex: 1,
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            borderLeft: "1px solid #eee",
            background: "#fff",
          }}
        >
          {[
            {
              icon: <PersonIcon color="#2e8b00" />,
              num: "2265",
              label: "Joined Us",
            },
            {
              icon: <PersonIcon color="#1565c0" />,
              num: "2185",
              label: "Took Benifits",
            },
            {
              icon: <DoctorIcon />,
              num: "2265",
              label: "Medical Camps Organised",
            },
            { icon: <YogaIcon />, num: "2185", label: "Yoga Camps Organised" },
          ].map((s, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 4,
                padding: 24,
                borderBottom: i < 2 ? "1px solid #eee" : "none",
                borderRight: i % 2 === 0 ? "1px solid #eee" : "none",
              }}
            >
              <span style={{ fontWeight: 900, fontSize: 24, color: "#1a1a1a" }}>
                {s.num}
              </span>
              {s.icon}
              <span
                style={{
                  fontSize: 12,
                  color: "#666",
                  fontWeight: 600,
                  textAlign: "center",
                  lineHeight: 1.3,
                }}
              >
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Vacancies Marquee */}
      <div
        style={{
          display: "flex",
          background: "#f0f0f0",
          borderTop: "1px solid #ddd",
          borderBottom: "1px solid #ddd",
        }}
      >
        <div
          style={{
            minWidth: 110,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "16px 12px",
            borderRight: "2px solid #ccc",
          }}
        >
          <span
            style={{
              fontWeight: 900,
              fontSize: 13,
              color: "#333",
              textAlign: "center",
              lineHeight: 1.4,
            }}
          >
            LATEST
            <br />
            VACANCIES
          </span>
        </div>
        <Marquee items={vacancies} />
      </div>

      {/* Notice Section */}
      <div
        style={{
          padding: "24px 32px",
          background: "#fff",
          maxWidth: 1200,
          margin: "0 auto",
        }}
      >
        <p
          style={{
            fontSize: 14,
            lineHeight: 1.8,
            color: "#1a1a1a",
            marginBottom: 16,
          }}
        >
          <strong>NOTICE/सूचना:</strong> जिन अभ्यर्थियों का नाम जिला प्रबंधक पद
          विज्ञापन सं: JSSA/REQ/01/2025/P–III तथा ब्लॉक सुपरवाइजर सह पंचायत
          कार्यपालक विज्ञापन सं: JSSA/REQ/02/2025/P–III तथा पंचायत कार्यपालक
          विज्ञापन सं: JSSA/REQ/03/2026/P–III के अंतर्गत प्रथम मेधा सूची में
          जारी किया गया है वे अभ्यर्थी कृपया ऑनलाइन एमओयू और सहमति प्रपत्र अंतिम
          तिथि 02/03/2026 से पहले भर लें।
          <br />
          <br />
          Candidates whose name has been released in the first merit list under
          District Manager Advt. No: JSSA/REQ/01/2025/P–III &amp; Block
          Supervisor Cum Panchayat Executive Advt. No: JSSA/REQ/02/2025/P–III
          &amp; Panchayat Executive Advt. No: JSSA/REQ/03/2025/P–III — please
          fill the online MoU and consent form before last date 02/03/2026.
        </p>
        <div
          style={{
            background: "#fee2e2",
            border: "1px solid #fca5a5",
            padding: "12px 18px",
            borderRadius: 6,
            fontSize: 14,
            fontWeight: 700,
            color: "#1a1a1a",
            marginBottom: 16,
          }}
        >
          IMPORTANT NOTICE:– जन स्वास्थ्य सहायता अभियान के कार्यक्रमों को जमीनी
          स्तर पर शुरुवात करने हेतु आवश्यक अधिसूचना।
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          {[
            "Online Test & Interview",
            "Online Mou & Consent Form",
            "Authorized Login",
          ].map((btn, i) => (
            <button
              key={i}
              style={{
                flex: 1,
                background: GREEN,
                color: "#fff",
                fontWeight: 700,
                padding: "12px 8px",
                borderRadius: 4,
                border: "none",
                cursor: "pointer",
                fontSize: 14,
              }}
            >
              {btn}
            </button>
          ))}
        </div>
      </div>

      {/* App Images */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-around",
          gap: 24,
          padding: "64px 24px",
          background: "#fce8f0",
          flexWrap: "wrap",
        }}
      >
        <img
          src={appImg1}
          alt="app1"
          style={{
            width: "28%",
            minWidth: 120,
            height: "auto",
            objectFit: "contain",
          }}
        />
        <img
          src={appImg2}
          alt="app2"
          style={{
            width: "28%",
            minWidth: 120,
            height: "auto",
            objectFit: "contain",
          }}
        />
        <img
          src={appImg3}
          alt="app3"
          style={{
            width: "28%",
            minWidth: 120,
            height: "auto",
            objectFit: "contain",
          }}
        />
      </div>

      {/* Results Marquee */}
      <div
        style={{
          display: "flex",
          background: "#f4f4f4",
          borderTop: "1px solid #ddd",
          borderBottom: "1px solid #ddd",
        }}
      >
        <div
          style={{
            minWidth: 110,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "16px 12px",
            borderRight: "2px solid #ccc",
          }}
        >
          <span
            style={{
              fontWeight: 700,
              fontSize: 13,
              color: "#333",
              textAlign: "center",
              lineHeight: 1.4,
            }}
          >
            Latest
            <br />
            Results
          </span>
        </div>
        <Marquee items={results} />
      </div>

      {/* Legal Notice */}
      <div
        style={{
          padding: "24px 32px",
          background: "#f0fae8",
          fontSize: 14,
          color: "#555",
          lineHeight: 1.7,
          textAlign: "center",
        }}
      >
        This project is organized Under social welfare organization 'NAC"
        Registration No. : 053083 incorporated under [Pursuant to sub-section
        (2) of section 7 and sub-section (1) of section 8 of the Companies Act,
        2013].
      </div>

      {/* Public Notice */}
      <div
        style={{
          padding: "32px 24px",
          textAlign: "center",
          background: "#fffde8",
        }}
      >
        <div
          style={{
            display: "inline-block",
            border: "2px solid #374151",
            padding: "8px 28px",
            fontWeight: 900,
            fontSize: 18,
            marginBottom: 20,
          }}
        >
          सार्वजनिक सूचना / PUBLIC NOTICE:
        </div>
        <p
          style={{
            maxWidth: 700,
            margin: "0 auto 12px",
            fontSize: 14,
            lineHeight: 1.8,
            color: "#555",
          }}
        >
          हमारे संस्था द्वारा सदस्यता शुल्क, जाद आवेदन शुल्क एवं एमओयू और सहमति
          शुल्क के अलावा कोई अतिरिक्त शुल्क नहीं लिया जाता हैं। शुल्क सिर्फ
          हमारे वेबसाइट के माध्यम से ऑनलाइन लिया जाता है।
        </p>
        <p
          style={{
            maxWidth: 700,
            margin: "0 auto",
            fontSize: 14,
            lineHeight: 1.8,
            color: "#555",
          }}
        >
          No extra fee is charged by our organization other than membership fee,
          job application fee and MOU and consent fee. This fee is charged
          online only through our website.
        </p>
      </div>

      {/* Notification + Cards */}
      <div
        style={{
          display: "flex",
          gap: 20,
          padding: "24px",
          background: "#fff",
          flexWrap: "wrap",
        }}
      >
        <div
          style={{
            flex: "1 1 340px",
            borderRadius: 10,
            padding: 20,
            background: GREEN,
          }}
        >
          <h2
            style={{
              color: "#fff",
              fontWeight: 900,
              fontSize: 20,
              marginBottom: 16,
            }}
          >
            Notification
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {[
              ">>प्रथम मेधा सूची जिला प्रबंधक/First Merit List District Manager Advt.No: JSSA/REQ/01/2025/P–III",
              ">>प्रथम मेधा सूची प्रखंड पर्यवेक्षक सह पंचायत कार्यपालक/First Merit List Block Supervisor Cum Panchayat Executive Advt.No: JSSA/REQ/02/2025/P–III",
              ">>प्रथम मेधा सूची पंचायत कार्यपालक/First Merit List Panchayat Executive Advt.No: JSSA/REQ/03/2025/P–III",
            ].map((item, i) => (
              <a
                key={i}
                href="#"
                style={{
                  display: "block",
                  background: "rgba(255,255,255,0.88)",
                  color: "#1e40af",
                  fontWeight: 600,
                  fontSize: 13,
                  padding: "12px 14px",
                  borderRadius: 6,
                  lineHeight: 1.6,
                  textDecoration: "underline",
                }}
              >
                {item}
              </a>
            ))}
          </div>
        </div>
        <div
          style={{
            flex: "1 1 340px",
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          {/* Card Front */}
          <div
            style={{
              border: "2px solid #4ade80",
              borderRadius: 10,
              padding: 16,
              boxShadow: "0 2px 12px #0001",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                marginBottom: 12,
              }}
            >
              <Logo size={46} />
              <div>
                <div
                  style={{ fontWeight: 900, color: "#15803d", fontSize: 13 }}
                >
                  JAN SWASTHYA SAHAYTA CARD
                </div>
                <div style={{ fontSize: 11, color: "#666" }}>
                  A Project Of Healthcare Research & Development Board
                </div>
                <div style={{ fontSize: 10, color: "#999" }}>
                  (HRDB is Division of social welfare organization "NAC India")
                </div>
              </div>
            </div>
            <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
              <img
                src="https://randomuser.me/api/portraits/men/32.jpg"
                alt="member"
                style={{
                  width: 64,
                  height: 76,
                  objectFit: "cover",
                  border: "1px solid #ddd",
                  borderRadius: 2,
                }}
              />
              <div style={{ fontSize: 12, color: "#333", lineHeight: 2 }}>
                <div>
                  <strong>NAME</strong> : Rahul Rajwanshi
                </div>
                <div>
                  <strong>S/O</strong> : Shri Chandrakant Kumar
                </div>
                <div>
                  <strong>DOB</strong> : 15/07/1947
                </div>
                <div>
                  <strong>GENDER</strong>: MALE
                </div>
                <div>
                  <strong>CARD NO.</strong>: JSSA/43/01
                </div>
              </div>
              <div
                style={{
                  marginLeft: "auto",
                  width: 50,
                  height: 50,
                  background: "#e5e7eb",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 11,
                  color: "#888",
                  border: "1px solid #ccc",
                }}
              >
                QR
              </div>
            </div>
            <div
              style={{
                background: GREEN,
                color: "#fff",
                fontSize: 10,
                textAlign: "center",
                padding: "6px 0",
                marginTop: 10,
                borderRadius: 4,
              }}
            >
              website: www.jssabhiyan-nac.in | Email: support@jssabhiyan-nac.in
            </div>
          </div>
          {/* Card Back */}
          <div
            style={{
              border: "2px solid #4ade80",
              borderRadius: 10,
              padding: 16,
              boxShadow: "0 2px 12px #0001",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                marginBottom: 10,
              }}
            >
              <Logo size={46} />
              <div>
                <div
                  style={{ fontWeight: 900, color: "#15803d", fontSize: 13 }}
                >
                  JAN SWASTHYA SAHAYTA CARD
                </div>
                <div style={{ fontSize: 11, color: "#666" }}>
                  A Project Of Healthcare Research & Development Board
                </div>
                <div style={{ fontSize: 10, color: "#999" }}>
                  (HRDB is Division of social welfare organization "NAC India")
                </div>
                <div
                  style={{
                    fontWeight: 700,
                    fontSize: 11,
                    color: "#333",
                    marginTop: 4,
                  }}
                >
                  MEMBERSHIP'S BENIFITS/ सदस्यता का सुविधा
                </div>
              </div>
            </div>
            <p style={{ fontSize: 12, color: "#555", lineHeight: 1.7 }}>
              Benefits: Jan Swasthya sahayata card is provided by the
              organization to each member. Through this card, you will get
              better treatment by special doctor, medicines and medical
              examination in health camps.
            </p>
          </div>
        </div>
      </div>

      {/* About Section */}
      <div
        style={{
          borderTop: `4px solid ${GREEN}`,
          borderBottom: `4px solid ${GREEN}`,
          padding: "32px 40px",
          background: "#fff",
        }}
      >
        <div
          style={{
            display: "flex",
            gap: 32,
            flexWrap: "wrap",
            maxWidth: 1000,
            margin: "0 auto",
          }}
        >
          <div style={{ flex: "1 1 300px" }}>
            <h3
              style={{
                fontWeight: 900,
                color: "#1a1a1a",
                marginBottom: 12,
                fontSize: 16,
              }}
            >
              JAN SWASTHYA SAHAYATA ABHIYAN
            </h3>
            <p
              style={{
                fontSize: 14,
                lineHeight: 1.8,
                color: "#555",
                marginBottom: 10,
              }}
            >
              <strong>Introduction:</strong> Jan Swasthya Sahayata Abhiyan has
              been formed by the Healthcare Research and Development Board to
              provide affordable, free & better treatment with health related
              assistance.
            </p>
            <p style={{ fontSize: 14, lineHeight: 1.8, color: "#555" }}>
              <strong>Purpose:</strong> To provide better treatment by special
              doctors, medicines and medical tests...{" "}
              <button
                onClick={() => onNavigate("about")}
                style={{
                  color: BLUE_TEXT,
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  padding: 0,
                  fontSize: 14,
                }}
              >
                read more
              </button>
            </p>
          </div>
          <div style={{ flex: "1 1 300px" }}>
            <h3
              style={{
                fontWeight: 900,
                color: "#1a1a1a",
                marginBottom: 12,
                fontSize: 16,
                fontFamily: "serif",
              }}
            >
              जन स्वास्थ्य सहायता अभियान
            </h3>
            <p
              style={{
                fontSize: 14,
                lineHeight: 1.8,
                color: "#555",
                marginBottom: 10,
              }}
            >
              <strong>परिचय:</strong> जन स्वास्थ्य सहायता अभियान का गठन
              हेल्थकेयर रिसर्च एंड डेवलपमेंट बोर्ड द्वारा किया गया है।
            </p>
            <p style={{ fontSize: 14, lineHeight: 1.8, color: "#555" }}>
              <strong>उद्देश्य:</strong> देश के गरीब और जरूरतमंद लोगों को बेहतर
              उपचार प्रदान करना...{" "}
              <button
                onClick={() => onNavigate("about")}
                style={{
                  color: BLUE_TEXT,
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  padding: 0,
                  fontSize: 14,
                }}
              >
                अधिक पढ़ें
              </button>
            </p>
          </div>
        </div>
      </div>

      {/* Cert Slider + Buttons */}
      <div style={{ padding: "40px 16px", background: "#f8f8f8" }}>
        <CertSlider />
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: 16,
            maxWidth: 1000,
            margin: "0 auto",
          }}
        >
          {["Enquiry", "Broucher", "Membership", "Services"].map((btn, i) => (
            <button
              key={i}
              style={{
                background: GREEN,
                color: "#fff",
                fontWeight: 900,
                padding: "20px 8px",
                borderRadius: 4,
                border: "none",
                cursor: "pointer",
                fontSize: 18,
                letterSpacing: "0.04em",
              }}
            >
              {btn}
            </button>
          ))}
        </div>
      </div>

      {/* Accreditations */}
      <div
        style={{
          padding: "32px 24px",
          textAlign: "center",
          background: "#fff",
          borderTop: "1px solid #eee",
        }}
      >
        <p
          style={{
            fontSize: 12,
            fontWeight: 700,
            color: "#aaa",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            marginBottom: 28,
          }}
        >
          ACCREDITATIONS &amp; FOLLOWS GUIDELINES
        </p>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            alignItems: "center",
            gap: 80,
          }}
        >
          {[myGovLogo, unicefLogo, nitiAayogLogo, msmeLogo].map((src, i) => (
            <img
              key={i}
              src={src}
              alt={`accreditation-${i}`}
              style={{ height: 110, width: "auto", objectFit: "contain" }}
            />
          ))}
        </div>
      </div>
    </>
  );
}

export default function JSSAbhiyan() {
  const [activePage, setActivePage] = useState("home");

  const renderPage = () => {
    switch (activePage) {
      case "about":
        return <AboutPage onNavigate={setActivePage} />;
      case "membership":
        return <MembershipPage />;
      case "services":
        return <ServicesPage />;
      case "jobs":
        return <JobsPage />;
      case "notifications":
        return <NotificationsPage />;
      case "gallery":
        return <GalleryPage />;
      case "verification":
        return <VerificationPage />;
      case "contacts":
        return <ContactsPage />;
      default:
        return <HomePage onNavigate={setActivePage} />;
    }
  };

  return (
    <div
      style={{
        fontFamily: "'Segoe UI', sans-serif",
        color: "#333",
        background: "#fff",
        overflowX: "hidden",
      }}
    >
      {/* TOP BAR */}
      <div
        style={{
          background: GREEN,
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "8px 16px",
          gap: 8,
        }}
      >
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: 16,
            color: "#fff",
            fontSize: 14,
            fontWeight: 600,
          }}
        >
          <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2"
            >
              <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z" />
            </svg>
            9471987611
          </span>
          <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2"
            >
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="M2 7l10 7 10-7" />
            </svg>
            support@jssabhiyan-nac.in
          </span>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            flexWrap: "wrap",
          }}
        >
          <div
            style={{
              position: "relative",
              display: "flex",
              alignItems: "center",
            }}
          >
            <input
              style={{
                borderRadius: 4,
                padding: "6px 32px 6px 12px",
                fontSize: 13,
                border: "1px solid #ddd",
                background: "#fff",
                color: "#333",
                width: 260,
              }}
              placeholder="Type and hit enter..."
            />
            <svg
              style={{ position: "absolute", right: 10 }}
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#999"
              strokeWidth="2.5"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </div>
          <button
            style={{
              background: "#e53e3e",
              color: "#fff",
              fontSize: 13,
              fontWeight: 700,
              padding: "7px 20px",
              borderRadius: 4,
              border: "none",
              cursor: "pointer",
              whiteSpace: "nowrap",
              marginRight: 40,
            }}
          >
            Download Document
          </button>
        </div>
      </div>

      {/* HEADER */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "16px 24px",
          background: "#fff",
          borderBottom: "1px solid #eee",
          flexWrap: "wrap",
          gap: 12,
        }}
      >
        <button
          onClick={() => setActivePage("home")}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: 0,
          }}
        >
          <Logo size={220} />
        </button>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-end",
            gap: 12,
          }}
        >
          <div style={{ display: "flex", gap: 12 }}>
            <button
              onClick={() => setActivePage("jobs")}
              style={{
                background: "#8B1a1a",
                color: "#fff",
                fontWeight: 900,
                fontSize: 16,
                padding: "10px 64px",
                borderRadius: 4,
                border: "none",
                cursor: "pointer",
              }}
            >
              RESULTS
            </button>
            <button
              style={{
                background: GREEN,
                color: "#fff",
                fontWeight: 900,
                fontSize: 16,
                padding: "10px 64px",
                borderRadius: 4,
                border: "none",
                cursor: "pointer",
              }}
            >
              BROUCHERS
            </button>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <SwachhBharat />
            <div style={{ display: "flex", gap: 6 }}>
              {[
                {
                  bg: "#1877f2",
                  content: (
                    <span
                      style={{
                        fontWeight: 900,
                        fontSize: 22,
                        color: "#fff",
                        lineHeight: 1,
                      }}
                    >
                      f
                    </span>
                  ),
                },
                {
                  bg: "radial-gradient(circle at 30% 107%, #fdf497 0%, #fd5949 45%, #d6249f 60%, #285aeb 90%)",
                  content: (
                    <svg
                      viewBox="0 0 24 24"
                      width="20"
                      height="20"
                      fill="none"
                      stroke="white"
                      strokeWidth="2.2"
                    >
                      <rect x="2" y="2" width="20" height="20" rx="5" />
                      <circle cx="12" cy="12" r="5" />
                      <circle
                        cx="17.5"
                        cy="6.5"
                        r="1.5"
                        fill="white"
                        stroke="none"
                      />
                    </svg>
                  ),
                },
                {
                  bg: "#ff0000",
                  content: (
                    <svg
                      viewBox="0 0 24 24"
                      width="20"
                      height="20"
                      fill="white"
                    >
                      <polygon points="9.5,7 9.5,17 18,12" />
                    </svg>
                  ),
                },
                {
                  bg: "#0077b5",
                  content: (
                    <span
                      style={{ fontWeight: 900, fontSize: 15, color: "#fff" }}
                    >
                      in
                    </span>
                  ),
                },
              ].map((s, i) => (
                <a
                  key={i}
                  href="#"
                  style={{
                    background: s.bg,
                    borderRadius: 8,
                    width: 38,
                    height: 38,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    textDecoration: "none",
                    flexShrink: 0,
                  }}
                >
                  {s.content}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* NAVBAR */}
      <nav style={{ background: GREEN }}>
        <ul
          style={{
            display: "flex",
            flexWrap: "wrap",
            margin: 0,
            padding: 0,
            listStyle: "none",
          }}
        >
          {navLinks.map((item, i) => (
            <li key={i}>
              <button
                onClick={() => setActivePage(item.page)}
                style={{
                  display: "block",
                  color: "#fff",
                  fontWeight: 700,
                  fontSize: 13,
                  padding: "12px 16px",
                  letterSpacing: "0.04em",
                  background:
                    activePage === item.page
                      ? "rgba(0,0,0,0.25)"
                      : "transparent",
                  border: "none",
                  borderRight: "1px solid rgba(255,255,255,0.2)",
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.background = "rgba(0,0,0,0.2)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.background =
                    activePage === item.page
                      ? "rgba(0,0,0,0.25)"
                      : "transparent")
                }
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {renderPage()}

      {/* FOOTER */}
      <footer
        style={{ background: "#304865", color: "#fff", padding: "48px 20px 0" }}
      >
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            gap: 40,
            maxWidth: 1000,
            margin: "0 auto",
          }}
        >
          <div>
            <h4
              style={{
                fontWeight: 900,
                marginBottom: 20,
                fontSize: 14,
                color: "#5ecfcf",
                letterSpacing: "0.06em",
              }}
            >
              QUICK LINKS
            </h4>
            <ul
              style={{
                listStyle: "none",
                padding: 0,
                margin: 0,
                display: "flex",
                flexDirection: "column",
                gap: 12,
              }}
            >
              {[
                { label: "About Us", page: "about" },
                { label: "MemberShip & Benifits", page: "membership" },
                { label: "View Jobs & Carrier", page: "jobs" },
                { label: "View Our Services", page: "services" },
                { label: "Notifications", page: "notifications" },
                { label: "Gallery", page: "gallery" },
                { label: "Contacts", page: "contacts" },
              ].map((l, i) => (
                <li key={i}>
                  <button
                    onClick={() => {
                      setActivePage(l.page);
                      window.scrollTo(0, 0);
                    }}
                    style={{
                      color: "#cbd5e0",
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      fontSize: 14,
                      fontWeight: 600,
                      textAlign: "left",
                    }}
                    onMouseEnter={(e) => (e.target.style.color = "#fff")}
                    onMouseLeave={(e) => (e.target.style.color = "#cbd5e0")}
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <img
              src={logo1}
              alt="JSS Logo"
              style={{ width: 220, height: "auto", objectFit: "contain" }}
            />
          </div>
          <div>
            <h4
              style={{
                fontWeight: 900,
                marginBottom: 20,
                fontSize: 14,
                color: "#5ecfcf",
                letterSpacing: "0.06em",
              }}
            >
              CONTACT INFO
            </h4>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 12,
                fontSize: 14,
                color: "#cbd5e0",
                fontWeight: 600,
              }}
            >
              <div>Helpline No. : +91-9471987611</div>
              <div>Email : support@jssabhiyan-nac.in</div>
              <div>Email : info@jssabhiyan-nac.in</div>
              <button
                onClick={() => {
                  setActivePage("contacts");
                  window.scrollTo(0, 0);
                }}
                style={{
                  color: "#5ecfcf",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  fontSize: 14,
                  fontWeight: 600,
                  textAlign: "left",
                  marginTop: 8,
                }}
              >
                To know our all office branch address
                <br />
                click here
              </button>
            </div>
          </div>
        </div>
        <div
          style={{
            textAlign: "center",
            fontSize: 12,
            padding: "16px 0",
            marginTop: 40,
            color: "#94a3b8",
            borderTop: "1px solid #4a5a6c",
            fontWeight: 600,
          }}
        >
          © 2021 JSS Abhiyan. All Rights Reserved. Trademark &amp; Brands are
          property of their respective owner.
        </div>
      </footer>

      <style>{`
        @keyframes marquee-scroll { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
        .marquee-inner { animation: marquee-scroll 30s linear infinite; }
        .marquee-inner:hover { animation-play-state: paused; }
        * { box-sizing: border-box; }
      `}</style>
    </div>
  );
}
