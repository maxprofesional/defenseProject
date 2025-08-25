const captions = ["Victory Royale!", "Storm Incoming!", "Build to Survive"];
const titles = ["Tilted Towers", "Loot Lake", "Pleasant Park"];

let i = 0;
const captionEl = document.querySelector(".layers__caption");
const titleEl = document.querySelector(".layers__title");

setInterval(() => {
  captionEl.style.opacity = 0;
  titleEl.style.opacity = 0;
  captionEl.style.transform = "scale(0.8)";
  titleEl.style.transform = "scale(0.8)";

  setTimeout(() => {
    captionEl.textContent = captions[i % captions.length];
    titleEl.textContent = titles[i % titles.length];

    captionEl.style.opacity = 1;
    titleEl.style.opacity = 1;
    captionEl.style.transform = "scale(1)";
    titleEl.style.transform = "scale(1)";

    i++;
  }, 800);
}, 5000);

const KEY = "79cde983-a62a1291-c7e1cbbe-31bc06f3";
const url2 = "https://fortniteapi.io/v1/events/list?lang=ru";

const eventsContainer = document.querySelector(".events-container");

async function getEvents() {
  try {
    const response = await fetch(url2, {
      headers: { Authorization: KEY },
    });

    if (!response.ok) throw new Error("Ошибка при получении событий");

    const data = await response.json();
    console.log(data);

    if (data.result === false)
      throw new Error("API вернуло ошибку: " + (data.error || "Неизвестная"));

    const allEvents = data.events.map((event) => ({
      id: event.id,
      poster: event.poster || "placeholder.jpg",
      name_line1: event.name_line1 || "",
      name_line2: event.name_line2 || "",
      schedule: event.schedule || "",
      short_description: event.short_description || "",
    }));

    allEvents.forEach((event) => {
      const card = document.createElement("div");
      card.className = "event-card";
      card.innerHTML = `
        <img src="${event.poster}" alt="Event Poster" />
        <h3>${event.name_line1} ${event.name_line2}</h3>
        <p>${event.schedule}</p>
        <p>${event.short_description}</p>
      `;

      card.onclick = () => {
        getEventForId(event.id);
      };
      eventsContainer.appendChild(card);
      setTimeout(() => card.classList.add("show"), 50);
    });
  } catch (error) {
    console.error(error);
  }
}

getEvents();
