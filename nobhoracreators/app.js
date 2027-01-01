/**
 * ============================================================================
 * NOBHORA CREATORS — HALO LAB INTERACTION & MOTION ENGINE
 * ============================================================================
 */
(function () {
  const C = window.SITE_CONFIG;
  if (!C) return;

  let lang = localStorage.getItem("nobhora_lang") === "bn" ? "bn" : "en";
  let activeFilter = "all";
  let selectedEstServices = new Set([C.services[0].id]);
  let slideIdx = 0;
  let slidePaused = false;

  const t = (o) => (typeof o === "string" ? o : o?.[lang] ?? o?.en ?? "");

  /* -------------------- 1. CINEMATIC PRELOADER -------------------- */
  function runPreloader() {
    const pre = document.getElementById("preloader");
    const fill = document.getElementById("preloaderFill");
    const num = document.getElementById("preloaderCount");
    if (!pre) {
      document.body.classList.add("loaded");
      return;
    }
    let p = 0;
    const timer = setInterval(() => {
      p += Math.floor(Math.random() * 14) + 10;
      if (p >= 100) {
        p = 100;
        clearInterval(timer);
        fill.style.width = "100%";
        num.textContent = "100";
        setTimeout(() => {
          pre.classList.add("done");
          document.body.classList.add("loaded");
        }, 220);
      } else {
        fill.style.width = `${p}%`;
        num.textContent = String(p).padStart(2, "0");
      }
    }, 60);
  }

  /* -------------------- 2. IMAGE FALLBACKS -------------------- */
  function bindImgFallbacks() {
    document.querySelectorAll(".hl-logo-img").forEach((img) => {
      img.addEventListener("error", () => img.parentElement?.classList.add("missing"));
    });
    const fi = document.getElementById("hlFounderImg");
    fi?.addEventListener("error", () => fi.parentElement?.classList.add("missing"));
  }

  /* -------------------- 3. CUSTOM CURSOR PILL + MAGNETICS -------------------- */
  function initCursorAndMagnetics() {
    const pill = document.getElementById("cursorPill");
    const pText = document.getElementById("cursorText");
    if (!pill || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    window.addEventListener("mousemove", (e) => {
      pill.style.left = `${e.clientX}px`;
      pill.style.top = `${e.clientY}px`;
      const target = e.target.closest("[data-cursor]");
      if (target) {
        pText.textContent = target.getAttribute("data-cursor");
        pill.classList.add("active");
      } else {
        pill.classList.remove("active");
      }

      const mag = e.target.closest(".magnetic");
      if (mag) {
        const r = mag.getBoundingClientRect();
        mag.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.16}px, ${(e.clientY - r.top - r.height / 2) * 0.16}px)`;
      }
    }, { passive: true });

    document.addEventListener("mouseleave", (e) => {
      if (e.target.classList?.contains("magnetic")) e.target.style.transform = "";
    }, true);
  }

  /* -------------------- 4. SCROLL RAIL, HEADER, PARALLAX, REVEAL -------------------- */
  function initScrollEngine() {
    const header = document.getElementById("hlHeader");
    const rail = document.getElementById("scrollRail");
    const orbs = document.querySelectorAll("[data-parallax]");

    window.addEventListener("scroll", () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (rail && max > 0) rail.style.width = `${(y / max) * 100}%`;
      header?.classList.toggle("scrolled", y > 30);

      if (y < window.innerHeight * 1.4) {
        orbs.forEach((el) => {
          const sp = parseFloat(el.getAttribute("data-parallax") || "0");
          el.style.transform = `translate3d(0, ${y * sp}px, 0)`;
        });
      }
    }, { passive: true });
  }

  let ioReveal, ioCount;
  function observeMotion() {
    ioReveal?.disconnect();
    ioReveal = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("in");
          ioReveal.unobserve(en.target);
        }
      });
    }, { threshold: 0.1 });
    document.querySelectorAll(".reveal-up").forEach((el) => {
      if (!el.classList.contains("in")) ioReveal.observe(el);
    });

    ioCount?.disconnect();
    ioCount = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const el = en.target;
        const end = parseInt(el.dataset.count || "0", 10);
        const suf = el.dataset.suffix || "";
        const st = performance.now();
        const step = (now) => {
          const p = Math.min((now - st) / 1100, 1);
          el.textContent = `${Math.round(end * (1 - Math.pow(1 - p, 4)))}${suf}`;
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
        ioCount.unobserve(el);
      });
    }, { threshold: 0.45 });
    document.querySelectorAll("[data-count]").forEach((el) => ioCount.observe(el));
  }

  /* -------------------- 5. SHOWREEL STAGE -------------------- */
  function setSlide(i) {
    const slides = document.querySelectorAll(".stage-slide");
    const segs = document.querySelectorAll(".sp-seg");
    if (!slides.length) return;
    slideIdx = i % slides.length;
    slides.forEach((s, k) => s.classList.toggle("active", k === slideIdx));
    segs.forEach((s, k) => {
      s.classList.remove("active", "done");
      if (k < slideIdx) s.classList.add("done");
      if (k === slideIdx) { void s.offsetWidth; s.classList.add("active"); }
    });
  }

  /* -------------------- 6. RENDER ALL SECTIONS -------------------- */
  function render() {
    const isBn = lang === "bn";
    document.documentElement.lang = lang;
    document.documentElement.setAttribute("data-lang", lang);

    document.querySelectorAll("[data-lang-btn]").forEach((b) => {
      b.classList.toggle("active", b.dataset.langBtn === lang);
    });

    // Nav
    const navItems = [
      { id: "services", en: "Services", bn: "সার্ভিস" },
      { id: "projects", en: "Projects", bn: "প্রজেক্ট" },
      { id: "process", en: "Process", bn: "প্রসেস" },
      { id: "founder", en: "About", bn: "পরিচিতি" },
      { id: "faq", en: "FAQ", bn: "প্রশ্নোত্তর" },
    ];
    const navHtml = navItems.map((n) => `<a href="#${n.id}">${t(n)}</a>`).join("");
    document.getElementById("hlNav").innerHTML = navHtml;
    document.getElementById("hlMobileNav").innerHTML = navHtml;
    document.querySelector("#headerCta .pill-text").textContent = isBn ? "যোগাযোগ" : "Contact Us";

    // Hero
    document.getElementById("heroStatus").textContent = isBn
      ? "হেলথকেয়ার-ফার্স্ট ডিজিটাল এজেন্সি · ঢাকা, বাংলাদেশ"
      : "Healthcare-First Digital Agency · Dhaka, BD";
    document.getElementById("heroL1").textContent = isBn ? "হেলথকেয়ারের জন্য" : "We build digital";
    document.getElementById("heroL2").textContent = isBn ? "আধুনিক ডিজিটাল" : "growth engines";
    document.getElementById("heroL3").textContent = isBn ? "গ্রোথ ইঞ্জিন।" : "for healthcare.";
    document.getElementById("heroSub").textContent = isBn
      ? "বাংলাদেশের হাসপাতাল ও ডায়াগনস্টিক সেন্টারের জন্য সুপার-ফাস্ট ওয়েবসাইট, মেটা ও গুগল অ্যাডস, লোকাল SEO এবং ২৪/৭ হোয়াটসঅ্যাপ বুকিং সিস্টেম।"
      : "We design world-class websites, run hyper-local patient acquisition campaigns, and automate WhatsApp bookings for hospitals and diagnostic centers across Bangladesh.";
    document.querySelector("#heroBtn1 span").textContent = isBn ? "প্রজেক্ট শুরু করুন" : "Start a Project";
    document.getElementById("heroBtn2").textContent = isBn ? "ব্লুপ্রিন্ট দেখুন" : "View Blueprints";
    document.getElementById("proofL1").textContent = isBn ? "কোর সিস্টেম" : "Core Systems";
    document.getElementById("proofL2").textContent = isBn ? "সাব-সার্ভিস" : "Sub-Services";
    document.getElementById("proofL3").textContent = isBn ? "হোয়াটসঅ্যাপ ফ্লো" : "WhatsApp Flow";

    // Marquee
    const mq = C.marqueeItems[lang];
    document.getElementById("hlMarquee").innerHTML = mq.concat(mq).map((x) => `<span class="mq-item">${x}</span>`).join("");

    // Manifesto + Stats
    document.getElementById("aboutKicker").textContent = isBn ? "আমরা কারা" : "WHO WE ARE";
    document.getElementById("aboutStatement").textContent = isBn
      ? "আমরা সাধারণ ডিজিটাল এজেন্সি নই। আমরা শুধু হাসপাতাল, ডায়াগনস্টিক সেন্টার ও ক্লিনিকের জন্য এমন আধুনিক ডিজিটাল সিস্টেম তৈরি করি যা প্রথম দেখাতেই আস্থা অর্জন করে।"
      : "We aren’t a generic marketing shop. We craft high-trust websites, precision ad funnels, and local search dominance built exclusively for modern hospitals & diagnostic centers.";
    document.getElementById("hlStatsRow").innerHTML = C.stats
      .map((s) => `<div><div class="hl-stat-num" data-count="${s.value}" data-suffix="${s.suffix}">0${s.suffix}</div><div class="hl-stat-lbl">${t(s.label)}</div></div>`)
      .join("");

    // Services Index Accordion (Halo Lab Signature)
    document.getElementById("srvKicker").textContent = isBn ? "আমাদের দক্ষতা" : "CAPABILITIES";
    document.getElementById("srvTitle").textContent = isBn ? "আমাদের কোর সার্ভিস" : "Our Core Services";
    document.getElementById("srvNote").textContent = isBn
      ? "প্রতিটি সার্ভিসে ক্লিক করে এর অধীনে থাকা ৫টি বিশেষায়িত কোর সাব-সার্ভিস দেখুন।"
      : "Click any row below to explore its 5 specialized healthcare sub-services engineered for Bangladesh.";

    document.getElementById("hlSrvIndex").innerHTML = C.services
      .map((s, i) => `
        <div class="hl-srv-row ${i === 0 ? "open" : ""}">
          <button type="button" class="hl-srv-trigger" aria-expanded="${i === 0}">
            <span class="srv-idx">${s.number}</span>
            <span class="srv-title">${t(s.title)}</span>
            <span class="srv-arrow">↗</span>
          </button>
          <div class="hl-srv-panel">
            <div class="hl-srv-panel-inner">
              <div class="srv-expand-grid">
                <div>
                  <p class="srv-summary-txt">${t(s.summary)}</p>
                  <a href="#contact" class="srv-ask-link" data-pick="${s.id}">${isBn ? "এই সার্ভিস সিলেক্ট করুন →" : "Add to Project Brief →"}</a>
                </div>
                <ul class="srv-sub-grid">
                  ${s.coreServices[lang].map((sub) => `<li>${sub}</li>`).join("")}
                </ul>
              </div>
            </div>
          </div>
        </div>
      `).join("");

    // Projects / Blueprints + Filter Bar
    document.getElementById("projKicker").textContent = isBn ? "নির্বাচিত ব্লুপ্রিন্ট" : "SELECTED BLUEPRINTS";
    document.getElementById("projTitle").textContent = isBn ? "৬টি জেলার ডেমো কনসেপ্ট" : "Regional Concepts";
    document.getElementById("demoNotice").textContent = t(C.workMeta.demoBanner);

    const filters = [
      { id: "all", en: "All (6)", bn: "সব (৬)" },
      { id: "web", en: "Web & UI", bn: "ওয়েব" },
      { id: "ads", en: "Meta Ads", bn: "অ্যাডস" },
      { id: "brand", en: "Branding", bn: "ব্র্যান্ডিং" },
      { id: "seo", en: "Local SEO", bn: "SEO" },
      { id: "video", en: "Reels", bn: "রিলস" },
      { id: "auto", en: "Automation", bn: "অটোমেশন" },
    ];
    const catMap = ["web", "ads", "brand", "seo", "video", "auto"];

    document.getElementById("hlFilters").innerHTML = filters
      .map((f) => `<button type="button" class="flt-btn ${activeFilter === f.id ? "active" : ""}" data-flt="${f.id}">${t(f)}</button>`)
      .join("");

    const grads = [
      "linear-gradient(135deg,#02021E 0%,#082957 55%,#0066FF 100%)",
      "linear-gradient(135deg,#041036 0%,#3827C7 55%,#00C8FF 100%)",
      "linear-gradient(135deg,#021127 0%,#0E4B8E 55%,#00E0D0 100%)",
      "linear-gradient(135deg,#02081F 0%,#0058E6 55%,#00C8FF 100%)",
      "linear-gradient(135deg,#041E42 0%,#1E3A8A 55%,#00B4D8 100%)",
      "linear-gradient(135deg,#021633 0%,#0066FF 55%,#00E0D0 100%)",
    ];
    const barSets = [[35,52,48,72,84,96],[28,46,64,58,80,96],[44,54,66,72,84,94],[30,48,60,76,88,98],[36,56,64,78,90,98],[40,60,70,80,90,100]];

    document.getElementById("hlProjectsGrid").innerHTML = C.caseStudies
      .map((cs, idx) => ({ cs, idx, fKey: catMap[idx] }))
      .filter((x) => activeFilter === "all" || x.fKey === activeFilter)
      .map(({ cs, idx }) => `
        <article class="proj-card reveal-up" data-open-case="${cs.id}" data-cursor="VIEW">
          <div class="proj-media">
            <div class="proj-badges-abs">
              <span class="pa-pill">📍 ${t(cs.region)}</span>
              <span class="pa-pill demo">${isBn ? "ডেমো কনসেপ্ট" : "DEMO CONCEPT"}</span>
            </div>
            <div class="proj-slot" data-pslot="${idx}" style="width:100%;height:100%">
              <div class="proj-art-wrap" style="background:${grads[idx % 6]}">
                <div></div>
                <div>
                  <div class="pa-metric">${cs.metricValue}</div>
                  <div class="pa-metric-lbl">${t(cs.metricLabel)} · ${t(cs.timeline)}</div>
                </div>
                <div class="pa-bars">${barSets[idx % 6].map((h) => `<span style="height:${h}%"></span>`).join("")}</div>
              </div>
            </div>
          </div>
          <div class="proj-meta-row">
            <h3 class="proj-title">${t(cs.facilityName)}</h3>
            <span class="proj-loc">${t(cs.category)}</span>
          </div>
          <p class="proj-desc">${t(cs.challenge)}</p>
          <div class="proj-tags">${cs.deliverables.map((d) => `<span>${d}</span>`).join("")}</div>
        </article>
      `).join("");

    // Load optional real JPG mockups cleanly if user puts them in assets/
    C.caseStudies.forEach((cs, idx) => {
      if (!cs.image) return;
      const img = new Image();
      img.onload = () => {
        const slot = document.querySelector(`[data-pslot="${idx}"]`);
        if (slot) slot.innerHTML = `<img src="${cs.image}" alt="${t(cs.facilityName)}" loading="lazy" />`;
      };
      img.src = cs.image;
    });

    // Sticky Stacked Process Cards
    document.getElementById("procKicker").textContent = isBn ? "কাজের পদ্ধতি" : "METHODOLOGY";
    document.getElementById("procTitle").textContent = isBn ? "আমাদের কাজের ৪টি ধাপ" : "How We Scale You";
    document.getElementById("procNote").textContent = isBn
      ? "স্ক্রল করুন—দেখুন অডিট থেকে গ্রোথ পর্যন্ত আমাদের প্রতিটি কার্ড কীভাবে ধাপে ধাপে সাজানো।"
      : "Scroll down to watch our 4-phase healthcare delivery stack lock into place.";
    document.getElementById("hlStackWrap").innerHTML = C.process.steps
      .map((st, i) => `
        <div class="stack-card" style="--i:${i}">
          <div class="stack-num">${st.num}</div>
          <div>
            <h3 class="stack-title">${t(st.title)}</h3>
            <p class="stack-desc">${t(st.desc)}</p>
          </div>
        </div>
      `).join("");

    // Founder
    document.getElementById("founderKicker").textContent = isBn ? "প্রতিষ্ঠাতা" : "LEADERSHIP";
    document.getElementById("founderName").textContent = t(C.brand.founder.name);
    document.getElementById("founderRole").textContent = t(C.brand.founder.role);
    document.getElementById("founderBio").textContent = t(C.brand.founder.bio);
    document.getElementById("founderPills").innerHTML = C.brand.founder.highlights.map((h) => `<span>${t(h)}</span>`).join("");
    document.getElementById("founderWa").textContent = isBn ? "হোয়াটসঅ্যাপে কথা বলুন ↗" : "Message Md. Arif ↗";
    document.getElementById("founderSocials").innerHTML = `
      <a href="${C.brand.social.facebook}" target="_blank" rel="noopener" class="soc-pill">Facebook</a>
      <a href="${C.brand.social.linkedin}" target="_blank" rel="noopener" class="soc-pill">LinkedIn</a>
      <a href="${C.brand.social.youtube}" target="_blank" rel="noopener" class="soc-pill">YouTube</a>
    `;

    // FAQ
    document.getElementById("faqKicker").textContent = isBn ? "প্রশ্নোত্তর" : "ANSWERS";
    document.getElementById("faqTitle").textContent = isBn ? "সাধারণ প্রশ্ন" : "Frequently Asked";
    document.getElementById("faqSub").textContent = isBn
      ? "কোনো প্রশ্ন বাকি থাকলে সরাসরি হোয়াটসঅ্যাপে মেসেজ দিন।"
      : "Transparent answers on ownership, hosting, timelines, and our regional demo concepts.";
    document.getElementById("hlFaqList").innerHTML = C.faq.items
      .map((f, i) => `
        <div class="hl-faq-item ${i === 0 ? "open" : ""}">
          <button type="button" class="hl-faq-q"><span>${t(f.q)}</span><span class="hl-faq-plus">+</span></button>
          <div class="hl-faq-a"><div><p>${t(f.a)}</p></div></div>
        </div>
      `).join("");

    // Estimator Chips
    document.getElementById("cntKicker").textContent = isBn ? "প্রজেক্ট শুরু করুন" : "START A PROJECT";
    document.getElementById("cntTitle").textContent = isBn ? "আপনার স্কোপ নির্বাচন করুন" : "Build Your Scope";
    document.getElementById("cntNote").textContent = isBn
      ? "প্রয়োজনীয় সার্ভিসগুলো সিলেক্ট করুন এবং সরাসরি হোয়াটসঅ্যাপে পাঠান।"
      : "Select services to estimate timeline, then send your structured brief directly to WhatsApp.";
    document.getElementById("estPickLbl").textContent = isBn ? "১. আপনার যে সার্ভিসগুলো প্রয়োজন" : "1. Select what you need";
    document.getElementById("estServiceChips").innerHTML = C.services
      .map((s) => `<button type="button" class="est-chip ${selectedEstServices.has(s.id) ? "selected" : ""}" data-est="${s.id}">${s.number} · ${t(s.title).split("&")[0].trim()}</button>`)
      .join("");
    document.getElementById("lblName").textContent = t(C.contact.fields.name);
    document.getElementById("lblFacility").textContent = t(C.contact.fields.facility);
    document.getElementById("lblCity").textContent = t(C.contact.fields.city);
    document.getElementById("lblTimeline").textContent = isBn ? "কবে শুরু করতে চান" : "Target Launch";
    document.getElementById("lblNote").textContent = t(C.contact.fields.message);
    document.querySelector("#estSubmit span").textContent = isBn ? "হোয়াটসঅ্যাপে ব্রিফ পাঠান" : "Send Brief via WhatsApp";
    updateSummary();

    // Footer
    document.getElementById("ftGiant").textContent = isBn ? "চলুন কথা বলি" : "Let’s talk";
    document.getElementById("ftDesc").textContent = t(C.footer.about);
    document.getElementById("ftNav").innerHTML = navItems.map((n) => `<li><a href="#${n.id}">${t(n)}</a></li>`).join("");
    document.getElementById("ftSrv").innerHTML = C.services.map((s) => `<li><a href="#services">${t(s.title)}</a></li>`).join("");
    document.getElementById("ftSocials").innerHTML = `
      <a href="${C.brand.social.facebook}" target="_blank" rel="noopener">FB</a>
      <a href="${C.brand.social.linkedin}" target="_blank" rel="noopener">IN</a>
      <a href="${C.brand.social.youtube}" target="_blank" rel="noopener">YT</a>
    `;

    bindDynamicEvents();
    observeMotion();
  }

  function updateSummary() {
    const n = selectedEstServices.size;
    document.getElementById("sumCount").textContent = String(n).padStart(2, "0");
    document.getElementById("sumLabel").textContent =
      lang === "bn" ? "টি সার্ভিস নির্বাচিত" : n === 1 ? "Service Selected" : "Services Selected";
    document.getElementById("sumTimeline").textContent =
      n <= 1 ? "2–3 Weeks" : n <= 3 ? "3–5 Weeks" : "5–8 Weeks";
  }

  function bindDynamicEvents() {
    // Services accordion
    document.querySelectorAll(".hl-srv-trigger").forEach((btn) => {
      btn.addEventListener("click", () => {
        const row = btn.closest(".hl-srv-row");
        const isOpen = row.classList.contains("open");
        document.querySelectorAll(".hl-srv-row").forEach((r) => r.classList.remove("open"));
        if (!isOpen) row.classList.add("open");
      });
    });

    // Pick service from accordion -> estimator
    document.querySelectorAll("[data-pick]").forEach((a) => {
      a.addEventListener("click", () => {
        selectedEstServices.add(a.dataset.pick);
        render();
      });
    });

    // Filters
    document.querySelectorAll("[data-flt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeFilter = btn.dataset.flt;
        render();
      });
    });

    // Case study drawer
    document.querySelectorAll("[data-open-case]").forEach((card) => {
      card.addEventListener("click", () => openDrawer(card.dataset.openCase));
    });

    // FAQ
    document.querySelectorAll(".hl-faq-q").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = btn.closest(".hl-faq-item");
        const open = item.classList.contains("open");
        document.querySelectorAll(".hl-faq-item").forEach((x) => x.classList.remove("open"));
        if (!open) item.classList.add("open");
      });
    });

    // Estimator chip toggle
    document.querySelectorAll("[data-est]").forEach((chip) => {
      chip.addEventListener("click", () => {
        const id = chip.dataset.est;
        if (selectedEstServices.has(id) && selectedEstServices.size > 1) {
          selectedEstServices.delete(id);
        } else {
          selectedEstServices.add(id);
        }
        chip.classList.toggle("selected", selectedEstServices.has(id));
        updateSummary();
      });
    });
  }

  function openDrawer(id) {
    const cs = C.caseStudies.find((x) => x.id === id);
    if (!cs) return;
    const isBn = lang === "bn";
    document.getElementById("hlDrawerContent").innerHTML = `
      <div class="dr-meta">
        <span class="dr-chip">📍 ${t(cs.region)}</span>
        <span class="dr-chip cyan">${isBn ? "ডেমো কনসেপ্ট" : "DEMO CONCEPT"}</span>
        <span class="dr-chip">${cs.metricValue} · ${t(cs.metricLabel)}</span>
      </div>
      <h2 class="dr-title">${t(cs.facilityName)}</h2>
      <div class="dr-box"><h4>${isBn ? "সমস্যা" : "Challenge"}</h4><p>${t(cs.challenge)}</p></div>
      <div class="dr-box"><h4>${isBn ? "আমাদের কৌশল" : "Our Strategy"}</h4><p>${t(cs.solution)}</p></div>
      <div class="dr-box">
        <h4>${isBn ? "লক্ষ্য ও ফলাফল" : "Projected Outcomes"}</h4>
        <ul class="dr-results">${cs.results[lang].map((r) => `<li>${r}</li>`).join("")}</ul>
      </div>
      <div class="dr-quote"><strong style="color:#FFD166">★★★★★</strong><p style="margin-top:.4rem">${t(cs.demoReview.quote)}</p><small style="color:rgba(255,255,255,.55)">— ${t(cs.demoReview.author)}</small></div>
      <a href="#contact" class="hl-btn-solid" id="drCta">${isBn ? "এমন ব্লুপ্রিন্ট চাই ↗" : "Request Similar Blueprint ↗"}</a>
    `;
    const bg = document.getElementById("hlDrawerBg");
    bg.classList.add("open");
    bg.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    document.getElementById("drCta")?.addEventListener("click", closeDrawer);
  }

  function closeDrawer() {
    const bg = document.getElementById("hlDrawerBg");
    bg.classList.remove("open");
    bg.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  document.addEventListener("DOMContentLoaded", () => {
    runPreloader();
    render();
    bindImgFallbacks();
    initCursorAndMagnetics();
    initScrollEngine();
    setSlide(0);
    setInterval(() => { if (!slidePaused) setSlide(slideIdx + 1); }, 4200);

    document.querySelectorAll("[data-lang-btn]").forEach((b) => {
      b.addEventListener("click", () => {
        if (b.dataset.langBtn !== lang) {
          lang = b.dataset.langBtn;
          localStorage.setItem("nobhora_lang", lang);
          render();
        }
      });
    });

    document.getElementById("stagePause")?.addEventListener("click", () => {
      slidePaused = !slidePaused;
      document.querySelector(".hl-hero-stage")?.classList.toggle("paused", slidePaused);
      document.getElementById("stagePause").textContent = slidePaused ? "▶" : "❚❚";
    });
    document.querySelectorAll(".sp-seg").forEach((s) => {
      s.addEventListener("click", () => setSlide(parseInt(s.dataset.s, 10)));
    });

    // Mobile drawer
    const mob = document.getElementById("hlMobileOverlay");
    document.getElementById("hlBurger")?.addEventListener("click", () => mob.classList.add("open"));
    document.getElementById("hlMobileClose")?.addEventListener("click", () => mob.classList.remove("open"));
    mob?.addEventListener("click", (e) => { if (e.target.tagName === "A") mob.classList.remove("open"); });

    // Case drawer close
    document.getElementById("hlDrawerClose")?.addEventListener("click", closeDrawer);
    document.getElementById("hlDrawerBg")?.addEventListener("click", (e) => { if (e.target.id === "hlDrawerBg") closeDrawer(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeDrawer(); });

    // Estimator form -> WhatsApp
    document.getElementById("estimatorForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const picked = C.services.filter((s) => selectedEstServices.has(s.id)).map((s) => s.title.en).join(", ");
      const msg = [
        "Assalamu Alaikum Nobhora Creators!",
        `Name: ${document.getElementById("eName").value.trim()}`,
        `Hospital/Diagnostic: ${document.getElementById("eFacility").value.trim()}`,
        `City: ${document.getElementById("eCity").value.trim()}`,
        `Services: ${picked}`,
        `Timeline: ${document.getElementById("eTimeline").value}`,
        document.getElementById("eNote").value.trim() ? `Notes: ${document.getElementById("eNote").value.trim()}` : "",
      ].filter(Boolean).join("\n");
      window.open(`https://wa.me/${C.brand.whatsappNumber}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
    });
  });
})();
