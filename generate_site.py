# -*- coding: utf-8 -*-
"""Generate Immigration NZ static clone pages."""
from pathlib import Path
import html as html_lib

ROOT = Path(__file__).resolve().parent
CDN = "https://www.immigration.govt.nz"

LOGO_DESKTOP = (ROOT / "assets" / "logo-desktop.svg").read_text(encoding="utf-8")
LOGO_MOBILE = (ROOT / "assets" / "logo-mobile.svg").read_text(encoding="utf-8")

NAV = [
    {
        "label": "Visit",
        "alt": "Toro",
        "href": "/visit/",
        "summary": "Learn what you need to do to visit New Zealand. Find out whether you need a visa or a New Zealand Electronic Travel Authority (NZeTA), and what you must do before travelling here, and on arrival.",
        "children": [
            ("/visit/what-you-need-to-visit-new-zealand/", "What you need to visit New Zealand", "Check if you need a visa or a New Zealand Electronic Travel Authority (NZeTA) to visit New Zealand. Find out what the rules are for Australian citizens and permanent residents."),
            ("/visit/checking-or-changing-the-conditions-of-your-visitor-visa-or-nzeta/", "Checking or changing the conditions of your visitor visa or NZeTA", "Find out how to check the conditions of your visitor visa and if you can work remotely on a visitor visa."),
            ("/visit/visiting-on-business/", "Visiting on business", "Learn about coming to New Zealand on business or applying for an Asia-Pacific Economic Cooperation (APEC) Business Travel Card."),
            ("/visit/transiting-through-new-zealand/", "Transiting through New Zealand", "Find out if you need a transit visa or a New Zealand Electronic Travel Authority (NZeTA) if you are transiting through Auckland International Airport."),
            ("/visit/crew-travelling-to-new-zealand/", "Crew travelling to New Zealand", "Learn about visa requirements for crew of passenger airlines, cruise ships, cargo ships, fishing vessels, and private yachts and planes."),
        ],
    },
    {
        "label": "Study",
        "alt": "Ako",
        "href": "/study/",
        "summary": "Find study visas to study in Aotearoa New Zealand. Education providers – learn about getting approval to be an approved education provider.",
        "children": [
            ("/study/study-visas/", "Study visas", "Find visas to study in New Zealand."),
            ("/study/once-you-have-a-student-visa/", "Once you have a student visa", "Information for current student visa holders."),
            ("/study/after-you-finish-your-study/", "After you finish your study", "Options after completing your study."),
            ("/study/for-education-providers/", "For education providers", "Approval and compliance for education providers."),
        ],
    },
    {
        "label": "Work",
        "alt": "Mahi",
        "href": "/work/",
        "summary": "Find visas and information about working in Aotearoa New Zealand. Employers – learn about hiring people from overseas and getting accredited.",
        "children": [
            ("/work/visas-for-working-in-new-zealand/", "Visas for working in New Zealand", "Explore work visa options."),
            ("/work/working-holiday-visas/", "Working holiday visas", "Working holiday schemes by country."),
            ("/work/finding-work-in-new-zealand/", "Finding work in New Zealand", "Tips and resources for finding a job."),
            ("/work/requirements-for-work-visas/", "Requirements for work visas", "Health, character and other requirements."),
            ("/work/for-employers/", "For employers", "Hiring migrant workers and accreditation."),
            ("/work/worker-rights/", "Worker rights", "Know your rights as a migrant worker."),
            ("/work/visas-for-investing-and-doing-business-in-new-zealand/", "Visas for investing and doing business in New Zealand", "Investor and business visas."),
            ("/work/protecting-yourself-from-immigration-scams/", "Protecting yourself from immigration scams", "How to spot and avoid scams."),
        ],
    },
    {
        "label": "Live",
        "alt": "Ora",
        "href": "/live/",
        "summary": "Find visas to live in Aotearoa New Zealand. Get information about living here permanently and what life in Aotearoa is like.",
        "children": [
            ("/live/moving-to-new-zealand/", "Moving to New Zealand", "Planning your move to New Zealand."),
            ("/live/resident-visas-to-live-in-new-zealand/", "Resident visas to live in New Zealand", "Residence pathways and visas."),
            ("/live/refugees-and-asylum-seeker-information/", "Refugees and asylum seeker information", "Information for refugees and asylum seekers."),
            ("/live/setting-up-your-life-in-new-zealand/", "Setting up your life in New Zealand", "Housing, banking, healthcare and more."),
            ("/live/staying-safe-and-knowing-your-rights/", "Staying safe and knowing your rights", "Safety and rights information."),
            ("/live/where-to-apply-for-new-zealand-citizenship-and-a-passport/", "Where to apply for New Zealand citizenship and a passport", "Citizenship and passport applications."),
        ],
    },
    {
        "label": "About us",
        "alt": "",
        "href": "/about-us/",
        "summary": "News, how we work, research, policy and information about this website.",
        "children": [
            ("/about-us/news-centre/", "News centre", "Latest announcements and media releases."),
            ("/about-us/how-we-work/", "How we work", "How Immigration New Zealand operates."),
            ("/about-us/our-strategies-and-programmes/", "Our strategies and programmes", "Strategies and programmes."),
            ("/about-us/working-with-international-organisations/", "International cooperation", "Working with international organisations."),
            ("/about-us/information-for-industry-embassies-and-consulates/", "Information for industry, embassies and consulates", "Industry and diplomatic information."),
            ("/about-us/research-and-statistics/", "Research and statistics", "Data and research publications."),
            ("/about-us/about-this-site/", "About this site", "Accessibility, privacy, copyright and terms."),
            ("/about-us/glossary/", "Glossary", "Immigration terms explained."),
            ("/about-us/immigration-policy-and-law/", "Immigration policy and law", "Policy and legal information."),
        ],
    },
]

PROCESS_CHILDREN = [
    ("/process-to-apply/", "Process to apply", "Learn about the visa application process."),
    ("/process-to-apply/#find", "Find and choose a visa", "Use find a visa tools to compare options."),
    ("/process-to-apply/#applying", "Applying for a visa", "How to make your application."),
    ("/process-to-apply/#waiting", "Waiting for a visa", "Check status and timeframes."),
    ("/process-to-apply/#declined", "If your visa is declined", "What you can do if declined."),
    ("/process-to-apply/#once", "Once you have a visa", "Next steps after approval."),
]

VISAS = [
    ("/visas/visitor-visa/", "Visitor Visa", "People travelling on a passport from some countries must apply for a Visitor Visa to visit New Zealand. You can stay for up to either 6 months or 9 months. You cannot work, but you can study for up to 3 months."),
    ("/visas/new-zealand-electronic-travel-authority-nzeta/", "New Zealand Electronic Travel Authority (NZeTA)", "Some people can use an NZeTA to travel to New Zealand without applying for a visa first. This depends on your passport, how you are travelling and if you are visiting or only transiting."),
    ("/visas/business-visitor-visa/", "Business Visitor Visa", "Apply for this visa if you want to visit New Zealand for business reasons. You must have enough money to live on while you are here or have the financial support of your employer."),
    ("/visas/transit-visa/", "Transit Visa", "If you are passing through Auckland International Airport you must have a Transit Visa unless you already have a valid visa, are from a visa waiver country or transit visa waiver country, or are travelling on certain passports."),
]

ANNOUNCEMENTS = [
    ("/about-us/news-centre/improvements-to-the-pathway-student-visa/", "9 Jul 2026", "Improvements to the Pathway Student Visa to better support international students", "The Government is making new changes to the Pathway Student Visa (PSV). This will give international students more flexibility in their study plans.", ["Announcement", "Visa holders and applicants"]),
    ("/about-us/news-centre/employer-sentenced-after-demanding-tens-of-thousands-of-dollars-from-migrant-worker/", "7 Jul 2026", "Employer sentenced after demanding tens of thousands of dollars from migrant worker", "A Palmerston North company director who demanded tens of thousands of dollars from a migrant worker while employing her has today been sentenced following a successful Immigration New Zealand (INZ) investigation.", ["Media release", "Compliance"]),
    ("/about-us/news-centre/business-investor-work-visa-updates-to-unlock-wider-investment-opportunities/", "6 Jul 2026", "Business Investor Work Visa updates to unlock wider investment opportunities", "New changes to the Business Investor Work Visa will expand how and where business people can invest, making it easier to engage with New Zealand businesses.", ["Announcement", "Invest or start a business"]),
]

EXTRA_PAGES = [
    ("/about-us/about-this-site/accessibility/", "Accessibility", "Information about accessibility on this website."),
    ("/about-us/about-this-site/privacy-statement/", "Privacy", "Our privacy statement."),
    ("/about-us/about-this-site/using-our-website-and-online-tools/terms-of-use-of-our-online-systems/", "Terms of use", "Terms of use of our online systems."),
    ("/about-us/about-this-site/copyright/", "Copyright", "Crown copyright information."),
    ("/about-us/news-centre/middle-east-advice-for-temporary-visa-holders-in-new-zealand-affected-by-travel-disruptions/", "Middle East: advice for temporary visa holders", "Advice for temporary visa holders in New Zealand affected by travel disruptions."),
    ("/process-to-apply/applying-for-a-visa/applying-online/planned-upgrades/", "Planned upgrades 2026", "Information about planned upgrades to online systems in 2026."),
    ("/search/", "Search", "Search Immigration New Zealand."),
]


def depth_prefix(path: str) -> str:
    """Return relative prefix from a URL path to site root."""
    parts = [p for p in path.strip("/").split("/") if p]
    if not parts:
        return ""
    # file is at path/index.html so depth = len(parts)
    return "../" * len(parts)


def shell(title: str, path: str, main_html: str, body_class: str = "") -> str:
    prefix = depth_prefix(path)
    css = f'{prefix}css/app.css'
    override = f'{prefix}css/clone.css'
    js = f'{prefix}js/site.js'
    home = f'{prefix}index.html' if prefix else 'index.html'

    mega = []
    for item in NAV:
        kids = "".join(
            f'<li><a href="{prefix}{c[0].lstrip("/")}">{html_lib.escape(c[1])}</a>'
            f'<p>{html_lib.escape(c[2])}</p></li>'
            for c in item["children"]
        )
        alt = f'<span class="navigation navigation--alt">{html_lib.escape(item["alt"])}</span>' if item["alt"] else ""
        mega.append(f'''
        <li class="nav__item mega" data-mega>
          <button type="button" class="nav__button" aria-expanded="false">
            <span class="navigation navigation--primary">{html_lib.escape(item["label"])}</span>
            {alt}
            <span class="navigation__chevron" aria-hidden="true">
              <svg viewBox="0 0 12 9" width="12" height="9"><path d="M9.004 5.228 6.008 8.5 3.004 5.22A412.023 412.023 0 0 1 0 1.92c0-.01.289-.333.642-.719L1.284.5l2.358 2.575a255.804 255.804 0 0 0 2.374 2.576c.01 0 1.072-1.153 2.363-2.562L10.724.527l.638.696c.35.384.638.705.638.715 0 .01-1.348 1.49-2.996 3.29Z"/></svg>
            </span>
          </button>
          <div class="mega-panel" hidden>
            <div class="mega-panel__inner container">
              <a class="mega-panel__title" href="{prefix}{item["href"].lstrip("/")}">
                <span class="navigation navigation--primary">{html_lib.escape(item["label"])}</span>
                {alt}
              </a>
              <p class="mega-panel__summary">{html_lib.escape(item["summary"])}</p>
              <ul class="mega-panel__list">{kids}</ul>
            </div>
          </div>
        </li>''')

    footer_visas = "".join(
        f'<li class="footer__item"><a class="link" href="{prefix}{h.lstrip("/")}">{html_lib.escape(t)}</a></li>'
        for h, t, _ in [
            ("/visit/", "Visit"),
            ("/work/", "Work"),
            ("/study/", "Study"),
            ("/live/", "Live"),
            ("/visas/visitor-visa/", "All visas"),
        ]
    )
    footer_popular = "".join(
        f'<li class="footer__item"><a class="link" href="{prefix}{h.lstrip("/")}">{html_lib.escape(t)}</a></li>'
        for h, t in [
            ("/about-us/", "Contact us"),
            ("/live/resident-visas-to-live-in-new-zealand/", "Residence"),
            ("/process-to-apply/#waiting", "Checking your application"),
            ("/process-to-apply/#applying", "Applying for a visa"),
            ("/process-to-apply/#applying", "Documents and proof"),
        ]
    )
    footer_legal = "".join(
        f'<li class="footer__item"><a class="link" href="{prefix}{h.lstrip("/")}">{html_lib.escape(t)}</a></li>'
        for h, t in [
            ("/about-us/glossary/", "Glossary"),
            ("/about-us/about-this-site/accessibility/", "Accessibility"),
            ("/about-us/about-this-site/privacy-statement/", "Privacy"),
            ("/about-us/about-this-site/using-our-website-and-online-tools/terms-of-use-of-our-online-systems/", "Terms of use"),
            ("/about-us/about-this-site/copyright/", "Copyright"),
        ]
    )

    visa_opts = "".join(f'<option value="{prefix}{h.lstrip("/")}">{html_lib.escape(t)}</option>' for h, t, _ in VISAS)

    return f'''<!DOCTYPE html>
<html lang="en-NZ">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>{html_lib.escape(title)} :: Immigration New Zealand</title>
  <link rel="stylesheet" href="{css}">
  <link rel="stylesheet" href="{override}">
</head>
<body class="{body_class}">
  <a class="skip-link" href="#main">Skip to main content</a>

  <header class="header">
    <div class="header__container">
      <div class="header__top">
        <a href="{home}" class="header__logo" aria-label="Immigration New Zealand">
          <span class="header__logo-desktop">{LOGO_DESKTOP}</span>
          <span class="header__logo-mobile">{LOGO_MOBILE}</span>
        </a>
        <nav class="header-quicklinks" id="secondary-nav" aria-label="Header quick links">
          <ul class="header-quicklinks__items">
            <li class="header-quicklinks__item"><a class="header-quicklinks__link" href="{prefix}process-to-apply/">Process to apply</a></li>
            <li class="header-quicklinks__item"><a class="header-quicklinks__link" href="{prefix}work/for-employers/">For employers</a></li>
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
          <ul class="nav__items">
            {"".join(mega)}
          </ul>
        </nav>
      </div>
    </div>
  </header>

  <div class="mobile-drawer" id="mobile-drawer" hidden>
    <button type="button" class="mobile-drawer__close" data-close-menu aria-label="Close menu">&times;</button>
    <ul>
      {"".join(f'<li><a href="{prefix}{i["href"].lstrip("/")}">{html_lib.escape(i["label"])}</a></li>' for i in NAV)}
      <li><a href="{prefix}process-to-apply/">Process to apply</a></li>
      <li><a href="{prefix}work/for-employers/">For employers</a></li>
    </ul>
  </div>

  <div class="modal" id="search-modal" hidden>
    <div class="modal__dialog splash-container splash--search">
      <button type="button" class="modal__close" data-close-search aria-label="Close">&times;</button>
      <h1 class="h1 splash-search__title">Search</h1>
      <form action="{prefix}search/" method="get" class="splash-form">
        <input type="search" name="keyword" id="splash-form-keyword" class="form-control splash-search__input" placeholder="Enter keywords" aria-label="Search for information in Immigration NZ">
        <button class="splash-search__button" type="submit">Search</button>
      </form>
    </div>
  </div>

  <div class="modal" id="login-modal" hidden>
    <div class="modal__dialog splash-container splash--login">
      <button type="button" class="modal__close" data-close-login aria-label="Close">&times;</button>
      <h2 class="decisiontree-title">Log into our online systems</h2>
      <p>What would you like to do?</p>
      <select class="form-control" id="login-select">
        <option value="">Select</option>
        <option>Start, edit or check the status of an application</option>
        <option>Verify the details of current New Zealand visa holders</option>
      </select>
      <p class="modal-note">This clone opens RealMe / Visa verification links on the live Immigration NZ systems when available.</p>
    </div>
  </div>

  <main id="main" class="main">
    {main_html}
  </main>

  <footer class="footer bg--dark-blue">
    <div class="container">
      <div class="footer__primary">
        <div class="visa-lookup column">
          <div class="visa-lookup__header">Visa lookup</div>
          <label class="sr-only" for="visa-lookup-input">Search for a visa</label>
          <select id="visa-lookup-input" class="form-control visa-lookup__select">
            <option value="">Visa lookup</option>
            {visa_opts}
          </select>
        </div>
        <div class="footer__links column">
          <h3 class="footer__heading">Find and compare visas</h3>
          <ul class="footer__items">{footer_visas}</ul>
        </div>
        <div class="footer__links column">
          <h3 class="footer__heading">Popular information</h3>
          <ul class="footer__items">{footer_popular}</ul>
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
            {footer_legal}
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

  <script>window.CLONE_PREFIX = {prefix!r};</script>
  <script src="{js}"></script>
</body>
</html>'''


def homepage() -> str:
    anns = []
    for href, date, title, summary, tags in ANNOUNCEMENTS:
        tag_html = "".join(f'<li class="tile__term"><span class="tag">{html_lib.escape(t)}</span></li>' for t in tags)
        anns.append(f'''
          <li class="news-announcements-block__list-item">
            <a href="{href.lstrip("/")}" class="tile tile--news-announcements">
              <span class="tile__date">{date}</span>
              <h3 class="tile__title">{html_lib.escape(title)}</h3>
              <span class="tile__summary">{html_lib.escape(summary)}</span>
              <ul class="tile__terms">{tag_html}</ul>
            </a>
          </li>''')

    top_visas = "".join(
        f'''<li class="visa-tile-block__list-item">
              <a href="{h.lstrip("/")}" class="tile tile--visa">
                <h3 class="tile__title">{html_lib.escape(t)}</h3>
                <span class="tile__summary">{html_lib.escape(s)}</span>
              </a>
            </li>'''
        for h, t, s in VISAS
    )

    img = {
        "visit": f"{CDN}/assets/Images/Home/VISIT_5HAY5041Travis-HaytoTravis-HAYTO-copy__FocusFillWyIwLjAwIiwiMC4wMCIsOTkyLDY2MV0.jpg",
        "study": f"{CDN}/assets/Images/Home/STUDY_Ara_Education_3H3A5156__FocusFillWyIwLjAwIiwiMC4wMCIsOTkyLDY2MV0.jpg",
        "work": f"{CDN}/assets/Images/Home/WORK_NZStory_EnergyMakaraWindFarm_CSA9994_1__FocusFillWyIwLjAwIiwiMC4wMCIsOTkyLDY2MV0.jpg",
        "live": f"{CDN}/assets/Images/Home/2Live160384-family-leaving-the-house-v2__FocusFillWyIwLjAwIiwiMC4wMCIsOTkyLDY2MV0.jpg",
    }
    category_tiles = [
        ("/visit/", "Visit", "Find visitor visas to visit Aotearoa New Zealand on holiday, business or a working holiday.", img["visit"]),
        ("/study/", "Study", "Find study visas to study in Aotearoa New Zealand. Education providers – learn about getting approval to be an approved education provider.", img["study"]),
        ("/work/", "Work", "Find visas and information about working in Aotearoa New Zealand. Employers – learn about hiring people from overseas and getting accredited.", img["work"]),
        ("/live/", "Live", "Find visas to live in Aotearoa New Zealand. Get information about living here permanently and what life in Aotearoa is like.", img["live"]),
    ]
    cats = "".join(
        f'''<li class="tile-block__list-item">
              <a href="{h.lstrip("/")}" class="tile">
                <div class="tile__image-wrapper">
                  <img class="tile__image" src="{src}" alt="" loading="lazy">
                  <span class="tile__arrow" aria-hidden="true">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 28 22"><path d="M1 10.5h25M16.476 1 26 10.524l-9.524 9.524" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>
                  </span>
                </div>
                <div class="tile__content">
                  <h2 class="tile__title">{html_lib.escape(t)}</h2>
                  <p class="tile__text">{html_lib.escape(s)}</p>
                </div>
              </a>
            </li>'''
        for h, t, s, src in category_tiles
    )

    return f'''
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
          <ul class="news-announcements-block__list">{"".join(anns)}</ul>
        </div>
      </div>
    </section>

    <section class="block bg visatileblock bg--white">
      <div class="container block__container">
        <div class="visa-tile-block">
          <div class="visa-tile-block__heading-wrapper">
            <h2 class="visa-tile-block__title">Top visas</h2>
          </div>
          <ul class="visa-tile-block__list visa-tile-block__list--4">{top_visas}</ul>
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
        <ul class="tile-block__list tile-block__list--2">{cats}</ul>
      </div>
    </section>
    '''


def section_page(item: dict) -> str:
    kids = "".join(
        f'''<li class="tile-block__list-item">
              <a class="tile" href="../{c[0].lstrip("/")}">
                <div class="tile__content">
                  <h2 class="tile__title">{html_lib.escape(c[1])}</h2>
                  <p class="tile__text">{html_lib.escape(c[2])}</p>
                </div>
              </a>
            </li>'''
        for c in item["children"]
    )
    alt = f' <span class="hero__alt">{html_lib.escape(item["alt"])}</span>' if item["alt"] else ""
    return f'''
    <section class="hero hero--section bg--wave">
      <div class="hero__content">
        <div class="container">
          <h1 class="hero__title">{html_lib.escape(item["label"])}{alt}</h1>
          <p class="hero__intro">{html_lib.escape(item["summary"])}</p>
        </div>
      </div>
    </section>
    <section class="block bg--white">
      <div class="container">
        <p class="popular-label">Popular pages</p>
        <ul class="tile-block__list tile-block__list--2">{kids}</ul>
      </div>
    </section>
    <section class="block bg visa-find-block">
      <div class="container">
        <h2 class="visa-find-block__title">Find a visa</h2>
        <a class="btn btn--white" href="../visas/visitor-visa/">View visa options</a>
      </div>
    </section>
    '''


def content_page(title: str, summary: str, bullets=None) -> str:
    lis = ""
    if bullets:
        lis = "<ul class='content-list'>" + "".join(f"<li>{html_lib.escape(b)}</li>" for b in bullets) + "</ul>"
    return f'''
    <section class="hero hero--section bg--wave">
      <div class="hero__content">
        <div class="container">
          <h1 class="hero__title">{html_lib.escape(title)}</h1>
          <p class="hero__intro">{html_lib.escape(summary)}</p>
        </div>
      </div>
    </section>
    <section class="block bg--white">
      <div class="container content-prose">
        <p>{html_lib.escape(summary)}</p>
        {lis}
        <p><a href="../">Back</a> · <a href="../../index.html">Home</a></p>
      </div>
    </section>
    '''


def write(path: str, title: str, main: str):
    """Write index.html for a URL path like /visit/ or / for root."""
    if path == "/":
        out = ROOT / "index.html"
        url_path = "/"
    else:
        rel = path.strip("/")
        out = ROOT / rel / "index.html"
        out.parent.mkdir(parents=True, exist_ok=True)
        url_path = path if path.endswith("/") else path + "/"
    html = shell(title, url_path, main)
    out.write_text(html, encoding="utf-8")
    print("wrote", out.relative_to(ROOT))


def main():
    write("/", "Immigration New Zealand", homepage())

    for item in NAV:
        # Fix relative links inside section pages - use absolute-from-root style via prefix in shell
        kids_html = "".join(
            f'''<li class="tile-block__list-item">
                  <a class="tile" href="{depth_prefix(item["href"])}{c[0].lstrip("/")}">
                    <div class="tile__content">
                      <h2 class="tile__title">{html_lib.escape(c[1])}</h2>
                      <p class="tile__text">{html_lib.escape(c[2])}</p>
                    </div>
                  </a>
                </li>'''
            for c in item["children"]
        )
        alt = f' <span class="hero__alt">{html_lib.escape(item["alt"])}</span>' if item["alt"] else ""
        prefix = depth_prefix(item["href"])
        main_html = f'''
        <section class="hero hero--section bg--wave">
          <div class="hero__content"><div class="container">
            <h1 class="hero__title">{html_lib.escape(item["label"])}{alt}</h1>
            <p class="hero__intro">{html_lib.escape(item["summary"])}</p>
          </div></div>
        </section>
        <section class="block bg--white"><div class="container">
          <p class="popular-label">Popular pages</p>
          <ul class="tile-block__list tile-block__list--2">{kids_html}</ul>
        </div></section>
        <section class="block bg visa-find-block"><div class="container">
          <h2 class="visa-find-block__title">Find a visa</h2>
          <a class="btn btn--white" href="{prefix}visas/visitor-visa/">View visa options</a>
        </div></section>'''
        write(item["href"], item["label"], main_html)

        for href, title, summary in item["children"]:
            prefix = depth_prefix(href)
            main_html = f'''
            <section class="hero hero--section bg--wave">
              <div class="hero__content"><div class="container">
                <h1 class="hero__title">{html_lib.escape(title)}</h1>
                <p class="hero__intro">{html_lib.escape(summary)}</p>
              </div></div>
            </section>
            <section class="block bg--white"><div class="container content-prose">
              <p>{html_lib.escape(summary)}</p>
              <p>This page is part of the Immigration New Zealand website clone. Content mirrors the live site structure and navigation.</p>
              <ul class="content-list">
                <li>Check eligibility and requirements</li>
                <li>Prepare evidence and documents</li>
                <li>Apply online where available</li>
                <li>Track your application status</li>
              </ul>
              <p><a href="{prefix}{item["href"].lstrip("/")}">Back to {html_lib.escape(item["label"])}</a></p>
            </div></section>'''
            write(href, title, main_html)

    # Process to apply
    sections = "".join(
        f'<section id="{sid}" class="block bg--white"><div class="container content-prose"><h2>{html_lib.escape(t)}</h2><p>{html_lib.escape(s)}</p></div></section>'
        for sid, t, s in [
            ("find", "Find and choose a visa", "Use our find a visa tool or visa search to find and compare visas."),
            ("applying", "Applying for a visa", "Learn about choosing a visa to apply for and how to make your application. Find out about the evidence you might need."),
            ("waiting", "Waiting for a visa", "Find out how to check the status of your visa or NZeTA online and how long it normally takes us to process."),
            ("declined", "If your visa is declined", "Find out what you can do if your application for a temporary or residence visa is declined."),
            ("once", "Once you have a visa", "Learn what to do if your situation changes, how to transfer a visa to a new passport and how to bring family."),
        ]
    )
    write("/process-to-apply/", "Process to apply", f'''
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
      {sections}
    ''')

    for href, title, summary in VISAS:
        write(href, title, f'''
          <section class="hero hero--section bg--wave"><div class="hero__content"><div class="container">
            <h1 class="hero__title">{html_lib.escape(title)}</h1>
            <p class="hero__intro">{html_lib.escape(summary)}</p>
          </div></div></section>
          <section class="block bg--white"><div class="container content-prose">
            <p>{html_lib.escape(summary)}</p>
            <h2>Who this visa is for</h2>
            <p>Check the eligibility criteria on the live Immigration New Zealand site before you apply.</p>
            <h2>How to apply</h2>
            <ol class="content-list">
              <li>Confirm you need this visa</li>
              <li>Gather required documents</li>
              <li>Apply online and pay fees</li>
              <li>Wait for a decision and track status</li>
            </ol>
            <p><a href="../../process-to-apply/">Process to apply</a></p>
          </div></section>
        ''')

    for href, title, summary in EXTRA_PAGES:
        write(href, title, f'''
          <section class="hero hero--section bg--wave"><div class="hero__content"><div class="container">
            <h1 class="hero__title">{html_lib.escape(title)}</h1>
            <p class="hero__intro">{html_lib.escape(summary)}</p>
          </div></div></section>
          <section class="block bg--white"><div class="container content-prose">
            <p>{html_lib.escape(summary)}</p>
          </div></section>
        ''')

    # News centre listing
    ann_list = "".join(
        f'''<li class="news-announcements-block__list-item">
              <a class="tile tile--news-announcements" href="{depth_prefix("/about-us/news-centre/")}{h.lstrip("/")}">
                <span class="tile__date">{d}</span>
                <h3 class="tile__title">{html_lib.escape(t)}</h3>
                <span class="tile__summary">{html_lib.escape(s)}</span>
              </a>
            </li>'''
        for h, d, t, s, _ in ANNOUNCEMENTS
    )
    # Fix news article pages
    for href, date, title, summary, tags in ANNOUNCEMENTS:
        write(href, title, f'''
          <section class="hero hero--section bg--wave"><div class="hero__content"><div class="container">
            <p class="hero__eyebrow">{date}</p>
            <h1 class="hero__title">{html_lib.escape(title)}</h1>
          </div></div></section>
          <section class="block bg--white"><div class="container content-prose">
            <p>{html_lib.escape(summary)}</p>
            <p>Topics: {", ".join(html_lib.escape(t) for t in tags)}</p>
            <p><a href="{depth_prefix(href)}about-us/news-centre/">All announcements</a></p>
          </div></section>
        ''')

    write("/about-us/news-centre/", "News centre", f'''
      <section class="hero hero--section bg--wave"><div class="hero__content"><div class="container">
        <h1 class="hero__title">News centre</h1>
        <p class="hero__intro">Latest announcements and media releases from Immigration New Zealand.</p>
      </div></div></section>
      <section class="block bg newsannouncementsblock bg--grey"><div class="container">
        <ul class="news-announcements-block__list">{ann_list}</ul>
      </div></section>
    ''')

    print("Done.")


if __name__ == "__main__":
    main()
