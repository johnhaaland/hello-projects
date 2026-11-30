(() => {
  const root = document.documentElement;
  const EMAIL = "you@example.com"; // change to your real email

  document.getElementById("yr").textContent = new Date().getFullYear();
  document.getElementById("email-link").href = "mailto:" + EMAIL;
  document.getElementById("email-link").textContent = EMAIL;

  /* Mobile menu */
  const btn = document.getElementById("menu-btn"), list = document.getElementById("nav-list");
  btn.addEventListener("click", () => {
    const open = list.classList.toggle("open");
    btn.setAttribute("aria-expanded", open);
  });
  list.addEventListener("click", e => {
    if (e.target.closest("a")) { list.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); }
  });

  /* Theme toggle (follows the device until clicked) */
  document.getElementById("theme-btn").addEventListener("click", () => {
    const dark = getComputedStyle(root).colorScheme.includes("dark");
    root.setAttribute("data-theme", dark ? "light" : "dark");
  });

  /* Contact form: validates, then opens the visitor's email app */
  const form = document.getElementById("contact-form"), status = document.getElementById("status");
  form.addEventListener("submit", e => {
    e.preventDefault();
    const f = ["f-name", "f-email", "f-msg"].map(id => document.getElementById(id));
    let ok = true;
    f.forEach(el => {
      const bad = !el.value.trim() || (el.type === "email" && !/^\S+@\S+\.\S+$/.test(el.value));
      el.setAttribute("aria-invalid", bad);
      if (bad) ok = false;
    });
    if (!ok) { status.textContent = "Please fill in every field with a valid email."; return; }
    const body = encodeURIComponent(f[2].value + "\n\n" + f[0].value + " (" + f[1].value + ")");
    status.textContent = "Opening your email app…";
    location.href = "mailto:" + EMAIL + "?subject=" + encodeURIComponent("Portfolio enquiry from " + f[0].value) + "&body=" + body;
  });

  /* Hero: letters rise in, then react to the pointer */
  let i = 0;
  document.querySelectorAll(".line").forEach(line => {
    [...line.dataset.text].forEach(c => {
      const m = document.createElement("span"); m.className = "mask"; m.setAttribute("aria-hidden", "true");
      const ch = document.createElement("span"); ch.className = "ch"; ch.style.setProperty("--i", i++);
      ch.textContent = c === " " ? "\u00A0" : c;
      m.appendChild(ch); line.appendChild(m);
    });
  });
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const chars = [...document.querySelectorAll(".ch")], MIN = 200, MAX = 800, R = 260;
  let px = 0, py = 0, active = false, pos = [];
  const measure = () => (pos = chars.map(el => { const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }));
  const frame = t => {
    chars.forEach((el, n) => {
      let w;
      if (active) { const k = Math.max(0, 1 - Math.hypot(px - pos[n].x, py - pos[n].y) / R); w = MIN + (MAX - MIN) * k * k; }
      else w = MIN + (MAX - MIN) * (.5 + .5 * Math.sin(t / 900 - n * .55)) * .55;
      el.style.fontWeight = Math.round(w);
    });
    requestAnimationFrame(frame);
  };
  const move = e => { const p = e.touches ? e.touches[0] : e; px = p.clientX; py = p.clientY; active = true; };
  addEventListener("pointermove", move, { passive: true });
  addEventListener("touchmove", move, { passive: true });
  addEventListener("touchend", () => (active = false));
  addEventListener("pointerleave", () => (active = false));
  addEventListener("resize", measure);
  addEventListener("scroll", measure, { passive: true });
  setTimeout(() => { measure(); requestAnimationFrame(frame); }, 1300);
})();