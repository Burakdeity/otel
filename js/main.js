(() => {
  const menuToggle = document.getElementById("menuToggle");
  const nav = document.getElementById("nav");

  menuToggle?.addEventListener("click", () => {
    nav.classList.toggle("open");
  });

  nav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => nav.classList.remove("open"));
  });

  // Hero slider + dots
  const slides = [...document.querySelectorAll(".hero-slide")];
  const dotsWrap = document.getElementById("heroDots");
  let heroIndex = 0;

  const setHero = (index) => {
    if (!slides.length) return;
    slides[heroIndex]?.classList.remove("active");
    dotsWrap?.children[heroIndex]?.classList.remove("active");
    heroIndex = index;
    slides[heroIndex]?.classList.add("active");
    dotsWrap?.children[heroIndex]?.classList.add("active");
  };

  if (dotsWrap && slides.length) {
    slides.forEach((_, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `hero-dot${i === 0 ? " active" : ""}`;
      btn.setAttribute("aria-label", `Slayt ${i + 1}`);
      btn.addEventListener("click", () => setHero(i));
      dotsWrap.appendChild(btn);
    });
  }

  setInterval(() => {
    if (!slides.length) return;
    setHero((heroIndex + 1) % slides.length);
  }, 5500);

  const datesInput = document.getElementById("dates");
  if (datesInput) {
    const start = new Date();
    const end = new Date();
    end.setDate(start.getDate() + 1);
    const fmt = (d) =>
      d.toLocaleDateString("tr-TR", { day: "numeric", month: "long" });
    datesInput.value = `${fmt(start)} ~ ${fmt(end)}`;
  }

  document.getElementById("bookingForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    document.getElementById("bizi-arayin")?.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  const track = document.getElementById("galleryTrack");
  document.querySelectorAll("[data-gallery]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const dir = Number(btn.dataset.gallery);
      track?.scrollBy({ left: dir * 358, behavior: "smooth" });
    });
  });

  const roomsTrack = document.getElementById("roomsTrack");
  document.querySelectorAll("[data-rooms]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const dir = Number(btn.dataset.rooms);
      const step = roomsTrack?.querySelector(".room-card")?.offsetWidth || 380;
      roomsTrack?.scrollBy({ left: dir * (step + 22), behavior: "smooth" });
    });
  });

  const reviewsTrack = document.getElementById("reviewsTrack");
  if (reviewsTrack) {
    if (!reviewsTrack.dataset.cloned) {
      reviewsTrack.innerHTML += reviewsTrack.innerHTML;
      reviewsTrack.dataset.cloned = "1";
    }

    let paused = false;
    let pos = 0;
    const speed = 0.8;

    const tick = () => {
      if (!paused) {
        pos += speed;
        const half = reviewsTrack.scrollWidth / 2;
        if (half > 0 && pos >= half) pos -= half;
        reviewsTrack.scrollLeft = pos;
      } else {
        pos = reviewsTrack.scrollLeft;
      }
      requestAnimationFrame(tick);
    };

    reviewsTrack.addEventListener("mouseenter", () => {
      paused = true;
    });
    reviewsTrack.addEventListener("mouseleave", () => {
      paused = false;
      pos = reviewsTrack.scrollLeft;
    });
    reviewsTrack.addEventListener(
      "touchstart",
      () => {
        paused = true;
      },
      { passive: true }
    );
    reviewsTrack.addEventListener(
      "touchend",
      () => {
        setTimeout(() => {
          paused = false;
          pos = reviewsTrack.scrollLeft;
        }, 1500);
      },
      { passive: true }
    );

    requestAnimationFrame(tick);
  }

  // Lightbox — galeri, odalar ve içerik fotoğrafları
  const lbItems = [...document.querySelectorAll("[data-lightbox]")];
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  let lbIndex = 0;

  const lbImage = (el) => (el?.tagName === "IMG" ? el : el?.querySelector("img"));

  const openLightbox = (index) => {
    lbIndex = index;
    const img = lbImage(lbItems[lbIndex]);
    if (!img || !lightbox || !lightboxImg) return;
    lightboxImg.src = img.currentSrc || img.src;
    lightboxImg.alt = img.alt || "";
    lightbox.hidden = false;
    requestAnimationFrame(() => lightbox.classList.add("open"));
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    lightbox?.classList.remove("open");
    document.body.style.overflow = "";
    setTimeout(() => {
      if (lightbox && !lightbox.classList.contains("open")) lightbox.hidden = true;
    }, 350);
  };

  const stepLightbox = (dir) => {
    if (!lbItems.length) return;
    lbIndex = (lbIndex + dir + lbItems.length) % lbItems.length;
    const img = lbImage(lbItems[lbIndex]);
    if (!img) return;
    lightboxImg.src = img.currentSrc || img.src;
    lightboxImg.alt = img.alt || "";
  };

  lbItems.forEach((el, i) => {
    el.addEventListener("click", () => openLightbox(i));
  });
  document.getElementById("lightboxClose")?.addEventListener("click", closeLightbox);
  document.getElementById("lightboxPrev")?.addEventListener("click", () => stepLightbox(-1));
  document.getElementById("lightboxNext")?.addEventListener("click", () => stepLightbox(1));
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (!lightbox?.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") stepLightbox(-1);
    if (e.key === "ArrowRight") stepLightbox(1);
  });

  const tabs = document.querySelectorAll(".hotel-tab");
  const panels = document.querySelectorAll(".hotel-panel");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const id = tab.dataset.tab;
      tabs.forEach((t) => t.classList.toggle("active", t === tab));
      panels.forEach((p) =>
        p.classList.toggle("active", p.dataset.panel === id)
      );
    });
  });

  // Scroll reveal
  const reveals = document.querySelectorAll(".reveal");
  const titles = document.querySelectorAll(".section-title");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    reveals.forEach((el) => io.observe(el));

    const titleIo = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            titleIo.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    titles.forEach((el) => titleIo.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("visible"));
    titles.forEach((el) => el.classList.add("in-view"));
  }

  const sections = [...document.querySelectorAll("section[id]")];
  const navLinks = [...document.querySelectorAll(".nav a")];
  const onScroll = () => {
    const y = window.scrollY + 120;
    let current = "anasayfa";
    for (const section of sections) {
      if (section.offsetTop <= y) current = section.id;
    }
    navLinks.forEach((link) => {
      const href = link.getAttribute("href")?.replace("#", "");
      link.classList.toggle("active", href === current);
    });
  };
  window.addEventListener("scroll", onScroll, { passive: true });

  // Yalı, 114. Sk. No:12, 54500 Karasu/Sakarya
  if (window.L && document.getElementById("map")) {
    const lat = 41.109852;
    const lng = 30.685429;
    const address = "Yalı, 114. Sk. No:12, 54500 Karasu/Sakarya";
    const map = L.map("map", {
      scrollWheelZoom: false,
      attributionControl: false,
    }).setView([lat, lng], 16);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png").addTo(map);
    L.marker([lat, lng]).addTo(map).bindPopup(address).openPopup();
  }
})();
