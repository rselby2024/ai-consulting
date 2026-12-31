(function () {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");
  const canvas = document.getElementById("hero-canvas");
  const year = document.getElementById("year");

  if (year) {
    year.textContent = String(new Date().getFullYear());
  }

  const onScroll = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  if (toggle && navLinks) {
    const setMenuOpen = (open) => {
      navLinks.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    };

    toggle.addEventListener("click", () => {
      setMenuOpen(!navLinks.classList.contains("is-open"));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });
  }

  const reveals = document.querySelectorAll(".reveal");
  if (reduceMotion) {
    reveals.forEach((el) => el.classList.add("is-visible"));
  } else if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.16, rootMargin: "0px 0px -8% 0px" }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  if (!reduceMotion) {
    document.querySelectorAll("[data-tilt]").forEach((card) => {
      card.addEventListener("pointermove", (event) => {
        if (event.pointerType === "touch") return;
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;
        const rotateY = (x - 0.5) * 8;
        const rotateX = (0.5 - y) * 8;
        card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-2px)`;
      });
      card.addEventListener("pointerleave", () => {
        card.style.transform = "";
      });
    });
  }

  if (reduceMotion) {
    document.querySelectorAll(".agent-diagram .pulses").forEach((group) => group.remove());
    document.querySelectorAll(".agent-diagram .flow").forEach((path) => {
      path.style.animation = "none";
    });
  }

  const contactForm = document.getElementById("contact-form");
  const packageSelect = document.getElementById("package");
  const replyTo = document.getElementById("replyto");
  const submitButton = document.getElementById("contact-submit");
  const formStatus = document.getElementById("form-status");
  const formEndpoint = "https://formsubmit.co/ajax/astartesprime.llc@gmail.com";

  const setPackage = (value) => {
    if (!packageSelect || !value) return;
    const match = Array.from(packageSelect.options).some((option) => option.value === value);
    if (match) packageSelect.value = value;
  };

  document.querySelectorAll('a[href="#contact"], a[href="#contact-form"]').forEach((link) => {
    link.addEventListener("click", () => {
      setPackage(link.getAttribute("data-package") || "General inquiry");
    });
  });

  const setFieldError = (id, message) => {
    const field = document.getElementById(id);
    const error = document.getElementById(`${id}-error`);
    if (!field || !error) return;
    field.setAttribute("aria-invalid", message ? "true" : "false");
    error.hidden = !message;
    error.textContent = message || "";
  };

  const validateForm = () => {
    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const message = document.getElementById("message");
    let valid = true;

    if (!name.value.trim()) {
      setFieldError("name", "Enter your name.");
      valid = false;
    } else {
      setFieldError("name", "");
    }

    if (!email.value.trim()) {
      setFieldError("email", "Enter your email.");
      valid = false;
    } else if (!email.checkValidity()) {
      setFieldError("email", "Enter a valid email address.");
      valid = false;
    } else {
      setFieldError("email", "");
    }

    if (!message.value.trim()) {
      setFieldError("message", "Enter a message.");
      valid = false;
    } else {
      setFieldError("message", "");
    }

    return valid;
  };

  if (contactForm && submitButton && formStatus) {
    contactForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      formStatus.textContent = "";
      formStatus.classList.remove("is-success", "is-error");

      if (!validateForm()) {
        formStatus.textContent = "Check the highlighted fields and try again.";
        formStatus.classList.add("is-error");
        return;
      }

      const honey = document.getElementById("honey");
      if (honey && honey.value.trim()) {
        return;
      }

      const email = document.getElementById("email").value.trim();
      if (replyTo) replyTo.value = email;

      const payload = {
        name: document.getElementById("name").value.trim(),
        email,
        company: document.getElementById("company").value.trim(),
        package: packageSelect ? packageSelect.value : "General inquiry",
        message: document.getElementById("message").value.trim(),
        _subject: "New SelbyAI inquiry",
        _template: "table",
        _captcha: "false",
        _honey: "",
        _replyto: email,
      };

      submitButton.disabled = true;
      submitButton.textContent = "Sending…";

      try {
        const response = await fetch(formEndpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(payload),
        });
        const result = await response.json().catch(() => ({}));
        if (!response.ok || result.success === "false" || result.success === false) {
          throw new Error(result.message || "Unable to send the inquiry.");
        }
        contactForm.reset();
        setPackage("General inquiry");
        formStatus.textContent = "Thanks, we'll reply within one business day";
        formStatus.classList.add("is-success");
      } catch (error) {
        formStatus.textContent = "Something went wrong. Please try again, or email astartesprime.llc@gmail.com.";
        formStatus.classList.add("is-error");
      } finally {
        submitButton.disabled = false;
        submitButton.textContent = "Send inquiry";
      }
    });
  }

  if (!canvas || reduceMotion) {
    if (canvas) canvas.style.display = "none";
    return;
  }

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let particles = [];
  let raf = 0;
  let running = true;

  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    width = Math.max(1, Math.floor(rect.width));
    height = Math.max(1, Math.floor(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.min(70, Math.floor((width * height) / 18000));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.6 + 0.6,
    }));
  };

  const step = () => {
    if (!running) return;
    ctx.clearRect(0, 0, width, height);
    for (let i = 0; i < particles.length; i += 1) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;
      ctx.beginPath();
      ctx.fillStyle = "rgba(126, 176, 255, 0.75)";
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
      for (let j = i + 1; j < particles.length; j += 1) {
        const q = particles[j];
        const dx = p.x - q.x;
        const dy = p.y - q.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 130) {
          ctx.strokeStyle = `rgba(139, 108, 255, ${0.16 * (1 - dist / 130)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.stroke();
        }
      }
    }
    raf = window.requestAnimationFrame(step);
  };

  const onVisibility = () => {
    running = document.visibilityState === "visible";
    if (running) {
      window.cancelAnimationFrame(raf);
      raf = window.requestAnimationFrame(step);
    }
  };

  resize();
  raf = window.requestAnimationFrame(step);
  window.addEventListener("resize", resize);
  document.addEventListener("visibilitychange", onVisibility);
})();
