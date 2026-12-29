const videos = [
  {
    id: "d0LPwuWgWac",
    title: "నకిలీ RailOne యాప్ వెనుక అసలు కథ | 65 Fake Train Tickets Scam",
    category: "documentary",
    label: "Documentary"
  },
  {
    id: "ODzn7rjiTg4",
    title: "Pen Making Video | AI Video | Interesting Video | BKV",
    category: "ai-visuals",
    label: "AI Visuals"
  }
];

const videoGrid = document.getElementById("videoGrid");
const filterBar = document.getElementById("filterBar");
const videoModal = document.getElementById("videoModal");
const modalIframe = document.getElementById("modalIframe");
const closeModal = document.getElementById("closeModal");

document.getElementById("year").textContent = new Date().getFullYear();

function renderVideos(category = "all") {
  const filtered = category === "all"
    ? videos
    : videos.filter((v) => v.category === category);

  videoGrid.innerHTML = filtered
    .map(
      (v) => `
      <article class="video-card" data-id="${v.id}">
        <img src="https://img.youtube.com/vi/${v.id}/hqdefault.jpg" alt="${v.title}" loading="lazy" />
        <div class="video-info">
          <h3>${v.title}</h3>
          <span>${v.label}</span>
        </div>
      </article>
    `
    )
    .join("");
}

filterBar.addEventListener("click", (e) => {
  if (!e.target.classList.contains("filter-btn")) return;
  document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
  e.target.classList.add("active");
  renderVideos(e.target.dataset.category);
});

videoGrid.addEventListener("click", (e) => {
  const card = e.target.closest(".video-card");
  if (!card) return;
  modalIframe.src = `https://www.youtube.com/embed/${card.dataset.id}?autoplay=1`;
  videoModal.classList.add("open");
  videoModal.setAttribute("aria-hidden", "false");
});

function hideModal() {
  videoModal.classList.remove("open");
  videoModal.setAttribute("aria-hidden", "true");
  modalIframe.src = "";
}

closeModal.addEventListener("click", hideModal);
videoModal.addEventListener("click", (e) => {
  if (e.target === videoModal) hideModal();
});

renderVideos();
