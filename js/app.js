// Main Application
class App {
  constructor() {
    this.data = null;
    this.init();
  }

  async init() {
    try {
      await this.loadData();
      this.registerRoutes();
      this.renderContent();
      router.navigate(window.location.hash || "#home");
    } catch (error) {
      console.error("❌ Error initializing app:", error);
    }
  }

  async loadData() {
    try {
      const response = await fetch("./data/speakers.json");
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      this.data = await response.json();
    } catch (error) {
      console.error("Error loading data:", error);
      const main = document.querySelector("main");
      if (main) {
        main.innerHTML = `
          <div class="container" style="text-align: center; padding-top: 50px;">
            <h2 class="section-title">Erreur de chargement</h2>
            <p>Impossible de charger les données de la conférence.</p>
            <p>Veuillez vérifier votre connexion Internet et rafraîchir la page.</p>
          </div>
        `;
      }
      throw error;
    }
  }

  registerRoutes() {
    const routes = [
      "home",
      "copresidents",
      "program",
      "scientific",
      "junior",
      "location",
      "contact",
    ];
    routes.forEach((route) => router.register(route, () => {}));
  }

  renderContent() {
    const main = document.querySelector("main");
    if (!main) return;

    main.innerHTML = `
      <section id="home" class="content-section"></section>
      <section id="copresidents" class="content-section"></section>
      <section id="program" class="content-section"></section>
      <section id="scientific" class="content-section"></section>
      <section id="junior" class="content-section"></section>
      <section id="location" class="content-section"></section>
      <section id="contact" class="content-section"></section>
    `;

    // Render ALL sections ONCE
    this.renderHome();
    this.renderCopresidents();
    this.renderProgram();
    this.renderScientific();
    this.renderJuniorCommittee();
    this.renderLocation();
    this.renderContact();
  }

  // --- Card Renderer 1: Main Speakers ---
  renderSpeakerCard(person) {
    if (!person) return "";
    return `
      <div class="speaker-card">
        <img src="${person.image}" alt="${person.name}">
        <h3>${person.name}</h3>
        <p>${person.title}</p>
      </div>
    `;
  }

  // --- Card Renderer 2: Committee Members (No Image) ---
  renderMemberCard(person, showTitle = true) {
    if (!person) return "";
    return `
      <div class="member-card">
        <h3>${person.name}</h3>
        ${showTitle ? `<p>${person.title}</p>` : ""}
      </div>
    `;
  }

  renderHome() {
    const section = document.getElementById("home");
    if (!section) return;
    section.innerHTML = `
      <div class="hero"></div>
      <div class="teaser-video-section">
        <div class="container">
          <h2 class="section-title">TEASER DU COLLOQUE</h2>
          <div class="video-placeholder">
            <video controls muted loop playsinline>
              <source src="assets/vid.mp4" type="video/mp4">
              Votre navigateur ne supporte pas la lecture de vidéos.
            </video>
          </div>
        </div>
      </div>
      <div class="container">
        <div class="president-message">
          <h2 class="section-title">MOT DU PRÉSIDENT DE L'UMP</h2>
          <div class="president-header">
            <img src="https://sseaih2025.sciencesconf.org/data/pages/zeghloul.jpeg" alt="Yassine ZARHLOULE">
            <div class="president-info">
              <h3>Yassine ZARHLOULE</h3>
              <p>Président de l'Université Mohammed Premier</p>
            </div>
          </div>
          <p>L'Université Mohamed Premier d'Oujda a toujours placé au cœur de sa mission la production, la diffusion et la valorisation du savoir scientifique au service du développement humain, économique, social et territorial intégré.</p>
          <p>L'Économie Sociale et Solidaire (ESS), par sa capacité à conjuguer efficacité économique, finalité sociale et ancrage territorial, s'impose aujourd'hui comme un levier incontournable pour penser autrement l'avenir.</p>
          <p>C'est dans cette optique que l'Université Mohamed Premier a eu l'honneur et la fierté d'accueillir et de soutenir la deuxième édition du Colloque International de l'Économie Sociale et Solidaire.</p>
        </div>
      </div>
      <div class="container">
        <h2 class="section-title">CONFÉRENCIERS PRINCIPAUX</h2>
        <div class="speakers-grid">
          ${this.data.speakers.map(this.renderSpeakerCard).join("")}
        </div>
      </div>
    `;
  }

  // --- UPDATED: Uses new 2-column grid and member card ---
  renderCopresidents() {
    const section = document.getElementById("copresidents");
    if (!section) return;
    section.innerHTML = `
      <div class="container">
        <h2 class="section-title">CO-PRÉSIDENTS DE LA CONFÉRENCE</h2>
        <div class="committee-grid-2col">
          ${this.data.copresidents
            .map((person) => this.renderMemberCard(person, true))
            .join("")}
        </div>
      </div>
    `;
  }

  renderProgram() {
    const section = document.getElementById("program");
    if (!section) return;
    section.innerHTML = `
      <div class="container">
        <h2 class="section-title">PROGRAMME DE LA CONFÉRENCE</h2>
        <div class="dates-card">
          <h3>2ème édition du Colloque international ESS</h3>
          <p class="theme">Sous le thème :<br>
          Économie Sociale et Solidaire, Travail Décent pour tous,<br>
          Intelligence Artificielle et Santé</p>
          <p style="font-style: italic;">NOUVEAUX HORIZONS POUR UN DÉVELOPPEMENT TERRITORIAL INTÉGRÉ</p>
          <p class="date">13-14 Novembre 2025</p>
          <p class="location">À Oujda, Maroc</p>
          <p style="color: #0000ff;">Salle des conférences à la Faculté de Médecine et de Pharmacie<br>
          Université Mohamed Premier Oujda</p>
        </div>
      </div>
    `;
  }

  // --- UPDATED: Uses new committee grid and member card ---
  renderScientific() {
    const section = document.getElementById("scientific");
    if (!section) return;
    section.innerHTML = `
      <div class="container">
        <h2 class="section-title">COMITÉ SCIENTIFIQUE</h2>
        <div class="committee-grid">
          ${this.data.scientific_committee
            .map((person) => this.renderMemberCard(person, true))
            .join("")}
        </div>
      </div>
    `;
  }

  // --- UPDATED: Uses new grid, member card, and hides redundant title ---
  renderJuniorCommittee() {
    const section = document.getElementById("junior");
    if (!section) return;

    if (!this.data || !this.data.junior_committee) {
      section.innerHTML = `<div class="container"><h2 class="section-title">COMITÉ D'ORGANISATION JUNIOR</h2><p style="text-align: center;">Le comité sera annoncé prochainement.</p></div>`;
      return;
    }

    section.innerHTML = `
      <div class="container">
        <h2 class="section-title">COMITÉ D'ORGANISATION JUNIOR</h2>
        <p class="section-subtitle">
          Le comité junior est composé d'étudiants dynamiques et de jeunes chercheurs de l'Université Mohamed Premier.
        </p>
        <div class="committee-grid">
          ${this.data.junior_committee
            .map((person) => this.renderMemberCard(person, false)) // <-- 'false' hides the "Comité Junior" title
            .join("")}
        </div>
      </div>
    `;
  }

  renderLocation() {
    const section = document.getElementById("location");
    if (!section) return;
    section.innerHTML = `
      <div class="container">
        <h2 class="section-title">LIEU DE LA CONFÉRENCE</h2>
        <div class="dates-card">
          <h3>Faculté de Médecine et de Pharmacie</h3>
          <p style="font-size: 1.2em; margin: 20px 0;">Université Mohamed Premier</p>
          <p class="location">Oujda, Maroc</p>
          <p style="margin-top: 30px;">Salle des conférences</p>
        </div>
      </div>
    `;
  }

  renderContact() {
    const section = document.getElementById("contact");
    if (!section) return;
    section.innerHTML = `
      <div class="container">
        <h2 class="section-title">CONTACTS & SOUMISSIONS</h2>
        <div class="contact-grid">
          ${this.data.contacts
            .map(
              (contact) => `
            <div class="contact-card">
              <h4>${contact.name}</h4>
              <p>Email: <a href="mailto:${contact.email}">${contact.email}</a></p>
            </div>
          `
            )
            .join("")}
        </div>
      </div>
    `;
  }
}

// Initialize app when DOM is ready
document.addEventListener("DOMContentLoaded", () => {
  new App();
});
