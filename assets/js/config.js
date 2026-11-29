"use strict";

// Only add hotel details that management has verified. Empty optional fields stay hidden.
window.CL_TOWER = {
  name: "CL Tower",
  tagline: "Elevated Comfort. Timeless Hospitality.",
  address: "CL Tower, near KCC Bank, Meethanala, McLeod Ganj, Dharamshala, Himachal Pradesh 176215, India",
  phone: "+91 82199 18856",
  whatsapp: "+91 82199 18856",
  email: "",
  receptionHours: "",
  domain: "",
  googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3374.6871584492046!2d76.3265055!3d32.23958899999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391b51e78a534bfb%3A0x8b84519edd32c970!2sCL%20Tower!5e0!3m2!1sen!2sin!4v1795944851293!5m2!1sen!2sin",
  googleMapsDirectionsUrl: "https://www.google.com/maps/dir//CL+Tower,+near+KCC+Bank,+Meethanala,+McLeod+Ganj,+Dharamshala,+Himachal+Pradesh+176215/@32.239589,76.3265055,17z/data=!4m20!1m10!3m9!1s0x391b51e78a534bfb:0x8b84519edd32c970!2sCL+Tower!5m2!4m1!1i2!8m2!3d32.239589!4d76.3265055!16s%2Fg%2F11xg3x__7_!4m8!1m0!1m5!1m1!1s0x391b51e78a534bfb:0x8b84519edd32c970!2m2!1d76.3265055!2d32.239589!3e0",
  googleReviewsUrl: "",
  socials: {},
  showPreviewImages: true,
  showReviewPreview: true,
  messages: {
    default: "Hello CL Tower! I would like to enquire about room availability and accommodation details for my upcoming stay.",
    rooms: "Hello CL Tower! I have explored your rooms on the website and would like to know more about availability and pricing."
  },

  // For each verified image, add { src, alt, width, height, srcset?, credit? }.
  // Paths are relative to the project root. A hero image is decorative when alt is empty.
  hotelImages: {
    home: {
      src: "assets/images/hotel/cl-tower-exterior-night.webp",
      srcset: "assets/images/hotel/cl-tower-exterior-night-640.webp 640w, assets/images/hotel/cl-tower-exterior-night-1080.webp 1080w, assets/images/hotel/cl-tower-exterior-night.webp 1792w",
      sizes: "(max-width: 48rem) 100vw, 62vw",
      width: 1792,
      height: 2400,
      alt: "Illustration of the CL Tower exterior at night with its name lit in gold"
    },
    rooms: {
      src: "assets/images/rooms/night/balcony-guest-room.webp",
      srcset: "assets/images/rooms/night/balcony-guest-room-640.webp 640w, assets/images/rooms/night/balcony-guest-room.webp 1086w",
      sizes: "100vw",
      width: 1086,
      height: 1448,
      alt: "Guest room with a teal headboard and glass doors opening onto a balcony"
    },
    contact: null
  },
  // The first three also appear in the Home showcase.
  roomImages: [
    {
      src: "assets/images/rooms/night/balcony-guest-room.webp",
      srcset: "assets/images/rooms/night/balcony-guest-room-640.webp 640w, assets/images/rooms/night/balcony-guest-room.webp 1086w",
      sizes: "(max-width: 48rem) 90vw, 43vw",
      width: 1086,
      height: 1448,
      alt: "Guest room with a teal headboard and glass doors opening onto a balcony",
      caption: "Guest room and balcony"
    },
    {
      src: "assets/images/rooms/night/balcony-seating.webp",
      srcset: "assets/images/rooms/night/balcony-seating-640.webp 640w, assets/images/rooms/night/balcony-seating.webp 1096w",
      sizes: "(max-width: 48rem) 90vw, 43vw",
      width: 1096,
      height: 1436,
      alt: "Wicker chairs and a table on the balcony with wooded hills beyond",
      caption: "Balcony seating"
    },
    {
      src: "assets/images/rooms/night/valley-outlook.webp",
      srcset: "assets/images/rooms/night/valley-outlook-640.webp 640w, assets/images/rooms/night/valley-outlook.webp 1461w",
      sizes: "(max-width: 48rem) 90vw, 43vw",
      width: 1461,
      height: 1077,
      alt: "Clouds over the hills and rooftops of McLeod Ganj",
      caption: "McLeod Ganj outlook"
    },
    {
      src: "assets/images/rooms/night/guest-room-window.webp",
      srcset: "assets/images/rooms/night/guest-room-window-640.webp 640w, assets/images/rooms/night/guest-room-window.webp 1091w",
      sizes: "(max-width: 48rem) 90vw, 43vw",
      width: 1091,
      height: 1441,
      alt: "Guest room bed with a green runner beside a window facing the hills",
      caption: "View from the guest room"
    },
    {
      src: "assets/images/rooms/night/guest-bathroom.webp",
      srcset: "assets/images/rooms/night/guest-bathroom-640.webp 640w, assets/images/rooms/night/guest-bathroom.webp 1086w",
      sizes: "(max-width: 48rem) 90vw, 43vw",
      width: 1086,
      height: 1448,
      alt: "Guest bathroom with light marble-patterned tiles, a shower and a pedestal basin",
      caption: "Guest bathroom"
    }
  ],
  // Optional groups. Room images reference the id via their category field.
  roomCategories: [],
  // Set verified to true only for confirmed services. Supported icons are in assets/icons/icons.svg.
  amenities: [
    { title: "Free Parking", description: "On-site", icon: "parking", verified: true },
    { title: "24-hour Room Service", icon: "bell", verified: true },
    { title: "Free Wi-Fi", description: "Suitable for work", icon: "wifi", verified: true },
    { title: "Newspaper", description: "English-language", icon: "newspaper", verified: true },
    { title: "Laundry Service", description: "Complimentary", icon: "laundry", verified: true },
    { title: "TV", icon: "tv", verified: true },
    { title: "Security Guard", icon: "shield", verified: true },
    { title: "First-aid Services", icon: "first-aid", verified: true },
    { title: "Caretaker", icon: "person", verified: true },
    { title: "Lock on Bedroom Door", icon: "lock", verified: true }
  ],
  // Approximate distances supplied for the CL Tower listing.
  attractions: [
    {
      name: "Triund Trekking Point", distance: "0.56 km",
      description: "The distance shown is to the trekking point. The full Triund hike continues beyond it.",
      destination: "Triund Trekking Point, McLeod Ganj, Dharamshala, Himachal Pradesh",
      image: { src: "assets/images/attractions/triund.webp", width: 900, height: 506, alt: "Layered Himalayan hills seen from Triund" },
      credit: { author: "Harminder singh saini", source: "https://commons.wikimedia.org/wiki/File:Triund_view.jpg", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/" }
    },
    {
      name: "Bhagsunag Temple", distance: "1.3 km",
      description: "A Hindu shrine dedicated to Lord Shiva and Bhagsunag.",
      destination: "Bhagsunag Temple, McLeod Ganj, Himachal Pradesh",
      image: { src: "assets/images/attractions/bhagsunag-temple.webp", width: 1000, height: 667, alt: "Bhagsunag Temple in Dharamshala" },
      credit: { author: "GhumakkadiIndia", source: "https://commons.wikimedia.org/wiki/File:Bhagsu_Nag_Temple_in_Dharamshala,_Himachal_Pradesh.jpg", licence: "CC0 1.0", licenceUrl: "https://creativecommons.org/publicdomain/zero/1.0/" }
    },
    {
      name: "Bhagsunag Waterfall", distance: "2.2 km",
      description: "A rocky trail leads to a cascade above Bhagsunag village.",
      destination: "Bhagsunag Waterfall, McLeod Ganj, Himachal Pradesh",
      image: { src: "assets/images/attractions/bhagsunag-waterfall.webp", width: 540, height: 1170, alt: "Bhagsu Waterfall spilling over dark rock" },
      credit: { author: "Muskaanjain0504", source: "https://commons.wikimedia.org/wiki/File:Bhagsu_waterfall_at_Bhagsunag.jpg", licence: "CC0 1.0", licenceUrl: "https://creativecommons.org/publicdomain/zero/1.0/" }
    },
    {
      name: "Tibetan Museum", distance: "1.4 km",
      description: "The photo shows the former McLeod Ganj site. Check visitor information for the current location at Gangchen Kyishong. Distance is a listing estimate.",
      visitUrl: "https://tibetmuseum.org/your-visit/",
      image: { src: "assets/images/attractions/tibet-museum.webp", width: 1200, height: 805, alt: "Entrance to the former Tibet Museum site in McLeod Ganj" },
      credit: { author: "Bernard Gagnon", source: "https://commons.wikimedia.org/wiki/File:Tibet_Museum_(Dharamsala).jpg", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/" }
    },
    {
      name: "Tsuglagkhang Complex", distance: "1.5 km",
      description: "The Dalai Lama’s main temple complex in McLeod Ganj.",
      destination: "Tsuglagkhang Complex, McLeod Ganj, Dharamshala, Himachal Pradesh",
      image: { src: "assets/images/attractions/tsuglagkhang-complex.webp", width: 1200, height: 900, alt: "Prayer hall inside the Dalai Lama Temple in McLeod Ganj" },
      credit: { author: "Ajay Tallam", source: "https://commons.wikimedia.org/wiki/File:Ajay_Tallam_Dalai_Lama_Temple,_McLeod_Ganj.jpg", licence: "CC BY-SA 2.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/2.0/" }
    },
    {
      name: "Hanuman ka Tibba", distance: "3.1 km",
      description: "Local listing estimate. Confirm the exact pin before visiting.",
      image: { src: "assets/images/attractions/hanuman-tibba.webp", width: 1200, height: 800, alt: "Snow-covered ridges of the Hanuman Tibba range above a green valley" },
      credit: { author: "Ajisi", source: "https://commons.wikimedia.org/wiki/File:Hanuman_Tibba_mountains,_Kangra,_Himachal_Pradesh,_India_(2017).jpg", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/" }
    },
    {
      name: "Library of Tibetan Works & Archives", distance: "3.5 km",
      description: "A collection of Tibetan manuscripts and cultural archives.",
      destination: "Library of Tibetan Works and Archives, Gangchen Kyishong, Dharamshala, Himachal Pradesh",
      image: { src: "assets/images/attractions/tibetan-library.webp", width: 1200, height: 800, alt: "Entrance to the Library of Tibetan Works and Archives in Dharamshala" },
      credit: { author: "Bernard Gagnon", source: "https://commons.wikimedia.org/wiki/File:Library_of_Tibetan_Works_and_Archives.jpg", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/" }
    }
  ],
  // Add genuine reviews with consent/source where applicable:
  // { name, text, rating, date: "YYYY-MM-DD", source, url, photo, verified: true }
  reviews: []
};
