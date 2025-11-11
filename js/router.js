// Simple SPA Router
class Router {
  constructor() {
    this.routes = {};
    this.currentRoute = null;
    this.init();
  }

  // Register a route
  register(path, component) {
    this.routes[path] = component;
  }

  // Initialize router
  init() {
    // === FIX: REMOVED THIS BLOCK ===
    // This was causing the race condition.
    /*
    window.addEventListener('DOMContentLoaded', () => {
      this.navigate(window.location.hash || '#home');
    });
    */
   
    // Handle hash changes
    window.addEventListener("hashchange", () => {
      this.navigate(window.location.hash);
    });

    // Handle back/forward buttons
    window.addEventListener("popstate", () => {
      this.navigate(window.location.hash);
    });
  }

  // Navigate to a route
  navigate(hash) {
    // Default to home if no hash
    let path = hash.replace("#", "") || "home";

    // Check if route exists
    if (!this.routes[path]) {
      console.warn(`Route not found: ${path}`);
      path = "home";
    }

    // Hide all sections
    document.querySelectorAll(".content-section").forEach((section) => {
      section.classList.remove("active");
    });

    // Update navigation active state
    document.querySelectorAll(".nav-links a").forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${path}`) {
        link.classList.add("active");
      }
    });

    // Show selected section
    const targetSection = document.getElementById(path);
    if (targetSection) {
      targetSection.classList.add("active");

      // === FIX: This block is removed ===
      // The content is already rendered by app.js
      /*
      if (this.routes[path] && typeof this.routes[path] === 'function') {
        this.routes[path]();
      }
      */
    }

    // Update current route
    this.currentRoute = path;

    // Close mobile menu if open
    if (window.innerWidth <= 768) {
      document.getElementById("navLinks")?.classList.remove("active");
    }

    // Scroll to top smoothly
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Get current route
  getCurrentRoute() {
    return this.currentRoute;
  }
}

// Export router instance
const router = new Router();
