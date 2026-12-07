(() => {
  "use strict";

  const root = document.documentElement;
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

  const copy = {
    fa: {
      pageTitle: "طاها حصارکی — توسعه‌دهنده پایتون",
      pageDescription: "وب‌سایت رسمی طاها حصارکی؛ معرفی پروژه‌های نرم‌افزاری، ابزارهای پایتون، مهارت‌ها و مسیر فعالیت در فناوری.",
      skip: "رفتن به محتوای اصلی",
      mainNavigation: "ناوبری اصلی",
      menuNavigation: "فهرست بخش‌های سایت",
      navAbout: "درباره من",
      navExpertise: "حوزه‌ها",
      navProjects: "پروژه‌ها",
      navTools: "ابزارها",
      navSkills: "فناوری‌ها",
      navContact: "ارتباط",
      languageLabel: "تغییر زبان به انگلیسی",
      themeToLight: "فعال‌کردن تم روشن",
      themeToDark: "فعال‌کردن تم تاریک",
      menuOpen: "باز کردن منو",
      menuClose: "بستن منو",
      menuEyebrow: "NAVIGATION / 00",
      menuTitle: "به بخش موردنظرت برو.",
      menuAside: "فضای معرفی پروژه‌ها، ابزارها و مسیر ساخت نرم‌افزار.",
      menuGithub: "مشاهده پروفایل GitHub",
      heroBadge: "پورتفولیو شخصی / توسعه نرم‌افزار",
      heroOverline: "TAHA HESARAKI / SOFTWARE & PYTHON",
      heroHeadline: "ایده‌ها را به نرم‌افزار تبدیل می‌کنم.",
      heroRole: "توسعه‌دهنده پایتون",
      heroRoleSecond: "سازنده محصولات نرم‌افزاری",
      heroDescription: "روی ساخت ابزارهای کاربردی، بات‌ها و پروژه‌های نرم‌افزاری کار می‌کنم؛ از طراحی ساختار و منطق برنامه تا پیاده‌سازی و بهترکردن تجربهٔ استفاده.",
      heroProjects: "دیدن پروژه‌ها",
      heroGithub: "پروفایل GitHub",
      heroFactOne: "زبان اصلی",
      heroFactTwo: "حوزه فعالیت",
      heroFactThree: "زمینه موردعلاقه",
      heroScroll: "برای کاوش اسکرول کن",
      artTop: "IDENTITY / TH-001",
      artBottom: "PYTHON · SOFTWARE · AI",
      artSide: "BUILD / ITERATE",
      aboutNumber: "01 / ABOUT",
      aboutTitle: "درباره من",
      aboutDescription: "نگاهی به رویکردم در برنامه‌نویسی و تبدیل ایده‌ها به پروژه‌های واقعی.",
      aboutLabel: "A PRINCIPLE I BUILD BY",
      aboutQuote: "ساختن، آزمایش‌کردن و بهترکردن؛ از ایده تا محصول.",
      aboutParagraphOne: "من طاها حصارکی هستم؛ توسعه‌دهنده‌ای با تمرکز اصلی بر Python و ساخت راهکارهای نرم‌افزاری. در پروژه‌هایم با پایگاه داده، APIها، بات‌ها، ابزارهای توسعه و برنامه‌های کاربردی کار می‌کنم.",
      aboutParagraphTwo: "هوش مصنوعی و یادگیری ماشین از حوزه‌های موردعلاقه‌ام هستند. یادگیری را با آزمایش و ساخت پروژه جلو می‌برم و تلاش می‌کنم هر خروجی، ساختار روشن و کاربرد مشخصی داشته باشد.",
      expertiseNumber: "02 / WHAT I DO",
      expertiseTitle: "حوزه‌های فعالیت",
      expertiseDescription: "زمینه‌هایی که در پروژه‌ها و آزمایش‌های فنی دنبال می‌کنم.",
      expertiseOneTitle: "توسعه نرم‌افزار",
      expertiseOneText: "ساخت ابزارها، برنامه‌های کاربردی، بات‌ها و ساختارهای ماژولار با تمرکز بر Python.",
      expertiseTwoTitle: "هوش مصنوعی و یادگیری ماشین",
      expertiseTwoText: "کاوش مدل‌ها، کار با داده و آشنایی عملی با روش‌های ساخت ابزارهای هوشمند.",
      expertiseThreeTitle: "توسعه وب و خودکارسازی",
      expertiseThreeText: "ساخت تجربه‌های تعاملی وب، اتصال سرویس‌ها و ساده‌سازی کارهای تکراری.",
      projectsNumber: "03 / SELECTED WORK",
      projectsTitle: "پروژه‌های منتخب",
      projectsDescription: "نمونه‌هایی از پروژه‌های نرم‌افزاری و ابزارهایی که روی آن‌ها کار کرده‌ام.",
      projectNeonDesc: "بازی پلتفرمر ریتمیک تحت وب با مناطق متعدد، موانع پویا، سیستم پیشرفت و صداهای تولیدشده در مرورگر.",
      projectScannerDesc: "ابزار تحلیل ایستای پروژه‌های پایتون برای بررسی ساختار کد، خطاهای نحوی و الگوهای مشکوک؛ بدون اجرای کدهای بررسی‌شده.",
      projectHtmlDesc: "مجموعه‌ای از پروژه‌های تعاملی و بازی‌های مرورگری؛ از مسیر اژدهای جومونگ تا بازی استراتژیک The Last Crown.",
      projectPythonDesc: "مخزن پروژه‌های پایتون با تمرکز بر توسعه نرم‌افزار، بات‌ها، کار با API، پایگاه داده و خودکارسازی فرایندها.",
      projectHubDesc: "ایدهٔ یک فضای یکپارچه و ماژولار برای ابزارهای اکوسیستم پایتون با هسته، افزونه‌ها، CLI، API و رابط وب؛ در مرحلهٔ توسعهٔ اولیه.",
      linkPlay: "اجرای پروژه",
      linkSource: "مشاهده سورس کد",
      linkRepository: "مشاهده مخزن",
      linkCollection: "مشاهده پروژه‌ها",
      toolsNumber: "04 / WORKSPACE",
      toolsTitle: "فضای کاری و ابزارها",
      toolsDescription: "یک محیط مستقل برای مدیریت و سازمان‌دهی کارهای شخصی.",
      toolsLabel: "TAHA HESARAKI / PERSONAL WORKSPACE",
      toolsHeading: "ابزارهای کاری من",
      toolsText: "محیط کاری محلی برای مدیریت پروژه‌ها و وظایف، یادداشت‌ها، فایل‌ها و Code Studio با پیش‌نمایش HTML، CSS و JavaScript. داده‌ها در مرورگر همین دستگاه ذخیره می‌شوند.",
      toolsAction: "ورود به فضای کاری",
      skillsNumber: "05 / TOOLKIT",
      skillsTitle: "فناوری‌ها و ابزارها",
      skillsDescription: "فناوری‌هایی که در پروژه‌ها و تمرین‌های فنی با آن‌ها کار می‌کنم.",
      skillsIntro: "ابزار مناسب، برای مسئلهٔ درست.",
      skillsIntroText: "تمرکز فقط روی نام فناوری‌ها نیست؛ انتخاب و ترکیب درست آن‌ها برای ساخت راهکارهای قابل استفاده اهمیت بیشتری دارد.",
      skillPython: "برنامه‌نویسی",
      skillSqlite: "پایگاه داده",
      skillHtml: "ساختار و ظاهر وب",
      skillJs: "تعامل در وب",
      skillApi: "اتصال سرویس‌ها",
      skillGit: "مدیریت نسخه",
      skillAi: "کاوش هوش مصنوعی",
      skillAutomation: "بات و خودکارسازی",
      githubNumber: "06 / OPEN SOURCE",
      githubTitle: "کدها و فعالیت‌های من",
      githubText: "برای مشاهدهٔ مخزن‌ها، سورس‌کدها و پروژه‌های بیشتر، پروفایل GitHub را ببین.",
      githubProfile: "باز کردن پروفایل",
      githubRepos: "همهٔ مخزن‌ها",
      contactNumber: "07 / CONNECT",
      contactTitle: "برای همکاری و گفت‌وگو",
      contactText: "برای دنبال‌کردن پروژه‌ها یا مطرح‌کردن پیشنهاد و بازخورد، از طریق GitHub در دسترس هستم.",
      contactAction: "ارتباط در GitHub",
      footerLabel: "TAHA HESARAKI / PERSONAL WEBSITE",
      backToTop: "بازگشت به بالا ↑"
    },
    en: {
      pageTitle: "Taha Hesaraki — Python Developer",
      pageDescription: "The official website of Taha Hesaraki: software projects, Python tools, skills, and work across technology.",
      skip: "Skip to main content",
      mainNavigation: "Primary navigation",
      menuNavigation: "Site section navigation",
      navAbout: "About",
      navExpertise: "Focus",
      navProjects: "Projects",
      navTools: "Workspace",
      navSkills: "Technologies",
      navContact: "Contact",
      languageLabel: "Switch language to Persian",
      themeToLight: "Enable light theme",
      themeToDark: "Enable dark theme",
      menuOpen: "Open menu",
      menuClose: "Close menu",
      menuEyebrow: "NAVIGATION / 00",
      menuTitle: "Find your way around.",
      menuAside: "A space for projects, tools, and the process of building software.",
      menuGithub: "View GitHub profile",
      heroBadge: "Personal portfolio / software development",
      heroOverline: "TAHA HESARAKI / SOFTWARE & PYTHON",
      heroHeadline: "Turning ideas into software.",
      heroRole: "Python Developer",
      heroRoleSecond: "Software Builder",
      heroDescription: "I build practical tools, bots, and software projects — from designing structure and application logic to implementation and refining the user experience.",
      heroProjects: "Explore projects",
      heroGithub: "GitHub profile",
      heroFactOne: "Primary language",
      heroFactTwo: "Area of work",
      heroFactThree: "Interest",
      heroScroll: "SCROLL TO EXPLORE",
      artTop: "IDENTITY / TH-001",
      artBottom: "PYTHON · SOFTWARE · AI",
      artSide: "BUILD / ITERATE",
      aboutNumber: "01 / ABOUT",
      aboutTitle: "About me",
      aboutDescription: "A look at how I approach programming and turn ideas into real projects.",
      aboutLabel: "A PRINCIPLE I BUILD BY",
      aboutQuote: "Build, experiment, and improve — from idea to product.",
      aboutParagraphOne: "I'm Taha Hesaraki, a developer primarily focused on Python and building software solutions. My projects involve databases, APIs, bots, developer tools, and practical applications.",
      aboutParagraphTwo: "Artificial intelligence and machine learning are areas I enjoy exploring. I learn by experimenting and building projects, while aiming for clear structure and a practical purpose in every result.",
      expertiseNumber: "02 / WHAT I DO",
      expertiseTitle: "Areas of focus",
      expertiseDescription: "The fields I explore through projects and technical experiments.",
      expertiseOneTitle: "Software development",
      expertiseOneText: "Building tools, applications, bots, and modular software with a focus on Python.",
      expertiseTwoTitle: "AI and machine learning",
      expertiseTwoText: "Exploring models, working with data, and learning practical ways to build intelligent tools.",
      expertiseThreeTitle: "Web development and automation",
      expertiseThreeText: "Creating interactive web experiences, connecting services, and simplifying repetitive work.",
      projectsNumber: "03 / SELECTED WORK",
      projectsTitle: "Selected projects",
      projectsDescription: "A selection of software projects and tools I have been working on.",
      projectNeonDesc: "A browser-based rhythm platformer with multiple areas, dynamic obstacles, progression systems, and audio generated in the browser.",
      projectScannerDesc: "A static analysis tool for Python projects that checks code structure, syntax issues, and suspicious patterns without executing inspected code.",
      projectHtmlDesc: "A collection of interactive projects and browser games, from the Jumong dragon path to the strategy game The Last Crown.",
      projectPythonDesc: "A Python project repository focused on software development, bots, APIs, databases, and workflow automation.",
      projectHubDesc: "An early-stage concept for a modular Python ecosystem with a core, extensions, CLI, API, and web interface.",
      linkPlay: "Launch project",
      linkSource: "View source",
      linkRepository: "View repository",
      linkCollection: "Explore projects",
      toolsNumber: "04 / WORKSPACE",
      toolsTitle: "Workspace and tools",
      toolsDescription: "A separate environment for managing and organizing personal work.",
      toolsLabel: "TAHA HESARAKI / PERSONAL WORKSPACE",
      toolsHeading: "My workspace",
      toolsText: "A local workspace for managing projects and tasks, notes, files, and a Code Studio with HTML, CSS, and JavaScript previews. Data is stored in the browser on this device.",
      toolsAction: "Open workspace",
      skillsNumber: "05 / TOOLKIT",
      skillsTitle: "Technologies and tools",
      skillsDescription: "Technologies I use across projects and technical practice.",
      skillsIntro: "The right tool for the right problem.",
      skillsIntroText: "It is not just about learning technology names; choosing and combining the right tools to build useful solutions matters more.",
      skillPython: "Programming",
      skillSqlite: "Database",
      skillHtml: "Web structure and styling",
      skillJs: "Web interaction",
      skillApi: "Service integration",
      skillGit: "Version control",
      skillAi: "AI exploration",
      skillAutomation: "Bots and automation",
      githubNumber: "06 / OPEN SOURCE",
      githubTitle: "Code and activity",
      githubText: "Visit my GitHub profile to explore repositories, source code, and more projects.",
      githubProfile: "Open profile",
      githubRepos: "All repositories",
      contactNumber: "07 / CONNECT",
      contactTitle: "Let's connect and build",
      contactText: "For project updates, suggestions, or feedback, you can reach me through GitHub.",
      contactAction: "Connect on GitHub",
      footerLabel: "TAHA HESARAKI / PERSONAL WEBSITE",
      backToTop: "Back to top ↑"
    }
  };

  const safeRead = (key) => {
    try { return window.localStorage.getItem(key); } catch (_) { return null; }
  };
  const safeWrite = (key, value) => {
    try { window.localStorage.setItem(key, value); } catch (_) { /* storage may be unavailable */ }
  };

  const languageButton = $("#language-toggle");
  const themeButton = $("#theme-toggle");
  const menuButton = $("#menu-toggle");
  const menuClose = $("#menu-close");
  const menuOverlay = $("#menu-overlay");
  const progressBar = $("#scroll-progress");
  let previousFocus = null;
  let scrollPending = false;

  root.classList.add("js");

  function setLocale(locale, persist = true) {
    const selected = locale === "en" ? "en" : "fa";
    const strings = copy[selected];
    root.lang = selected;
    root.dir = selected === "fa" ? "rtl" : "ltr";

    $$("[data-i18n]").forEach((element) => {
      const key = element.getAttribute("data-i18n");
      if (Object.prototype.hasOwnProperty.call(strings, key)) {
        element.textContent = strings[key];
      }
    });
    $$("[data-i18n-aria]").forEach((element) => {
      const key = element.getAttribute("data-i18n-aria");
      if (strings[key]) element.setAttribute("aria-label", strings[key]);
    });
    $$("[data-i18n-title]").forEach((element) => {
      const key = element.getAttribute("data-i18n-title");
      if (strings[key]) element.setAttribute("title", strings[key]);
    });

    document.title = strings.pageTitle;
    const description = $('meta[name="description"]');
    const ogTitle = $('meta[property="og:title"]');
    const twitterTitle = $('meta[name="twitter:title"]');
    const ogDescription = $('meta[property="og:description"]');
    const twitterDescription = $('meta[name="twitter:description"]');
    const ogLocale = $('meta[property="og:locale"]');
    if (ogTitle) ogTitle.setAttribute("content", strings.pageTitle);
    if (twitterTitle) twitterTitle.setAttribute("content", strings.pageTitle);
    if (description) description.setAttribute("content", strings.pageDescription);
    if (ogDescription) ogDescription.setAttribute("content", strings.pageDescription);
    if (twitterDescription) twitterDescription.setAttribute("content", strings.pageDescription);
    if (ogLocale) ogLocale.setAttribute("content", selected === "fa" ? "fa_IR" : "en_US");

    if (languageButton) languageButton.textContent = selected === "fa" ? "EN" : "فا";
    if (menuButton) menuButton.setAttribute("aria-label", strings[menuButton.getAttribute("aria-expanded") === "true" ? "menuClose" : "menuOpen"]);
    if (persist) safeWrite("taha-portfolio-language", selected);
  }

  function setTheme(theme, persist = true) {
    const selected = theme === "light" ? "light" : "dark";
    root.dataset.theme = selected;
    if (themeButton) {
      themeButton.textContent = selected === "dark" ? "☼" : "◐";
      const label = copy[root.lang === "en" ? "en" : "fa"][selected === "dark" ? "themeToLight" : "themeToDark"];
      themeButton.setAttribute("aria-label", label);
      themeButton.setAttribute("title", label);
    }
    const themeMeta = $('meta[name="theme-color"]');
    if (themeMeta) themeMeta.setAttribute("content", selected === "dark" ? "#080a0c" : "#f0f1f1");
    if (persist) safeWrite("taha-portfolio-theme", selected);
  }

  const storedLanguage = safeRead("taha-portfolio-language");
  const initialLanguage = storedLanguage === "en" ? "en" : "fa";
  const storedTheme = safeRead("taha-portfolio-theme");
  const initialTheme = storedTheme === "light" ? "light" : "dark";
  setLocale(initialLanguage, false);
  setTheme(initialTheme, false);

  if (languageButton) {
    languageButton.addEventListener("click", () => {
      setLocale(root.lang === "fa" ? "en" : "fa");
      setTheme(root.dataset.theme, false);
    });
  }
  if (themeButton) {
    themeButton.addEventListener("click", () => {
      setTheme(root.dataset.theme === "dark" ? "light" : "dark");
    });
  }

  function focusableInMenu() {
    return $$('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])', menuOverlay)
      .filter((element) => element.getClientRects().length > 0);
  }

  function openMenu() {
    if (!menuOverlay || !menuButton) return;
    previousFocus = document.activeElement;
    menuOverlay.classList.add("is-open");
    menuOverlay.setAttribute("aria-hidden", "false");
    menuButton.setAttribute("aria-expanded", "true");
    menuButton.setAttribute("aria-label", copy[root.lang].menuClose);
    document.body.classList.add("menu-is-open");
    if (menuClose) menuClose.focus();
    else {
      const firstLink = focusableInMenu()[0];
      if (firstLink) firstLink.focus();
    }
  }

  function closeMenu(restoreFocus = true) {
    if (!menuOverlay || !menuButton) return;
    menuOverlay.classList.remove("is-open");
    menuOverlay.setAttribute("aria-hidden", "true");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", copy[root.lang].menuOpen);
    document.body.classList.remove("menu-is-open");
    if (restoreFocus && previousFocus && typeof previousFocus.focus === "function") previousFocus.focus();
  }

  if (menuButton) {
    menuButton.addEventListener("click", () => {
      if (menuButton.getAttribute("aria-expanded") === "true") closeMenu();
      else openMenu();
    });
  }
  if (menuClose) menuClose.addEventListener("click", () => closeMenu());
  if (menuOverlay) {
    menuOverlay.addEventListener("click", (event) => {
      if (event.target === menuOverlay) closeMenu();
    });
    $$('a[href^="#"]', menuOverlay).forEach((link) => {
      link.addEventListener("click", () => closeMenu());
    });
  }

  document.addEventListener("keydown", (event) => {
    if (!menuOverlay || !menuOverlay.classList.contains("is-open")) return;
    if (event.key === "Escape") {
      event.preventDefault();
      closeMenu();
      return;
    }
    if (event.key === "Tab") {
      const items = focusableInMenu();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  function updateProgress() {
    if (progressBar) {
      const maximum = document.documentElement.scrollHeight - window.innerHeight;
      const progress = maximum > 0 ? Math.min(100, Math.max(0, (window.scrollY / maximum) * 100)) : 0;
      progressBar.style.width = progress + "%";
    }
    scrollPending = false;
  }
  window.addEventListener("scroll", () => {
    if (!scrollPending) {
      window.requestAnimationFrame(updateProgress);
      scrollPending = true;
    }
  }, { passive: true });
  window.addEventListener("resize", updateProgress, { passive: true });
  updateProgress();

  const year = $("#current-year");
  if (year) year.textContent = String(new Date().getFullYear());

  const revealItems = $$(".reveal");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: .12, rootMargin: "0px 0px -35px 0px" });
    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  const sectionLinks = $$('a[href^="#"]', $("#desktop-navigation") || document);
  const sections = $$("main section[id]");
  if ("IntersectionObserver" in window && sectionLinks.length) {
    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = "#" + entry.target.id;
        $$('a[href^="#"]', document).forEach((link) => {
          if (link.getAttribute("href") === id) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-34% 0px -56% 0px" });
    sections.forEach((section) => navObserver.observe(section));
  }
})();