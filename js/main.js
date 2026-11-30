const menu = document.getElementById("menu");
const links = document.getElementById("links");

if (menu && links) {
  menu.addEventListener("click", () => links.classList.toggle("open"));
  links.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => links.classList.remove("open"))
  );
}

const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

const observer = new IntersectionObserver(
  (items) => {
    items.forEach((item) => {
      if (item.isIntersecting) {
        item.target.classList.add("show");
        observer.unobserve(item.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// Subtle 2D parallax shift on the 3D stage (keeps portrait 100% razor-sharp HD)
const heroVisual = document.getElementById("heroVisual");
const stage3d = document.getElementById("stage3d");

if (heroVisual && stage3d) {
  heroVisual.addEventListener("mousemove", (e) => {
    const rect = heroVisual.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    stage3d.style.transform = `translate3d(${x * 12}px, ${y * 10}px, 0)`;
  });

  heroVisual.addEventListener("mouseleave", () => {
    stage3d.style.transform = "translate3d(0px, 0px, 0)";
  });
}

// Luminous Outline Glow cursor tracking across glass cards
document.querySelectorAll(".glass").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty("--mx", `${x}px`);
    card.style.setProperty("--my", `${y}px`);
  });
});
