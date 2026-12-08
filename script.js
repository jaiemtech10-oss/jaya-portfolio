console.log('Hello!');

document.addEventListener("DOMContentLoaded", () => {

  // =====================================
  // 1. ELEMENTS
  // =====================================

  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  const projectModal = document.getElementById("projectModal");
  const projectForm = document.getElementById("projectForm");
  const formStatus = document.getElementById("formStatus");
  const clientName = document.getElementById("clientName");

  let previousFocus = null;
  let originalButtonText = "Submit Inquiry ↗";

  // =====================================
  // 2. MOBILE NAVIGATION
  // =====================================

  function closeMenu() {
    if (!menuToggle || !navLinks) return;

    menuToggle.classList.remove("is-active");
    navLinks.classList.remove("is-open");

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
  }

  if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("is-open");

      menuToggle.classList.toggle("is-active", isOpen);
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close menu" : "Open menu"
      );
    });

    // Close menu after clicking a navigation link.
    navLinks.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", closeMenu);
    });

    // Close menu when clicking outside.
    document.addEventListener("click", event => {
      if (
        navLinks.classList.contains("is-open") &&
        !navLinks.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        closeMenu();
      }
    });

    // Close menu when switching to desktop size.
    window.addEventListener("resize", () => {
      if (window.innerWidth > 700) {
        closeMenu();
      }
    });

  }

  // =====================================
  // 3. OPEN PROJECT MODAL
  // =====================================

  function openProjectModal(event) {
    if (event) event.preventDefault();
    if (!projectModal) return;

    previousFocus = document.activeElement;

    projectModal.classList.add("is-open");
    projectModal.setAttribute("aria-hidden", "false");

    document.body.classList.add("modal-open");

    closeMenu();

    window.setTimeout(() => {
      if (clientName) {
        clientName.focus();
      }
    }, 150);
  }

  // =====================================
  // 4. CLOSE PROJECT MODAL
  // =====================================

  function closeProjectModal() {
    if (!projectModal) return;

    projectModal.classList.remove("is-open");
    projectModal.setAttribute("aria-hidden", "true");

    document.body.classList.remove("modal-open");

    if (previousFocus && typeof previousFocus.focus === "function") {
      previousFocus.focus();
    }
  }

  // All Start a Project buttons.
  document.querySelectorAll("[data-open-project]").forEach(button => {
    button.addEventListener("click", openProjectModal);
  });

  // All modal close buttons and backdrop elements.
  document.querySelectorAll("[data-close-project]").forEach(button => {
    button.addEventListener("click", closeProjectModal);
  });

  // Escape key closes modal.
  document.addEventListener("keydown", event => {
    if (
      event.key === "Escape" &&
      projectModal &&
      projectModal.classList.contains("is-open")
    ) {
      closeProjectModal();
    }
  });

  // =====================================
  // 5. PROJECT FORM - EMAIL SUBMISSION
  // =====================================

  if (projectForm) {

    const submitButton = projectForm.querySelector(
      'button[type="submit"]'
    );

    if (submitButton) {
      originalButtonText = submitButton.textContent.trim();
    }

    projectForm.addEventListener("submit", async event => {

      event.preventDefault();

      if (!submitButton || submitButton.disabled) return;

      submitButton.disabled = true;
      submitButton.textContent = "Sending Inquiry...";

      if (formStatus) {
        formStatus.textContent = "Sending your project inquiry...";
      }

      try {

        const response = await fetch(projectForm.action, {
          method: "POST",
          body: new FormData(projectForm),
          headers: {
            Accept: "application/json"
          }
        });

        if (!response.ok) {
          throw new Error("Email submission failed.");
        }

        // Successful submission.
        if (formStatus) {
          formStatus.textContent =
            "Your inquiry has been sent successfully! Thank you for reaching out.";
        }

        projectForm.reset();

        submitButton.textContent = "Sent Successfully ✓";

        // Close modal after successful submission.
        window.setTimeout(() => {
          closeProjectModal();

          if (formStatus) {
            formStatus.textContent = "";
          }

          submitButton.textContent = originalButtonText;

        }, 2500);

      } catch (error) {

        console.error("Project submission error:", error);

        if (formStatus) {
          formStatus.textContent =
            "Unable to send your inquiry. Please try again or email me directly at jaiemtech10@gmail.com.";
        }

        submitButton.textContent = "Try Again ↗";

      } finally {

        submitButton.disabled = false;

      }

    });

  }

  // =====================================
// 6. SMOOTH INTERNAL NAVIGATION
// =====================================

document.querySelectorAll('a[href^="#"]').forEach(link => {

  link.addEventListener("click", event => {

    const targetId = link.getAttribute("href");

    if (!targetId || targetId === "#") return;

    const target = document.getElementById(
      targetId.substring(1)
    );

    if (!target) {
      console.warn("Navigation target not found:", targetId);
      return;
    }

    event.preventDefault();

    closeMenu();

    history.pushState(null, "", targetId);

    target.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });

  });

});

  // =====================================
  // 7. ANIMATED PERFORMANCE METRICS
  // =====================================

  const metricsSection = document.querySelector(".metrics-section");

  if (metricsSection) {

    const counters = metricsSection.querySelectorAll(".counter");

    const progressBars = metricsSection.querySelectorAll(
      ".metric-line-fill, .metric-track-fill, .metric-track span"
    );

    let metricsAnimated = false;

    function animateMetrics() {

      if (metricsAnimated) return;

      metricsAnimated = true;

      // Animate metric numbers.
      counters.forEach(counter => {

        const target = Number(counter.dataset.target);

        if (!Number.isFinite(target)) return;

        const duration = 1800;
        const startTime = performance.now();

        function updateCounter(currentTime) {

          const elapsed = currentTime - startTime;

          const progress = Math.min(elapsed / duration, 1);

          // Smooth ease-out animation.
          const eased = 1 - Math.pow(1 - progress, 4);

          counter.textContent = Math.floor(target * eased);

          if (progress < 1) {
            requestAnimationFrame(updateCounter);
          } else {
            counter.textContent = target;
          }

        }

        requestAnimationFrame(updateCounter);

      });

      // Animate metric progress bars.
      progressBars.forEach(bar => {

        const width = bar.dataset.width;

        if (width) {
          bar.style.width = width;
        }

      });

    }

    // Trigger animation when metrics enter the screen.
    if ("IntersectionObserver" in window) {

      const metricsObserver = new IntersectionObserver(entries => {

        entries.forEach(entry => {

          if (entry.isIntersecting) {

            animateMetrics();

            metricsObserver.unobserve(entry.target);

          }

        });

      }, {
        threshold: 0.25
      });

      metricsObserver.observe(metricsSection);

    } else {

      // Fallback for older browsers.
      animateMetrics();

    }

  }

  // =====================================
  // 8. PORTFOLIO READY
  // =====================================

  console.log("Jaya's portfolio is ready.");

});
