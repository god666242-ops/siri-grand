// Edit this file only. Everything on the page comes from here.
// TODO = placeholder until the hotel confirms.
export const hotel = {
  slug: "siri-grand", // TODO: PureBook hotel slug (used by the booking button)
  name: "Siri Grand",
  full: "Hotel Siri Grand",
  locality: "Labbipet",
  city: "Vijayawada",
  region: "Andhra Pradesh",
  pin: "520010",
  street: "Door No: 39, 11-1, TKR Street, Labbipet",
  address: "Door No: 39, 11-1, TKR Street, Labbipet, Vijayawada, Andhra Pradesh 520010",
  phones: [{ show: "93454 54546", tel: "+919345454546" }],
  email: "hotelsirigrand@gmail.com",
  mapQuery: "Hotel Siri Grand Labbipet Vijayawada", // name as listed on Google Maps
  // Google Maps embed link (from Share > Embed a map)
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d956.3611780752706!2d80.6394267695595!3d16.503631599015026!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a35fb43cb1e03d1%3A0xb33e5a39d02b8817!2sHotel%20Siri%20Grand!5e0!3m2!1sen!2sin!4v1796200980869!5m2!1sen!2sin",
  lat: 16.503631599015026,
  lng: 80.6394267695595,
};

export const site = {
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.example.com").replace(/\/$/, ""),
  title: "Hotel Siri Grand, Labbipet, Vijayawada",
  description:
    "Book direct at Hotel Siri Grand on TKR Street, Labbipet, Vijayawada. Air-conditioned standard, single and suite rooms with free Wi-Fi and free parking, minutes from PVP Square and Prakasam Barrage.",
  embed: { primary: "#2a57c9", theme: "light", label: "Book your room" },
  ogImg: "/og.jpg",
  heroImg: "hotel-night",
  tagline: "Stay in the middle of Vijayawada",
  headline: "A modern address in the heart of Labbipet",
  lead: "Air-conditioned rooms, free Wi-Fi and free parking on TKR Street, a short walk from PVP Square and a few minutes from the station and the Barrage.",
  intro:
    "Hotel Siri Grand is a glass-fronted hotel in Labbipet, one of Vijayawada's busiest neighbourhoods. Shopping malls, restaurants and the river are close by, and Vijayawada Junction is about 4 km away. Every room is air-conditioned, and you book direct with the hotel at live rates.",

  // Room details are written from the photos and the room types the hotel gave us. TODO: confirm beds, size and perks.
  // img = main photo, more = smaller photos (names from scripts/optimize-images.py)
  rooms: [
    {
      name: "Single Room (AC)",
      bed: "Double bed",
      desc: "An air-conditioned room with a marble-look feature wall behind the bed, a wardrobe with mirror and an attached bathroom. A good fit for solo travellers and quick work trips.",
      perks: ["Air conditioning", "Free Wi-Fi", "Wardrobe with mirror", "Attached bathroom"],
      img: "single-1",
      pos: "center",
      more: [["bath-shower", "Walk-in shower and wash basin"], ["bath-toilet", "Bathroom with water heater"]],
    },
    {
      name: "Standard Room (AC)",
      bed: "Double bed",
      desc: "A roomier air-conditioned room with a large bed, a wardrobe, a television and two chairs to sit and unwind.",
      perks: ["Air conditioning", "Free Wi-Fi", "Television", "Seating chairs"],
      img: "standard-1",
      pos: "center",
      more: [["standard-2", "Standard Room, second angle"], ["bath-toilet", "Bathroom with water heater"]],
    },
    {
      name: "Suite Room (AC)",
      bed: "Two double beds",
      desc: "Our biggest room: two large beds under a patterned feature wall, plus a sitting area with chairs and a marble-top table. Made for families and small groups.",
      perks: ["Air conditioning", "Two large beds", "Sitting area", "Free Wi-Fi"],
      img: "suite-1",
      pos: "center",
      more: [["suite-2", "Suite Room with two beds"], ["bath-shower", "Walk-in shower and wash basin"]],
    },
  ],

  // [title, one-line note]
  amenities: [
    ["Free Wi-Fi", "Stay connected in your room."],
    ["Free parking", "Space for guests' cars at the hotel."],
    ["Air-conditioned", "Cool, quiet rooms all year."],
    ["Smoke-free", "Fresh air in rooms and corridors."],
  ],

  // Gallery: cat = filter tab. Photos show at their natural shape.
  gallery: [
    { src: "hotel-night", alt: "Hotel Siri Grand lit up at night", cat: "Hotel" },
    { src: "standard-1", alt: "Standard Room with marble feature wall", cat: "Rooms" },
    { src: "reception", alt: "Reception desk in marble finish", cat: "Hotel" },
    { src: "bath-shower", alt: "Walk-in shower and wash basin", cat: "Bathrooms" },
    { src: "suite-2", alt: "Suite Room with two beds", cat: "Rooms" },
    { src: "hotel-dusk", alt: "Hotel Siri Grand at dusk", cat: "Hotel" },
    { src: "corridor", alt: "Marble corridor with glass windows", cat: "Hotel" },
    { src: "single-1", alt: "Single Room with marble feature wall", cat: "Rooms" },
    { src: "bath-toilet", alt: "Bathroom with patterned tiles", cat: "Bathrooms" },
    { src: "sitting-area", alt: "Guest sitting area with chairs and table", cat: "Hotel" },
    { src: "suite-1", alt: "Suite Room sitting area", cat: "Rooms" },
    { src: "lift", alt: "Passenger lift", cat: "Hotel" },
    { src: "standard-2", alt: "Standard Room, second angle", cat: "Rooms" },
  ],

  // Around the hotel, in groups: [place, distance]
  nearby: [
    {
      title: "Shopping and dining",
      items: [
        ["PVP Square", "400 m"],
        ["Rubaruu", "950 m"],
        ["LEPL Centro", "1 km"],
        ["The Chennai Shopping Mall", "1.1 km"],
        ["Swathi Shopping Mall, MG Road", "1.1 km"],
        ["Under the Woods (vegetarian)", "1.1 km"],
        ["D-Address Mall", "1.2 km"],
      ],
    },
    {
      title: "Parks and landmarks",
      items: [
        ["Raghavaiah Park", "1.9 km"],
        ["Riverfront Park", "2.9 km"],
        ["Prakasam Barrage", "~3 km"],
        ["Rajiv Gandhi Park", "4.1 km"],
        ["Kanaka Durga Temple", "~5 km"],
        ["K.L. Rao Park", "6.9 km"],
      ],
    },
    {
      title: "Travel and campuses",
      items: [
        ["APSRTC PNBS Bus Stand", "~3.5 km"],
        ["Vijayawada Junction", "~4 km"],
        ["Panakala Narasimha Swamy Temple", "~12 km"],
        ["AIIMS Mangalagiri", "~13 km"],
        ["Vijayawada International Airport", "~20 km"],
      ],
    },
  ],

  faq: [
    ["How do I book?", "Press Book your room, choose your dates and complete the booking in the window that opens."],
    ["Where is Hotel Siri Grand?", "On TKR Street in Labbipet, Vijayawada (Door No: 39, 11-1), Andhra Pradesh 520010."],
    ["Can I book by phone?", "Yes. Call the hotel on 93454 54546 or write to hotelsirigrand@gmail.com."],
    ["Which room types do you have?", "Single Room, Standard Room and Suite Room. All three are air-conditioned."],
    ["Is parking free?", "Yes. Free parking is available for hotel guests."],
    ["Is there Wi-Fi?", "Yes. Wi-Fi is free for guests."],
    ["Is the hotel smoke-free?", "Yes. Hotel Siri Grand is a smoke-free property."],
    ["How far is Hotel Siri Grand from Vijayawada Junction and the bus stand?", "Vijayawada Junction is about 4 km away and the APSRTC PNBS Bus Stand is about 3.5 km away. Vijayawada International Airport is about 20 km away."],
    ["Do I get the best rate by booking direct?", "Rates in the booking window are the hotel's own live rates."],
  ],
};

// Used by the Terms & Conditions and Privacy Policy pages (legal.js)
export const policy = { checkIn: null, checkOut: null, googleFonts: false };
