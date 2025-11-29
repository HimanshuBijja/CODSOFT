// ==================== LOAD HTML SECTIONS ====================
async function loadSection(sectionName, containerId) {
  try {
    const response = await fetch(`sections/${sectionName}.html`);
    if (!response.ok) {
      throw new Error(`Failed to load ${sectionName} section`);
    }
    const html = await response.text();
    document.getElementById(containerId).innerHTML = html;
  } catch (error) {
    console.error(`Error loading ${sectionName}:`, error);
  }
}

// Load all sections when DOM is ready
document.addEventListener("DOMContentLoaded", async () => {
  // Load all sections in order
  await loadSection("header", "header-container");
  await loadSection("about", "about-container");
  await loadSection("skills", "skills-container");
  await loadSection("projects", "projects-container");
  await loadSection("resume", "resume-container");
  await loadSection("contact", "contact-container");
  await loadSection("footer", "footer-container");

  // Initialize all interactive features after sections are loaded
  initializePortfolio();
});

// ==================== INITIALIZE PORTFOLIO FEATURES ====================
function initializePortfolio() {
  initMobileMenu();
  initSmoothScrolling();
  initNavbarScroll();
  initActiveNavLink();
  initContactForm();
  initSkillBarsAnimation();
  initFadeInAnimation();
  initScrollToTop();
  console.log("Portfolio website loaded successfully! 🚀");
}

// ==================== MOBILE MENU TOGGLE ====================
function initMobileMenu() {
  const hamburger = document.querySelector(".hamburger");
  const navMenu = document.querySelector(".nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");

  if (hamburger && navMenu) {
    hamburger.addEventListener("click", () => {
      navMenu.classList.toggle("active");
      hamburger.classList.toggle("active");
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("active");
        hamburger.classList.remove("active");
      });
    });
  }
}

// ==================== SMOOTH SCROLLING ====================
function initSmoothScrolling() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        const offsetTop = target.offsetTop - 70;
        window.scrollTo({
          top: offsetTop,
          behavior: "smooth",
        });
      }
    });
  });
}

// ==================== NAVBAR SCROLL EFFECT ====================
function initNavbarScroll() {
  const navbar = document.querySelector(".navbar");
  if (navbar) {
    window.addEventListener("scroll", () => {
      const currentScroll = window.pageYOffset;

      if (currentScroll > 100) {
        navbar.style.boxShadow = "0 4px 12px rgba(0, 0, 0, 0.15)";
      } else {
        navbar.style.boxShadow = "0 4px 6px -1px rgba(0, 0, 0, 0.1)";
      }
    });
  }
}

// ==================== ACTIVE NAVIGATION LINK ====================
function initActiveNavLink() {
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll(".nav-link");

  window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      if (pageYOffset >= sectionTop - 200) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href").substring(1) === current) {
        link.classList.add("active");
      }
    });
  });
}

// ==================== CONTACT FORM SUBMISSION ====================
function initContactForm() {
  const contactForm = document.getElementById("contactForm");

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("name").value;
      const email = document.getElementById("email").value;
      const subject = document.getElementById("subject").value;
      const message = document.getElementById("message").value;

      alert(
        `Thank you, ${name}! Your message has been received. I'll get back to you soon at ${email}.`
      );
      contactForm.reset();
    });
  }
}

// ==================== SKILL BARS ANIMATION ====================
function initSkillBarsAnimation() {
  const skillBars = document.querySelectorAll(".skill-progress");

  const animateSkillBars = () => {
    skillBars.forEach((bar) => {
      const barPosition = bar.getBoundingClientRect().top;
      const screenPosition = window.innerHeight;

      if (barPosition < screenPosition) {
        const width = bar.style.width;
        bar.style.width = "0";
        setTimeout(() => {
          bar.style.width = width;
        }, 100);
      }
    });
  };

  window.addEventListener("load", animateSkillBars);

  let skillsAnimated = false;
  window.addEventListener("scroll", () => {
    if (!skillsAnimated) {
      const skillsSection = document.getElementById("skills");
      if (skillsSection) {
        const skillsPosition = skillsSection.getBoundingClientRect().top;
        const screenPosition = window.innerHeight;

        if (skillsPosition < screenPosition) {
          animateSkillBars();
          skillsAnimated = true;
        }
      }
    }
  });
}

// ==================== FADE IN ANIMATION ON SCROLL ====================
function initFadeInAnimation() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }
    });
  }, observerOptions);

  setTimeout(() => {
    const animateElements = document.querySelectorAll(
      ".project-card, .skill-category"
    );

    animateElements.forEach((el) => {
      el.style.opacity = "0";
      el.style.transform = "translateY(30px)";
      el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
      observer.observe(el);
    });
  }, 100);
}

// ==================== SCROLL TO TOP BUTTON ====================
function initScrollToTop() {
  const scrollTopBtn = document.createElement("button");
  scrollTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
  scrollTopBtn.className = "scroll-top-btn";
  scrollTopBtn.setAttribute("aria-label", "Scroll to top");
  document.body.appendChild(scrollTopBtn);

  scrollTopBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background-color: var(--primary-color, #2563eb);
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        display: none;
        align-items: center;
        justify-content: center;
        font-size: 1.2rem;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        transition: all 0.3s ease;
        z-index: 999;
    `;

  window.addEventListener("scroll", () => {
    if (window.pageYOffset > 300) {
      scrollTopBtn.style.display = "flex";
    } else {
      scrollTopBtn.style.display = "none";
    }
  });

  scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });

  scrollTopBtn.addEventListener("mouseenter", () => {
    scrollTopBtn.style.transform = "translateY(-5px)";
    scrollTopBtn.style.boxShadow = "0 6px 16px rgba(0, 0, 0, 0.2)";
  });

  scrollTopBtn.addEventListener("mouseleave", () => {
    scrollTopBtn.style.transform = "translateY(0)";
    scrollTopBtn.style.boxShadow = "0 4px 12px rgba(0, 0, 0, 0.15)";
  });
}
