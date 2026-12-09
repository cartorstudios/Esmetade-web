/* ==========================================================
   Esmetade S.R.L. — Funcionalidad
   ========================================================== */

const EMAIL = "info@metalurgicaade.com.ar";
const TELEFONO = "+54 11 4768-3656";

/* Formulario: si se completa FORM_ENDPOINT (Formspree o similar), las solicitudes
   llegan por email sin abrir el correo del usuario. Si queda vacío, se abre el
   programa de correo con la solicitud armada para info@metalurgicaade.com.ar. */
const FORM_ENDPOINT = "";

document.documentElement.classList.add("js");

document.addEventListener("DOMContentLoaded", () => {
  const header = document.getElementById("header");
  const nav = document.getElementById("nav");
  const burger = document.getElementById("burger");
  document.getElementById("year").textContent = new Date().getFullYear();

  /* Aviso de demo */
  const demoBar = document.getElementById("demo-bar");
  if (demoBar) {
    try { if (sessionStorage.getItem("demoBar") === "0") demoBar.hidden = true; } catch (e) {}
    document.getElementById("demo-close").addEventListener("click", () => {
      demoBar.hidden = true;
      try { sessionStorage.setItem("demoBar", "0"); } catch (e) {}
    });
  }

  /* Header y menú */
  const onScroll = () => header.classList.toggle("is-scrolled", scrollY > 10);
  onScroll();
  addEventListener("scroll", onScroll, { passive: true });

  const setMenu = (open) => {
    if (open) nav.style.setProperty("--nav-top", Math.max(0, header.getBoundingClientRect().bottom) + "px");
    nav.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    document.body.classList.toggle("no-scroll", open);
  };
  burger.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
  nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  addEventListener("resize", () => { if (innerWidth > 960) setMenu(false); });

  /* Link activo */
  const links = [...document.querySelectorAll(".nav__link")];
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) links.forEach((l) => l.classList.toggle("is-active", l.hash === "#" + e.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  links.forEach((l) => { const s = document.querySelector(l.hash); if (s) spy.observe(s); });

  /* Animaciones al desplazarse */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const sib = [...e.target.parentElement.children].filter((c) => c.classList.contains("reveal"));
      e.target.style.transitionDelay = Math.min(Math.max(0, sib.indexOf(e.target)) * 70, 350) + "ms";
      e.target.classList.add("is-in");
      io.unobserve(e.target);
    });
  }, { threshold: 0.1, rootMargin: "0px 0px -40px 0px" });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  /* Galería */
  const lb = document.getElementById("lightbox");
  const lbImg = lb.querySelector(".lightbox__img");
  const items = [...document.querySelectorAll("[data-full]")];
  let idx = 0, lastFocus = null;
  const show = (i) => { idx = (i + items.length) % items.length; lbImg.src = items[idx].dataset.full; lbImg.alt = items[idx].querySelector("img").alt; };
  const openLb = (i) => { lastFocus = document.activeElement; show(i); lb.hidden = false; document.body.classList.add("no-scroll"); lb.querySelector(".lightbox__close").focus(); };
  const closeLb = () => { lb.hidden = true; document.body.classList.remove("no-scroll"); if (lastFocus) lastFocus.focus(); };
  items.forEach((el, i) => el.addEventListener("click", () => openLb(i)));
  lb.querySelector(".lightbox__close").addEventListener("click", closeLb);
  lb.querySelector(".lightbox__nav--prev").addEventListener("click", () => show(idx - 1));
  lb.querySelector(".lightbox__nav--next").addEventListener("click", () => show(idx + 1));
  lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { if (!lb.hidden) closeLb(); else if (nav.classList.contains("is-open")) setMenu(false); }
    if (!lb.hidden && e.key === "ArrowLeft") show(idx - 1);
    if (!lb.hidden && e.key === "ArrowRight") show(idx + 1);
  });

  /* Imágenes que no cargan */
  document.addEventListener("error", (e) => { if (e.target.tagName === "IMG") e.target.style.visibility = "hidden"; }, true);
  document.querySelectorAll("img").forEach((img) => { if (img.complete && !img.naturalWidth) img.style.visibility = "hidden"; });

  /* Formulario */
  const form = document.getElementById("presupuesto");
  const status = document.getElementById("form-status");
  const servicio = document.getElementById("f-servicio");

  /* "Consultar" en cada producto: precarga el formulario */
  document.querySelectorAll(".js-consultar").forEach((b) => b.addEventListener("click", () => {
    servicio.value = b.dataset.servicio;
    setErr(servicio, "");
    form.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => document.getElementById("f-nombre").focus({ preventScroll: true }), 700);
  }));

  function setErr(el, msg) {
    const f = el.closest(".field");
    f.classList.toggle("has-error", !!msg);
    el.setAttribute("aria-invalid", msg ? "true" : "false");
    const s = f.querySelector(".field__error"); if (s) s.textContent = msg || "";
  }
  form.querySelectorAll("input, select, textarea").forEach((el) =>
    el.addEventListener("input", () => { if (el.closest(".field").classList.contains("has-error")) setErr(el, ""); }));

  const showStatus = (html, error) => { status.className = "form__status" + (error ? " is-error" : ""); status.innerHTML = html; status.hidden = false; };

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    let first = null;
    form.querySelectorAll("[required]").forEach((el) => {
      const v = el.value.trim();
      let msg = v ? "" : "Este campo es obligatorio.";
      if (!msg && el.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) msg = "Ingresá un email válido.";
      setErr(el, msg); if (msg && !first) first = el;
    });
    const tel = document.getElementById("f-telefono");
    if (tel.value.trim() && tel.value.replace(/\D/g, "").length < 8) { setErr(tel, "Ingresá un teléfono válido."); first = first || tel; }
    if (first) { first.focus(); return; }

    const d = Object.fromEntries(new FormData(form).entries());
    const btn = form.querySelector("[type=submit]");

    if (FORM_ENDPOINT) {
      btn.disabled = true; btn.textContent = "Enviando...";
      try {
        const r = await fetch(FORM_ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(d) });
        if (!r.ok) throw new Error();
        form.reset();
        showStatus("<strong>Gracias por su consulta.</strong> Le responderemos a la brevedad.");
      } catch (err) {
        showStatus(`No se pudo enviar la solicitud. Puede escribirnos a <a href="mailto:${EMAIL}">${EMAIL}</a> o llamar al <a href="tel:+541147683656">${TELEFONO}</a>.`, true);
      }
      btn.disabled = false; btn.textContent = "Enviar solicitud";
      return;
    }

    const body = [
      `Nombre: ${d.nombre}`,
      d.empresa ? `Empresa: ${d.empresa}` : null,
      `Email: ${d.email}`,
      d.telefono ? `Teléfono: ${d.telefono}` : null,
      `Servicio/producto: ${d.servicio}`,
      "",
      d.mensaje
    ].filter((x) => x !== null).join("\n");
    location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("Solicitud de presupuesto: " + d.servicio)}&body=${encodeURIComponent(body)}`;
    showStatus(`Se abrió su programa de correo con la solicitud lista para enviar. Si no se abrió, escríbanos a <a href="mailto:${EMAIL}">${EMAIL}</a>.`);
  });
});
