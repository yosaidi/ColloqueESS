// Navigation Component
class Navigation {
  constructor() {
    this.menuItems = [
      { id: "home", label: "ACCUEIL" },
      { id: "copresidents", label: "CO-PRÉSIDENTS" },
      { id: "program", label: "PROGRAMME" },
      { id: "scientific", label: "COMITÉ SCIENTIFIQUE" },
      { id: "junior", label: "COMITÉ D’ORGANISATION JUNIOR" },
      { id: "location", label: "LIEU" },
      { id: "contact", label: "CONTACTS" },
    ];
    this.init();
  }

  init() {
    this.render();
    this.attachEventListeners();
  }

  render() {
    const header = document.querySelector("header");
    if (!header) return;

    const navHTML = `
      <nav>
        <div class="nav-container container">
          <button class="mobile-menu-btn" id="mobileMenuBtn">☰</button>
          
          <ul class="nav-links" id="navLinks">
            ${this.menuItems
              .map(
                (item) => `
              <li><a href="#${item.id}" class="${
                  item.id === "home" ? "active" : ""
                }">${item.label}</a></li>
            `
              )
              .join("")}
          </ul>
        </div>
      </nav>
    `;

    header.innerHTML = navHTML;
  }

  attachEventListeners() {
    // Mobile menu toggle
    const mobileMenuBtn = document.getElementById("mobileMenuBtn");
    if (mobileMenuBtn) {
      mobileMenuBtn.addEventListener("click", () => this.toggleMobileMenu());
    }

    // Close mobile menu when clicking outside
    document.addEventListener("click", (e) => {
      const nav = document.querySelector("nav");
      const navLinks = document.getElementById("navLinks");

      if (
        nav &&
        !nav.contains(e.target) &&
        navLinks?.classList.contains("active")
      ) {
        navLinks.classList.remove("active");
      }
    });

    // Handle window resize
    window.addEventListener("resize", () => {
      if (window.innerWidth > 768) {
        const navLinks = document.getElementById("navLinks");
        if (navLinks) {
          navLinks.classList.remove("active");
        }
      }
    });
  }

  toggleMobileMenu() {
    const navLinks = document.getElementById("navLinks");
    if (navLinks) {
      navLinks.classList.toggle("active");
    }
  }
}

// Initialize navigation when DOM is ready
document.addEventListener("DOMContentLoaded", () => {
  new Navigation();
});
