/* ==========================================================================
   SIGOYER 2027 — PROJET OCÉAN · ocean2027.fr
   - Décompte vivant (jours / heures / minutes) jusqu'au 10 janvier 2027
   - Simulateur fiscal interactif (-60 % entreprises / -66 % particuliers)
   - Fenêtres surgissantes accessibles (focus piégé/rendu, verrou de scroll)
   - Menu mobile, crédits photographiques, formulaire de contact direct
   ========================================================================== */

(() => {
  const CONTACT_EMAIL = "contact@ocean2027.fr";
  const CAMPAIGN_WINDOW_MS = 60 * 24 * 60 * 60 * 1000;
  const DEADLINE_ISO = "2027-01-10T23:59:59+01:00";
  const DONATE_URL = "https://trousseaprojets.fr/projet/24947-classe-ocean";
  const FAQ_URL = "https://trousseaprojets.fr/foire-aux-questions";

  const PHOTOS = {
    ceuseSnow: "assets/ceuse-neige-lever-soleil.jpg",
    ceuseCorniche: "assets/ceuse-corniche-hautes-alpes.jpg",
    sentier: "assets/jard-sentier-littoral-foret.webp",
    estran: "assets/jard-estran-marees.jpg",
    carteAutocar: "assets/carte-autocar-sigoyer-jard.jpg",
    archiveRefuge: "assets/01_refuge_pre_de_la_chaumette.jpg",
    plageJard: "assets/jard-plage-atlantique.jpg",
    guittiere: "assets/marais-guittiere-vendee.jpg",
    /* Photographies du littoral vendéen */
    payre: "assets/estuaire-payre-vendee.jpg",
    skimboard: "assets/jard-glisse-plage-ocean.jpg",
    oiseaux: "assets/aigrette-garzette-marais.jpg",
    phare: "assets/04_phare_grouin_du_cou_crop.jpg",
    paludier: "assets/06_paludier_recolte_sel.jpg",
    abbaye: "assets/09_abbaye_lieu_dieu_jard.jpg",
    coast: "assets/littoral-vendeen-plage-sauvage.jpg",
    marais: "assets/marais-salants-vendee.jpg",
    kidsOcean: "assets/enfants-plage-coucher-soleil.jpeg",
    mountain: "assets/montagne-hautes-alpes.jpg",
    ceuseRando: "assets/03_randonnee_petite_ceuse.jpg",
    ceuseEscalade: "assets/04_escalade_blocs_hautes_alpes.jpg",
    floreAlpes: "assets/05_flore_gentianes_alpes.jpg",
    acteursChevres: "assets/06_pastoralisme_hautes_alpes.jpg",
    vallonpierre: "assets/refuge-vallonpierre-ecrins.jpg",
    village: "assets/village-sigoyer-hautes-alpes.jpg",
    noelKeychains: "assets/marche-noel-porte-cles.jpg",
    noelTree: "assets/marche-noel-sapin.jpg",
    croissantsBasket: "assets/action-croissants-panier.jpg",
    croissantsTable: "assets/action-croissants-petit-dejeuner.jpg",
    /* Photos réelles Sigoyer & actions (recadrées sans IA) */
    crepesBanderole: "assets/action-crepes-banderole.jpg",
    afficheNoel: "assets/affiche-marche-noel-sigoyer.jpg",
    afficheTombola: "assets/affiche-tombola-solidaire.jpg",
    afficheBloc: "assets/affiche-bloc-session-contest-noel.jpg",
    ceuseLever: "assets/05_ceuse_lever_de_soleil.jpg",
    ecolePaysage: "assets/06_ecole_dans_paysage_ceuse.jpg",
    cantineSigoyer: "assets/ecole-sigoyer-cantine.jpg",
    ecoleCour: "assets/ecole-sigoyer-cour.jpg",
    ecoleFacade: "assets/ecole-sigoyer-facade.jpg",
    ceuseSigoyer: "assets/ceuse-depuis-sigoyer.jpg",
    ceusePanorama: "assets/ceuse-panorama-vallee.jpg",
    vueCeuse: "assets/ceuse-vue-nature.jpg",
    vueManu: "assets/00_panorama_ceuse_petite_ceuse.jpg",
    chevresCeuse: "assets/02_chevres_ceuse.jpg",
    refugeMassif: "assets/refuge-chaumette-massif.jpg",
    refugeCascade: "assets/refuge-chaumette-cascade-pont-neige.jpg",
    /* Nos voyages d'hier — illustrations libres de droits Wikimedia Commons */
    vallonpierreLac: "assets/vallonpierre_02_lac_lauzon.jpg",
    vallonpierreSirac: "assets/vallonpierre_03_sirac.jpg",
    molinesVillage: "assets/molines_01_village.jpg",
    molinesPastoralisme: "assets/molines_02_pastoralisme.jpg",
    molinesBotanique: "assets/molines_03_botanique_gentiane.jpg",
    ecougesRoute: "assets/ecouges_01_route_ecouges.jpg",
    ecougesPanorama: "assets/ecouges_02_vercors_panorama.jpg",
    ecougesForet: "assets/ecouges_03_vercors_foret.jpg",
    marseilleMucem: "assets/marseille_01_mucem.jpg",
    marseillePort: "assets/marseille_02_vieux_port.jpg",
    marseilleIf: "assets/marseille_03_chateau_if.jpg",
    parisLouvre: "assets/paris_01_louvre.jpg",
    parisOrsay: "assets/paris_02_orsay.jpg",
    parisSenat: "assets/paris_03_senat_luxembourg.jpg"
  };

  /* ---------- 1. Décompte vivant (jours, heures, minutes) ---------- */
  const pad2 = (n) => String(n).padStart(2, "0");
  const plural = (n, w) => `${n} ${w}${n > 1 ? "s" : ""}`;

  function updateCountdown() {
    const now = Date.now();
    const endMs = new Date(DEADLINE_ISO).getTime();
    const diff = endMs - now;
    const elDays = document.getElementById("cd-days");
    const elHours = document.getElementById("cd-hours");
    const elMins = document.getElementById("cd-mins");
    const elExplain = document.getElementById("cd-explain");
    const elSim = document.getElementById("cd-sim");
    const elBarLeft = document.getElementById("cd-bar-left");
    const elBarLbl = document.getElementById("cd-bar-lbl");

    if (diff <= 0) {
      if (elDays) elDays.textContent = "0";
      if (elHours) elHours.textContent = "00";
      if (elMins) elMins.textContent = "00";
      if (elBarLeft) elBarLeft.style.width = "0%";
      if (elBarLbl) elBarLbl.textContent = "Collecte en ligne close";
      if (elExplain) elExplain.textContent = "La collecte en ligne sur La Trousse à Projets est désormais close. Vous pouvez toujours nous écrire pour soutenir le projet.";
      if (elSim) elSim.textContent = "collecte en ligne close";
      return;
    }

    const totalMins = Math.floor(diff / 60000);
    const days = Math.floor(totalMins / (60 * 24));
    const hours = Math.floor((totalMins % (60 * 24)) / 60);
    const mins = totalMins % 60;
    const pctLeft = Math.max(4, Math.min(100, Math.round((diff / CAMPAIGN_WINDOW_MS) * 100)));

    if (elDays) elDays.textContent = String(days);
    if (elHours) elHours.textContent = pad2(hours);
    if (elMins) elMins.textContent = pad2(mins);
    if (elBarLeft) elBarLeft.style.width = `${pctLeft}%`;
    if (elBarLbl) {
      elBarLbl.textContent = days >= 1
        ? `Plus que ${plural(days, "jour")}`
        : `Plus que ${plural(Math.max(hours, 1), "heure")}`;
    }
    if (elSim) {
      elSim.textContent = days >= 1
        ? `dans ${plural(days, "jour")} et ${plural(hours, "heure")}`
        : `dans ${plural(Math.max(hours, 1), "heure")}`;
    }
  }
  updateCountdown();
  setInterval(updateCountdown, 30000);

  /* ---------- 1a. Automatisme des actions & "Prochain rendez-vous" selon la date ---------- */
  function updateEventsByDate() {
    const items = Array.from(document.querySelectorAll("#frise .cal-item[data-event-end]"));
    if (!items.length) return;
    const now = Date.now();
    const upcoming = [];

    items.forEach((li) => {
      const endMs = new Date(li.getAttribute("data-event-end")).getTime();
      const isGoal = li.classList.contains("is-goal");
      const existingFlag = li.querySelector(".cal-flag");
      if (existingFlag) existingFlag.remove();

      if (!Number.isNaN(endMs) && now > endMs) {
        li.classList.remove("is-next", "is-live");
        li.classList.add("is-done");
        const monthEl = li.querySelector(".cal-month");
        if (monthEl && !/réalisée/i.test(monthEl.textContent)) {
          monthEl.textContent = "Réalisée";
        }
      } else {
        li.classList.remove("is-done", "is-next");
        if (!isGoal) li.classList.add("is-live");
        upcoming.push(li);
      }
    });

    const nextBtn = document.getElementById("next-event-btn");
    const nextNote = document.getElementById("next-event-note");
    const nextKicker = document.getElementById("next-event-kicker");

    if (upcoming.length > 0) {
      const next = upcoming[0];
      if (!next.classList.contains("is-goal")) {
        next.classList.remove("is-live");
        next.classList.add("is-next");
      }
      const body = next.querySelector(".cal-body");
      if (body) {
        const flag = document.createElement("span");
        flag.className = "cal-flag";
        flag.textContent = "Prochain rendez-vous";
        body.insertBefore(flag, body.firstChild);
      }

      if (nextBtn) {
        const openBtn = next.querySelector(".cal-open[data-modal]");
        const modalKey = openBtn ? openBtn.getAttribute("data-modal") : "";
        const label = next.getAttribute("data-next-label") || (openBtn ? openBtn.textContent.trim() : "");
        if (modalKey) nextBtn.setAttribute("data-modal", modalKey);
        if (label) nextBtn.textContent = label;
      }

      if (nextNote) {
        const rest = upcoming
          .slice(1, 4)
          .map((el) => el.getAttribute("data-short-label"))
          .filter(Boolean);
        if (rest.length > 1) {
          const last = rest.pop();
          nextNote.textContent = `À suivre également : ${rest.join(", ")} et ${last}.`;
        } else if (rest.length === 1) {
          nextNote.textContent = `À suivre également : ${rest[0]}.`;
        } else {
          nextNote.textContent = "Dernière grande étape avant le départ vers l’Atlantique !";
        }
      }
    } else {
      if (nextKicker) nextKicker.textContent = "Projet Océan 2027";
      if (nextBtn) {
        nextBtn.setAttribute("data-modal", "action-depart");
        nextBtn.textContent = "Séjour à Jard-sur-Mer réalisé — Un grand merci à tous !";
      }
      if (nextNote) {
        nextNote.textContent = "Toutes les actions du calendrier ont été menées à bien grâce à votre mobilisation.";
      }
    }
  }
  updateEventsByDate();
  setInterval(updateEventsByDate, 600000);

  /* ---------- 1b. Jauge synchronisée (Mécénat + Actions parents + Subventions et dons) ---------- */
  const DEFAULT_COLLECTE = {
    objectif: 30140,
    trousseAProjets: { montant: 2070, donateurs: 9, maj: "2026-12-11 19:58" },
    actionsLocales: [
      { id: "act-crepes", label: "Crêpes Pass’Montagne (03/10/2026)", montant: 488.5 },
      { id: "act-vanille", label: "Vanille de La Réunion", montant: 575 },
      { id: "act-popcorn", label: "Pop-corn Cinévadrouille (ensemble des soirées)", montant: 107 },
      { id: "act-noel", label: "Marché de Noël de Sigoyer", montant: 217 },
      { id: "action-bloc", label: "Soirée Bloc Session Gap (04/12/2026)", montant: 293 },
      { id: "act-croissants", label: "Croissants (ensemble des sessions)", montant: 214 },
      { id: "act-tombola", label: "Grande tombola solidaire", montant: 1623 }
    ],
    subventions: [
      { id: "sub-total", label: "Subventions et dons", montant: 6450 }
    ]
  };
  let liveCollecte = DEFAULT_COLLECTE;

  function fmtEur(n) {
    return new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 }).format(Math.round(n)) + " €";
  }

  function renderCollecte(data) {
    liveCollecte = data;
    const objectif = Number(data.objectif) || 30140;
    const trousse = Number(data.trousseAProjets && data.trousseAProjets.montant) || 0;
    const donors = Number(data.trousseAProjets && data.trousseAProjets.donateurs) || 0;
    const actions = Array.isArray(data.actionsLocales)
      ? data.actionsLocales.reduce((s, a) => s + (Number(a.montant) || 0), 0)
      : 0;
    const subventions = Array.isArray(data.subventions)
      ? data.subventions.reduce((s, a) => s + (Number(a.montant) || 0), 0)
      : 0;
    const total = trousse + actions + subventions;
    const reste = Math.max(0, objectif - total);
    const pct = Math.min(100, Math.round((total / objectif) * 100));
    const pctTrousse = Math.min(100, (trousse / objectif) * 100);
    const pctActions = Math.min(100 - pctTrousse, (actions / objectif) * 100);
    const pctSubventions = Math.min(100 - pctTrousse - pctActions, (subventions / objectif) * 100);

    const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    set("col-total", fmtEur(total));
    set("col-pct", `${pct} %`);
    set("col-trousse", fmtEur(trousse));
    set("col-actions", fmtEur(actions));
    set("col-subventions", fmtEur(subventions));
    set("col-reste", fmtEur(reste));
    set("col-donors", donors > 0 ? `${donors} donateur${donors > 1 ? "s" : ""} en ligne` : "collecte en ligne ouverte");
    set("col-budget-sub", `${fmtEur(total)} déjà réunis · reste ${fmtEur(reste)}`);

    const bar = document.getElementById("col-bar");
    if (bar) {
      bar.setAttribute("aria-valuenow", String(pct));
      bar.setAttribute("aria-label", `${Math.round(total)} euros réunis sur ${objectif} euros, soit ${pct} pour cent`);
    }
    const bTrousse = document.getElementById("col-bar-trousse");
    if (bTrousse) bTrousse.style.width = `${pctTrousse.toFixed(2)}%`;
    const bActions = document.getElementById("col-bar-actions");
    if (bActions) bActions.style.width = `${pctActions.toFixed(2)}%`;
    const bSub = document.getElementById("col-bar-subventions");
    if (bSub) bSub.style.width = `${pctSubventions.toFixed(2)}%`;

    if (typeof MODALS === "object" && MODALS["action-trousse"]) {
      MODALS["action-trousse"].html = `
        ${fact("Mécénat (La Trousse à Projets)", `${fmtEur(trousse)}${donors ? ` (${donors} dons)` : ""}`, "Total réuni (mécénat + actions + subventions et dons)", `${fmtEur(total)} / ${fmtEur(objectif)}`)}
        <p>Répartition actuelle : <strong>${fmtEur(trousse)}</strong> de mécénat en ligne, <strong>${fmtEur(actions)}</strong> d’actions des parents et <strong>${fmtEur(subventions)}</strong> de subventions et dons.</p>
        <p>La collecte défiscalisée en ligne reste ouverte jusqu’au <strong>10 janvier 2027</strong> pour les particuliers, artisans et entreprises (−60 % entreprises / −66 % particuliers).</p>
        <div class="modal-actions">
          <a href="${DONATE_URL}" target="_blank" rel="noopener" class="btn btn-primary">Donner sur le dossier n° 24947 ↗</a>
        </div>`;
    }
  }

  /* ---------- 2. Simulateur fiscal interactif ---------- */
  const simRange = document.getElementById("sim-range");
  const simGross = document.getElementById("sim-gross");
  const simRateLbl = document.getElementById("sim-rate-lbl");
  const simDeduct = document.getElementById("sim-deduct");
  const simNet = document.getElementById("sim-net");
  const simModes = document.querySelectorAll("[data-sim-mode]");
  const simPresets = document.querySelectorAll("[data-sim-val]");

  if (simRange && simGross && simDeduct && simNet) {
    let mode = "entreprise";
    let amount = 250;
    const fmt = (n) => new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 2 }).format(n) + " €";

    function renderSim() {
      const rate = mode === "entreprise" ? 0.60 : 0.66;
      const deduct = Math.round(amount * rate * 100) / 100;
      const net = Math.round((amount - deduct) * 100) / 100;
      simGross.textContent = fmt(amount);
      if (simRateLbl) simRateLbl.textContent = mode === "entreprise" ? "Déduction (60 %)" : "Déduction (66 %)";
      simDeduct.textContent = "− " + fmt(deduct);
      simNet.textContent = fmt(net);
      simRange.value = String(amount);
      simPresets.forEach((btn) => {
        btn.classList.toggle("is-active", Number(btn.getAttribute("data-sim-val")) === amount);
      });
    }

    simModes.forEach((tab) => {
      tab.addEventListener("click", () => {
        mode = tab.getAttribute("data-sim-mode");
        simModes.forEach((t) => {
          const active = t === tab;
          t.classList.toggle("is-active", active);
          t.setAttribute("aria-selected", active ? "true" : "false");
        });
        renderSim();
      });
    });

    simPresets.forEach((btn) => {
      btn.addEventListener("click", () => {
        amount = Number(btn.getAttribute("data-sim-val"));
        renderSim();
      });
    });

    simRange.addEventListener("input", () => {
      amount = Number(simRange.value);
      renderSim();
    });

    renderSim();
  }

  /* ---------- 3. Crédits & helper médias ---------- */
  const CREDITS = [
    { what: "Montagne de Céüse et lac de Sigoyer (en-tête gauche)", who: "Photographie locale — Projet Océan 2027" },
    { what: "Côte de Jard-sur-Mer (en-tête droite)", who: "Visuel de l’affiche officielle du projet — École de Sigoyer" },
    { what: "La Petite Céüse, escalade de bloc & gentianes des Alpes (Hautes-Alpes)", who: "Camptocamp.org, CC BY-SA" },
    { what: "Pastoralisme au Col du Noyer (Hautes-Alpes)", who: "Jan van der Straaten / Saxifraga, Wikimedia Commons, CC BY-SA" },
    { what: "Corniche de Céüse vue de Sigoyer", who: "Aups, Wikimedia Commons, CC BY-SA 3.0" },
    { what: "Village de Sigoyer", who: "Aups, Wikimedia Commons, CC BY-SA 3.0" },
    { what: "Refuge de Vallonpierre, massif des Écrins", who: "Pline, Wikimedia Commons, CC BY-SA 4.0" },
    { what: "Lac du Lauzon & Le Sirac (Valgaudemar)", who: "dyonis (CC BY 2.0) & Fr.Latreille (CC BY-SA 3.0), Wikimedia Commons" },
    { what: "Molines-en-Champsaur, pastoralisme & gentiane des Alpes", who: "Fr.Latreille (CC BY-SA 3.0), Royonx (CC0) & Meneerke bloem (CC BY-SA 4.0), Wikimedia Commons" },
    { what: "Les Écouges & Parc naturel régional du Vercors", who: "Jean-Paul Corlin, Elgaard & Sebleouf, Wikimedia Commons, CC BY / CC BY-SA 4.0" },
    { what: "Marseille : MuCEM, Vieux-Port & Château d’If", who: "Fred Romero (CC BY 2.0), Tobi 87 (CC BY-SA 3.0) & Acediscovery (CC BY 4.0), Wikimedia Commons" },
    { what: "Paris : Musée du Louvre, Musée d’Orsay & Palais du Luxembourg (Sénat)", who: "Benh LIEU SONG, Wikimedia Commons, CC BY 2.5 / CC BY-SA 3.0" },
    { what: "Plage sauvage atlantique au coucher du soleil", who: "VIGNA christian, Wikimedia Commons, CC BY-SA 4.0" },
    { what: "Skimboard sur le rivage à l’heure dorée", who: "Wikimedia Commons (CC BY-SA)" },
    { what: "Aigrette garzette (oiseau du littoral)", who: "Wikimedia Commons — Featured Picture (CC BY-SA)" },
    { what: "Phare du Grouin du Cou (côte vendéenne)", who: "Wikimedia Commons (CC BY-SA)" },
    { what: "Marais salants au coucher du soleil", who: "Nils dessale, Wikimedia Commons, CC BY-SA 4.0" },
    { what: "Paludier récoltant le sel", who: "Wikimedia Commons (CC BY-SA)" },
    { what: "Abbaye royale de Lieu-Dieu à Jard-sur-Mer", who: "Wikimedia Commons (CC BY-SA)" },
    { what: "Port ostréicole de la Guittière & plage de Jard-sur-Mer", who: "Pierre André Leclercq, Wikimedia Commons, CC BY-SA 4.0" },
    { what: "Silhouettes d’enfants face à l’océan (clôture)", who: "Sahid Martin Robles Bello, Wikimedia Commons, CC BY-SA 3.0" }
  ];

  const fig = (url, alt, by, cls = "") =>
    `<img${cls ? ` class="${cls}"` : ""} src="${url}" alt="${alt}" loading="lazy"><span class="credit">${by ? "Photo : " + by : ""}</span>`;

  const fact = (l1, v1, l2, v2) =>
    `<div class="modal-fact"><div><span>${l1}</span><strong>${v1}</strong></div><div><span>${l2}</span><strong>${v2}</strong></div></div>`;

  /* ---------- 4. Fenêtres surgissantes ---------- */
  const MODALS = {
    "refuges-archives": {
      kicker: "Mémoire des classes découverte · Du plus récent au plus ancien",
      title: "Nos voyages d’hier",
      html: `
        <p>Depuis plus de vingt ans, l’école primaire publique de Sigoyer cultive la tradition des voyages scolaires et classes découverte — en refuge, en gîte ou dans les grandes villes — pour apprendre autrement et grandir ensemble.</p>

        <section class="trip-entry">
          <span class="trip-date">Massif des Écrins · Champoléon (1 810 m)</span>
          <h4>Séjours en refuge — Le Pré de la Chaumette</h4>
          <p>Tous les deux à trois ans, les élèves vivent la montagne en refuge agréé par l’Éducation nationale : sac à dos, vie en dortoir, entraide sur les sentiers d’altitude et veillées sous les étoiles. Ces séjours forgent l’autonomie et la curiosité qui animent aujourd’hui le départ vers l’Atlantique.</p>
          ${fig(PHOTOS.archiveRefuge, "Le refuge du Pré de la Chaumette dans les alpages du massif des Écrins", "Refuge du Pré de la Chaumette — Champoléon")}
          <div class="modal-duo">
            <figure>${fig(PHOTOS.refugeMassif, "Alpages fleuris et sommets enneigés autour du refuge", "Séjour montagne")}</figure>
            <figure>${fig(PHOTOS.refugeCascade, "Cascade et pont de neige en montagne", "Séjour montagne")}</figure>
          </div>
        </section>

        <section class="trip-entry">
          <span class="trip-date">Massif des Écrins · Valgaudemar (date à préciser)</span>
          <h4>Voyage scolaire au refuge de Vallonpierre</h4>
          <p>Au cœur du parc national des Écrins, sous la face nord du Sirac, les élèves ont découvert la haute montagne et la vie collective en refuge au bord du lac de Vallonpierre. Une immersion alpine marquante au plus près des sommets et des lacs d’altitude.</p>
          <div class="modal-trio">
            <figure>${fig(PHOTOS.vallonpierre, "Le refuge de Vallonpierre au pied du Sirac", "Pline, Wikimedia Commons")}</figure>
            <figure>${fig(PHOTOS.vallonpierreLac, "Lac d’altitude dans la vallée du Valgaudemar", "dyonis, Wikimedia Commons")}</figure>
            <figure>${fig(PHOTOS.vallonpierreSirac, "Le massif du Sirac dans les Écrins", "Fr.Latreille, Wikimedia Commons")}</figure>
          </div>
        </section>

        <section class="trip-entry">
          <span class="trip-date">Champsaur · Séjour en autonomie</span>
          <h4>Gîte de Molines-en-Champsaur — Autonomie, botanique &amp; pastoralisme</h4>
          <p>Un séjour entièrement vécu en autonomie : avec leurs enseignants, les enfants ont appris à prévoir les menus, gérer le budget et confectionner eux-mêmes les repas. Ce quotidien responsabilisant s’est enrichi de sorties botaniques avec un guide et de rencontres autour du pastoralisme avec un berger.</p>
          <div class="modal-trio">
            <figure>${fig(PHOTOS.molinesVillage, "Le village de Molines-en-Champsaur au cœur de la vallée", "Fr.Latreille, Wikimedia Commons")}</figure>
            <figure>${fig(PHOTOS.molinesPastoralisme, "Troupeau de brebis en alpage dans les Alpes", "Royonx, Wikimedia Commons")}</figure>
            <figure>${fig(PHOTOS.molinesBotanique, "Gentiane des Alpes — découverte de la flore montagnarde", "Meneerke bloem, Wikimedia Commons")}</figure>
          </div>
        </section>

        <section class="trip-entry">
          <span class="trip-date">Juin 2019 · Massif du Vercors</span>
          <h4>Gîte des Écouges — Milieu montagnard &amp; écosystèmes</h4>
          <p>Installés au gîte des Écouges dans le massif du Vercors, les élèves ont exploré les forêts, falaises et milieux naturels de moyenne montagne. Un séjour dédié à l’observation de terrain, à la biodiversité et à la compréhension des écosystèmes locaux.</p>
          <div class="modal-trio">
            <figure>${fig(PHOTOS.ecougesRoute, "Les falaises et gorges des Écouges dans le Vercors", "Jean-Paul Corlin, Wikimedia Commons")}</figure>
            <figure>${fig(PHOTOS.ecougesPanorama, "Panorama du Parc naturel régional du Vercors", "Elgaard, Wikimedia Commons")}</figure>
            <figure>${fig(PHOTOS.ecougesForet, "Forêts et reliefs du massif du Vercors", "Sebleouf, Wikimedia Commons")}</figure>
          </div>
        </section>

        <section class="trip-entry">
          <span class="trip-date">Mars 2015 · Bouches-du-Rhône</span>
          <h4>Marseille — Vieux-Port, MuCEM &amp; Château d’If</h4>
          <p>Accompagnés d’une architecte du patrimoine, les élèves ont visité le MuCEM et le Vieux-Port pour comprendre l’histoire maritime de Marseille et le dialogue entre bâtiments historiques et architectures contemporaines. La traversée en bateau vers le château d’If a complété cette découverte méditerranéenne.</p>
          <div class="modal-trio">
            <figure>${fig(PHOTOS.marseilleMucem, "Le MuCEM et le fort Saint-Jean à Marseille", "Fred Romero, Wikimedia Commons")}</figure>
            <figure>${fig(PHOTOS.marseillePort, "Le Vieux-Port de Marseille dominé par Notre-Dame de la Garde", "Tobi 87, Wikimedia Commons")}</figure>
            <figure>${fig(PHOTOS.marseilleIf, "Le château d’If au large de la rade de Marseille", "Acediscovery, Wikimedia Commons")}</figure>
          </div>
        </section>

        <section class="trip-entry">
          <span class="trip-date">2012 · Six jours avec les élèves de CM</span>
          <h4>Voyage scolaire à Paris — Patrimoine, musées &amp; institutions</h4>
          <p>Six journées intenses pour découvrir la capitale : balades dans le vieux Paris et visite de grands musées comme le Louvre et le musée d’Orsay. Le séjour a aussi permis d’approcher concrètement les institutions publiques et régaliennes de la République, notamment le Sénat au palais du Luxembourg.</p>
          <div class="modal-trio">
            <figure>${fig(PHOTOS.parisLouvre, "La cour Napoléon et la pyramide du Louvre à Paris", "Benh LIEU SONG, Wikimedia Commons")}</figure>
            <figure>${fig(PHOTOS.parisOrsay, "Le musée d’Orsay sur les quais de la Seine", "Benh LIEU SONG, Wikimedia Commons")}</figure>
            <figure>${fig(PHOTOS.parisSenat, "Le palais du Luxembourg, siège du Sénat", "Benh LIEU SONG, Wikimedia Commons")}</figure>
          </div>
        </section>

        <p class="modal-note">Illustrations libres de droits temporaires pour les voyages antérieurs — elles seront complétées au fil des archives familiales et scolaires.</p>`
    },
    "ecole-sigoyer": {
      kicker: "L’école primaire publique de Sigoyer · 1 000 m · Labellisée E3D",
      title: "Une école de village au pied de Céüse",
      html: `
        <div class="annotated-photo">
          <img src="${PHOTOS.ecolePaysage}" alt="Vue d’ensemble du village de Sigoyer au pied de Céüse enneigée, avec une flèche indiquant l’école primaire" loading="lazy">
          <svg class="photo-arrow-svg" viewBox="0 0 1000 750" aria-hidden="true">
            <defs>
              <filter id="sh" x="-25%" y="-25%" width="150%" height="150%">
                <feDropShadow dx="0" dy="1" stdDeviation="2.2" flood-color="#0C1820" flood-opacity="0.72"/>
              </filter>
            </defs>
            <g filter="url(#sh)">
              <text x="774" y="388" text-anchor="middle" fill="#FFFFFF" font-family="'Source Serif 4', Georgia, serif" font-style="italic" font-size="21" font-weight="400" letter-spacing="0.3">L’école de Sigoyer</text>
              <line x1="690" y1="398" x2="858" y2="398" stroke="#FFFFFF" stroke-opacity="0.82" stroke-width="1"/>
              <path d="M 762 404 Q 742 478 717 550" fill="none" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round"/>
              <path d="M 712 541 L 716 553 L 725 545" fill="none" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
              <circle cx="714" cy="566" r="8" fill="#FFFFFF" fill-opacity="0.22" stroke="#FFFFFF" stroke-width="1"/>
              <circle cx="714" cy="566" r="3.2" fill="#FFFFFF"/>
            </g>
          </svg>
        </div>
        <span class="credit">Photo : Sigoyer au pied de Céüse enneigée — l’école primaire se situe juste à droite du clocher</span>
        <p>Installée à 1 000 mètres d’altitude dans les Hautes-Alpes, l’école primaire publique de Sigoyer fait de la petite taille du village une force pédagogique : classes multi-niveaux de la maternelle au CM2, tutorat entre grands et petits et apprentissages concrets au contact du réel.</p>
        <div class="school-highlights">
          <p><strong>École labellisée E3D</strong> (<em>École en Démarche globale de Développement Durable</em>) : ce label officiel de l’Éducation nationale reconnaît l’engagement concret de l’école pour l’environnement, la biodiversité, le tri et l’éducation à la citoyenneté écologique au quotidien.</p>
          <p><strong>Ouverture culturelle (cinéma &amp; théâtre) :</strong> du fait de l’isolement géographique du village, l’école — avec l’aide de la commune de Sigoyer — consacre un budget dédié à la culture grâce à des sorties <strong>cinéma</strong> et <strong>théâtre</strong>, organisées <strong>en alternance une année sur deux</strong>, afin d’ouvrir les enfants à d’autres sensibilités.</p>
        </div>
        <div class="modal-duo">
          <figure>${fig(PHOTOS.ecoleCour, "La cour de récréation de l’école de Sigoyer face aux sommets enneigés", "Cour de l’école")}</figure>
          <figure>${fig(PHOTOS.ecoleFacade, "Façade colorée de l’école primaire de Sigoyer", "Façade de l’école")}</figure>
        </div>
        <div class="modal-duo">
          <figure>${fig(PHOTOS.cantineSigoyer, "La cantine scolaire et le clocher de Sigoyer", "Cantine & clocher")}</figure>
          <figure>${fig(PHOTOS.ceuseSigoyer, "Le village de Sigoyer au pied de la falaise de Céüse", "Sigoyer & Céüse")}</figure>
        </div>
        <div class="modal-pano">
          ${fig(PHOTOS.ceuseLever, "La montagne de Céüse embrasée par le lever du soleil au-dessus des toits de Sigoyer", "Lever de soleil sur Céüse")}
        </div>`
    },
    "nature-momes": {
      kicker: "Plus de 20 ans d’engagement · Nature & territoire",
      title: "Activités nature, Planète Mômes et la commune",
      html: `
        <div class="modal-pano">
          ${fig(PHOTOS.vueManu, "Panorama sur la Petite Céüse et la montagne de Céüse au-dessus de Sigoyer", "Sigoyer — Petite Céüse & Céüse")}
        </div>
        <p>Depuis <strong>plus de vingt ans</strong>, l’association de parents d’élèves <strong>Planète Mômes</strong> est toujours présente grâce à l’énergie de parents impliqués qui organisent ventes, événements et temps conviviaux toute l’année.</p>
        <p>Avec le soutien fidèle de la <strong>commune de Sigoyer</strong>, les élèves apprennent concrètement au contact de leur territoire : <strong>randonnées à la Petite Céüse</strong>, <strong>grimpe aux blocs de Céüse</strong>, <strong>ateliers flore et découverte de la nature</strong>, ainsi que des <strong>visites découvertes auprès des acteurs locaux</strong> (fermes, chèvrerie et producteurs du village).</p>
        <div class="modal-duo">
          <figure>${fig(PHOTOS.vueCeuse, "Panorama sur les sommets des Hautes-Alpes vu depuis Céüse", "Sigoyer / Céüse")}</figure>
          <figure>${fig(PHOTOS.chevresCeuse, "Les chèvres au pied de la falaise de Céüse à Sigoyer", "Chèvres sous Céüse — Sigoyer")}</figure>
        </div>
        <div class="modal-duo">
          <figure>${fig(PHOTOS.ceuseRando, "Randonnée vers la Petite Céüse au-dessus de Sigoyer (Hautes-Alpes)", "La Petite Céüse — Camptocamp (CC BY-SA)")}</figure>
          <figure>${fig(PHOTOS.ceuseEscalade, "Escalade sur bloc naturel dans les Hautes-Alpes", "Bloc naturel en Hautes-Alpes — Camptocamp (CC BY-SA)")}</figure>
        </div>
        <div class="modal-duo">
          <figure>${fig(PHOTOS.floreAlpes, "Gentianes printanières des pelouses alpines (Hautes-Alpes)", "Flore alpine — Camptocamp (CC BY-SA)")}</figure>
          <figure>${fig(PHOTOS.acteursChevres, "Troupeau de brebis et pastoralisme dans les Hautes-Alpes (Col du Noyer)", "Pastoralisme Hautes-Alpes — Wikimedia Commons")}</figure>
        </div>
        ${fig(PHOTOS.ceusePanorama, "Vue panoramique de la falaise de Céüse et des Alpes", "Sigoyer / Céüse")}`
    },

    /* Chapitre 2 — Mosaïque & 4 thèmes */
    "photo-coast": {
      kicker: "Littoral atlantique",
      title: "Une côte entre dunes, forêt et océan",
      html: `
        ${fig(PHOTOS.coast, "Côte atlantique au coucher du soleil", "VIGNA christian, Wikimedia Commons, CC BY-SA 4.0")}
        <p>Un contraste saisissant avec les Hautes-Alpes : marées, faune littorale, dunes et forêt de pins maritimes bordent le séjour à Jard-sur-Mer.</p>`
    },
    "photo-skimboard": {
      kicker: "Bonus glisse sur la plage",
      title: "Initiation au skimboard sur le rivage",
      html: `
        ${fig(PHOTOS.skimboard, "Skimboard sur le rivage à l’heure dorée", "Wikimedia Commons, CC BY-SA")}
        <p>Si la collecte nous permet de réunir assez de fonds, les élèves découvriront le <strong>skimboard</strong> et les activités de glisse sur le sable humide, encadrés par des moniteurs diplômés : équilibre, élan, rires et confiance face aux vagues.</p>`
    },
    "photo-oiseaux": {
      kicker: "Faune du littoral · Observation",
      title: "Les oiseaux des marais et de l’estran",
      html: `
        ${fig(PHOTOS.oiseaux, "Aigrette garzette dans les zones humides littorales", "Wikimedia Commons, CC BY-SA")}
        <p>Entre les marais, l’estuaire du Payré et les plages, la côte vendéenne abrite aigrettes, échasses et oiseaux marins que les élèves apprendront à reconnaître et respecter.</p>`
    },
    "photo-phare": {
      kicker: "Repères maritimes · Vendée",
      title: "Le phare du Grouin du Cou",
      html: `
        ${fig(PHOTOS.phare, "Phare du Grouin du Cou sur la côte vendéenne", "Wikimedia Commons, CC BY-SA")}
        <p>À deux pas de Jard-sur-Mer, face au pertuis Breton, les phares racontent l’histoire des marins, des courants et de la navigation sur l’Atlantique.</p>`
    },
    "photo-marais": {
      kicker: "Patrimoine maritime · Vendée",
      title: "Les marais salants au couchant",
      html: `
        ${fig(PHOTOS.marais, "Marais salants atlantiques au soleil couchant", "Nils dessale, Wikimedia Commons, CC BY-SA 4.0")}
        <p>Des bassins géométriques où l’eau de mer s’évapore doucement au rythme du vent et du soleil — un paysage fascinant à observer de près.</p>`
    },
    "photo-paludier": {
      kicker: "Savoir-faire traditionnel",
      title: "La récolte du sel avec les paludiers",
      html: `
        ${fig(PHOTOS.paludier, "Paludier récoltant le sel dans les marais salants", "Wikimedia Commons, CC BY-SA")}
        <p>Rencontre avec les gestes ancestraux des paludiers : comprendre comment l’océan, l’argile et le soleil donnent naissance au gros sel et à la fleur de sel.</p>`
    },
    "photo-sentier": {
      kicker: "Jard-sur-Mer · Nature",
      title: "Le sentier littoral forestier",
      html: `
        ${fig(PHOTOS.sentier, "Sentier littoral forestier à Jard-sur-Mer")}
        <p>Chênes verts et pins maritimes longent la côte jusqu’aux plages de Jard-sur-Mer, à quelques minutes à pied du centre La Porte Océane.</p>`
    },
    "photo-estran": {
      kicker: "Jard-sur-Mer · Sciences",
      title: "Observation de l’estran à marée basse",
      html: `
        ${fig(PHOTOS.estran, "L’estran à marée basse")}
        <p>Un laboratoire naturel à ciel ouvert pour observer crabes, coquillages, algues et comprendre le rythme spectaculaire des marées.</p>`
    },
    "photo-abbaye": {
      kicker: "Jard-sur-Mer · Histoire & patrimoine",
      title: "L’abbaye royale de Lieu-Dieu",
      html: `
        ${fig(PHOTOS.abbaye, "Abbaye royale Notre-Dame de Lieu-Dieu à Jard-sur-Mer", "Wikimedia Commons, CC BY-SA")}
        <p>Fondée au XII<sup>e</sup> siècle par Richard Cœur de Lion au cœur de la commune de Jard-sur-Mer, l’abbaye de Lieu-Dieu plonge les élèves dans l’histoire médiévale de la Vendée.</p>`
    },
    "pedagogie": {
      kicker: "Objectifs pédagogiques",
      title: "Apprendre au bord de la mer",
      html: `
        ${fig(PHOTOS.estran, "L’estran à marée basse")}
        <p>Adossé aux programmes de l’Éducation nationale, le séjour alterne sorties de terrain et temps de classe :</p>
        <ul>
          <li><strong>Sciences et environnement :</strong> phénomène des marées, étude de l’estran, biodiversité littorale et protection de la côte.</li>
          <li><strong>Géographie :</strong> découverte d’un territoire maritime en contraste avec les Hautes-Alpes.</li>
          <li><strong>Français :</strong> tenue quotidienne d’un carnet de bord.</li>
        </ul>`
    },
    "metiers": {
      kicker: "Ouverture sur le monde",
      title: "Découverte des métiers de la mer",
      html: `
        ${fig(PHOTOS.guittiere, "Le port ostréicole de la Guittière en Vendée", "Pierre André Leclercq, Wikimedia Commons, CC BY-SA 4.0")}
        <p>Les élèves iront à la rencontre des acteurs du littoral vendéen :</p>
        <ul>
          <li>visite du port de Jard-sur-Mer et découverte des activités maritimes ;</li>
          <li>approche de l’ostréiculture, de la pêche et des marais salants ;</li>
          <li>sensibilisation au rôle des sauveteurs en mer et à la sécurité sur la plage.</li>
        </ul>`
    },
    "organisation": {
      kicker: "Organisation & mutualisation",
      title: "Centre La Porte Océane et école partenaire",
      html: `
        ${fig(PHOTOS.plageJard, "La plage de Jard-sur-Mer", "Pierre André Leclercq, Wikimedia Commons, CC BY-SA 4.0")}
        <p>Hébergement en pension complète au centre agréé Éducation nationale <strong>La Porte Océane</strong> (Jard-sur-Mer), à deux cents mètres de l’océan.</p>
        <ul>
          <li><strong>Dates :</strong> du 1<sup>er</sup> au 12 juin 2027 (10 jours sur place).</li>
          <li><strong>École de Sigoyer :</strong> 34 élèves du CP au CM2.</li>
          <li><strong>École partenaire :</strong> l’école de <strong>Lus-la-Croix-Haute</strong> (+15 élèves) est associée au séjour pour partager la vie collective et optimiser le transport.</li>
        </ul>`
    },
    "trajet": {
      kicker: "Logistique · 100 % autocar",
      title: "Un trajet direct en autocar, de Sigoyer à la Vendée",
      html: `
        ${fig(PHOTOS.carteAutocar, "Carte illustrée du trajet en autocar de Sigoyer à Jard-sur-Mer")}
        <p>L’aller-retour ainsi que les navettes sur place (estran, marais salants, plages) s’effectuent intégralement en <strong>autocar grand tourisme</strong> (4 080 € dans le budget global), mutualisé avec l’école de Lus-la-Croix-Haute.</p>`
    },

    /* Chapitre 3 — Reçu fiscal */
    "recu-fiscal": {
      kicker: "Défiscalisation officielle · Dossier n° 24947",
      title: "Comment obtenir votre reçu fiscal (Cerfa)",
      html: `
        ${fact("Entreprises (art. 238 bis CGI)", "− 60 % d’impôt", "Particuliers (art. 200 CGI)", "− 66 % d’impôt")}
        <p><strong>La Trousse à Projets</strong> est la plateforme officielle de financement participatif de l’Éducation nationale. La procédure se fait en quatre étapes :</p>
        <ul>
          <li><strong>1.</strong> Créez un compte donateur (particulier ou entreprise avec raison sociale et SIRET) sur la page du dossier n° 24947.</li>
          <li><strong>2.</strong> Effectuez votre don sécurisé : une attestation est immédiatement disponible.</li>
          <li><strong>3.</strong> Votre reçu fiscal officiel (Cerfa) est édité automatiquement dès la validation de la collecte.</li>
          <li><strong>4.</strong> Intégrez-le à votre déclaration ou à votre comptabilité (plafond 20 000 € ou 0,5 % du CA HT pour les entreprises ; 20 % du revenu imposable pour les particuliers).</li>
        </ul>
        <div class="modal-actions">
          <a href="${DONATE_URL}" target="_blank" rel="noopener" class="btn btn-primary">Donner sur le dossier n° 24947 ↗</a>
          <a href="${FAQ_URL}" target="_blank" rel="noopener" class="link">FAQ officielle La Trousse à Projets ↗</a>
        </div>`
    },

    /* Chapitre 4 — Toutes les actions réelles de la frise */
    "act-crepes": {
      kicker: "Action réalisée · 3 octobre 2026",
      title: "Vente de crêpes — Voitures anciennes au Pass’Montagne",
      html: `
        ${fact("Argent récolté", "+ 488,50 €", "Partenaire accueillant", "Café / Resto Le Pass’Montagne")}
        <div class="modal-pano">
          ${fig(PHOTOS.crepesBanderole, "Banderole peinte par les enfants : Une crêpe = Un pas vers l’océan", "Stand de crêpes au Pass’Montagne")}
        </div>
        <p>Le <strong>3 octobre 2026</strong> à Sigoyer, les parents et élèves ont tenu un stand de crêpes lors de la démonstration de voitures anciennes au <strong>Pass’Montagne</strong>, permettant de récolter précisément <strong>488,50 €</strong>.</p>
        <p class="modal-note">Un très grand merci au café/restaurant Le Pass’Montagne pour son accueil généreux !</p>`
    },
    "act-vanille": {
      kicker: "Action réalisée · Automne 2026",
      title: "Vente solidaire de vanille de La Réunion",
      html: `
        ${fact("Argent récolté", "+ 575 €", "Bénéficiaire", "Projet Océan 2027")}
        <p>Une vente solidaire de gousses de <strong>vanille de La Réunion</strong> menée auprès des familles et des habitants du village a remporté un beau succès, ajoutant <strong>575 €</strong> à la cagnotte.</p>`
    },
    "act-popcorn": {
      kicker: "Action réalisée · Automne 2026",
      title: "Vente de pop-corn — Soirées Cinévadrouille",
      html: `
        ${fact("Argent récolté", "+ 107 €", "Équipe mobilisée", "L’enseignante et des élèves de CM")}
        <p>Pour l’ensemble des soirées cinéma avec <strong>Cinévadrouille</strong> à Sigoyer, l’enseignante accompagnée d’élèves de CM a tenu le stand de pop-corn, permettant de récolter <strong>107 €</strong> au total.</p>`
    },
    "act-noel": {
      kicker: "Action réalisée · Dimanche 22 novembre 2026",
      title: "Marché de Noël de Sigoyer — Objets créés par les enfants",
      html: `
        ${fact("Argent récolté", "+ 217 €", "Lieu", "Salle des Deux Céüze · Sigoyer")}
        <div class="modal-duo">
          <figure>${fig(PHOTOS.noelKeychains, "Porte-clés marins fabriqués par les élèves (poulpes, requin, tortues, dauphin, poisson)", "Créations des élèves de Sigoyer")}</figure>
          <figure>${fig(PHOTOS.noelTree, "Sapin blanc décoré des suspensions en bois peintes par les enfants pour le marché de Noël", "Stand du marché de Noël de Sigoyer")}</figure>
        </div>
        <p>Les élèves ont vendu au <strong>marché de Noël de Sigoyer</strong> les objets qu’ils avaient fabriqués en classe (porte-clés sur le thème de l’océan et décorations de Noël), permettant de récolter <strong>217 €</strong> pour la cagnotte du voyage.</p>
        <p class="modal-note">Un très grand merci pour tout : merci aux organisateurs, aux bénévoles, aux familles et à toutes les personnes passées soutenir les enfants !</p>
        <div class="modal-poster">
          ${fig(PHOTOS.afficheNoel, "Affiche du Marché de Noël de Sigoyer — Salle des Deux Céüze", "Affiche du marché de Noël")}
        </div>`
    },
    "act-croissants": {
      kicker: "Action réalisée · Nov.–déc. 2026",
      title: "Vente & livraison de croissants — Boulangerie de La Freissinouse",
      html: `
        ${fig(PHOTOS.croissantsBasket, "Croissants dorés et feuilletés de boulangerie artisanale dans un panier en osier", "Illustration libre de droits")}
        ${fact("Argent récolté (ensemble des jours)", "+ 214 €", "Partenaire", "Boulangerie de La Freissinouse")}
        <p>Sur l’ensemble des livraisons, l’opération croissants a permis de récolter <strong>214 €</strong> — merci chaleureusement à tous les gourmands du village !</p>
        <p>Au vu du succès, de l’engouement des enfants pour effectuer les livraisons à pied ou à vélo le samedi matin, et du retour très positif des habitants du village quant à cette belle occasion de participer à la cagnotte du projet tout en profitant dès 9 h le samedi matin de bons croissants tout frais, cette opération « vente de croissants » sera très certainement renouvelée en 2027. <strong>Dates à définir courant janvier 2027.</strong></p>
        <ul>
          <li><strong>Secteurs livrés à domicile (~9 h / 9 h 30) :</strong> Le Villars, le Village, Saint-Laurent, les autres quartiers du village ainsi que le col des Guérins en fonction des commandes <em>(et retrait possible à 9 h devant la mairie)</em>.</li>
          <li><strong>Partenaire :</strong> croissants frais de la <strong>boulangerie de La Freissinouse</strong>.</li>
        </ul>
        ${fig(PHOTOS.croissantsTable, "Deux croissants frais au beurre sur une table de petit-déjeuner avec un café", "Illustration libre de droits")}`
    },
    "action-bloc": {
      kicker: "Action réalisée · Vendredi 4 décembre 2026",
      title: "Contest de Noël à Bloc Session Gap — Crêpes, falafels & tourtons",
      theme: "modal--bloc",
      html: `
        <svg class="bloc-watermark" viewBox="0 0 740 1180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <!-- Facettes architecturales du mur de bloc en dévers -->
          <polygon points="0,50 220,185 130,505 0,590" fill="#163C6B" fill-opacity="0.06" stroke="#163C6B" stroke-opacity="0.16" stroke-width="1.5"/>
          <polygon points="0,590 130,505 220,775 80,1045 0,1095" fill="#163C6B" fill-opacity="0.075" stroke="#163C6B" stroke-opacity="0.17" stroke-width="1.5"/>
          <polygon points="220,185 285,305 130,505" fill="#163C6B" fill-opacity="0.035" stroke="#163C6B" stroke-opacity="0.12" stroke-width="1.2"/>
          <polygon points="740,40 520,180 610,495 740,580" fill="#163C6B" fill-opacity="0.06" stroke="#163C6B" stroke-opacity="0.16" stroke-width="1.5"/>
          <polygon points="740,580 610,495 520,775 660,1045 740,1095" fill="#163C6B" fill-opacity="0.075" stroke="#163C6B" stroke-opacity="0.17" stroke-width="1.5"/>
          <polygon points="520,180 455,305 610,495" fill="#163C6B" fill-opacity="0.035" stroke="#163C6B" stroke-opacity="0.12" stroke-width="1.2"/>

          <!-- Prises saisies par les 2 grimpeurs (gauche) -->
          <path d="M132,332 C142,324 156,327 157,336 C158,344 145,349 135,345 C128,342 127,336 132,332 Z" fill="#142C42" fill-opacity="0.22"/>
          <path d="M120,446 C131,440 143,445 142,453 C141,460 128,463 120,458 C115,455 115,449 120,446 Z" fill="#142C42" fill-opacity="0.22"/>
          <path d="M150,554 C162,548 175,554 174,563 C173,571 159,573 150,567 C144,563 144,557 150,554 Z" fill="#142C42" fill-opacity="0.22"/>
          <path d="M168,696 C181,690 194,697 192,706 C190,713 176,715 167,709 C162,705 162,699 168,696 Z" fill="#142C42" fill-opacity="0.2"/>

          <!-- Prises saisies par la grimpeuse (droite) -->
          <path d="M582,318 C593,311 607,315 606,324 C605,332 591,336 581,331 C575,328 575,322 582,318 Z" fill="#142C42" fill-opacity="0.22"/>
          <path d="M586,432 C598,426 610,431 609,439 C608,446 595,449 586,444 C581,441 581,435 586,432 Z" fill="#142C42" fill-opacity="0.22"/>
          <path d="M558,546 C570,540 583,546 582,555 C581,563 567,565 558,559 C552,555 552,549 558,546 Z" fill="#142C42" fill-opacity="0.22"/>
          <path d="M538,686 C551,680 564,687 562,696 C560,703 546,705 537,699 C532,695 532,689 538,686 Z" fill="#142C42" fill-opacity="0.2"/>

          <!-- GRIMPEUR GAUCHE (100 % original) : traction en dévers fort, corps cambré, genou haut & pied en pointe, sac à magnésie -->
          <path fill="#142C42" fill-opacity="0.18" d="
            M139,336
            C143,332 149,335 148,342
            C147,352 142,366 135,382
            C128,399 121,416 115,432
            C118,434 123,438 126,445
            C130,446 134,448 134,452
            C134,457 126,460 119,459
            C110,458 102,456 96,458
            C99,468 104,480 109,492
            C113,502 117,510 120,516
            C130,509 141,507 148,512
            C156,518 158,530 157,544
            C157,550 158,555 162,558
            C166,561 164,568 156,568
            C148,568 142,562 141,554
            C139,545 141,534 139,527
            C134,527 125,535 117,545
            C121,558 130,578 141,600
            C153,623 166,650 175,674
            C178,682 182,691 187,696
            C192,700 189,708 180,708
            C171,708 164,701 160,690
            C152,668 138,638 124,612
            C111,588 99,567 90,554
            C79,548 70,538 66,527
            C60,528 54,524 55,517
            C56,512 60,509 64,509
            C58,494 52,477 48,461
            C44,447 45,436 51,428
            C41,423 35,413 38,402
            C41,391 52,386 63,389
            C73,392 79,402 77,412
            C84,413 92,414 99,412
            C107,395 116,374 125,356
            C130,346 134,339 139,336 Z
          "/>

          <!-- GRIMPEUSE DROITE (100 % originale) : suspension dynamique en dévers, queue de cheval, pied haut sur prise, jambe arrière en tension -->
          <path fill="#142C42" fill-opacity="0.18" d="
            M595,321
            C591,317 585,320 586,327
            C587,338 593,353 600,370
            C607,388 614,405 620,421
            C616,423 611,427 608,434
            C603,435 599,437 599,441
            C599,446 607,449 615,448
            C624,447 632,445 638,448
            C635,458 629,471 624,484
            C620,494 616,502 613,509
            C603,502 592,500 585,505
            C577,511 575,523 576,537
            C576,543 574,548 570,551
            C566,554 568,561 576,561
            C584,561 590,555 591,547
            C593,538 591,527 593,520
            C599,520 608,528 616,539
            C612,553 602,573 590,595
            C577,618 564,644 555,668
            C552,676 548,684 543,689
            C538,693 541,701 550,701
            C559,701 566,694 570,683
            C579,661 593,632 608,606
            C621,582 633,561 642,548
            C653,542 661,532 665,521
            C671,522 676,518 675,511
            C674,506 670,503 666,503
            C672,488 678,471 682,455
            C686,441 685,429 679,421
            C687,420 697,424 704,434
            C707,438 702,442 697,438
            C692,433 686,430 680,430
            C689,424 694,414 691,403
            C688,392 677,387 666,390
            C657,393 651,403 653,413
            C646,414 639,414 632,411
            C624,394 615,373 606,354
            C601,343 599,326 595,321 Z
          "/>
        </svg>
        <div class="bloc-inner">
          ${fact("Argent récolté", "+ 293 €", "Lieu & date", "Bloc Session Gap · 4 déc. 2026")}
          <div class="bloc-banderole" role="note" aria-label="De l’énergie pour les bras, avec de bons produits locaux">
            <svg viewBox="0 0 760 118" xmlns="http://www.w3.org/2000/svg">
              <polygon points="6,30 64,30 64,104 6,104 24,67" fill="#0F2D4A" stroke="#10202C" stroke-width="2.4"/>
              <polygon points="754,30 696,30 696,104 754,104 736,67" fill="#0F2D4A" stroke="#10202C" stroke-width="2.4"/>
              <polygon points="48,88 64,104 64,88" fill="#081829"/>
              <polygon points="712,88 696,104 696,88" fill="#081829"/>
              <path d="M48,14 Q380,2 712,14 L712,88 Q380,76 48,88 Z" fill="#174475" stroke="#10202C" stroke-width="2.6"/>
              <path d="M55,20 Q380,9 705,20 L705,82 Q380,71 55,82 Z" fill="none" stroke="#F4B86A" stroke-width="1.5"/>
              <text x="380" y="45" text-anchor="middle" font-family="'Source Serif 4', Georgia, serif" font-size="29" font-weight="700" fill="#FFF7E8">De l’énergie pour les bras,</text>
              <text x="380" y="74" text-anchor="middle" font-family="'Source Serif 4', Georgia, serif" font-size="29" font-weight="700" fill="#FFE0A6">avec de bons produits locaux</text>
            </svg>
          </div>
          <div class="modal-poster">
            ${fig(PHOTOS.afficheBloc, "Affiche du Contest de Noël à Bloc Session Gap — Vente de crêpes, tourtons et falafels sans gluten au profit de la classe océan de Sigoyer", "Affiche Contest de Noël — Bloc Session Gap")}
          </div>
          <div class="bloc-lead">
            <p>À l’occasion du <strong>Contest de Noël à Bloc Session Gap</strong>, notre stand de <strong>produits locaux</strong> (crêpes, falafels sans gluten et tourtons) a permis de récolter <strong>293 €</strong> au profit de la classe océan de nos petits Sigoyards.</p>
            <p class="bloc-cheer">Un grand merci à Bloc Session Gap et à tous les grimpeurs et grimpeuses&nbsp;!</p>
          </div>
          <ul>
            <li><strong>Au menu :</strong> crêpes sucrées (<strong>2 €</strong>), sachets de tourtons du Champsaur (<strong>5 €</strong>) et assiettes de 5 falafels <strong>sans gluten</strong> + sauce (<strong>5 €</strong>).</li>
            <li><strong>Date :</strong> vendredi <strong>4 décembre 2026</strong>.</li>
            <li><strong>Adresse :</strong> Bloc Session Gap — <strong>24 route des Fauvins, 05000 Gap</strong> (zone Tokoro).</li>
            <li><strong>Coordonnées GPS :</strong> <code>44.563583° N, 6.101057° E</code> (44° 33′ 48.9″ N · 6° 06′ 03.8″ E).</li>
            <li><strong>Objectif :</strong> 100 % des bénéfices reversés au Projet Océan 2027.</li>
          </ul>
          <a class="bloc-fb-card" href="https://www.facebook.com/bs9gap/?locale=fr_FR" target="_blank" rel="noopener noreferrer">
            <span class="bloc-fb-ico" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.1H7.7v3h2.5V21h3.3z"/></svg>
            </span>
            <span class="bloc-fb-txt">
              <span class="bloc-fb-kicker">Actu &amp; ambiance de la salle</span>
              <strong>Suivre le Contest de Noël sur Bloc Session Gap</strong>
            </span>
            <span class="bloc-fb-pill">Facebook ↗</span>
          </a>
          <div class="modal-map">
            <iframe title="Plan d’accès Bloc Session Gap — 24 route des Fauvins, 05000 Gap" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=Bloc+Session+Gap,+24+route+des+Fauvins,+05000+Gap&amp;t=&amp;z=15&amp;ie=UTF8&amp;iwloc=&amp;output=embed"></iframe>
            <div class="modal-map-bar">
              <span>24 route des Fauvins, 05000 Gap · GPS 44.563583, 6.101057</span>
              <span class="modal-map-links">
                <a href="https://www.google.com/maps/search/?api=1&amp;query=44.563583,6.101057" target="_blank" rel="noopener noreferrer">Google Maps ↗</a>
                <a href="https://www.openstreetmap.org/?mlat=44.563583&amp;mlon=6.101057#map=16/44.563583/6.101057" target="_blank" rel="noopener noreferrer">OpenStreetMap ↗</a>
              </span>
            </div>
          </div>
        </div>`
    },
    "act-sapins": {
      kicker: "À compter de début décembre 2026",
      title: "Vente de sapins de Noël en pré-réservation",
      html: `
        ${fact("Ouverture", "Début décembre 2026", "Retrait", "À Sigoyer")}
        <p>Commandez votre <strong>sapin de Noël en pré-réservation</strong> au profit du Projet Océan 2027. Toute la marge finance directement le séjour des 34 élèves.</p>
        <div class="modal-actions">
          <a href="#contact" class="btn btn-primary" data-close-jump>Nous écrire pour pré-réserver</a>
        </div>`
    },
    "action-trousse": {
      kicker: "En cours · Clôture le 10 janvier 2027",
      title: "Collecte de mécénat — La Trousse à Projets n° 24947",
      html: `
        ${fact("Déjà réunis (toutes sources)", "12 038 € / 30 140 €", "Déduction fiscale", "− 60 % / − 66 %")}
        <p>La collecte défiscalisée en ligne reste ouverte jusqu’au <strong>10 janvier 2027</strong> pour les particuliers, artisans et entreprises.</p>
        <div class="modal-actions">
          <a href="${DONATE_URL}" target="_blank" rel="noopener" class="btn btn-primary">Donner sur le dossier n° 24947 ↗</a>
        </div>`
    },
    "act-tombola": {
      kicker: "15 décembre 2026 · Grande tombola solidaire",
      title: "Grande tombola solidaire — Association des agricultrices",
      html: `
        ${fact("Argent récolté", "+ 1 623 €", "Lots à gagner", "3 paniers de produits locaux")}
        <div class="modal-poster">
          ${fig(PHOTOS.afficheTombola, "Affiche de la Grande Tombola Solidaire organisée par l’association des agricultrices", "Affiche officielle de la tombola")}
        </div>
        <p><strong>Un franc succès : 1 623 € récoltés !</strong> Un très grand merci à toutes les personnes qui ont participé et qui auront peut-être la chance de déguster les fabuleux paniers locaux offerts.</p>
        <p>Organisée par l’<strong>association des agricultrices</strong> avec la participation, pour les <strong>trois paniers</strong>, des <strong>productrices et producteurs locaux</strong>, cette tombola reverse <strong>100 % des recettes à la classe océanique de l’école</strong>.</p>
        <p><strong>Composition des paniers :</strong> légumes, fromages, charcuterie, confitures, pâtes, farine, vin, huiles essentielles, viande d’agneau, cours équestre — le tout offert par les productrices et producteurs locaux.</p>
        <div class="modal-actions">
          <a href="#contact" class="btn btn-primary" data-close-jump>Nous écrire</a>
        </div>`
    },
    "act-mandjap": {
      kicker: "Samedi 6 février 2027 · En soirée à Sigoyer",
      title: "Reformation de Mandjap — Concert unique",
      html: `
        ${fact("Date & heure", "Sam. 6 févr. 2027 · en soirée", "Billetterie", "Précommande ou sur place")}
        <p>Le groupe de musique <strong>Mandjap</strong> se reforme spécialement pour un <strong>concert unique à Sigoyer le samedi 6 février 2027 en soirée</strong>. L’intégralité des recettes sera reversée au séjour des élèves, avec buvette et restauration assurées sur place.</p>
        <p>Les billets pourront être pris <strong>en précommande ou directement sur place le jour du concert</strong>.</p>
        <p class="modal-note">Les modalités pratiques et l’affiche officielle seront ajoutées ici très prochainement.</p>
        <div class="modal-actions">
          <a href="#contact" class="btn btn-primary" data-close-jump>Nous contacter pour la soirée</a>
        </div>`
    },
    "act-loto": {
      kicker: "Dimanche 7 février 2027 · Salle des fêtes de Sigoyer",
      title: "Loto solidaire au projet — Comité des fêtes de Sigoyer",
      html: `
        ${fact("Date & lieu", "Dim. 7 févr. 2027 · Salle des fêtes", "Organisateur", "Comité des fêtes de Sigoyer")}
        <p>Dès le lendemain du concert de Mandjap, le <strong>Comité des fêtes de Sigoyer</strong> organise un <strong>loto solidaire au projet</strong> à la salle des fêtes de Sigoyer, dont les bénéfices seront reversés au <strong>Projet Océan 2027</strong>.</p>
        <p class="modal-note">L’affiche officielle et les horaires seront ajoutés ici très prochainement.</p>`
    },
    "action-depart": {
      kicker: "Du 1er au 12 juin 2027",
      title: "Départ pour Jard-sur-Mer",
      html: `
        ${fact("CP au CM2 (34 élèves)", "10 jours · Jard-sur-Mer", "École partenaire", "Lus-la-Croix-Haute (+ 15 élèves)")}
        <p>Dix jours à l’océan Atlantique au centre agréé <strong>La Porte Océane</strong>, en association avec l’école de <strong>Lus-la-Croix-Haute</strong>.</p>`
    },
    "credits": {
      kicker: "Mentions",
      title: "Crédits photographiques",
      html: `
        <ul class="credits-list">
          ${CREDITS.map((c) => `<li><strong>${c.what}</strong>${c.who}</li>`).join("")}
        </ul>
        <p class="credit">Les photographies sous licence Creative Commons sont reproduites sans autre modification que le recadrage. Licences : <a class="link" href="https://creativecommons.org/licenses/by-sa/3.0/deed.fr" target="_blank" rel="noopener">CC BY-SA 3.0</a> · <a class="link" href="https://creativecommons.org/licenses/by-sa/4.0/deed.fr" target="_blank" rel="noopener">CC BY-SA 4.0</a> · <a class="link" href="https://unsplash.com/license" target="_blank" rel="noopener">Unsplash License</a>.</p>`
    },
    "mentions-legales": {
      kicker: "Informations réglementaires",
      title: "Mentions légales",
      html: `
        <p><strong>Éditeur du site :</strong> Projet pédagogique « Sigoyer 2027 — Projet Océan », porté par les parents d’élèves et l’association <strong>Planète Mômes</strong>, en lien avec l’École primaire publique de Sigoyer, Le Village, 05130 Sigoyer (Hautes-Alpes).</p>
        <p><strong>Contact :</strong> <a class="link" href="mailto:contact@ocean2027.fr">contact@ocean2027.fr</a></p>
        <p><strong>Hébergement :</strong> GitHub, Inc. (GitHub Pages), 88 Colin P Kelly Jr St, San Francisco, CA 94107, États-Unis. Nom de domaine enregistré auprès d’OVHcloud, 2 rue Kellermann, 59100 Roubaix, France.</p>
        <p><strong>Données personnelles, cookies &amp; mesure d’audience :</strong> Ce site ne dépose aucun cookie publicitaire ni traceur individuel, et ne stocke aucune donnée personnelle. Une mesure d’audience strictement anonyme et sans cookies (Umami, conforme aux recommandations CNIL) est utilisée uniquement pour connaître la fréquentation globale du site. Les messages envoyés via le formulaire de contact sont transmis directement à <a class="link" href="mailto:contact@ocean2027.fr">contact@ocean2027.fr</a> uniquement pour vous répondre.</p>
        <p><strong>Collecte de dons :</strong> Les dons défiscalisés sont encaissés et gérés exclusivement par le GIP public <strong>La Trousse à Projets</strong> (dossier n° 24947), qui délivre les reçus fiscaux officiels.</p>`
    }
  };

  /* Synchronisation initiale & lecture live de collecte.json */
  renderCollecte(DEFAULT_COLLECTE);
  fetch(`collecte.json?v=${Date.now()}`, { cache: "no-store" })
    .then((r) => (r.ok ? r.json() : null))
    .then((d) => { if (d && d.trousseAProjets) renderCollecte(d); })
    .catch(() => {});

  /* ---------- 5. Gestion accessible des fenêtres ---------- */
  const backdrop = document.getElementById("modal-backdrop");
  const dialog = backdrop ? backdrop.querySelector(".modal") : null;
  const mKicker = document.getElementById("modal-kicker");
  const mTitle = document.getElementById("modal-title");
  const mBody = document.getElementById("modal-body");
  const mClose = document.getElementById("modal-close");
  let lastTrigger = null;

  const FOCUSABLE = 'a[href], button:not([disabled]), input, textarea, select, [tabindex]:not([tabindex="-1"])';

  function openModal(key, trigger) {
    const data = MODALS[key];
    if (!data || !backdrop) return;
    lastTrigger = trigger || document.activeElement;
    if (dialog) dialog.className = data.theme ? "modal " + data.theme : "modal";
    mKicker.textContent = data.kicker;
    mTitle.textContent = data.title;
    mBody.innerHTML = data.html;
    backdrop.hidden = false;
    backdrop.classList.add("open");
    document.body.classList.add("is-locked");
    dialog.scrollTop = 0;
    mClose.focus();
  }

  function closeModal() {
    if (!backdrop || !backdrop.classList.contains("open")) return;
    backdrop.classList.remove("open");
    backdrop.hidden = true;
    document.body.classList.remove("is-locked");
    if (lastTrigger && typeof lastTrigger.focus === "function") lastTrigger.focus();
  }

  document.addEventListener("click", (e) => {
    const shareTrigger = e.target.closest("[data-share]");
    if (shareTrigger) {
      e.preventDefault();
      handleShare(shareTrigger);
      return;
    }
    const copyBtn = e.target.closest("[data-copy-url]");
    if (copyBtn) {
      const url = getShareUrl();
      const fb = document.getElementById("share-feedback");
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(() => {
          if (fb) fb.textContent = "✓ Lien copié dans le presse-papiers !";
        }).catch(() => {
          if (fb) fb.textContent = "Sélectionnez le lien ci-dessus pour le copier.";
        });
      } else {
        const inp = document.getElementById("share-url-input");
        if (inp) { inp.select(); document.execCommand("copy"); }
        if (fb) fb.textContent = "✓ Lien copié !";
      }
      return;
    }
    const jump = e.target.closest("[data-close-jump]");
    if (jump) { closeModal(); return; }
    const trigger = e.target.closest("[data-modal]");
    if (trigger) { e.preventDefault(); openModal(trigger.getAttribute("data-modal"), trigger); }
  });

  function getShareUrl() {
    if (window.location.protocol === "http:" || window.location.protocol === "https:") {
      return window.location.origin + window.location.pathname;
    }
    return window.location.href;
  }

  function handleShare(trigger) {
    const url = getShareUrl();
    const title = "Sigoyer 2027 — Projet Océan";
    const text = "Soutenez la Classe Océan des 34 élèves de l’école publique de Sigoyer (Hautes-Alpes) — juin 2027 à Jard-sur-Mer :";
    if (navigator.share) {
      navigator.share({ title, text, url }).catch(() => {});
      return;
    }
    const waUrl = `https://wa.me/?text=${encodeURIComponent(text + " " + url)}`;
    const mailUrl = `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(text + "\n\n" + url)}`;
    MODALS["partager"] = {
      kicker: "Relayer le projet autour de vous",
      title: "Partager le lien du site",
      html: `
        <p>Partagez facilement le site du <strong>Projet Océan 2027</strong> auprès de vos proches, collègues, réseaux ou entreprises locales :</p>
        <div class="share-box">
          <div class="share-url-row">
            <input type="text" id="share-url-input" class="share-url-input" value="${url}" readonly aria-label="Adresse du site">
            <button type="button" class="btn btn-primary" data-copy-url>Copier le lien</button>
          </div>
          <p id="share-feedback" class="share-feedback" aria-live="polite"></p>
          <div class="share-channels">
            <a href="${waUrl}" target="_blank" rel="noopener" class="btn btn-outline">Partager sur WhatsApp ↗</a>
            <a href="${mailUrl}" class="btn btn-outline">Envoyer par e-mail ↗</a>
          </div>
        </div>`
    };
    openModal("partager", trigger);
  }

  if (mClose) mClose.addEventListener("click", closeModal);
  if (backdrop) backdrop.addEventListener("click", (e) => { if (e.target === backdrop) closeModal(); });

  document.addEventListener("keydown", (e) => {
    if (!backdrop || !backdrop.classList.contains("open")) return;
    if (e.key === "Escape") { closeModal(); return; }
    if (e.key === "Tab") {
      const items = Array.from(dialog.querySelectorAll(FOCUSABLE));
      if (!items.length) return;
      const first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* ---------- 6. Menu mobile ---------- */
  const navMenu = document.getElementById("nav-menu");
  if (navMenu) {
    navMenu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => navMenu.removeAttribute("open")));
    document.addEventListener("click", (e) => { if (navMenu.open && !navMenu.contains(e.target)) navMenu.removeAttribute("open"); });
  }

  /* ---------- 7. Formulaire de contact (envoi direct Web3Forms + anti-spam invisible) ---------- */
  const form = document.getElementById("contact-form");
  if (form) {
    const WEB3FORMS_KEY = "ece7b17f-8377-4167-a56c-29e2d437c535";
    const formLoadedAt = Date.now();
    let lastSentAt = 0;
    let fbHideTimer = null;
    let fbClearTimer = null;

    function showFeedback(kind, html, autoHideMs) {
      const fb = document.getElementById("form-feedback");
      if (!fb) return;
      clearTimeout(fbHideTimer);
      clearTimeout(fbClearTimer);
      fb.className = "form-feedback" + (kind ? " is-" + kind : "");
      fb.innerHTML = html;
      if (autoHideMs) {
        fbHideTimer = setTimeout(() => {
          fb.classList.add("is-fading");
          fbClearTimer = setTimeout(() => {
            fb.className = "form-feedback";
            fb.innerHTML = "";
          }, 650);
        }, autoHideMs);
      }
    }

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const nameEl = document.getElementById("f-name");
      const emailEl = document.getElementById("f-email");
      const subjectEl = document.getElementById("f-subject");
      const msgEl = document.getElementById("f-msg");
      const honeyEl = document.getElementById("f-honey");
      const btn = document.getElementById("f-submit");

      if (honeyEl && honeyEl.value) return;
      if (Date.now() - formLoadedAt < 3000) return;
      if (lastSentAt && Date.now() - lastSentAt < 30000) {
        showFeedback("error", "Votre message vient d’être envoyé. Merci de patienter quelques secondes avant d’en envoyer un autre.");
        return;
      }

      const name = nameEl.value.trim();
      const email = emailEl.value.trim();
      const subject = subjectEl.value.trim() || "Projet Océan 2027";
      const msg = msgEl.value.trim();

      if (!name) {
        showFeedback("error", "Merci d’indiquer votre nom ou votre entreprise.");
        nameEl.focus();
        return;
      }
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showFeedback("error", "Merci d’indiquer une adresse e-mail valide pour recevoir notre réponse.");
        emailEl.focus();
        return;
      }
      if (!msg) {
        showFeedback("error", "Merci de saisir votre message.");
        msgEl.focus();
        return;
      }

      if (btn) {
        btn.disabled = true;
        btn.textContent = "Envoi en cours…";
      }
      showFeedback("", "");

      try {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
          },
          body: JSON.stringify({
            access_key: WEB3FORMS_KEY,
            from_name: "Site ocean2027.fr",
            subject: `[ocean2027.fr] ${subject}`,
            name: name,
            email: email,
            replyto: email,
            message: msg,
            botcheck: ""
          })
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data.success) throw new Error(data.message || "HTTP " + res.status);
        lastSentAt = Date.now();
        form.reset();
        showFeedback(
          "success",
          "<strong>Votre message a bien été envoyé.</strong>" +
          "Merci pour l’intérêt que vous portez à ce projet. Nous vous faisons un retour le plus rapidement possible, et très certainement sous 48 h." +
          "<span class=\"fb-sign\">Bien cordialement, L’école de Sigoyer et les parents</span>",
          8000
        );
      } catch (err) {
        showFeedback(
          "error",
          `L’envoi direct a rencontré un souci momentané. Vous pouvez nous écrire directement à <a class="link" href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>.`
        );
      } finally {
        if (btn) {
          btn.disabled = false;
          btn.textContent = "Envoyer le message";
        }
      }
    });
  }
  /* ---------- 8. Protection simple des photos (clic droit & glisser-déposer) ---------- */
  document.addEventListener("contextmenu", (e) => {
    if (e.target && e.target.tagName === "IMG") e.preventDefault();
  });
  document.addEventListener("dragstart", (e) => {
    if (e.target && e.target.tagName === "IMG") e.preventDefault();
  });
})();
