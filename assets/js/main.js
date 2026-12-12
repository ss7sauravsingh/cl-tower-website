"use strict";

(() => {
  const config = window.CL_TOWER;
  const page = document.body.dataset.page;
  const queryAll = (selector, root = document) => [...root.querySelectorAll(selector)];
  const svgNamespace = "http://www.w3.org/2000/svg";
  const knownIcons = new Set([
    "pin", "phone", "mail", "clock", "whatsapp", "left", "right", "up", "close", "expand",
    "wifi", "bell", "mountain", "parking", "newspaper", "laundry", "tv", "shield", "first-aid", "person", "lock"
  ]);

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function icon(name) {
    const svg = document.createElementNS(svgNamespace, "svg");
    const use = document.createElementNS(svgNamespace, "use");
    svg.setAttribute("class", "icon");
    svg.setAttribute("aria-hidden", "true");
    use.setAttribute("href", "assets/icons/icons.svg#" + (knownIcons.has(name) ? name : "bell"));
    svg.append(use);
    return svg;
  }

  function externalHref(raw) {
    if (!raw) return "";
    try {
      const url = new URL(raw);
      return url.protocol === "https:" && !url.username && !url.password ? url.href : "";
    } catch {
      return "";
    }
  }

  function linkExternal(anchor, href) {
    anchor.href = href;
    anchor.target = "_blank";
    anchor.rel = "noopener noreferrer";
    return anchor;
  }

  function intlNumber(value = "") {
    const supplied = String(value).trim();
    if (!supplied || !/^\+?[\d .()-]+$/.test(supplied)) return "";
    let digits = supplied.replace(/\D/g, "");
    if (!supplied.startsWith("+")) {
      if (/^0\d{10}$/.test(digits)) digits = digits.slice(1);
      if (digits.length === 10) digits = "91" + digits;
    }
    return /^[1-9]\d{7,14}$/.test(digits) ? digits : "";
  }

  function directionUrl(destination) {
    return "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(destination);
  }

  function setupHeader() {
    const header = document.querySelector(".site-header");
    const toggle = document.querySelector(".menu-toggle");
    const nav = document.querySelector("#site-nav");
    if (!header || !toggle || !nav) return;
    document.documentElement.classList.add("js");
    toggle.hidden = false;
    const narrow = window.matchMedia("(max-width: 48rem)");
    const setOpen = (open, returnFocus = false) => {
      header.classList.toggle("menu-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
      nav.inert = narrow.matches && !open;
      if (returnFocus) toggle.focus();
    };
    setOpen(false);
    toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
    nav.addEventListener("click", (event) => {
      if (narrow.matches && event.target.closest("a")) setOpen(false);
    });
    narrow.addEventListener("change", () => setOpen(false));
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && header.classList.contains("menu-open")) setOpen(false, true);
    });
    const closeOutside = (event) => {
      if (header.classList.contains("menu-open") && !header.contains(event.target)) setOpen(false);
    };
    document.addEventListener("click", closeOutside);
    document.addEventListener("focusin", closeOutside);
    if (page === "home") {
      const updateHeader = () => header.classList.toggle("is-scrolled", window.scrollY > 24);
      window.addEventListener("scroll", updateHeader, { passive: true });
      updateHeader();
    }
  }

  function setupContact() {
    const phone = intlNumber(config.phone);
    const whatsapp = intlNumber(config.whatsapp);
    const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(config.email) ? config.email : "";
    const message = config.messages[page] || config.messages.default;
    const whatsappUrl = whatsapp ? "https://wa.me/" + whatsapp + "?text=" + encodeURIComponent(message) : "";
    const contact = {
      phone: phone ? ["tel:+" + phone, config.phone] : null,
      whatsapp: whatsappUrl ? [whatsappUrl, config.whatsapp] : null,
      email: email ? ["mailto:" + email, email] : null
    };
    for (const anchor of queryAll("[data-contact-link]")) {
      const value = contact[anchor.dataset.contactLink];
      if (!value) continue;
      if (anchor.dataset.contactLink === "whatsapp") linkExternal(anchor, value[0]);
      else anchor.href = value[0];
      if (anchor.hasAttribute("data-contact-value")) anchor.textContent = value[1];
      anchor.hidden = false;
      const row = anchor.closest("[data-contact-row]");
      if (row) row.hidden = false;
    }
    if (whatsappUrl) {
      for (const anchor of queryAll("[data-enquiry]")) {
        linkExternal(anchor, whatsappUrl).textContent = anchor.dataset.whatsappLabel;
      }
    }
    if (config.receptionHours) {
      for (const row of queryAll("[data-reception-row]")) {
        row.querySelector("[data-reception-hours]").textContent = config.receptionHours;
        row.hidden = false;
      }
    }
    if (config.address) {
      for (const address of queryAll("[data-address]")) address.textContent = config.address;
    }
    if (config.tagline) {
      for (const tagline of queryAll("[data-tagline]")) tagline.textContent = config.tagline;
    }
    const socials = Object.entries(config.socials)
      .map(([label, url]) => [label, externalHref(url)])
      .filter(([label, url]) => label && url);
    for (const container of queryAll("[data-socials]")) {
      for (const [label, url] of socials) container.append(linkExternal(element("a", "", label), url));
    }
    for (const column of queryAll("[data-footer-connect]")) {
      column.hidden = !column.querySelector("a[href]");
    }
  }

  function setupLocation() {
    const directions = externalHref(config.googleMapsDirectionsUrl) || directionUrl(config.address);
    for (const anchor of queryAll("[data-directions]")) anchor.href = directions;
    const embed = externalHref(config.googleMapsEmbedUrl);
    if (!embed) return;
    const map = new URL(embed);
    if (!["www.google.com", "maps.google.com", "google.com"].includes(map.hostname) ||
        !/^\/maps\/embed\/?$/.test(map.pathname)) return;
    for (const panel of queryAll("[data-map-panel]")) {
      const frame = element("iframe");
      frame.title = "Google Maps location of " + config.name;
      frame.loading = "lazy";
      frame.referrerPolicy = "strict-origin-when-cross-origin";
      frame.allowFullscreen = true;
      frame.src = embed;
      panel.append(frame);
    }
  }

  function keepHomeEnquiryClear() {
    const enquiry = document.querySelector(".hero-home [data-enquiry]");
    const chat = document.querySelector(".floating-chat:not([hidden])");
    if (!enquiry || !chat) return;

    const mobile = window.matchMedia("(max-width: 48rem)");
    const update = () => {
      if (!mobile.matches) {
        chat.classList.remove("is-over-enquiry");
        return;
      }
      const button = enquiry.getBoundingClientRect();
      const widget = chat.getBoundingClientRect();
      const overlaps = button.left < widget.right && button.right > widget.left &&
        button.top < widget.bottom && button.bottom > widget.top;
      chat.classList.toggle("is-over-enquiry", overlaps);
    };

    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    if ("ResizeObserver" in window) {
      const observer = new ResizeObserver(update);
      observer.observe(enquiry.closest(".hero-home"));
    }
    update();
  }

  function imageElement(data, lazy = true) {
    const img = element("img");
    img.alt = data.alt || "";
    if (data.width) img.width = data.width;
    if (data.height) img.height = data.height;
    if (lazy) img.loading = "lazy";
    img.decoding = "async";
    if (data.srcset) img.srcset = data.srcset;
    if (data.sizes) img.sizes = data.sizes;
    img.src = data.src;
    return img;
  }

  function roomFigure(room, gallery) {
    const figure = element("figure");
    const anchor = element("a", "photo-link");
    anchor.href = gallery ? room.fullSrc || room.src : "rooms/";
    anchor.append(imageElement(room));
    if (gallery) {
      anchor.dataset.galleryImage = "";
      const expand = element("span", "photo-expand");
      expand.setAttribute("aria-hidden", "true");
      expand.append(icon("expand"));
      anchor.append(expand);
    }
    if (room.caption && gallery) {
      anchor.dataset.galleryCaption = room.caption;
      figure.append(anchor);
    } else figure.append(anchor);
    return figure;
  }

  function setupPhotos() {
    const hero = document.querySelector("[data-hotel-image]");
    if (hero) {
      const key = hero.dataset.hotelImage;
      const data = config.hotelImages[key] || (key === "rooms" ? config.roomImages.find((room) => room.src) : null);
      const credit = document.querySelector(`[data-image-credit="${key}"]`);
      if (data?.src) {
        hero.removeAttribute("srcset");
        hero.removeAttribute("sizes");
        if (data.srcset) hero.srcset = data.srcset;
        if (data.srcset) hero.sizes = data.sizes || "100vw";
        if (data.width) hero.width = data.width;
        if (data.height) hero.height = data.height;
        hero.alt = data.alt || "";
        hero.src = data.src;
        if (credit) {
          credit.hidden = !data.credit;
          credit.textContent = data.credit || "";
        }
      } else if (!config.showPreviewImages) {
        hero.hidden = true;
        if (credit) credit.hidden = true;
      }
    }
    const showcase = document.querySelector("[data-room-showcase]");
    const gallery = document.querySelector("[data-room-gallery]");
    const roomNotes = queryAll("[data-room-note]");
    const rooms = config.roomImages.filter((room) => room.src);
    if (!rooms.length) {
      if (!config.showPreviewImages) {
        if (showcase) showcase.hidden = true;
        if (gallery) gallery.hidden = true;
        for (const note of roomNotes) {
          note.textContent = "Official room photography will be available here.";
        }
      }
      return;
    }

    for (const note of roomNotes) note.hidden = true;
    if (showcase) showcase.replaceChildren(...rooms.slice(0, 3).map((room) => roomFigure(room, false)));
    if (!gallery) return;
    const categories = config.roomCategories.filter((category) => category.id && category.name);
    if (!categories.length) {
      gallery.replaceChildren(...rooms.map((room) => roomFigure(room, true)));
      return;
    }
    const grouped = element("div", "room-categories");
    grouped.dataset.roomGallery = "";
    const groups = categories.map(({ id, name }) => [name, rooms.filter((room) => room.category === id)]);
    const other = rooms.filter((room) => !categories.some(({ id }) => id === room.category));
    groups.push(["More room photos", other]);
    for (const [name, images] of groups) {
      if (!images.length) continue;
      const section = element("div", "room-category");
      const grid = element("div", "room-gallery");
      grid.append(...images.map((room) => roomFigure(room, true)));
      section.append(element("h3", "", name), grid);
      grouped.append(section);
    }
    gallery.replaceWith(grouped);
  }

  function setupAmenities() {
    const grid = document.querySelector("[data-amenities]");
    if (!grid) return;
    const amenities = config.amenities.filter((item) => item.verified && item.title);
    if (!amenities.length) return;
    for (const item of amenities) {
      const card = element("article", "amenity-item");
      card.append(icon(item.icon), element("h3", "", item.title));
      if (item.description) card.append(element("p", "", item.description));
      grid.append(card);
    }
    grid.hidden = false;
    for (const fallback of queryAll("[data-amenity-fallback]")) fallback.hidden = true;
  }

  function setupAttractions() {
    const grid = document.querySelector("[data-attractions]");
    if (!grid) return;
    const section = grid.closest("section");
    for (const place of config.attractions.filter((item) => item.name)) {
      const card = element("article", "destination-card");
      if (place.image?.src) {
        const source = externalHref(place.credit?.source);
        const media = source
          ? linkExternal(element("a", "photo-link destination-photo"), source)
          : element("div", "destination-photo");
        if (source) {
          media.title = "Photo by " + place.credit.author + " · " + place.credit.licence +
            " · Optimized for the web and displayed cropped.";
          media.setAttribute("aria-label", "Photo source for " + place.name +
            ". " + (place.image.alt || "") + " " + media.title);
        }
        media.append(imageElement(place.image));
        card.append(media);
      }
      const title = element("div", "landmark-title");
      title.append(element("h3", "", place.name));
      if (place.distance) title.append(element("span", "distance-value", place.distance));
      card.append(title);
      if (place.description) card.append(element("p", "distance-detail", place.description));
      if (place.travelTime) card.append(element("p", "distance-detail", place.travelTime));

      const visitorInfo = externalHref(place.visitUrl);
      const href = visitorInfo || externalHref(place.directionsUrl) ||
        (place.destination && directionUrl(place.destination));
      if (href) {
        const anchor = element("a", "text-link", visitorInfo ? "Visitor information" : "Get directions");
        anchor.setAttribute("aria-label",
          (visitorInfo ? "Visitor information for " : "Get directions to ") + place.name);
        card.append(linkExternal(anchor, href));
      }
      grid.append(card);
    }
    grid.hidden = !grid.children.length;
    section.hidden = grid.hidden;
  }

  function setupReviews() {
    const section = document.querySelector("[data-reviews]");
    if (!section) return;
    const verifiedReviews = config.reviews.filter((review) => review.verified && review.name && review.text);
    const googleUrl = externalHref(config.googleReviewsUrl);
    const localPreview = ["localhost", "127.0.0.1", "[::1]", ""].includes(location.hostname);
    const showSamples = localPreview && config.showReviewPreview && !verifiedReviews.length;
    if (showSamples && !config.sampleReviews) {
      config.sampleReviews = [];
      const script = element("script");
      script.src = "assets/js/preview-reviews.js";
      script.onload = setupReviews;
      script.onerror = setupReviews;
      document.head.append(script);
      return;
    }
    const reviews = showSamples ? config.sampleReviews : verifiedReviews;
    const googleLink = section.querySelector("[data-google-reviews]");
    if (googleUrl) linkExternal(googleLink, googleUrl).hidden = false;
    if (!reviews.length && !googleUrl) return;
    section.hidden = false;
    if (location.hash === "#" + section.id) section.scrollIntoView({ behavior: "instant" });
    if (!reviews.length) return;

    const carousel = section.querySelector("[data-review-carousel]");
    const stage = carousel.querySelector("[data-review-stage]");
    const controls = carousel.querySelector("[data-review-controls]");
    const slides = reviews.map((review, index) => {
      const slide = element("article", "review-slide");
      slide.setAttribute("aria-roledescription", "slide");
      slide.setAttribute("aria-label", (index + 1) + " of " + reviews.length);
      if (review.photo?.src) {
        const portrait = imageElement(review.photo);
        portrait.classList.add("review-avatar");
        slide.append(portrait);
      }
      const copy = element("div", "review-copy");
      if (Number.isFinite(review.rating) && review.rating > 0 && review.rating <= 5) {
        const rating = element("p", "review-stars", "★".repeat(Math.round(review.rating)));
        rating.setAttribute("role", "img");
        rating.setAttribute("aria-label", review.rating + " out of 5 stars");
        copy.append(rating);
      }
      copy.append(element("blockquote", "review-quote", review.text));
      if (review.name) copy.append(element("p", "review-person", review.name));
      const meta = element("p", "review-meta");
      const source = externalHref(review.url);
      if (review.date && /^\d{4}-\d{2}-\d{2}$/.test(review.date)) {
        const date = new Date(review.date + "T00:00:00Z");
        if (!Number.isNaN(date.valueOf())) {
          const time = element("time", "", date.toLocaleDateString("en-IN", { dateStyle: "medium", timeZone: "UTC" }));
          time.dateTime = review.date;
          meta.append(time);
        }
      }
      if (review.source) {
        if (meta.childNodes.length) meta.append(" · ");
        meta.append(source ? linkExternal(element("a", "", review.source), source) : review.source);
      }
      if (meta.childNodes.length) copy.append(meta);
      slide.append(copy);
      return slide;
    });
    stage.append(...slides);
    carousel.hidden = false;
    if (slides.length < 2) return;
    controls.hidden = false;
    stage.tabIndex = 0;
    const previous = controls.querySelector("[data-review-prev]");
    const next = controls.querySelector("[data-review-next]");
    const updateControls = () => {
      const end = stage.scrollWidth - stage.clientWidth;
      previous.setAttribute("aria-disabled", String(stage.scrollLeft <= 1));
      next.setAttribute("aria-disabled", String(stage.scrollLeft >= end - 1));
    };
    const scroll = (button, direction) => {
      if (button.getAttribute("aria-disabled") === "true") return;
      const distance = slides[1].offsetLeft - slides[0].offsetLeft;
      stage.scrollBy({ left: distance * direction });
    };
    previous.addEventListener("click", () => scroll(previous, -1));
    next.addEventListener("click", () => scroll(next, 1));
    stage.addEventListener("scroll", updateControls, { passive: true });
    window.addEventListener("resize", updateControls);
    updateControls();
  }

  function setupReveals() {
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    }, { threshold: .15 });
    for (const item of queryAll("[data-reveal]")) {
      if (item.getBoundingClientRect().top >= window.innerHeight) observer.observe(item);
    }
  }

  setupHeader();
  for (const year of queryAll("[data-year]")) year.textContent = String(new Date().getFullYear());
  if (config) {
    setupContact();
    keepHomeEnquiryClear();
    setupLocation();
    setupPhotos();
    setupAmenities();
    setupAttractions();
    setupReviews();
  }
  setupReveals();
})();
