/* ==========================================================================
   1. BILINGUAL CONTENT (VI / EN)
   Chỉnh sửa toàn bộ nội dung văn bản tại đây.
   Mỗi khóa (key) ở mục `vi` và `en` phải khớp nhau 100%.
   ========================================================================== */
const translations = {
  vi: {
    "meta.title": "Nguyễn Văn Cường — Google Ads Performance Marketer",
    "nav.skip": "Chuyển đến nội dung chính",
    "nav.brand": "Nguyễn Văn Cường",
    "nav.caseStudies": "Kinh nghiệm",
    "nav.skills": "Kỹ năng",
    "nav.contact": "Liên hệ",

    "hero.tagline": "GOOGLE ADS PERFORMANCE MARKETER · ĐÀ NẴNG",
    "hero.title": "Nguyễn Văn Cường",
    "hero.subtitle": "Tối ưu chiến dịch Google Ads Search dựa trên số liệu thực tế, kiểm soát chi phí và giữ hiệu quả chuyển đổi ổn định.",
    "hero.ctaPrimary": "Xem kinh nghiệm",
    "hero.ctaSecondary": "Liên hệ",

    "kpi.budgetValue": "~308 triệu VNĐ",
    "kpi.budgetLabel": "Ngân sách (04–12/2026)",
    "kpi.roasValue": "13.012",
    "kpi.roasLabel": "Chuyển đổi (CVR 1,86%)",
    "kpi.marketValue": "7,72%",
    "kpi.marketLabel": "CTR (701.121 clicks / 9,08M hiển thị)",
    "kpi.expValue": "1,14x ROAS",
    "kpi.expLabel": "+42,6 triệu lợi nhuận ròng (sau phí 2%)",

    "cases.title": "Kinh nghiệm làm việc",
    "exp.role": "Nhân viên Kỹ thuật Google Ads · Adsplus Đà Nẵng (09–12/2026) · Phòng Channel sale.",
    "exp.chart.title": "Nhịp độ chi phí & ROAS (04–12/2026)",
    "exp.chart.note": "12/26: cuối năm giảm quy mô để bảo toàn lợi nhuận",
    "exp.dsa.title": "Chiến dịch chủ lực: 2.860 chuyển đổi",
    "exp.dsa.cvr": "3,00%",
    "exp.dsa.roas": "1,71x",
    "exp.dsa.profitLabel": "Lợi nhuận",
    "exp.dsa.profitVal": "+27,3 triệu",
    "exp.rsa.title": "Nhắm sát Search Intent: 1.068 chuyển đổi",
    "exp.rsa.cvr": "10,37%",
    "exp.rsa.roas": "1,87x",
    "exp.rsa.profitLabel": "Lợi nhuận",
    "exp.rsa.profitVal": "+17,7 triệu",
    "exp.hl1": "Cắt sớm các nhóm quảng cáo kém hiệu quả theo ngày để bảo toàn ngân sách.",
    "exp.hl2": "Lọc Search Terms định kỳ và phủ định truy vấn rác để giữ CPC ổn định.",
    "exp.hl3": "Điều chỉnh quy mô chi tiêu theo mùa vụ, bảo vệ biên lợi nhuận ròng sau phí 2%.",
    "exp.bento1.eyebrow": "Tổng thể (04–12/2026)",
    "exp.bento1.title": "11 TK · 446 chiến dịch",
    "exp.bento1.m1Label": "Ngân sách",
    "exp.bento1.m1Val": "~307,8 triệu",
    "exp.bento1.m2Label": "Chuyển đổi",
    "exp.bento1.m2Val": "13.005",
    "exp.bento1.m3Val": "1,14x",
    "exp.bento1.m4Label": "Lợi nhuận",
    "exp.bento1.m4Val": "+42,5 triệu",
    "exp.bento2.eyebrow": "Nhóm OTA chủ lực",
    "exp.bento2.title": "3 TK · 189 chiến dịch",
    "exp.bento2.m1Label": "Chuyển đổi",
    "exp.bento2.m1Val": "11.663",
    "exp.bento2.m2Val": "1,29x–1,46x",
    "exp.bento3.eyebrow": "Tài khoản đỉnh nhất",
    "exp.bento3.title": "164 chiến dịch",
    "exp.bento3.m1Val": "1,46x",
    "exp.bento3.m2Val": "2,10%",
    "exp.bento3.m3Val": "~16.324 đ",
    "cases.subtitle": "Triển khai thực tế theo dữ liệu, tập trung vào kiểm soát chi phí và lợi nhuận ròng.",
    "cases.perf.title": "Tóm tắt hiệu suất",
    "cases.perf.otaLabel": "Nhóm kênh OTA chủ lực",
    "cases.perf.otaValue": "1,29x–1,46x ROAS",
    "cases.perf.portfolioLabel": "Tổng thể danh mục",
    "cases.perf.portfolioValue": "1,14x ROAS",
    "cases.perf.convValue": "13.005",
    "cases.perf.convLabel": "Chuyển đổi",
    "cases.perf.ctrValue": "7,71%",
    "cases.perf.ctrLabel": "CTR (Search)",
    "cases.labels.context": "Bối cảnh & Bài toán",
    "cases.labels.strategy": "Chiến lược & Tối ưu thực tế",
    "cases.labels.results": "Kết quả",

    "cases.c1.meta": "11 tài khoản · 446 chiến dịch · Du lịch & Lưu trú (OTA), Vé & E-commerce",
    "cases.c1.title": "Tối ưu Google Ads Search cho nền tảng đặt phòng trực tuyến (OTA)",
    "cases.c1.summary": "Quản lý danh mục ~307,8 triệu VNĐ (04–12/2026), đạt 13.005 chuyển đổi và +42,5 triệu VNĐ lợi nhuận ròng sau phí.",
    "cases.c1.viewBtn": "Xem phân tích chi tiết",
    "cases.c1.context": "Chạy Google Ads Search (04–12/2026) theo mô hình Performance/Affiliate cho đối tác du lịch & lưu trú tại Đông Nam Á. Trọng tâm là kiểm soát CPC và chọn lọc trang đích chuyển đổi cao theo mùa vụ.",
    "cases.c1.strategy": "Chấm điểm trang đích trước khi test ngân sách nhỏ. Gom nhóm từ khóa sát Search Intent và lọc Search Terms định kỳ để cắt truy vấn rác, bảo vệ biên lợi nhuận.",
    "cases.c1.res1": "Tổng thể danh mục (04–12/2026): ~308 triệu VNĐ ngân sách, 13.012 chuyển đổi (CVR 1,86%), ROAS 1,14x (+42,6 triệu VNĐ lợi nhuận ròng sau phí 2%).",
    "cases.c1.res2": "Nhóm kênh OTA chủ lực (3 tài khoản, 191 chiến dịch): ~196,9 triệu VNĐ chi phí, 11.670 chuyển đổi, ROAS 1,29x–1,46x (+84,6 triệu VNĐ lợi nhuận).",
    "cases.c1.res3": "Tài khoản đỉnh nhất (166 chiến dịch): 9.558 chuyển đổi, CVR 2,10%, CPA ~16.332 đ, ROAS 1,46x (+71,5 triệu VNĐ lợi nhuận).",
    "cases.c1.res4": "Quản trị rủi ro: chủ động thử nghiệm đa ngách (du lịch, vé sự kiện, thương mại điện tử), kiểm soát lỗ ở các kênh không hiệu quả để tập trung ngân sách vào nhóm có lãi.",

    "skills.title": "Kỹ năng & Công cụ",
    "skills.adsTitle": "Quảng cáo & Kênh",
    "skills.otherChannel": "Search Term Auditing",
    "skills.analyticsTitle": "Đo lường & Phân tích",
    "skills.otherTool": "Google Ads Editor",

    "contact.title": "Liên hệ",
    "contact.subtitle": "Trao đổi trực tiếp về dự án Google Ads hoặc cơ hội hợp tác Performance Marketing.",
    "contact.emailBtn": "Email: cuongnguyen8323@gmail.com",
    "contact.zaloBtn": "Zalo: 0978977710",

    "footer.copyright": "© 2026 Nguyễn Văn Cường"
  },

  en: {
    "meta.title": "Nguyễn Văn Cường — Google Ads Performance Marketer",
    "nav.skip": "Skip to main content",
    "nav.brand": "Nguyễn Văn Cường",
    "nav.caseStudies": "Experience",
    "nav.skills": "Skills",
    "nav.contact": "Contact",

    "hero.tagline": "GOOGLE ADS PERFORMANCE MARKETER · DA NANG",
    "hero.title": "Nguyễn Văn Cường",
    "hero.subtitle": "Optimizing Google Ads Search campaigns based on real data, keeping costs disciplined and conversion performance steady.",
    "hero.ctaPrimary": "View Experience",
    "hero.ctaSecondary": "Contact",

    "kpi.budgetValue": "~308M VND",
    "kpi.budgetLabel": "Ad Spend (Apr–Dec 2026)",
    "kpi.roasValue": "13,012",
    "kpi.roasLabel": "Conversions (1.86% CVR)",
    "kpi.marketValue": "7.72%",
    "kpi.marketLabel": "CTR (701,121 clicks / 9.08M impr.)",
    "kpi.expValue": "1.14x ROAS",
    "kpi.expLabel": "+42.6M VND net profit (after 2% fee)",

    "cases.title": "Work Experience",
    "exp.role": "Google Ads Technical Specialist · Adsplus Da Nang (Sep–Dec 2026) · Channel Sales Dept.",
    "exp.chart.title": "Monthly Spend & ROAS Rhythm (Apr–Dec 2026)",
    "exp.chart.note": "Dec 26: year-end scale-down to preserve profit",
    "exp.dsa.title": "Core Campaign: 2,860 conversions",
    "exp.dsa.cvr": "3.00%",
    "exp.dsa.roas": "1.71x",
    "exp.dsa.profitLabel": "Net Profit",
    "exp.dsa.profitVal": "+27.3M VND",
    "exp.rsa.title": "Tight Search Intent: 1,068 conversions",
    "exp.rsa.cvr": "10.37%",
    "exp.rsa.roas": "1.87x",
    "exp.rsa.profitLabel": "Net Profit",
    "exp.rsa.profitVal": "+17.7M VND",
    "exp.hl1": "Paused underperforming ad groups daily to protect budget.",
    "exp.hl2": "Audited Search Terms regularly and added negative keywords to keep CPC steady.",
    "exp.hl3": "Adjusted spend by seasonality to protect net profit margins after the 2% fee.",
    "exp.bento1.eyebrow": "Overall (Apr–Dec 2026)",
    "exp.bento1.title": "11 Accounts · 446 Campaigns",
    "exp.bento1.m1Label": "Ad Spend",
    "exp.bento1.m1Val": "~307.8M VND",
    "exp.bento1.m2Label": "Conversions",
    "exp.bento1.m2Val": "13,005",
    "exp.bento1.m3Val": "1.14x",
    "exp.bento1.m4Label": "Net Profit",
    "exp.bento1.m4Val": "+42.5M VND",
    "exp.bento2.eyebrow": "Core OTA Cluster",
    "exp.bento2.title": "3 Accounts · 189 Campaigns",
    "exp.bento2.m1Label": "Conversions",
    "exp.bento2.m1Val": "11,663",
    "exp.bento2.m2Val": "1.29x–1.46x",
    "exp.bento3.eyebrow": "Top-Performing Account",
    "exp.bento3.title": "164 Campaigns",
    "exp.bento3.m1Val": "1.46x",
    "exp.bento3.m2Val": "2.10%",
    "exp.bento3.m3Val": "~16,324 VND",
    "cases.subtitle": "Data-backed execution focused on cost discipline and net profitability.",
    "cases.perf.title": "Performance Snapshot",
    "cases.perf.otaLabel": "Core OTA Cluster",
    "cases.perf.otaValue": "1.29x–1.46x ROAS",
    "cases.perf.portfolioLabel": "Overall Portfolio",
    "cases.perf.portfolioValue": "1.14x ROAS",
    "cases.perf.convValue": "13,005",
    "cases.perf.convLabel": "Conversions",
    "cases.perf.ctrValue": "7.71%",
    "cases.perf.ctrLabel": "CTR (Search)",
    "cases.labels.context": "Context & Challenge",
    "cases.labels.strategy": "Strategy & Execution",
    "cases.labels.results": "Results",

    "cases.c1.meta": "11 accounts · 446 campaigns · Travel & Hospitality (OTA), Tickets & E-commerce",
    "cases.c1.title": "Google Ads Search Optimization for Online Travel Agency (OTA)",
    "cases.c1.summary": "Managed ~307.8M VND spend (Apr–Dec 2026), delivering 13,005 conversions and +42.5M VND net profit after fees.",
    "cases.c1.viewBtn": "View Case Details",
    "cases.c1.context": "Ran Google Ads Search (Apr–Dec 2026) under a performance/affiliate model for a Southeast Asian travel & hospitality partner. Focused on keeping CPC disciplined and selecting high-converting landing pages by seasonality.",
    "cases.c1.strategy": "Scored landing pages before small-budget tests. Built tight intent-based keyword groups and audited Search Terms regularly to cut wasted spend and protect margins.",
    "cases.c1.res1": "Overall portfolio (Apr–Dec 2026): ~308M VND spend, 13,012 conversions (1.86% CVR), 1.14x ROAS (+42.6M VND net profit after 2% fee).",
    "cases.c1.res2": "Core OTA cluster (3 accounts, 191 campaigns): ~196.9M VND spend, 11,670 conversions, 1.29x–1.46x ROAS (+84.6M VND profit).",
    "cases.c1.res3": "Top-performing account (166 campaigns): 9,558 conversions, 2.10% CVR, ~16,332 VND CPA, 1.46x ROAS (+71.5M VND profit).",
    "cases.c1.res4": "Risk management: tested multiple verticals (travel, events, e-commerce), capped losses on underperforming channels, and concentrated budget on profitable clusters.",

    "skills.title": "Skills & Tools",
    "skills.adsTitle": "Advertising & Channels",
    "skills.otherChannel": "Search Term Auditing",
    "skills.analyticsTitle": "Measurement & Analytics",
    "skills.otherTool": "Google Ads Editor",

    "contact.title": "Contact",
    "contact.subtitle": "Reach out directly to discuss Google Ads projects or Performance Marketing collaboration.",
    "contact.emailBtn": "Email: cuongnguyen8323@gmail.com",
    "contact.zaloBtn": "Zalo: 0978977710",

    "footer.copyright": "© 2026 Nguyễn Văn Cường"
  }
};

/* ==========================================================================
   2. LANGUAGE SWITCHER (localStorage)
   ========================================================================== */
const STORAGE_KEY = "portfolio_lang";

function applyLanguage(lang) {
  const dict = translations[lang] || translations.vi;
  document.documentElement.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] !== undefined) {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    const isActive = btn.getAttribute("data-lang") === lang;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });

  const menuToggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  if (menuToggle && mobileMenu) {
    const isOpen = !mobileMenu.hasAttribute("hidden");
    menuToggle.setAttribute(
      "aria-label",
      lang === "en"
        ? isOpen ? "Close navigation menu" : "Open navigation menu"
        : isOpen ? "Đóng menu điều hướng" : "Mở menu điều hướng"
    );
  }

  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch (e) {
    // Ignore storage errors in restricted environments
  }
}

/* ==========================================================================
   3. MOBILE MENU & SMOOTH SCROLL
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  // Initialize language (default: 'vi')
  let savedLang = "vi";
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "vi" || stored === "en") {
      savedLang = stored;
    }
  } catch (e) {
    // Fallback to 'vi'
  }
  applyLanguage(savedLang);

  // Language switcher buttons
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.getAttribute("data-lang");
      if (lang) {
        applyLanguage(lang);
      }
    });
  });

  // Mobile menu toggle
  const menuToggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
      const isHidden = mobileMenu.hasAttribute("hidden");
      const lang = document.documentElement.lang === "en" ? "en" : "vi";
      if (isHidden) {
        mobileMenu.removeAttribute("hidden");
        menuToggle.setAttribute("aria-expanded", "true");
        menuToggle.setAttribute("aria-label", lang === "en" ? "Close navigation menu" : "Đóng menu điều hướng");
      } else {
        mobileMenu.setAttribute("hidden", "");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", lang === "en" ? "Open navigation menu" : "Mở menu điều hướng");
      }
    });

    // Close mobile menu when clicking a link
    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        const lang = document.documentElement.lang === "en" ? "en" : "vi";
        mobileMenu.setAttribute("hidden", "");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", lang === "en" ? "Open navigation menu" : "Mở menu điều hướng");
      });
    });
  }

  // Scroll Progress Bar
  const scrollProgress = document.getElementById("scroll-progress");
  if (scrollProgress) {
    let ticking = false;
    const updateProgress = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      scrollProgress.style.width = `${progress}%`;
      ticking = false;
    };

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          window.requestAnimationFrame(updateProgress);
          ticking = true;
        }
      },
      { passive: true }
    );
    updateProgress();
  }

  // IntersectionObserver animations (respecting prefers-reduced-motion)
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!prefersReducedMotion && "IntersectionObserver" in window) {
    // (a) .perf-fill width animation
    const perfFills = document.querySelectorAll(".perf-fill");
    if (perfFills.length > 0) {
      perfFills.forEach((fill) => {
        const targetWidth = fill.style.width || "0%";
        fill.dataset.targetWidth = targetWidth;
        fill.style.width = "0%";
      });

      const perfObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const el = entry.target;
              el.style.width = el.dataset.targetWidth || "0%";
              observer.unobserve(el);
            }
          });
        },
        { threshold: 0.2 }
      );

      perfFills.forEach((fill) => perfObserver.observe(fill));
    }

    // (b) Staggered fade-up for cards & steps
    const revealTargets = document.querySelectorAll(
      ".exp-kpi-card, .exp-bento-card, .case-card, .skills-group"
    );

    if (revealTargets.length > 0) {
      const parentCounters = new WeakMap();
      revealTargets.forEach((el) => {
        const parent = el.parentElement;
        const idx = parent ? (parentCounters.get(parent) || 0) : 0;
        if (parent) {
          parentCounters.set(parent, idx + 1);
        }
        el.classList.add("reveal-item");
        el.style.transitionDelay = `${idx * 70}ms`;
      });

      const revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -24px 0px" }
      );

      revealTargets.forEach((el) => revealObserver.observe(el));
    }

    // (c) KPI Count-Up Animation
    const kpiCard = document.querySelector(".exp-kpi-card");
    if (kpiCard) {
      const kpiObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const lang = document.documentElement.lang === "en" ? "en" : "vi";
            kpiCard.querySelectorAll("[data-count]").forEach((el) => {
              const target = parseFloat(el.dataset.count || "0");
              const decimals = parseInt(el.dataset.decimals || "0", 10);
              const prefix = el.dataset.prefix || "";
              const suffix = el.dataset[lang === "en" ? "suffixEn" : "suffixVi"] || "";
              const duration = 900;
              const start = performance.now();

              const step = (now) => {
                const progress = Math.min((now - start) / duration, 1);
                const eased = 1 - Math.pow(1 - progress, 3);
                const current = target * eased;
                const formatted = current.toLocaleString(lang === "en" ? "en-US" : "vi-VN", {
                  minimumFractionDigits: decimals,
                  maximumFractionDigits: decimals
                });
                el.textContent = `${prefix}${formatted}${suffix}`;
                if (progress < 1) {
                  requestAnimationFrame(step);
                }
              };
              requestAnimationFrame(step);
            });
            observer.unobserve(kpiCard);
          });
        },
        { threshold: 0.25 }
      );
      kpiObserver.observe(kpiCard);
    }
  }

  // Case Study Modal
  const caseModal = document.getElementById("case-modal");
  const openModalBtn = document.getElementById("open-case-modal");
  const closeModalBtn = document.getElementById("close-case-modal");

  if (caseModal && openModalBtn && closeModalBtn) {
    const openModal = () => {
      caseModal.removeAttribute("hidden");
      document.body.classList.add("modal-open");
      closeModalBtn.focus();
    };

    const closeModal = () => {
      caseModal.setAttribute("hidden", "");
      document.body.classList.remove("modal-open");
      openModalBtn.focus();
    };

    openModalBtn.addEventListener("click", openModal);
    closeModalBtn.addEventListener("click", closeModal);

    caseModal.addEventListener("click", (e) => {
      if (e.target === caseModal) {
        closeModal();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !caseModal.hasAttribute("hidden")) {
        closeModal();
      }
    });
  }

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const targetId = anchor.getAttribute("href");
      if (!targetId || targetId === "#") return;
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
});
