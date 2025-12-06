const API_KEY = "52764669-8d4e096089f4bb2dc111f0b21";
const BASE_URL = "https://pixabay.com/api/";

const form = document.querySelector("#search-form");
const gallery = document.querySelector(".gallery");
const loadMoreBtn = document.querySelector(".load-more");

let query = "";
let page = 1;

async function fetchImages(searchQuery, pageNumber) {
  const url = `${BASE_URL}?image_type=photo&orientation=horizontal&q=${searchQuery}&page=${pageNumber}&per_page=12&key=${API_KEY}`;

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("HTTP error");

    return await response.json();
  } catch (error) {
    console.error("Fetch error:", error);
  }
}

function createCard(image) {
  return `
    <li>
      <div class="photo-card">
        <img src="${image.webformatURL}" alt="${image.tags}" />

        <div class="stats">
          <p class="stats-item"><i class="material-icons">thumb_up</i> ${image.likes}</p>
          <p class="stats-item"><i class="material-icons">visibility</i> ${image.views}</p>
          <p class="stats-item"><i class="material-icons">comment</i> ${image.comments}</p>
          <p class="stats-item"><i class="material-icons">cloud_download</i> ${image.downloads}</p>
        </div>
      </div>
    </li>
  `;
}

function renderImages(images) {
  const markup = images.map(createCard).join("");
  gallery.insertAdjacentHTML("beforeend", markup);
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  query = e.currentTarget.elements.query.value.trim();
  if (!query) return;

  page = 1;
  gallery.innerHTML = "";
  loadMoreBtn.hidden = true;

  const data = await fetchImages(query, page);

  if (!data || !data.hits.length) {
    gallery.innerHTML = "<p>Нічого не знайдено 😢</p>";
    return;
  }

  renderImages(data.hits);
  loadMoreBtn.hidden = false;
});

loadMoreBtn.addEventListener("click", async () => {
  page += 1;

  const data = await fetchImages(query, page);
  renderImages(data.hits);

  const lastCard = document.querySelector(".gallery li:last-child");
  lastCard.scrollIntoView({
    behavior: "smooth",
    block: "end",
  });
});
