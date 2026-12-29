// Molly White Luxury Preview — Navigation & Consultation Form
document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".site-header");
  if (header && !header.classList.contains("solid")) {
    const onScroll = () => {
      header.classList.toggle("scrolled", window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  const openBtn = document.querySelector("[data-menu-open]");
  const closeBtn = document.querySelector("[data-menu-close]");
  const drawer = document.querySelector("[data-mobile-drawer]");
  if (openBtn && closeBtn && drawer) {
    const setOpen = (isOpen) => {
      drawer.classList.toggle("open", isOpen);
      drawer.setAttribute("aria-hidden", String(!isOpen));
      openBtn.setAttribute("aria-expanded", String(isOpen));
      document.body.style.overflow = isOpen ? "hidden" : "";
    };
    openBtn.addEventListener("click", () => setOpen(true));
    closeBtn.addEventListener("click", () => setOpen(false));
    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setOpen(false));
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer.classList.contains("open")) setOpen(false);
    });
  }

  const form = document.querySelector("[data-consultation-form]");
  const status = document.querySelector("[data-form-status]");
  if (form && status) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const nameInput = form.querySelector('input[name="name"]');
      const name = nameInput && nameInput.value ? nameInput.value.trim() : "there";
      status.hidden = false;
      status.textContent =
        "Thank you, " +
        name +
        ". This is a private design preview, so form submissions are not transmitted yet. To reach Molly White directly, call or text 910-746-8485 or email mollywhiterealestate@gmail.com.";
      form.reset();
    });
  }
});
