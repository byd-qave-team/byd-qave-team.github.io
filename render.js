/* Fills the page from ME (in index.html) and PRICES (prices.js). No need to edit. */
(function () {
  const $ = id => document.getElementById(id);
  const digits = ME.phone.replace(/\D/g, "");
  const intl = "+63" + digits.replace(/^(63|0)/, "");
  const pretty = digits.replace(/^(\d{4})(\d{3})(\d{4})$/, "$1 $2 $3");
  const initials = ME.name.split(/\s+/).filter(Boolean).map(w => w[0]).filter(c => /[A-Za-z]/.test(c));
  const viber = "viber://chat?number=" + encodeURIComponent(intl);

  document.title = ME.name + " · " + ME.role;
  const av = $("avatar");
  av.textContent = (initials[0] || "") + (initials.length > 1 ? initials[initials.length - 1] : "");
  if (ME.photo) {
    const img = new Image();
    img.alt = ME.name;
    img.onload = () => { av.textContent = ""; av.appendChild(img); av.classList.add("has-photo"); };
    img.src = ME.photo;   // if the photo is missing, the initials stay
  }
  $("name").textContent = ME.name;
  $("role").textContent = ME.role;
  $("hello").textContent = ME.hello;
  $("viber").href = viber;
  $("call").href = "tel:" + intl;
  $("phoneLabel").textContent = pretty;

  const links = { fbBtn: ME.facebook, fb: ME.facebook, ig: ME.instagram, tt: ME.tiktok };
  for (const id in links) {
    const el = $(id);
    if (!el) continue;
    if (links[id]) el.href = links[id]; else el.remove();
  }

  const esc = s => s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  let html = "";
  for (const g of PRICES) {
    html += "<h3>" + esc(g.group) + "</h3>";
    for (const [model, variants] of g.models) {
      if (variants.length === 1 && !variants[0][0]) {
        html += '<div class="m"><b style="grid-column:1;margin:0">' + esc(model) + "</b><i>" + esc(variants[0][1]) + "</i></div>";
        continue;
      }
      html += '<div class="m"><b>' + esc(model) + "</b>";
      for (const [v, p] of variants) html += "<span>" + esc(v) + "</span><i>" + esc(p) + "</i>";
      html += "</div>";
    }
  }
  html += '<p class="note">SRP valid as of ' + esc(PRICES_AS_OF) +
    ". Subject to change without prior notice; may vary by dealer and location.</p>";
  html += '<a class="btn primary" href="' + viber + '"><span class="ic"><svg viewBox="0 0 24 24"><path d="M12 3c-4.9 0-8.5 2.6-8.5 7.6 0 2.9 1.2 4.8 3 6V21l3-2.1c.8.1 1.6.2 2.5.2 4.9 0 8.5-2.6 8.5-7.6S16.9 3 12 3z"/></svg></span>' +
    "<span><small>DP, monthly at promo</small>Get my computation on Viber</span></a>";
  $("plist").innerHTML = html;
})();
