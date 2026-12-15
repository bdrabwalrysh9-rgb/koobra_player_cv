/* =====================================================
   CONTENT FILE — the only file you need to edit.
   Change the values between the quotes and leave the rest as is.
   Any section left empty ([] or "") disappears from the site automatically.
   ===================================================== */
window.PLAYER = {

  /* ---------- Page info ---------- */
  meta: {
    title: "Badr Kaboria | Football & cv ",
    description: "Official football CV of Badr Kaboria, centre-back and defensive midfielder."
  },

  /* ---------- Hero ---------- */
  firstName: "Badr",            // first line of the big name
  lastName: "Kaboria",          // second line (outlined in green)
  nameEn: "Badr Kaboria",       // full name, shown in the footer
  number: "20",                 // shirt number
  position: "CB / CDM",         // centre-back / defensive midfielder (No. 6)
  club: "",                     // current club (left empty until confirmed)
  tagline: "Centre-back and defensive midfielder. Two-footed, born in 2009, developed at Egyptian clubs including Al Ahly.",

  photo: "images/player.png",  // player photo (transparent PNG works best)
  heroVideo: "",                       // optional hero background video, e.g. "assets/videos/hero.mp4"
  heroPoster: "",                      // image shown until the video loads
  cv: "",                              // downloadable CV, e.g. "assets/cv.pdf" (empty = button hidden)

  /* ---------- Quick facts (strip at the bottom of the hero) ---------- */
  facts: [
    { value: "2009",  label: "Born" },
    { value: "179",   unit: "cm", label: "Height" },
    { value: "CB/6",  label: "Position" },
    { value: "Right", label: "Preferred Foot" },
    { value: "Egypt", label: "Nationality" }
  ],

  /* ---------- About ---------- */
  about: {
    paragraphs: [
      "Centre-back and defensive midfielder (No. 6), born in 2009. Comfortable playing in the heart of defence and shielding the back line from midfield.",
      "Two-footed with the right foot as his preferred side. Has come through Egyptian clubs including Al Ahly, Haras El Hodoud and Rashid Club."
    ],
    /* Season stats (count up automatically). Use [] to hide. */
    statsSeason: "",
    stats: []
  },

  /* ---------- Career (most recent first) ----------
     Add years, role, apps, goals and assists when you have them. */
  career: [
    { years: "", club: "Al Raja",          logo: "images/player.png1.png", role: "" },
    { years: "", club: "Malaysia sport",  logo: "images/player.png3.png", role: "" },
    { years: "", club: "Rashid Club",      logo: "images/player.png2.png", role: "" },
    { years: "", club: "Al Ahly Malaha",          logo: "images/player.png4.png", role: "" }
  ],

  /* ---------- Videos (4) ----------
     youtubeId: the code at the end of a YouTube link (after v=)
     or src: a video file on the site, e.g. "assets/videos/goal1.mp4"
     To use 3 videos, delete one line. */
 videos: [
    { title: "Full Match",   tag: "Match", youtubeId: "", src: "videos/k1.mp4",poster:"images/b1.jpg" },
    { title: "Full Match",          tag: "Match",  youtubeId: "", src: "videos/k2.mp4",poster:"images/b2.jpg" },
    { title: "Full Match",         tag: "Match",      youtubeId: "", src: "videos/k3.mp4",poster:"images/b3.jpg" }
  ],

  

  /* ---------- Photo gallery (4) ---------- */
  gallery: [
    { src: "images/g1.jpg", caption: "Match day" },
    { src: "images/g4.jpg", caption: "In training" },
    { src: "images/g3.jpg", caption: "On the pitch" },
    { src: "images/g2.jpg", caption: "With the squad" }
  ],

  /* ---------- Contact ----------
     whatsapp: number with country code, no + or zeros (Egypt example: 201001234567)
     Empty values are hidden. If all are empty, the Contact section disappears. */
   contact: {
    heading: "Let's talk",
    text: "For trials, transfers or any enquiries, get in touch directly.",
    whatsapp: "201095152173",
    email: "bdrabwalrysh9@gmail.com",
    instagram: "https://www.instagram.com/koobra_o2x?fqnt=Z2V2ZDJqdDg2bnd5",
    facebook: "https://www.facebook.com/share/1AK2qMYXVA/",
    phone: "201095152173",
    agent: ""
  }
}