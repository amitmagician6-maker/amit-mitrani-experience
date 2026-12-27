(() => {
  if (document.querySelector(".sticky-contact")) return;
  const lang = (document.documentElement.lang || "he").split("-")[0];
  const labels = {
    he: { wa: "וואטסאפ לעמית", call: "חיוג 052-341-6151", aria: "יצירת קשר מהירה" },
    en: { wa: "WhatsApp Amit", call: "Call +972-52-341-6151", aria: "Quick contact" },
    fr: { wa: "WhatsApp", call: "Appeler", aria: "Contact rapide" },
    ru: { wa: "WhatsApp", call: "Позвонить", aria: "Быстрый контакт" }
  }[lang] || { wa: "WhatsApp", call: "Call", aria: "Quick contact" };
  const waIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 3.6A10 10 0 0 0 4.8 15.7L3.4 21l5.4-1.4A10 10 0 0 0 20.5 3.6zM12 18a8 8 0 0 1-4.1-1.1l-.3-.2-3.2.8.9-3.1-.2-.3A8 8 0 1 1 12 18zm4.4-6c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1-1.5-.7-2.5-1.4-3.5-3-.2-.3 0-.4.1-.5l.6-.7c.1-.1.2-.3.2-.5s0-.3-.1-.5l-.7-1.7c-.2-.4-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.7.8-1.1 1.7-1.1 2.8 0 1.7 1.2 3.4 1.4 3.6 1.7 2.6 4.2 4 6.9 4.8.8.2 1.7.1 2.3-.2.7-.4 1.2-1.1 1.4-1.9.1-.2.1-.4 0-.5-.1-.1-.3-.2-.5-.3z"/></svg>';
  const callIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15.9 15.9 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.24 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1z"/></svg>';
  const bar = document.createElement("nav");
  bar.className = "sticky-contact";
  bar.setAttribute("aria-label", labels.aria);
  bar.innerHTML =
    '<a class="sc-wa" href="https://wa.me/972523416151" target="_blank" rel="noopener">' + waIcon + "<span>" + labels.wa + "</span></a>" +
    '<a class="sc-call" href="tel:+972523416151">' + callIcon + "<span>" + labels.call + "</span></a>";
  document.body.appendChild(bar);
})();
