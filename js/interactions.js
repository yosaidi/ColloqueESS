// =============================================
// ENHANCED INTERACTIONS & UX FEATURES
// Colloque ESS 2025
// =============================================

class EnhancedInteractions {
  constructor() {
    this.init();
  }

  init() {
    this.addScrollToTop();
    this.addIntersectionObserver();
    this.enhanceNavigation();
    this.addLoadingStates();
    this.addImageLazyLoading();
  }

  // =============================================
  // SCROLL TO TOP BUTTON
  // =============================================
  addScrollToTop() {
    const button = document.createElement("button");
    button.className = "scroll-top";
    button.innerHTML = "↑";
    button.setAttribute("aria-label", "Scroll to top");
    document.body.appendChild(button);

    window.addEventListener("scroll", () => {
      if (window.scrollY > 500) {
        button.classList.add("visible");
      } else {
        button.classList.remove("visible");
      }
    });

    button.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // =============================================
  // INTERSECTION OBSERVER - Reveal on Scroll
  // =============================================
  addIntersectionObserver() {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    // UPDATED: Query now includes .member-card
    const animateElements = document.querySelectorAll(
      ".speaker-card, .member-card, .contact-card, .dates-card, .president-message"
    );

    animateElements.forEach((el, index) => {
      el.style.opacity = "0";
      el.style.transform = "translateY(30px)";
      el.style.transition = "opacity 0.6s ease, transform 0.6s ease";

      // UPDATED: Apply stagger *only* to .speaker-card, not large committee lists
      if (el.classList.contains("speaker-card")) {
        el.style.transitionDelay = `${index * 0.1}s`;
      } else {
        el.style.transitionDelay = "0s"; // All other cards fade in together
      }

      observer.observe(el);
    });
  }

  // =============================================
  // ENHANCED NAVIGATION
  // =============================================
  enhanceNavigation() {
    const header = document.querySelector("header");
    let lastScroll = 0;

    window.addEventListener("scroll", () => {
      const currentScroll = window.scrollY;

      if (currentScroll > 10) {
        header?.classList.add("scrolled");
      } else {
        header?.classList.remove("scrolled");
      }

      if (currentScroll > lastScroll && currentScroll > 100) {
        header.style.transform = "translateY(-100%)";
      } else {
        header.style.transform = "translateY(0)";
      }

      lastScroll = currentScroll;
    });
  }

  // =============================================
  // LOADING STATES
  // =============================================
  addLoadingStates() {
    const images = document.querySelectorAll("img");
    images.forEach((img) => {
      if (!img.complete) {
        img.style.opacity = "0";
        img.addEventListener("load", () => {
          img.style.transition = "opacity 0.3s ease";
          img.style.opacity = "1";
        });
      }
    });
  }

  // =============================================
  // LAZY LOADING FOR IMAGES
  // =============================================
  addImageLazyLoading() {
    if ("IntersectionObserver" in window) {
      const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const img = entry.target;
            if (img.dataset.src) {
              img.src = img.dataset.src;
              img.removeAttribute("data-src");
            }
            observer.unobserve(img);
          }
        });
      });

      document.querySelectorAll("img[data-src]").forEach((img) => {
        imageObserver.observe(img);
      });
    }
  }

  // =============================================
  // KEYBOARD NAVIGATION
  // =============================================
  addKeyboardNavigation() {
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        const navLinks = document.getElementById("navLinks");
        if (navLinks?.classList.contains("active")) {
          navLinks.classList.remove("active");
        }
      }

      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        const navLinks = Array.from(document.querySelectorAll(".nav-links a"));
        const activeIndex = navLinks.findIndex((link) =>
          link.classList.contains("active")
        );

        if (activeIndex !== -1) {
          let newIndex;
          if (e.key === "ArrowLeft") {
            newIndex = activeIndex > 0 ? activeIndex - 1 : navLinks.length - 1;
          } else {
            newIndex = activeIndex < navLinks.length - 1 ? activeIndex + 1 : 0;
          }
          navLinks[newIndex].click();
        }
      }
    });
  }

  // =============================================
  // TOUCH GESTURES (Mobile)
  // =============================================
  addTouchGestures() {
    let touchStartX = 0;
    let touchEndX = 0;

    document.addEventListener("touchstart", (e) => {
      touchStartX = e.changedTouches[0].screenX;
    });

    document.addEventListener("touchend", (e) => {
      touchEndX = e.changedTouches[0].screenX;
      handleSwipe();
    });

    const handleSwipe = () => {
      const swipeThreshold = 100;
      const diff = touchStartX - touchEndX;

      if (Math.abs(diff) > swipeThreshold) {
        const navLinks = Array.from(document.querySelectorAll(".nav-links a"));
        const activeIndex = navLinks.findIndex((link) =>
          link.classList.contains("active")
        );

        if (activeIndex !== -1) {
          if (diff > 0 && activeIndex < navLinks.length - 1) {
            navLinks[activeIndex + 1].click();
          } else if (diff < 0 && activeIndex > 0) {
            navLinks[activeIndex - 1].click();
          }
        }
      }
    };
  }

  // =============================================
  // PERFORMANCE MONITORING
  // =============================================
  monitorPerformance() {
    window.addEventListener("load", () => {
      if (performance && performance.timing) {
        const perfData = performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log(`✅ Page loaded in ${pageLoadTime}ms`);
      }
    });

    if ("PerformanceObserver" in window) {
      const observer = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (entry.duration > 50) {
            console.warn(
              "⚠️ Long task detected:",
              entry.duration.toFixed(2),
              "ms"
            );
          }
        }
      });
      try {
        observer.observe({ entryTypes: ["longtask"] });
      } catch (e) {
        // longtask not supported
      }
    }
  }

  // =============================================
  // ERROR HANDLING
  // =============================================
  setupErrorHandling() {
    document.addEventListener(
      "error",
      (e) => {
        if (e.target.tagName === "IMG") {
          e.target.src =
            'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="150" height="150"%3E%_3Crect fill="%23ddd" width="150" height="150"/%_3E%_3Ctext x="50%25" y="50%25" text-anchor="middle" fill="%23999" dy=".3em"%_3ENo Image%_3C/text%_3E%_3C/svg%_3E';
          e.target.classList.add("error");
        }
      },
      true
    );

    window.addEventListener("error", (e) => {
      console.error("❌ Error:", e.message, "at", e.filename, ":", e.lineno);
    });
  }
}

// =============================================
// INITIALIZE ON DOM READY
// =============================================
document.addEventListener("DOMContentLoaded", () => {
  const interactions = new EnhancedInteractions();

  interactions.addKeyboardNavigation();
  interactions.addTouchGestures();
  interactions.setupErrorHandling();

  if (
    window.location.hostname === "localhost" ||
    window.location.hostname === "127.0.0.1"
  ) {
    interactions.monitorPerformance();
  }
});

// =============================================
// EXPORT FOR USE IN OTHER MODULES
// =============================================
if (typeof module !== "undefined" && module.exports) {
  module.exports = EnhancedInteractions;
}