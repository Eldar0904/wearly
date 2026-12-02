const looks = [
  { name: "After hours", category: "The black dress" },
  { name: "On the agenda", category: "The tailored layers" },
  { name: "Off the clock", category: "The everyday edit" },
];
const imageFor = (index) => `assets/look-${index}.webp`;
const checkIcon =
  '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m20 6-11 11-5-5"/></svg>';
const plusIcon =
  '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';

const buttons = [...document.querySelectorAll("button[data-look]")];
const preview = document.querySelector(".studio-preview .photo");
const caption = document.querySelector(".preview-bottom");

// Warm the cache so switching looks doesn't flash an empty frame.
looks.forEach((_, index) => {
  new Image().src = imageFor(index);
});

buttons.forEach((button) =>
  button.addEventListener("click", () => {
    const index = Number(button.dataset.look);
    const look = looks[index];
    if (!look || !preview || !caption) return;
    preview.src = imageFor(index);
    preview.alt = `AI-generated fashion example: ${look.category}`;
    caption.querySelector("span").textContent = look.category;
    caption.querySelector("strong").textContent = look.name;
    buttons.forEach((item) => {
      const active = item === button;
      item.classList.toggle("selected", active);
      item.setAttribute("aria-pressed", String(active));
      item.querySelector(".selection").innerHTML = active ? checkIcon : plusIcon;
    });
  }),
);
