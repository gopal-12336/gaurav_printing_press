// Hindi / English Toggle
const langBtn = document.getElementById("langToggle");
let isHindi = false;

langBtn.addEventListener("click", () => {
  isHindi = !isHindi;
  langBtn.textContent = isHindi ? "English" : "हिंदी";

  document.querySelectorAll("[data-en][data-hi]").forEach((el) => {
    el.textContent = isHindi ? el.getAttribute("data-hi") : el.getAttribute("data-en");
  });
});

// Quick Quote Form -> WhatsApp Redirect
const quoteForm = document.getElementById("quoteForm");

quoteForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("custName").value.trim();
  const service = document.getElementById("serviceType").value;

  const message = `Hello Gaurav Printing Press,%0AMera naam: ${encodeURIComponent(name)}%0AService: ${encodeURIComponent(service)}%0AKripya rate aur details share karein.`;
  const whatsappUrl = `https://wa.me/919131058233?text=${message}`;
  window.open(whatsappUrl, "_blank");
});
