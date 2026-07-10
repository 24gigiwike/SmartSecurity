/**
 * Smart Security Guards & Patrol
 * Custom JavaScript for Refactored Premium Homepage
 */

document.addEventListener("DOMContentLoaded", () => {
  // 1. Initialize Lucide Icons
  if (typeof lucide !== "undefined") {
    lucide.createIcons();
  }

  // 2. Set Current Year in Footer
  const yearElement = document.querySelector("#currentYear");
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // 3. Sticky Header on Scroll
  const header = document.querySelector(".modern-nav");
  if (header) {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        header.classList.add("scrolled");
      } else {
        header.classList.remove("scrolled");
      }
    };
    // Run on init and scroll
    handleScroll();
    window.addEventListener("scroll", handleScroll);
  }

  // 4. Mobile Menu Drawer Toggle
  const navToggle = document.querySelector("#navToggle");
  const navMenu = document.querySelector("#navMenu");
  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const expanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", !expanded);
      navMenu.classList.toggle("open");

      // Swap menu icon with close (x) icon dynamically
      const icon = navToggle.querySelector("i");
      if (icon && typeof lucide !== "undefined") {
        if (!expanded) {
          icon.setAttribute("data-lucide", "x");
        } else {
          icon.setAttribute("data-lucide", "menu");
        }
        lucide.createIcons();
      }
    });
  }

  // 5. Close Mobile Menu when clicking a Nav Link
  const navLinks = document.querySelectorAll(".nav-link");
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (navMenu && navMenu.classList.contains("open")) {
        navMenu.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
        const icon = navToggle.querySelector("i");
        if (icon && typeof lucide !== "undefined") {
          icon.setAttribute("data-lucide", "menu");
          lucide.createIcons();
        }
      }
    });
  });

  // 6. Intersection Observer for Scroll Animations (Fade-Up)
  const animatedElements = document.querySelectorAll(".fade-up");
  if ("IntersectionObserver" in window) {
    const observerOptions = {
      root: null,
      threshold: 0.15,
      rootMargin: "0px 0px -50px 0px"
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animated");
          observer.unobserve(entry.target); // Only trigger once
        }
      });
    }, observerOptions);

    animatedElements.forEach((el) => {
      scrollObserver.observe(el);
    });
  } else {
    // Fallback if browser doesn't support IntersectionObserver
    animatedElements.forEach((el) => {
      el.classList.add("animated");
    });
  }
});