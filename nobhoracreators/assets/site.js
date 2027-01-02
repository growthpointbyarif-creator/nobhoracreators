/**
 * ============================================================================
 * NOBHORA CREATORS — SHARED MULTIPAGE ENGINE
 * Automatically injects:
 *   - Sticky Halo Lab Header (active page highlight + EN/বাং switcher)
 *   - Mobile full-screen drawer
 *   - Bottom kinetic marquee + rotating starburst CTA + colossal dark footer
 *   - Custom magnetic cursor pill, scroll rail, count-ups, parallax watermark
 *   - Slide-in drawer for Projects & Blog articles
 * ============================================================================
 */
(function () {
  const C = window.NC_CONFIG;
  if (!C) return;

  window.NC_LANG = localStorage.getItem("nobhora_lang") === "bn" ? "bn" : "en";
  const page = document.body.dataset.page || "home";

  window.ncT = (o) => {
    if (o == null) return "";
    if (typeof o === "string") return o;
    return o[window.NC_LANG] ?? o.en ?? "";
  };

  const isLocalFile = window.location.protocol === "file:";

  window.ncImg = (src, localFb, alt, extraOnError = "", attrs = "") => {
    const fbAttr = isLocalFile && localFb ? ` data-fb="${localFb}"` : "";
    return `<img src="${src}" alt="${alt}" ${attrs}${fbAttr} onerror="if(this.dataset.fb && !this.dataset.t){this.dataset.t=1;this.src=this.dataset.fb;}else{${extraOnError}}" />`;
  };

  window.ncSocialIcons = (sizeClass = "") => {
    const s = C.brand.social;
    const ic = C.brand.socialIcons || {};
    const dim = sizeClass === "soc-ic-lg" ? 44 : 38;
    const imgAttrs = `width="${dim}" height="${dim}" loading="lazy" decoding="async"`;
    const svgFb = {
      fb: `<svg width="18" height="18" viewBox="0 0 24 24" fill="#fff"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>`,
      in: `<svg width="16" height="16" viewBox="0 0 24 24" fill="#fff"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>`,
      yt: `<svg width="18" height="18" viewBox="0 0 24 24" fill="#fff"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="#E62117"/></svg>`,
    };
    const wrap = (href, cls, label, src, fb, fallbackSvg) =>
      `<a href="${href}" target="_blank" rel="noopener" class="soc-ic ${cls} ${sizeClass}" aria-label="${label}" title="${label}">${window.ncImg(src, fb, label, "this.style.display='none';this.nextElementSibling.style.display='inline-flex';", imgAttrs)}<span class="soc-svg-fb" style="display:none">${fallbackSvg}</span></a>`;
    return `
      <div class="soc-icons-row">
        ${wrap(s.facebook, "ic-fb", "Facebook", ic.facebook, ic.facebookFb, svgFb.fb)}
        ${wrap(s.linkedin, "ic-in", "LinkedIn", ic.linkedin, ic.linkedinFb, svgFb.in)}
        ${wrap(s.youtube, "ic-yt", "YouTube", ic.youtube, ic.youtubeFb, svgFb.yt)}
      </div>
    `;
  };

  function injectChrome() {
    const isBn = window.NC_LANG === "bn";
    document.documentElement.lang = window.NC_LANG;
    document.documentElement.setAttribute("data-lang", window.NC_LANG);

    // Rail + Cursor + Header
    const navLinks = C.nav
      .map((n) => `<a href="${n.href}" class="${page === n.key ? "active" : ""}">${ncT(n)}</a>`)
      .join("");

    const hdRoot = document.getElementById("ncHeader");
    if (hdRoot) {
      hdRoot.innerHTML = `
        <div class="scroll-rail" id="scrollRail"></div>
        <div class="cursor-pill" id="cursorPill">VIEW</div>
        <header class="site-hd" id="siteHd">
          <div class="wrap hd-row">
            <a href="index.html" class="hd-logo" aria-label="Nobhora Creators Home">
              ${window.ncImg(C.brand.logo, C.brand.logoFallback, C.brand.name, "this.parentElement.classList.add('missing');", 'width="136" height="46" fetchpriority="high" decoding="sync"')}
              <span class="logo-fb"><span class="lf-dot"></span><span class="lf-txt">${C.brand.shortName}</span></span>
            </a>
            <nav class="hd-nav">${navLinks}</nav>
            <div class="hd-right">
              <div class="hd-lang" aria-label="Language">
                <button type="button" class="lg-btn ${!isBn ? "active" : ""}" data-lg="en">EN</button>/
                <button type="button" class="lg-btn ${isBn ? "active" : ""}" data-lg="bn">বাং</button>
              </div>
              <a href="contact.html" class="hd-pill mag">
                <span>${isBn ? "কথা বলুন" : "Let’s Talk"}</span>
                <span class="circ">↗</span>
              </a>
              <button type="button" class="hd-burger" id="hdBurger" aria-label="Menu"><span></span><span></span></button>
            </div>
          </div>
        </header>
        <div class="mob-menu" id="mobMenu">
          <div class="mob-top">
            <strong style="font-family:var(--f-disp);letter-spacing:0.16em">${C.brand.name}</strong>
            <button type="button" class="mob-close" id="mobClose">✕</button>
          </div>
          <nav class="mob-links">
            <a href="index.html" class="${page === "home" ? "active" : ""}">${isBn ? "হোম" : "Home"}</a>
            ${navLinks}
          </nav>
          <div class="mob-foot">
            <div class="hd-lang">
              <button type="button" class="lg-btn ${!isBn ? "active" : ""}" data-lg="en">English</button>/
              <button type="button" class="lg-btn ${isBn ? "active" : ""}" data-lg="bn">বাংলা</button>
            </div>
            <a href="https://wa.me/${C.brand.whatsapp}" target="_blank" rel="noopener" style="color:var(--cyan);font-weight:700">${C.brand.phoneDisplay} ↗</a>
          </div>
        </div>
      `;
    }

    // Monumental Halo Lab Footer
    const ftRoot = document.getElementById("ncFooter");
    if (ftRoot) {
      ftRoot.innerHTML = `
        <footer class="site-ft">
          <div class="wrap">
            <div class="ft-cta-row">
              <div class="ft-cta-left">
                <span class="kicker kicker-c" style="margin-bottom:0.35rem">${isBn ? "শুরু করতে প্রস্তুত?" : "READY WHEN YOU ARE"}</span>
                <h2 class="ft-giant">${isBn ? "চলুন কথা বলি" : "Let’s talk"}</h2>
              </div>
              <div class="ft-cta-mid">
                <p class="ft-cta-desc">${isBn
                  ? "আপনার হাসপাতাল বা ডায়াগনস্টিক সেন্টারের জন্য নিন একটি <strong>ফ্রি ডিজিটাল অডিট</strong> — কোনো খরচ বা শর্ত ছাড়াই।"
                  : "Get a <strong>free digital audit</strong> for your hospital or diagnostic center — clear insights, zero obligation."}</p>
                <div class="ft-cta-badges">
                  <span><i class="pulse-dot"></i> ${isBn ? "১ ঘণ্টার মধ্যে রিপ্লাই" : "Reply in under 1 hr"}</span>
                  <span>✓ ${isBn ? "১০০% ফ্রি অডিট" : "100% Free Audit"}</span>
                </div>
              </div>
              <div class="ft-cta-actions">
                <a href="https://wa.me/${C.brand.whatsapp}" target="_blank" rel="noopener" class="ft-wa-pill mag">${isBn ? "হোয়াটসঅ্যাপ" : "WhatsApp"} ↗</a>
                <a href="contact.html" class="ft-orbit-btn mag" data-cursor="GO" aria-label="Start a project">↗</a>
              </div>
            </div>
            <div class="ft-cols">
              <div>
                <a href="index.html" class="ft-logo">
                  ${window.ncImg(C.brand.logo, C.brand.logoFallback, C.brand.name, "this.parentElement.classList.add('missing');", 'width="124" height="42" loading="lazy" decoding="async"')}
                  <span class="logo-fb"><span class="lf-dot"></span><span class="lf-txt">${C.brand.shortName}</span></span>
                </a>
                <p class="ft-slogan">${C.brand.sloganBn}</p>
                <p class="ft-about">${isBn
                  ? "বাংলাদেশের হাসপাতাল, ডায়াগনস্টিক সেন্টার ও ক্লিনিকের জন্য বিশেষায়িত ডিজিটাল মার্কেটিং ও ওয়েব এজেন্সি।"
                  : "Healthcare-first digital marketing & web agency built for hospitals and diagnostic centers in Bangladesh."}</p>
              </div>
              <div>
                <h4>${isBn ? "পেজসমূহ" : "Pages"}</h4>
                <ul>
                  <li><a href="index.html">${isBn ? "হোম" : "Home"}</a></li>
                  ${C.nav.map((n) => `<li><a href="${n.href}">${ncT(n)}</a></li>`).join("")}
                </ul>
              </div>
              <div>
                <h4>${isBn ? "সার্ভিস" : "Services"}</h4>
                <ul>
                  ${C.services.map((s) => `<li><a href="services.html#${s.id}">${ncT(s.shortTitle)}</a></li>`).join("")}
                </ul>
              </div>
              <div>
                <h4>${isBn ? "যোগাযোগ" : "Connect"}</h4>
                <ul>
                  <li><a href="https://wa.me/${C.brand.whatsapp}" target="_blank" rel="noopener">${C.brand.phoneDisplay}</a></li>
                  <li><a href="mailto:${C.brand.email}" style="word-break:break-all">${C.brand.email}</a></li>
                  <li style="color:var(--mut-d)">${ncT(C.brand.address)}</li>
                  <li style="padding-top:0.45rem">${window.ncSocialIcons()}</li>
                </ul>
              </div>
            </div>
            <div class="ft-bottom" style="padding-top:2rem">
              <span>© ${new Date().getFullYear()} ${C.brand.name}. ${isBn ? "সর্বস্বত্ব সংরক্ষিত।" : "All rights reserved."}</span>
              <span>${C.brand.domain} · ${C.brand.sloganBn}</span>
            </div>
          </div>
        </footer>
        <div class="dr-bg" id="drBg" aria-hidden="true">
          <aside class="dr-panel">
            <button type="button" class="dr-close" id="drClose">✕</button>
            <div id="drBody"></div>
          </aside>
        </div>
        <a href="https://wa.me/${C.brand.whatsapp}" target="_blank" rel="noopener" class="wa-fab mag" aria-label="WhatsApp">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M20.52 3.48A11.86 11.86 0 0 0 12.05 0C5.47 0 .12 5.35.12 11.93c0 2.1.55 4.16 1.6 5.97L0 24l6.28-1.65a11.92 11.92 0 0 0 5.77 1.47h.01c6.57 0 11.92-5.35 11.93-11.93 0-3.19-1.24-6.18-3.47-8.41ZM12.05 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.73.98 1-3.63-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.46 4.44-9.9 9.9-9.9 2.64 0 5.13 1.03 7 2.9a9.84 9.84 0 0 1 2.9 7c0 5.46-4.44 9.87-9.92 9.87Zm5.43-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.87 1.22 3.07.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z"/></svg>
        </a>
      `;
    }

    // Bind language buttons
    document.querySelectorAll("[data-lg]").forEach((b) => {
      b.onclick = () => {
        if (b.dataset.lg !== window.NC_LANG) {
          window.NC_LANG = b.dataset.lg;
          localStorage.setItem("nobhora_lang", window.NC_LANG);
          injectChrome();
          if (typeof window.NC_RENDER_PAGE === "function") window.NC_RENDER_PAGE();
          observeMotion();
        }
      };
    });

    // Mobile drawer
    document.getElementById("hdBurger")?.addEventListener("click", () => {
      document.getElementById("mobMenu")?.classList.add("open");
    });
    document.getElementById("mobClose")?.addEventListener("click", () => {
      document.getElementById("mobMenu")?.classList.remove("open");
    });

    // Global drawer close
    document.getElementById("drClose")?.addEventListener("click", window.ncCloseDrawer);
    document.getElementById("drBg")?.addEventListener("click", (e) => {
      if (e.target.id === "drBg") window.ncCloseDrawer();
    });
  }

  window.ncOpenDrawer = (html) => {
    const bg = document.getElementById("drBg");
    const body = document.getElementById("drBody");
    if (!bg || !body) return;
    body.innerHTML = html;
    bg.classList.add("open");
    document.body.style.overflow = "hidden";
  };

  window.ncCloseDrawer = () => {
    document.getElementById("drBg")?.classList.remove("open");
    document.body.style.overflow = "";
  };

  window.ncOpenProject = (id) => {
    const p = C.projects.find((x) => x.id === id);
    if (!p) return;
    const isBn = window.NC_LANG === "bn";
    window.ncOpenDrawer(`
      <div style="display:flex;flex-wrap:wrap;gap:0.5rem;margin-bottom:1.2rem;font-size:0.74rem;font-weight:700">
        <span class="pa-pill">📍 ${ncT(p.region)}</span>
        <span class="pa-pill demo">${isBn ? "ডেমো কনসেপ্ট" : "DEMO CONCEPT"}</span>
        <span class="pa-pill">${p.metric} · ${ncT(p.metricLabel)}</span>
      </div>
      <h2 style="font-family:var(--f-disp);font-size:clamp(1.8rem,3.6vw,2.6rem);line-height:1.1;margin-bottom:1.5rem">${ncT(p.title)}</h2>
      <div style="border-top:1px solid var(--line-d);padding:1.4rem 0">
        <div class="kicker kicker-c">${isBn ? "চ্যালেঞ্জ" : "CHALLENGE"}</div>
        <p style="color:var(--mut-d)">${ncT(p.challenge)}</p>
      </div>
      <div style="border-top:1px solid var(--line-d);padding:1.4rem 0">
        <div class="kicker kicker-c">${isBn ? "আমাদের কৌশল" : "STRATEGY"}</div>
        <p style="color:var(--mut-d)">${ncT(p.strategy)}</p>
      </div>
      <div style="border-top:1px solid var(--line-d);padding:1.4rem 0">
        <div class="kicker kicker-c">${isBn ? "লক্ষ্য ও ফলাফল" : "PROJECTED OUTCOMES"}</div>
        <ul style="list-style:none;display:flex;flex-direction:column;gap:0.5rem">
          ${p.outcomes[window.NC_LANG].map((o) => `<li>↗ ${o}</li>`).join("")}
        </ul>
      </div>
      <div style="background:rgba(255,255,255,0.05);border-left:3px solid var(--cyan);padding:1.15rem;border-radius:0 12px 12px 0;margin:1.2rem 0">
        <div style="color:#FFD166;margin-bottom:0.3rem">★★★★★</div>
        <p style="font-size:0.92rem">${ncT(p.review)}</p>
        <small style="color:var(--mut-d)">— ${ncT(p.review.role)}</small>
      </div>
      <a href="contact.html" class="btn-blue">${isBn ? "এমন ব্লুপ্রিন্ট চাই ↗" : "Request Similar Blueprint ↗"}</a>
    `);
  };

  window.ncOpenBlog = (id) => {
    const b = C.blog.find((x) => x.id === id);
    if (!b) return;
    window.ncOpenDrawer(`
      <div class="kicker kicker-c">${ncT(b.category)} · ${b.readTime} · ${b.date}</div>
      <h2 style="font-family:var(--f-disp);font-size:clamp(1.7rem,3.4vw,2.4rem);line-height:1.15;margin-bottom:1.5rem">${ncT(b.title)}</h2>
      <div style="display:flex;flex-direction:column;gap:1.1rem;color:rgba(255,255,255,0.84);line-height:1.75;font-size:1rem">
        ${b.body[window.NC_LANG].map((p) => `<p>${p}</p>`).join("")}
      </div>
      <div style="margin-top:2rem;padding-top:1.5rem;border-top:1px solid var(--line-d)">
        <a href="contact.html" class="btn-blue">${window.NC_LANG === "bn" ? "ফ্রি ডিজিটাল অডিট নিন ↗" : "Book a Free Digital Audit ↗"}</a>
      </div>
    `);
  };

  let rvObs, cntObs;
  function observeMotion() {
    rvObs?.disconnect();
    rvObs = new IntersectionObserver((es) => {
      es.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("in"); rvObs.unobserve(e.target); }
      });
    }, { threshold: 0.08 });
    document.querySelectorAll(".rv").forEach((el) => {
      if (!el.classList.contains("in")) rvObs.observe(el);
    });

    cntObs?.disconnect();
    cntObs = new IntersectionObserver((es) => {
      es.forEach((e) => {
        if (!e.isIntersecting) return;
        const el = e.target;
        const target = parseInt(el.dataset.count || "0", 10);
        const suf = el.dataset.suffix || "";
        const st = performance.now();
        const tick = (now) => {
          const p = Math.min((now - st) / 1100, 1);
          el.textContent = `${Math.round(target * (1 - Math.pow(1 - p, 4)))}${suf}`;
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        cntObs.unobserve(el);
      });
    }, { threshold: 0.45 });
    document.querySelectorAll("[data-count]").forEach((el) => cntObs.observe(el));
  }

  function initMotionFX() {
    window.addEventListener("scroll", () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const rail = document.getElementById("scrollRail");
      if (rail && max > 0) rail.style.width = `${(y / max) * 100}%`;
      document.getElementById("siteHd")?.classList.toggle("scrolled", y > 24);
    }, { passive: true });

    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      window.addEventListener("mousemove", (e) => {
        const pill = document.getElementById("cursorPill");
        if (pill) {
          pill.style.left = `${e.clientX}px`;
          pill.style.top = `${e.clientY}px`;
          const tgt = e.target.closest("[data-cursor]");
          if (tgt) { pill.textContent = tgt.dataset.cursor; pill.classList.add("on"); }
          else pill.classList.remove("on");
        }
        const mag = e.target.closest(".mag");
        if (mag) {
          const r = mag.getBoundingClientRect();
          mag.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.14}px, ${(e.clientY - r.top - r.height / 2) * 0.14}px)`;
        }
      }, { passive: true });
      document.addEventListener("mouseleave", (e) => {
        if (e.target.classList?.contains("mag")) e.target.style.transform = "";
      }, true);
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") window.ncCloseDrawer();
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    injectChrome();
    if (typeof window.NC_RENDER_PAGE === "function") window.NC_RENDER_PAGE();
    observeMotion();
    initMotionFX();
  });
})();
