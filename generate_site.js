/**
 * Generate Immigration NZ static clone pages (Node.js)
 */
const fs = require("fs");
const path = require("path");

const ROOT = __dirname;
const CDN = "https://www.immigration.govt.nz";
const esc = (s) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const LOGO_DESKTOP = fs.readFileSync(path.join(ROOT, "assets/logo-desktop.svg"), "utf8");
const LOGO_MOBILE = fs.readFileSync(path.join(ROOT, "assets/logo-mobile.svg"), "utf8");

const NAV = [
  {
    label: "Visit",
    alt: "Toro",
    href: "/visit/",
    summary:
      "Learn what you need to do to visit New Zealand. Find out whether you need a visa or a New Zealand Electronic Travel Authority (NZeTA), and what you must do before travelling here, and on arrival.",
    children: [
      ["/visit/what-you-need-to-visit-new-zealand/", "What you need to visit New Zealand", "Check if you need a visa or a New Zealand Electronic Travel Authority (NZeTA) to visit New Zealand. Find out what the rules are for Australian citizens and permanent residents."],
      ["/visit/checking-or-changing-the-conditions-of-your-visitor-visa-or-nzeta/", "Checking or changing the conditions of your visitor visa or NZeTA", "Find out how to check the conditions of your visitor visa and if you can work remotely on a visitor visa."],
      ["/visit/visiting-on-business/", "Visiting on business", "Learn about coming to New Zealand on business or applying for an Asia-Pacific Economic Cooperation (APEC) Business Travel Card."],
      ["/visit/transiting-through-new-zealand/", "Transiting through New Zealand", "Find out if you need a transit visa or a New Zealand Electronic Travel Authority (NZeTA) if you are transiting through Auckland International Airport."],
      ["/visit/crew-travelling-to-new-zealand/", "Crew travelling to New Zealand", "Learn about visa requirements for crew of passenger airlines, cruise ships, cargo ships, fishing vessels, and private yachts and planes."],
    ],
  },
  {
    label: "Study",
    alt: "Ako",
    href: "/study/",
    summary: "Find study visas to study in Aotearoa New Zealand. Education providers – learn about getting approval to be an approved education provider.",
    children: [
      ["/study/study-visas/", "Study visas", "Find visas to study in New Zealand."],
      ["/study/once-you-have-a-student-visa/", "Once you have a student visa", "Information for current student visa holders."],
      ["/study/after-you-finish-your-study/", "After you finish your study", "Options after completing your study."],
      ["/study/for-education-providers/", "For education providers", "Approval and compliance for education providers."],
    ],
  },
  {
    label: "Work",
    alt: "Mahi",
    href: "/work/",
    summary: "Find visas and information about working in Aotearoa New Zealand. Employers – learn about hiring people from overseas and getting accredited.",
    children: [
      ["/work/visas-for-working-in-new-zealand/", "Visas for working in New Zealand", "Explore work visa options."],
      ["/work/working-holiday-visas/", "Working holiday visas", "Working holiday schemes by country."],
      ["/work/finding-work-in-new-zealand/", "Finding work in New Zealand", "Tips and resources for finding a job."],
      ["/work/requirements-for-work-visas/", "Requirements for work visas", "Health, character and other requirements."],
      ["/work/for-employers/", "For employers", "Hiring migrant workers and accreditation."],
      ["/work/worker-rights/", "Worker rights", "Know your rights as a migrant worker."],
      ["/work/visas-for-investing-and-doing-business-in-new-zealand/", "Visas for investing and doing business in New Zealand", "Investor and business visas."],
      ["/work/protecting-yourself-from-immigration-scams/", "Protecting yourself from immigration scams", "How to spot and avoid scams."],
    ],
  },
  {
    label: "Live",
    alt: "Ora",
    href: "/live/",
    summary: "Find visas to live in Aotearoa New Zealand. Get information about living here permanently and what life in Aotearoa is like.",
    children: [
      ["/live/moving-to-new-zealand/", "Moving to New Zealand", "Planning your move to New Zealand."],
      ["/live/resident-visas-to-live-in-new-zealand/", "Resident visas to live in New Zealand", "Residence pathways and visas."],
      ["/live/refugees-and-asylum-seeker-information/", "Refugees and asylum seeker information", "Information for refugees and asylum seekers."],
      ["/live/setting-up-your-life-in-new-zealand/", "Setting up your life in New Zealand", "Housing, banking, healthcare and more."],
      ["/live/staying-safe-and-knowing-your-rights/", "Staying safe and knowing your rights", "Safety and rights information."],
      ["/live/where-to-apply-for-new-zealand-citizenship-and-a-passport/", "Where to apply for New Zealand citizenship and a passport", "Citizenship and passport applications."],
    ],
  },
  {
    label: "About us",
    alt: "",
    href: "/about-us/",
    summary: "News, how we work, research, policy and information about this website.",
    children: [
      ["/about-us/news-centre/", "News centre", "Latest announcements and media releases."],
      ["/about-us/how-we-work/", "How we work", "How Immigration New Zealand operates."],
      ["/about-us/our-strategies-and-programmes/", "Our strategies and programmes", "Strategies and programmes."],
      ["/about-us/working-with-international-organisations/", "International cooperation", "Working with international organisations."],
      ["/about-us/information-for-industry-embassies-and-consulates/", "Information for industry, embassies and consulates", "Industry and diplomatic information."],
      ["/about-us/research-and-statistics/", "Research and statistics", "Data and research publications."],
      ["/about-us/about-this-site/", "About this site", "Accessibility, privacy, copyright and terms."],
      ["/about-us/glossary/", "Glossary", "Immigration terms explained."],
      ["/about-us/immigration-policy-and-law/", "Immigration policy and law", "Policy and legal information."],
    ],
  },
];

const VISAS = [
  ["/visas/visitor-visa/", "Visitor Visa", "People travelling on a passport from some countries must apply for a Visitor Visa to visit New Zealand. You can stay for up to either 6 months or 9 months. You cannot work, but you can study for up to…"],
  ["/visas/new-zealand-electronic-travel-authority-nzeta/", "New Zealand Electronic Travel Authority (NZeTA)", "Some people can use an NZeTA to travel to New Zealand without applying for a visa first. This depends on your passport, how you are travelling and if you are visiting or only transiting."],
  ["/visas/business-visitor-visa/", "Business Visitor Visa", "Apply for this visa if you want to visit New Zealand for business reasons. You must have enough money to live on while you are here or have the financial support of your employer."],
  ["/visas/transit-visa/", "Transit Visa", "If you are passing through Auckland International Airport you must have a Transit Visa unless you already have a valid visa, are from a visa waiver country or transit visa waiver country, or are trave…"],
];

const ANNOUNCEMENTS = [
  ["/about-us/news-centre/new-travel-document-support-for-former-refugees-arriving-in-new-zealand/", "21 Jul 2026", "New travel document support for former refugees arriving in New Zealand", "From July 2026, eligible refugees arriving in New Zealand through the Refugee Quota Programme will be supported to apply for a secure and internationally recognised refugee travel document, helping to…", ["Announcement", "Settling in NZ"]],
  ["/about-us/news-centre/improvements-to-the-pathway-student-visa/", "20 Jul 2026", "Improvements to the Pathway Student Visa to better support international students", "The Government has made changes to the Pathway Student Visa (PSV). This gives international students more flexibility in their study plans.", ["Announcement", "Visa holders and applicants"]],
  ["/about-us/news-centre/employer-sentenced-after-demanding-tens-of-thousands-of-dollars-from-migrant-worker/", "7 Jul 2026", "Employer sentenced after demanding tens of thousands of dollars from migrant worker", "A Palmerston North company director who demanded tens of thousands of dollars from a migrant worker while employing her has today been sentenced following a successful Immigration New Zealand (INZ) in…", ["Media release", "Compliance"]],
];

const EXTRA_PAGES = [
  ["/about-us/about-this-site/accessibility/", "Accessibility", "Information about accessibility on this website."],
  ["/about-us/about-this-site/privacy-statement/", "Privacy", "Our privacy statement."],
  ["/about-us/about-this-site/using-our-website-and-online-tools/terms-of-use-of-our-online-systems/", "Terms of use", "Terms of use of our online systems."],
  ["/about-us/about-this-site/copyright/", "Copyright", "Crown copyright information."],
  ["/about-us/news-centre/middle-east-advice-for-temporary-visa-holders-in-new-zealand-affected-by-travel-disruptions/", "Middle East: advice for temporary visa holders", "Advice for temporary visa holders in New Zealand affected by travel disruptions."],
  ["/process-to-apply/applying-for-a-visa/applying-online/planned-upgrades/", "Planned upgrades 2026", "Information about planned upgrades to online systems in 2026."],
  ["/search/", "Search", "Search Immigration New Zealand."],
];

function depthPrefix(urlPath) {
  const parts = urlPath.replace(/^\/|\/$/g, "").split("/").filter(Boolean);
  return parts.length ? "../".repeat(parts.length) : "";
}

function shell(title, urlPath, mainHtml) {
  const prefix = depthPrefix(urlPath);
  const home = prefix ? `${prefix}index.html` : "index.html";
  const mega = NAV.map((item) => {
    const kids = item.children
      .map(
        ([h, t, s]) =>
          `<li><a href="${prefix}${h.replace(/^\//, "")}">${esc(t)}</a><p>${esc(s)}</p></li>`
      )
      .join("");
    const alt = item.alt
      ? `<span class="navigation navigation--alt">${esc(item.alt)}</span>`
      : "";
    return `
        <li class="nav__item mega" data-mega>
          <button type="button" class="nav__button" aria-expanded="false">
            <span class="navigation navigation--primary">${esc(item.label)}</span>
            ${alt}
            <span class="navigation__chevron" aria-hidden="true">
              <svg viewBox="0 0 12 9" width="12" height="9"><path d="M9.004 5.228 6.008 8.5 3.004 5.22A412.023 412.023 0 0 1 0 1.92c0-.01.289-.333.642-.719L1.284.5l2.358 2.575a255.804 255.804 0 0 0 2.374 2.576c.01 0 1.072-1.153 2.363-2.562L10.724.527l.638.696c.35.384.638.705.638.715 0 .01-1.348 1.49-2.996 3.29Z"/></svg>
            </span>
          </button>
          <div class="mega-panel" hidden>
            <div class="mega-panel__inner container">
              <a class="mega-panel__title" href="${prefix}${item.href.replace(/^\//, "")}">
                <span class="navigation navigation--primary">${esc(item.label)}</span>
                ${alt}
              </a>
              <p class="mega-panel__summary">${esc(item.summary)}</p>
              <ul class="mega-panel__list">${kids}</ul>
            </div>
          </div>
        </li>`;
  }).join("");

  const footerVisas = [
    ["/visit/", "Visit"],
    ["/work/", "Work"],
    ["/study/", "Study"],
    ["/live/", "Live"],
    ["/visas/visitor-visa/", "All visas"],
  ]
    .map(([h, t]) => `<li class="footer__item"><a class="link" href="${prefix}${h.replace(/^\//, "")}">${esc(t)}</a></li>`)
    .join("");

  const footerPopular = [
    ["/contact-us/", "Contact us"],
    ["/live/resident-visas-to-live-in-new-zealand/", "Residence"],
    ["/process-to-apply/#waiting", "Checking your application"],
    ["/process-to-apply/#applying", "Applying for a visa"],
    ["/process-to-apply/#applying", "Documents and proof"],
  ]
    .map(([h, t]) => `<li class="footer__item"><a class="link" href="${prefix}${h.replace(/^\//, "")}">${esc(t)}</a></li>`)
    .join("");

  const footerLegal = [
    ["/about-us/glossary/", "Glossary"],
    ["/about-us/about-this-site/accessibility/", "Accessibility"],
    ["/about-us/about-this-site/privacy-statement/", "Privacy"],
    ["/about-us/about-this-site/using-our-website-and-online-tools/terms-of-use-of-our-online-systems/", "Terms of use"],
    ["/about-us/about-this-site/copyright/", "Copyright"],
  ]
    .map(([h, t]) => `<li class="footer__item"><a class="link" href="${prefix}${h.replace(/^\//, "")}">${esc(t)}</a></li>`)
    .join("");

  const visaOpts = VISAS.map(
    ([h, t]) => `<option value="${prefix}${h.replace(/^\//, "")}">${esc(t)}</option>`
  ).join("");

  return `<!DOCTYPE html>
<html lang="en-NZ">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${esc(title)} :: Immigration New Zealand</title>
  <link rel="stylesheet" href="${prefix}css/app.css">
  <link rel="stylesheet" href="${prefix}css/clone.css">
</head>
<body>
  <a class="skip-link" href="#main">Skip to main content</a>

  <div class="site-banners">
    <div class="site-banner site-banner--warning" id="site-banner-16" data-id="16" role="alert">
      <div class="container site-banner__container">
        <div class="site-banner__content">
          <div class="site-banner__content-col1">
            <h3 class="site-banner__title">Travel disrupted by the Middle East situation</h3>
            <p class="site-banner__issued"><b>Issued:</b> Monday 02 Mar 2026, 07:10 pm NZDT</p>
          </div>
          <div class="site-banner__content-col2">
            <div class="site-banner__text">
              <p>We have established a priority phone line from Monday to Friday for people to contact us about this specific situation. Call 0508 558 855 (toll free from NZ landlines) or +64 9 914 4100 and press option 7.</p>
              <p><a href="${prefix}about-us/news-centre/middle-east-advice-for-temporary-visa-holders-in-new-zealand-affected-by-travel-disruptions/">Middle East: advice for temporary visa holders in New Zealand affected by travel disruptions</a></p>
            </div>
          </div>
        </div>
        <button type="button" class="site-banner__close" aria-label="Close" data-close-banner data-id="16">&times;</button>
      </div>
    </div>
    <div class="site-banner site-banner--warning" id="site-banner-17" data-id="17" role="alert">
      <div class="container site-banner__container">
        <div class="site-banner__content">
          <div class="site-banner__content-col1">
            <h3 class="site-banner__title">Planned upgrade</h3>
            <p class="site-banner__issued"><b>Issued:</b> Friday 17 Jul 2026, 08:00 am NZST</p>
          </div>
          <div class="site-banner__content-col2">
            <div class="site-banner__text">
              <p>Some applications and online forms will be unavailable from 08:00 to 20:00 on Sunday 19 July (NZST) and for 30 minutes between 06:30 and 08:30 on Tuesday 21 July (NZST).</p>
              <p><a href="${prefix}process-to-apply/applying-for-a-visa/applying-online/planned-upgrades/">Planned upgrades 2026</a></p>
            </div>
          </div>
        </div>
        <button type="button" class="site-banner__close" aria-label="Close" data-close-banner data-id="17">&times;</button>
      </div>
    </div>
  </div>

  <header class="header">
    <div class="header__container">
      <div class="header__top">
        <a href="${home}" class="header__logo" aria-label="Immigration New Zealand">
          <span class="header__logo-desktop">${LOGO_DESKTOP}</span>
          <span class="header__logo-mobile">${LOGO_MOBILE}</span>
        </a>
        <nav class="header-quicklinks" id="secondary-nav" aria-label="Header quick links">
          <ul class="header-quicklinks__items">
            <li class="header-quicklinks__item"><a class="header-quicklinks__link" href="${prefix}process-to-apply/">Process to apply</a></li>
            <li class="header-quicklinks__item"><a class="header-quicklinks__link" href="${prefix}work/for-employers/">For employers</a></li>
          </ul>
          <button type="button" class="header-quicklinks__button" data-open-login>Login</button>
        </nav>
        <div class="header__actions">
          <button type="button" class="header__actions-button header__actions-button--search" id="search-button" data-open-search aria-label="Open search">
            <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path fill="currentColor" d="M2.4 9.6a7.2 7.2 0 1 1 14.4 0 7.2 7.2 0 0 1-14.4 0ZM9.6 0a9.6 9.6 0 0 0 0 19.2 9.558 9.558 0 0 0 5.887-2.016l6.464 6.464a1.2 1.2 0 1 0 1.697-1.697l-6.464-6.464A9.558 9.558 0 0 0 19.2 9.6 9.6 9.6 0 0 0 9.6 0Z"/></svg>
          </button>
          <button type="button" class="header__actions-button header__actions-button--menu" data-open-menu aria-label="Open menu">Menu</button>
        </div>
      </div>
      <div class="header__bottom">
        <nav class="nav" id="nav" aria-label="Header navigation">
          <ul class="nav__items">${mega}</ul>
        </nav>
      </div>
    </div>
  </header>

  <div class="mobile-drawer" id="mobile-drawer" hidden>
    <button type="button" class="mobile-drawer__close" data-close-menu aria-label="Close menu">&times;</button>
    <ul>
      ${NAV.map((i) => `<li><a href="${prefix}${i.href.replace(/^\//, "")}">${esc(i.label)}</a></li>`).join("")}
      <li><a href="${prefix}process-to-apply/">Process to apply</a></li>
      <li><a href="${prefix}work/for-employers/">For employers</a></li>
    </ul>
  </div>

  <div class="modal" id="search-modal" hidden>
    <div class="modal__dialog splash-container splash--search">
      <button type="button" class="modal__close" data-close-search aria-label="Close">&times;</button>
      <h1 class="h1 splash-search__title">Search</h1>
      <form action="${prefix}search/" method="get" class="splash-form">
        <input type="search" name="keyword" id="splash-form-keyword" class="form-control splash-search__input" placeholder="Enter keywords" aria-label="Search for information in Immigration NZ">
        <button class="splash-search__button" type="submit">Search</button>
      </form>
    </div>
  </div>

  <div class="modal modal--full splash-login" id="login-modal" hidden>
    <div class="modal__dialog splash-container splash--login">
      <div class="splash-login__top">
        <a href="${home}" class="splash-login__logo" aria-label="Immigration New Zealand">
          <span class="header__logo-desktop splash-login__logo-svg">${LOGO_DESKTOP}</span>
        </a>
        <button type="button" class="modal__close" data-close-login aria-label="Close">&times;</button>
      </div>
      <section class="block logindecisiontreeblock" id="log-into-our-online-systems">
        <div class="decisiontree">
          <div class="decisiontree-header">
            <h2 class="decisiontree-title">Log into our online systems</h2>
          </div>
          <div class="decisiontree-pathway" id="login-pathway" hidden></div>
          <div class="decisiontree-main" id="login-tree-root" aria-live="polite">
            <!-- filled by site.js from login-tree.json -->
          </div>
        </div>
      </section>
      <div class="splash-login__pattern" aria-hidden="true"></div>
    </div>
  </div>

  <main id="main" class="main">${mainHtml}</main>

  <footer class="footer bg--dark-blue">
    <div class="container">
      <div class="footer__primary">
        <div class="visa-lookup column">
          <div class="visa-lookup__header">Visa lookup</div>
          <label class="sr-only" for="visa-lookup-input">Search for a visa</label>
          <select id="visa-lookup-input" class="form-control visa-lookup__select">
            <option value="">Visa lookup</option>
            ${visaOpts}
          </select>
        </div>
        <div class="footer__links column">
          <h3 class="footer__heading">Find and compare visas</h3>
          <ul class="footer__items">${footerVisas}</ul>
        </div>
        <div class="footer__links column">
          <h3 class="footer__heading">Popular information</h3>
          <ul class="footer__items">${footerPopular}</ul>
        </div>
      </div>
      <div class="footer__logos footer-bottom-pattern">
        <div class="footer__logo-column">
          <img src="https://www.mbie.govt.nz/resources/themes/mbie/dist/img/logo.svg" alt="Ministry of Business, Innovation and Employment" class="footer__mbie" width="180" height="60">
        </div>
        <div class="footer__logo-column--item">
          <div class="footer__govt-name"><strong>New Zealand Government</strong><br>Te Kāwanatanga o Aotearoa</div>
        </div>
      </div>
      <div class="footer__quick-links">
        <div class="footer__links">
          <ul class="footer__items">
            ${footerLegal}
            <li class="footer__item"><a href="#" class="link" data-cookie-prefs>Cookie preferences</a></li>
          </ul>
        </div>
        <p class="footer__copyright">Crown copyright © 2026</p>
      </div>
    </div>
  </footer>

  <div class="cookie-banner bg--darkest-blue" id="cookie-banner" hidden>
    <div class="container">
      <div class="cookie-banner__content">
        <h2 class="cookie-banner__title">Cookie Information</h2>
        <p class="cookie-banner__text">We use cookies to help our website work and to understand how people use it. You can choose which optional cookies to allow.</p>
        <div class="cookie-banner__links">
          <button type="button" class="btn cookie-banner__btn" data-accept-cookies>Accept all</button>
          <button type="button" class="btn cookie-banner__btn cookie-banner__btn--decline" data-decline-cookies>Essential only</button>
        </div>
      </div>
    </div>
  </div>

  <script>window.CLONE_PREFIX = ${JSON.stringify(prefix)};</script>
  <script src="${prefix}js/site.js"></script>
</body>
</html>`;
}

function writePage(urlPath, title, mainHtml) {
  let out;
  if (urlPath === "/") {
    out = path.join(ROOT, "index.html");
  } else {
    const rel = urlPath.replace(/^\/|\/$/g, "");
    out = path.join(ROOT, rel, "index.html");
    fs.mkdirSync(path.dirname(out), { recursive: true });
  }
  fs.writeFileSync(out, shell(title, urlPath.endsWith("/") || urlPath === "/" ? urlPath : urlPath + "/", mainHtml), "utf8");
  console.log("wrote", path.relative(ROOT, out));
}

function homepage() {
  const anns = ANNOUNCEMENTS.map(([href, date, title, summary, tags]) => {
    const tagHtml = tags.map((t) => `<li class="tile__term"><span class="tag">${esc(t)}</span></li>`).join("");
    return `<li class="news-announcements-block__list-item">
      <a href="${href.replace(/^\//, "")}" class="tile tile--news-announcements">
        <span class="tile__date">${date}</span>
        <h3 class="tile__title">${esc(title)}</h3>
        <span class="tile__summary">${esc(summary)}</span>
        <ul class="tile__terms">${tagHtml}</ul>
      </a>
    </li>`;
  }).join("");

  const topVisas = VISAS.map(
    ([h, t, s]) => `<li class="visa-tile-block__list-item">
      <a href="${h.replace(/^\//, "")}" class="tile tile--visa">
        <h3 class="tile__title">${esc(t)}</h3>
        <span class="tile__summary">${esc(s)}</span>
      </a>
    </li>`
  ).join("");

  const imgs = {
    visit: `${CDN}/assets/Images/Home/VISIT_5HAY5041Travis-HaytoTravis-HAYTO-copy__FocusFillWyIwLjAwIiwiMC4wMCIsOTkyLDY2MV0.jpg`,
    study: `${CDN}/assets/Images/Home/STUDY_Ara_Education_3H3A5156__FocusFillWyIwLjAwIiwiMC4wMCIsOTkyLDY2MV0.jpg`,
    work: `${CDN}/assets/Images/Home/WORK_NZStory_EnergyMakaraWindFarm_CSA9994_1__FocusFillWyIwLjAwIiwiMC4wMCIsOTkyLDY2MV0.jpg`,
    live: `${CDN}/assets/Images/Home/2Live160384-family-leaving-the-house-v2__FocusFillWyIwLjAwIiwiMC4wMCIsOTkyLDY2MV0.jpg`,
  };
  const cats = [
    ["/visit/", "Visit", "Find visitor visas to visit Aotearoa New Zealand on holiday, business or a working holiday.", imgs.visit],
    ["/study/", "Study", "Find study visas to study in Aotearoa New Zealand. Education providers – learn about getting approval to be an approved education provider.", imgs.study],
    ["/work/", "Work", "Find visas and information about working in Aotearoa New Zealand. Employers – learn about hiring people from overseas and getting accredited.", imgs.work],
    ["/live/", "Live", "Find visas to live in Aotearoa New Zealand. Get information about living here permanently and what life in Aotearoa is like.", imgs.live],
  ]
    .map(
      ([h, t, s, src]) => `<li class="tile-block__list-item">
      <a href="${h.replace(/^\//, "")}" class="tile">
        <div class="tile__image-wrapper">
          <img class="tile__image" src="${src}" alt="" loading="lazy">
          <span class="tile__arrow" aria-hidden="true">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 28 22"><path d="M1 10.5h25M16.476 1 26 10.524l-9.524 9.524" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>
          </span>
        </div>
        <div class="tile__content">
          <h2 class="tile__title">${esc(t)}</h2>
          <p class="tile__text">${esc(s)}</p>
        </div>
      </a>
    </li>`
    )
    .join("");

  return `
    <section class="hero hero--homepage bg--wave">
      <div class="hero__content">
        <div class="container">
          <div class="hero__text-wrapper">
            <p class="hero__eyebrow">Immigration New Zealand</p>
            <h1 class="hero__title" tabindex="-1">
              <span class="hero__title-main">Apply now to visit, study, work or live in New Zealand</span>
            </h1>
          </div>
        </div>
        <span class="hero__pattern"></span>
      </div>
    </section>

    <section class="block bg newsannouncementsblock bg--grey">
      <div class="container block__container">
        <div class="news-announcements-block">
          <div class="news-announcements-block__heading-wrapper">
            <h2 class="news-announcements-block__title">Latest announcements</h2>
            <a href="about-us/news-centre/" class="btn news-announcements-block__listing-link">All announcements</a>
          </div>
          <ul class="news-announcements-block__list">${anns}</ul>
        </div>
      </div>
    </section>

    <section class="block bg visatileblock bg--white">
      <div class="container block__container">
        <div class="visa-tile-block">
          <div class="visa-tile-block__heading-wrapper">
            <h2 class="visa-tile-block__title">Top visas</h2>
          </div>
          <ul class="visa-tile-block__list visa-tile-block__list--4">${topVisas}</ul>
        </div>
      </div>
    </section>

    <section class="block bg visa-find-block">
      <div class="container block__container">
        <h2 class="visa-find-block__title">Find a visa</h2>
        <form class="visa-find-block__form" action="visit/" method="get">
          <div class="visa-find-block__field">
            <label for="visa-intent">I would like a New Zealand visa to</label>
            <select id="visa-intent" name="intent" class="form-control">
              <option value="">select</option>
              <option value="visit">visit or extend a visit</option>
              <option value="study">study</option>
              <option value="work">work</option>
              <option value="live">live permanently</option>
            </select>
          </div>
          <button type="submit" class="btn btn--white visa-find-block__listing-link">View visa options</button>
        </form>
      </div>
    </section>

    <section class="block bg tileblock bg--white">
      <div class="container block__container">
        <ul class="tile-block__list tile-block__list--2">${cats}</ul>
      </div>
    </section>`;
}

function main() {
  writePage("/", "Immigration New Zealand", homepage());

  for (const item of NAV) {
    const prefix = depthPrefix(item.href);
    const kids = item.children
      .map(
        ([h, t, s]) => `<li class="tile-block__list-item">
          <a class="tile" href="${prefix}${h.replace(/^\//, "")}">
            <div class="tile__content">
              <h2 class="tile__title">${esc(t)}</h2>
              <p class="tile__text">${esc(s)}</p>
            </div>
          </a>
        </li>`
      )
      .join("");
    const alt = item.alt ? ` <span class="hero__alt">${esc(item.alt)}</span>` : "";
    writePage(
      item.href,
      item.label,
      `
      <section class="hero hero--section bg--wave">
        <div class="hero__content"><div class="container">
          <h1 class="hero__title">${esc(item.label)}${alt}</h1>
          <p class="hero__intro">${esc(item.summary)}</p>
        </div></div>
      </section>
      <section class="block bg--white"><div class="container">
        <p class="popular-label">Popular pages</p>
        <ul class="tile-block__list tile-block__list--2">${kids}</ul>
      </div></section>
      <section class="block bg visa-find-block"><div class="container">
        <h2 class="visa-find-block__title">Find a visa</h2>
        <a class="btn btn--white" href="${prefix}visas/visitor-visa/">View visa options</a>
      </div></section>`
    );

    for (const [href, title, summary] of item.children) {
      const p = depthPrefix(href);
      writePage(
        href,
        title,
        `
        <section class="hero hero--section bg--wave">
          <div class="hero__content"><div class="container">
            <h1 class="hero__title">${esc(title)}</h1>
            <p class="hero__intro">${esc(summary)}</p>
          </div></div>
        </section>
        <section class="block bg--white"><div class="container content-prose">
          <p>${esc(summary)}</p>
          <p>This page mirrors the Immigration New Zealand site structure and navigation.</p>
          <ul class="content-list">
            <li>Check eligibility and requirements</li>
            <li>Prepare evidence and documents</li>
            <li>Apply online where available</li>
            <li>Track your application status</li>
          </ul>
          <p><a href="${p}${item.href.replace(/^\//, "")}">Back to ${esc(item.label)}</a></p>
        </div></section>`
      );
    }
  }

  writePage(
    "/process-to-apply/",
    "Process to apply",
    `
    <section class="hero hero--section bg--wave"><div class="hero__content"><div class="container">
      <h1 class="hero__title">Process to apply</h1>
      <p class="hero__intro">Learn about the visa application process and the evidence and documents you may need to provide.</p>
    </div></div></section>
    <section class="block bg--grey"><div class="container">
      <p class="popular-label">Popular pages</p>
      <ul class="link-list">
        <li><a href="#waiting">Processing times</a></li>
        <li><a href="#once">Change personal information</a></li>
        <li><a href="#applying">How to apply for a visa online</a></li>
        <li><a href="#applying">Evidence and documents</a></li>
        <li><a href="#waiting">Check status and application timeframes</a></li>
        <li><a href="applying-for-a-visa/applying-online/planned-upgrades/">Planned upgrades 2026</a></li>
      </ul>
    </div></section>
    <section id="find" class="block bg--white"><div class="container content-prose"><h2>Find and choose a visa</h2><p>Use our find a visa tool or visa search to find and compare visas.</p></div></section>
    <section id="applying" class="block bg--white"><div class="container content-prose"><h2>Applying for a visa</h2><p>Learn about choosing a visa to apply for and how to make your application.</p></div></section>
    <section id="waiting" class="block bg--white"><div class="container content-prose"><h2>Waiting for a visa</h2><p>Find out how to check the status of your visa or NZeTA online and processing times.</p></div></section>
    <section id="declined" class="block bg--white"><div class="container content-prose"><h2>If your visa is declined</h2><p>Find out what you can do if your application is declined.</p></div></section>
    <section id="once" class="block bg--white"><div class="container content-prose"><h2>Once you have a visa</h2><p>Learn what to do if your situation changes, how to transfer a visa, and how to bring family.</p></div></section>`
  );

  for (const [href, title, summary] of VISAS) {
    writePage(
      href,
      title,
      `
      <section class="hero hero--section bg--wave"><div class="hero__content"><div class="container">
        <h1 class="hero__title">${esc(title)}</h1>
        <p class="hero__intro">${esc(summary)}</p>
      </div></div></section>
      <section class="block bg--white"><div class="container content-prose">
        <p>${esc(summary)}</p>
        <h2>How to apply</h2>
        <ol class="content-list">
          <li>Confirm you need this visa</li>
          <li>Gather required documents</li>
          <li>Apply online and pay fees</li>
          <li>Wait for a decision and track status</li>
        </ol>
        <p><a href="../../process-to-apply/">Process to apply</a></p>
      </div></section>`
    );
  }

  for (const [href, title, summary] of EXTRA_PAGES) {
    writePage(
      href,
      title,
      `
      <section class="hero hero--section bg--wave"><div class="hero__content"><div class="container">
        <h1 class="hero__title">${esc(title)}</h1>
        <p class="hero__intro">${esc(summary)}</p>
      </div></div></section>
      <section class="block bg--white"><div class="container content-prose">
        <p>${esc(summary)}</p>
        ${
          href === "/search/"
            ? `<form method="get"><input class="form-control" name="keyword" placeholder="Enter keywords" style="max-width:420px;margin:1rem 0"><button class="btn" type="submit">Search</button></form>`
            : ""
        }
      </div></section>`
    );
  }

  for (const [href, date, title, summary, tags] of ANNOUNCEMENTS) {
    const p = depthPrefix(href);
    writePage(
      href,
      title,
      `
      <section class="hero hero--section bg--wave"><div class="hero__content"><div class="container">
        <p class="hero__eyebrow">${date}</p>
        <h1 class="hero__title">${esc(title)}</h1>
      </div></div></section>
      <section class="block bg--white"><div class="container content-prose">
        <p>${esc(summary)}</p>
        <p>Topics: ${tags.map(esc).join(", ")}</p>
        <p><a href="${p}about-us/news-centre/">All announcements</a></p>
      </div></section>`
    );
  }

  const annList = ANNOUNCEMENTS.map(([h, d, t, s]) => {
    const p = depthPrefix("/about-us/news-centre/");
    return `<li class="news-announcements-block__list-item">
      <a class="tile tile--news-announcements" href="${p}${h.replace(/^\//, "")}">
        <span class="tile__date">${d}</span>
        <h3 class="tile__title">${esc(t)}</h3>
        <span class="tile__summary">${esc(s)}</span>
      </a>
    </li>`;
  }).join("");

  writePage(
    "/about-us/news-centre/",
    "News centre",
    `
    <section class="hero hero--section bg--wave"><div class="hero__content"><div class="container">
      <h1 class="hero__title">News centre</h1>
      <p class="hero__intro">Latest announcements and media releases from Immigration New Zealand.</p>
    </div></div></section>
    <section class="block bg newsannouncementsblock bg--grey"><div class="container">
      <ul class="news-announcements-block__list">${annList}</ul>
    </div></section>`
  );

  // Keep original single-file clone as comparison reference rename note
  console.log("Done generating site.");
}

main();
