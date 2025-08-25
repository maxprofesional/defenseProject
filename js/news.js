const url = "https://fortniteapi.io/v1/news?type=br";
const KEY = "79cde983-a62a1291-c7e1cbbe-31bc06f3";

let allNews = [];
let currentIndex = 0;
const batchSize = 2;
const container = document.getElementById("news-container");

async function get() {
  try {
    const response = await fetch(`${url}&lang=ru`, {
      headers: {
        Authorization: KEY,
      },
    });

    if (!response.ok) {
      throw new Error("Ошибка при получении новостей");
    }

    const data = await response.json();
    console.log(data);

    if (data.result === false) {
      throw new Error("API вернуло ошибку: " + (data.error || "Неизвестная"));
    }

    allNews = data.news; // сохраняем все новости в глобальную переменную
    renderNewsBatch(); // рендерим первые 2
  } catch (error) {
    console.error(error);
  }
}

function renderNewsBatch() {
  const slice = allNews.slice(currentIndex, currentIndex + batchSize);
  slice.forEach((n) => {
    const card = document.createElement("div");
    card.className = "news-card";
    card.innerHTML = `
      <img src="${n.image}" class="news-img"/>
      <div class="overlay">
        <div class="news-header">
          <h2 class="news-title">${n.title}</h2>
          <span class="news-date">${new Date(
            n.date
          ).toLocaleDateString()}</span>
        </div>
        <p class="news-body">${n.body}</p>
      </div>
    `;
    container.appendChild(card);
  });
  currentIndex += batchSize;
}

// следим за скроллом
window.addEventListener("scroll", () => {
  if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 200) {
    if (currentIndex < allNews.length) {
      renderNewsBatch();
    }
  }
});

get();
