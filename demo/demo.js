const collections = {
  winter: {
    label: "THE WINTER EDIT",
    model: "Woman",
    description: "Warm textures. Clean lines. A considered finish.",
    looks: [
      {
        id: "camel",
        name: "City in camel",
        mood: "Soft warmth, sharp silhouette",
        image: "demo-winter-0.webp",
        colors: ["#b18c64", "#f0e8d7", "#554033"],
        pieces: [
          "Long camel wool-style coat",
          "Ivory textured knit",
          "Chocolate straight-leg trousers",
          "Dark brown ankle boots",
          "Oatmeal ribbed beanie",
          "Structured brown handbag",
        ],
        why: "Camel and ivory bring warmth to the face. Chocolate trousers and boots create an uninterrupted line, while the beanie adds a softer texture to the tailored coat.",
      },
      {
        id: "contrast",
        name: "Winter in contrast",
        mood: "Quiet drama for colder days",
        image: "demo-winter-1.webp",
        colors: ["#434440", "#ece7df", "#743d45"],
        pieces: [
          "Long charcoal wool-style coat",
          "Cream fine-knit sweater",
          "Black straight-leg trousers",
          "Black leather-style boots",
          "Burgundy scarf",
          "Dark knit beanie",
          "Dark structured handbag",
        ],
        why: "A charcoal coat frames the lighter knit. Black trousers and boots keep the base simple, so the burgundy scarf can be the one deliberate accent.",
      },
    ],
  },
  men: {
    label: "THE TAILORING EDIT",
    model: "Man",
    description: "Modern structure. Thoughtful details. Nothing extra.",
    looks: [
      {
        id: "navy",
        name: "The modern professional",
        mood: "Composed, without trying too hard",
        image: "demo-men-0.webp",
        colors: ["#23344b", "#c2d1dd", "#503a2c"],
        pieces: [
          "Navy softly structured suit",
          "Pale blue dress shirt",
          "Dark brown leather-style Derby shoes",
        ],
        why: "A pale blue shirt gives navy tailoring a softer contrast than bright white. Dark brown shoes bring warmth; the clean trouser line keeps the whole outfit composed.",
      },
      {
        id: "evening",
        name: "The evening invitation",
        mood: "A softer approach to dressing up",
        image: "demo-men-1.webp",
        colors: ["#4c4b49", "#212220", "#111111"],
        pieces: [
          "Charcoal tailored suit",
          "Fine black crewneck knit",
          "Black leather-style loafers",
        ],
        why: "The fine knit relaxes the formality of a suit without losing its structure. Charcoal and black work through subtle differences in texture rather than a strong color contrast.",
      },
    ],
  },
  spring: {
    label: "THE SPRING EDIT",
    model: "Woman",
    description: "Lighter layers. Softer movement. Room to breathe.",
    looks: [
      {
        id: "trench",
        name: "The effortless trench",
        mood: "Everyday, with a point of view",
        image: "demo-spring-0.webp",
        colors: ["#c5b8a4", "#293447", "#946f4a"],
        pieces: [
          "Stone trench coat",
          "Navy and ivory striped knit",
          "Dark straight-leg denim",
          "Brown leather-style loafers",
          "Small structured tan shoulder bag",
        ],
        why: "The trench provides length and movement, while dark denim anchors the lighter layers. A restrained stripe adds interest, with brown accessories connecting the whole palette.",
      },
      {
        id: "soft",
        name: "Soft tailoring",
        mood: "Easy elegance, all day",
        image: "demo-spring-1.webp",
        colors: ["#b2a391", "#f2eee4", "#514034"],
        pieces: [
          "Light taupe relaxed blazer",
          "Simple white top",
          "Fluid ivory trousers",
          "Taupe understated flats",
          "Small dark brown shoulder bag",
        ],
        why: "Soft tailoring works through proportion: a gently structured blazer over fluid trousers. Tonal flats continue the light silhouette, and the dark bag gives it a quiet focal point.",
      },
    ],
  },
};
const allLooks = Object.values(collections).flatMap((c) =>
  c.looks.map((l) => ({ ...l, model: c.model, label: c.label })),
);
let currentCollection = "winter",
  currentIndex = 0,
  saved = [];
const $ = (id) => document.getElementById(id),
  asset = (l) => "../assets/" + l.image;
try {
  const s = JSON.parse(localStorage.getItem("wearly-saved-v1") || "[]");
  if (Array.isArray(s)) saved = [...new Set(s.filter((id) => allLooks.some((l) => l.id === id)))];
} catch {}
const check =
  '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m20 6-11 11-5-5"/></svg>';
const pad = (n) => String(n).padStart(2, "0");
const scrollBehavior = () =>
  matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
// Keep the per-collection counts in the tabs in sync with the data above.
document.querySelectorAll("[data-collection]").forEach((button) => {
  const count = button.querySelector("span");
  const collection = collections[button.dataset.collection];
  if (count && collection) count.textContent = pad(collection.looks.length);
});
function current() {
  return collections[currentCollection].looks[currentIndex];
}
let statusTimer;
function announce(text) {
  $("status").textContent = text;
  $("status").classList.add("visible");
  clearTimeout(statusTimer);
  statusTimer = setTimeout(() => $("status").classList.remove("visible"), 3500);
}
function render() {
  const c = collections[currentCollection],
    l = current();
  document
    .querySelectorAll("[data-collection]")
    .forEach((b) =>
      b.setAttribute("aria-pressed", String(b.dataset.collection === currentCollection)),
    );
  $("collection-label").textContent = c.label;
  $("model-label").textContent = "Sample model · " + c.model;
  $("collection-description").textContent = c.description;
  $("main-photo").src = asset(l);
  $("main-photo").alt = "AI-generated " + c.model.toLowerCase() + " sample model wearing " + l.name;
  $("photo-title").textContent = l.name;
  $("photo-subtitle").textContent = c.label;
  $("look-number").textContent = pad(currentIndex + 1) + " / " + pad(c.looks.length);
  $("piece-count").textContent = l.pieces.length + " PIECES";
  $("pieces").replaceChildren(
    ...l.pieces.map((piece) => {
      const li = document.createElement("li");
      li.textContent = piece;
      return li;
    }),
  );
  $("stylist-copy").textContent = l.why;
  $("look-options").innerHTML = c.looks
    .map(
      (look, i) =>
        `<button class="look-option ${i === currentIndex ? "active" : ""}" data-index="${i}" aria-pressed="${i === currentIndex}"><img src="${asset(look)}" alt="" width="60" height="80"><span><strong>${look.name}</strong><small>${look.mood}</small><span class="swatches" aria-hidden="true">${look.colors.map((color) => `<i style="background:${color}"></i>`).join("")}</span></span><span class="choice-mark">${i === currentIndex ? check : ""}</span></button>`,
    )
    .join("");
  $("look-options")
    .querySelectorAll("button")
    .forEach(
      (b) =>
        (b.onclick = () => {
          currentIndex = Number(b.dataset.index);
          render();
          $("look-options")
            .querySelector(`[data-index="${currentIndex}"]`)
            .focus({ preventScroll: true });
          history.replaceState(null, "", "#" + current().id);
          announce("Showing " + current().name);
        }),
    );
  updateSavedButton();
  renderSaved();
}
function updateSavedButton() {
  const yes = saved.includes(current().id);
  $("save-look").textContent = yes ? "Saved to your shortlist" : "Save this look";
  $("save-look").setAttribute("aria-pressed", String(yes));
  $("saved-count").textContent = saved.length;
}
function renderSaved() {
  $("saved-list").innerHTML = saved.length
    ? saved
        .map((id) => {
          const l = allLooks.find((l) => l.id === id);
          return `<button class="saved-card" data-open="${id}"><img src="${asset(l)}" alt="" width="80" height="108"><span>${l.name}<small>${l.model} · ${l.label.replace("THE ", "").toLowerCase()}</small></span></button>`;
        })
        .join("")
    : '<p class="empty-saved">Your shortlist is waiting. Save a look that feels like you.</p>';
  $("saved-list")
    .querySelectorAll("[data-open]")
    .forEach(
      (b) =>
        (b.onclick = () => {
          selectId(b.dataset.open);
          $("saved-panel").hidden = true;
          $("saved-toggle").setAttribute("aria-expanded", "false");
          $("main-photo").scrollIntoView({
            block: "start",
            behavior: scrollBehavior(),
          });
        }),
    );
}
function selectId(id) {
  for (const [key, c] of Object.entries(collections)) {
    const i = c.looks.findIndex((l) => l.id === id);
    if (i >= 0) {
      currentCollection = key;
      currentIndex = i;
      render();
      history.replaceState(null, "", "#" + id);
      return true;
    }
  }
  return false;
}
document.querySelectorAll("[data-collection]").forEach(
  (b) =>
    (b.onclick = () => {
      currentCollection = b.dataset.collection;
      currentIndex = 0;
      render();
      history.replaceState(null, "", "#" + current().id);
      announce("Opened " + collections[currentCollection].label.toLowerCase());
    }),
);
$("save-look").onclick = () => {
  const id = current().id;
  const next = saved.includes(id) ? saved.filter((x) => x !== id) : [...saved, id];
  try {
    localStorage.setItem("wearly-saved-v1", JSON.stringify(next));
    saved = next;
    updateSavedButton();
    renderSaved();
    announce(
      saved.includes(id) ? "Look saved in this browser" : "Look removed from your shortlist",
    );
  } catch {
    announce("This browser cannot save looks. You can still download a look card.");
  }
};
$("saved-toggle").onclick = () => {
  const opening = $("saved-panel").hidden;
  $("saved-panel").hidden = !opening;
  $("saved-toggle").setAttribute("aria-expanded", String(opening));
  if (opening) $("saved-panel").scrollIntoView({ block: "start", behavior: scrollBehavior() });
};
$("close-saved").onclick = () => {
  $("saved-panel").hidden = true;
  $("saved-toggle").setAttribute("aria-expanded", "false");
  $("saved-toggle").focus();
};
function renderComparison() {
  ["a", "b"].forEach((side) => {
    const l = allLooks.find((l) => l.id === $("compare-" + side).value);
    $("compare-photo-" + side).src = asset(l);
    $("compare-photo-" + side).alt = "AI-generated sample outfit: " + l.name;
    $("compare-caption-" + side).textContent = l.name;
  });
}
$("compare").onclick = () => {
  const model = collections[currentCollection].model,
    choices = allLooks.filter((l) => l.model === model);
  ["a", "b"].forEach((side) => {
    $("compare-" + side).innerHTML = choices
      .map((l) => `<option value="${l.id}">${l.name}</option>`)
      .join("");
  });
  $("compare-a").value = current().id;
  // Default the second picker to the next look in this collection (wrapping around).
  const looks = collections[currentCollection].looks;
  $("compare-b").value = looks[(currentIndex + 1) % looks.length].id;
  renderComparison();
  $("compare-dialog").showModal();
};
$("close-compare").onclick = () => $("compare-dialog").close();
$("compare-dialog").addEventListener("close", () => $("compare").focus());
$("compare-a").onchange = renderComparison;
$("compare-b").onchange = renderComparison;
$("download").onclick = async () => {
  const l = current(),
    button = $("download");
  button.disabled = true;
  button.textContent = "Preparing your card…";
  try {
    const img = new Image();
    img.src = asset(l);
    await img.decode();
    const canvas = document.createElement("canvas");
    canvas.width = 1080;
    canvas.height = 1500;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#f9f8f5";
    ctx.fillRect(0, 0, 1080, 1500);
    ctx.fillStyle = "#252623";
    ctx.font = "44px Georgia";
    ctx.fillText("wearly.", 60, 80);
    const h = 1020,
      w = (img.width / img.height) * h;
    ctx.drawImage(img, (1080 - w) / 2, 125, w, h);
    ctx.fillStyle = "#252623";
    ctx.font = "52px Georgia";
    ctx.fillText(l.name, 60, 1220);
    ctx.font = "24px Arial";
    ctx.fillText(l.mood, 60, 1265);
    ctx.font = "20px Arial";
    ctx.fillText("Prepared AI styling concept · Not a personal try-on result", 60, 1350);
    ctx.fillText("Explore Wearly: eldar0904.github.io/wearly/demo/", 60, 1390);
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
    if (!blob) throw Error();
    const url = URL.createObjectURL(blob),
      a = document.createElement("a");
    a.href = url;
    a.download = "wearly-" + l.id + ".png";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
    announce("Your look card is ready");
  } catch {
    announce("Could not prepare the card. Please try again.");
  } finally {
    button.disabled = false;
    button.textContent = "Download look card";
  }
};
if (!selectId(location.hash.slice(1))) render();

window.addEventListener("hashchange", () => selectId(location.hash.slice(1)));
