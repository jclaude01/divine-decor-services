/* ===== Edit these two lines if the number changes ===== */
const WHATSAPP_NUMBER = "250786127982";
const BUSINESS = "DIVINE DÉCOR SERVICES";

// Mobile menu
const toggle = document.querySelector(".nav-toggle");
const nav = document.getElementById("nav");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", open);
});
nav.addEventListener("click", e => {
  if (e.target.tagName === "A") { nav.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); }
});

document.getElementById("year").textContent = new Date().getFullYear();

// Social links that still have the "#" placeholder do nothing
document.querySelectorAll("[data-social]").forEach(a => {
  a.addEventListener("click", e => {
    if (a.getAttribute("href") === "#") { e.preventDefault(); alert(a.dataset.social + " link not added yet."); }
  });
});

// Gallery viewer
const box = document.getElementById("lightbox");
const boxImg = box.querySelector("img");
let items = [], index = 0;
function show(i) {
  index = (i + items.length) % items.length;
  const btn = items[index];
  boxImg.src = btn.dataset.full;
  boxImg.alt = btn.querySelector("img").alt;
}
document.querySelectorAll(".grid button").forEach(btn => {
  btn.addEventListener("click", () => {
    items = [...document.querySelectorAll(".grid button:not(:disabled)")];
    show(items.indexOf(btn));
    box.showModal();
  });
});
box.querySelector(".lb-close").addEventListener("click", () => box.close());
box.querySelector(".lb-prev").addEventListener("click", () => show(index - 1));
box.querySelector(".lb-next").addEventListener("click", () => show(index + 1));
box.addEventListener("click", e => { if (e.target === box) box.close(); });
box.addEventListener("keydown", e => {
  if (e.key === "ArrowLeft") show(index - 1);
  if (e.key === "ArrowRight") show(index + 1);
});

// Contact form: check the fields, then open WhatsApp with the message ready to send
const form = document.getElementById("contact-form");
const rules = {
  name:    { id: "f-name",    err: "e-name",    ok: v => v.trim().length >= 2, msg: "Enter your name." },
  phone:   { id: "f-phone",   err: "e-phone",   ok: v => /^\+?[\d\s-]{9,16}$/.test(v.trim()) && v.replace(/\D/g, "").length >= 9, msg: "Enter a phone number with at least 9 digits." },
  service: { id: "f-service", err: "e-service", ok: v => v !== "", msg: "Choose the service you need." },
  msg:     { id: "f-msg",     err: "e-msg",     ok: v => v.trim().length >= 5, msg: "Write a short message (at least 5 characters)." }
};
function check(r) {
  const el = document.getElementById(r.id), bad = !r.ok(el.value);
  el.setAttribute("aria-invalid", bad);
  document.getElementById(r.err).textContent = bad ? r.msg : "";
  return !bad;
}
Object.values(rules).forEach(r => document.getElementById(r.id).addEventListener("blur", () => check(r)));
form.addEventListener("submit", e => {
  e.preventDefault();
  const results = Object.values(rules).map(check);
  if (results.includes(false)) { form.querySelector('[aria-invalid="true"]').focus(); return; }
  const text = `Hello ${BUSINESS},\nName: ${document.getElementById('f-name').value.trim()}\nPhone: ${document.getElementById('f-phone').value.trim()}\nService: ${document.getElementById('f-service').value}\nMessage: ${document.getElementById('f-msg').value.trim()}`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  form.reset();
});
