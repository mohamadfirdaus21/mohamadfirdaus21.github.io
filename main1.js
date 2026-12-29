const list = document.getElementById("list");
const filters = document.getElementById("filters");
const modal = document.getElementById("modal");
const TBA = "To be added";

const photo = (x, n) => {
  const src = `assets/${x.id}-${n}.jpg`;
  return `<span class="shot"><img src="${src}" alt="${x.title}, photo ${n}" loading="lazy" onerror="this.remove()"><span>${src}</span></span>`;
};
const block = (title, items) =>
  `<h3>${title}</h3>` + (items.length ? `<ul>${items.map(i => `<li>${i}</li>`).join("")}</ul>` : `<p>${TBA}</p>`);

function render(active) {
  list.innerHTML = CATEGORIES.map((name, c) => (active !== -1 && active !== c) ? "" :
    `<section><h2>${name}</h2><div class="grid">${EXPERIENCES.filter(x => x.cat === c).map(x =>
      `<button type="button" class="card" data-id="${x.id}" aria-haspopup="dialog">${photo(x, 1)}
       <span class="info"><strong>${x.title}</strong><span class="meta">${name}<br>${x.period || "Period to be added"}</span>${x.summary}</span></button>`
    ).join("")}</div></section>`).join("");
  [...filters.children].forEach(b => b.setAttribute("aria-pressed", Number(b.dataset.c) === active));
}

filters.innerHTML = ["All", ...CATEGORIES].map((n, i) => `<button type="button" data-c="${i - 1}">${n}</button>`).join("");
filters.addEventListener("click", e => { if (e.target.dataset.c) render(Number(e.target.dataset.c)); });

list.addEventListener("click", e => {
  const card = e.target.closest(".card");
  if (!card) return;
  const x = EXPERIENCES.find(i => i.id === card.dataset.id);
  document.getElementById("m-body").innerHTML =
    `<h2 id="m-title">${x.title}</h2>
     <p><b>Company / Organization:</b> ${x.org || TBA}<br><b>Period:</b> ${x.period || TBA}</p>
     <h3>Overview</h3><p>${x.overview || TBA}</p>
     ${block("Responsibilities", x.tasks)}${block("Technical Skills", x.skills)}${block("Tools & Equipment", x.tools)}
     <h3>Project Documentation</h3><div class="photos">${[1, 2, 3].map(n => photo(x, n)).join("")}</div>`;
  modal.showModal();
  modal.scrollTop = 0;
});
modal.querySelector(".close").addEventListener("click", () => modal.close());
modal.addEventListener("click", e => { const r = modal.getBoundingClientRect(); if (e.target === modal && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)) modal.close(); });

render(-1);
