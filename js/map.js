const KEY = "79cde983-a62a1291-c7e1cbbe-31bc06f3";

const map = "https://fortniteapi.io/v2/game/poi?lang=ru";

const urlOldMaps = "https://fortniteapi.io/v1/maps/list";

async function getItemsForId() {
  try {
    const response = await fetch(`${urlOldMaps}`, {
      headers: {
        Authorization: KEY,
      },
    });

    if (!response.ok) {
      throw new Error("Ошибка при получении магазина");
    }

    const data = await response.json();
    console.log(data);
    renderOldMap(data);
    if (data.result === false) {
      throw new Error("API вернуло ошибку: " + (data.error || "Неизвестная"));
    }
  } catch (error) {
    console.error(error);
  }
}
getItemsForId();

function renderOldMap({ maps }) {
  const oldmapsContainer = document.getElementById("oldMap");
  if (!oldmapsContainer) return;

  oldmapsContainer.innerHTML = ""; // очищаем контейнер

  maps.forEach((map) => {
    const card = document.createElement("div");
    card.classList.add("mapCard");

    card.innerHTML = `
      <img src="${map.url}" alt="${map.url}" class="mapCard_img">
      <h3 class="mapCard_title">${map.patchVersion}</h3>
      <p class="mapCard_desc">${map.patchVersion}</p>
    `;

    // клик по карте — открыть модалку
    card.addEventListener("click", () => {
      const modal = document.getElementById("mapModal");
      const modalImg = document.getElementById("modalMapImg");
      const caption = document.getElementById("modalMapCaption");

      modal.style.display = "flex";
      modalImg.src = map.urlPOI;
      caption.textContent = map.patchVersion + " — " + map.patchVersion;
    });

    oldmapsContainer.appendChild(card);
  });
}

// Закрытие модалки
const modal3 = document.getElementById("mapModal");
const span = document.querySelector(".modalMap_close");
span.onclick = () => {
  modal.style.display = "none";
};
window.onclick = (event) => {
  if (event.target === modal3) {
    modal3.style.display = "none";
  }
};

async function loadPOI() {
  const poiData = await getPoiData();
  const response = await fetch(map, { headers: { Authorization: KEY } });
  const data = await response.json();
  const container = document.getElementById("map-container");
  const poiPopup = document.querySelector("#poi-popup");
  const popupTitle = document.querySelector("#popup-title");
  const popupDescription = document.querySelector("#popup-description");

  data.list.forEach((poi) => {
    const point = document.createElement("div");
    point.classList.add("poi");
    point.style.left = (poi.x / 2048) * container.offsetWidth + "px";
    point.style.top = (poi.y / 2048) * container.offsetHeight + "px";

    point.addEventListener("mouseenter", () => {
      const item = poiData.find((i) => i.id === poi.id);
      if (!item) return;

      poiPopup.style.left = point.offsetLeft + 120 + "px";
      poiPopup.style.top = point.offsetTop + 200 + "px";
      popupTitle.textContent = item.name;
      popupDescription.textContent = item.description;

      poiPopup.classList.remove("hide");
      poiPopup.classList.add("show");
    });

    point.addEventListener("mouseleave", () => {
      poiPopup.classList.remove("show");
      poiPopup.classList.add("hide");
    });

    container.appendChild(point);
  });
}

async function getPoiData() {
  const response = await fetch("../data/mapPoi.json");
  const data = await response.json();
  return data;
}

loadPOI();
