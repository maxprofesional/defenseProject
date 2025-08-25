const KEY = "79cde983-a62a1291-c7e1cbbe-31bc06f3";

const tochki = "https://fortniteapi.io/v2/game/poi?lang=ru";
const cosmeticItems = "https://fortniteapi.io/v2/items/sets?lang=ru";
const items = "https://fortniteapi.io/v2/items/list?lang=ru";
const shops = "https://fortniteapi.io/v2/shop?lang=ru";
const getsItemId = "https://fortniteapi.io/v2/items/get?lang=ru";
const upcomingItems = "https://fortniteapi.io/v2/items/upcoming?lang=en";
const currentMap = "https://media.fortniteapi.io/images/map.png";
const weapon = "https://fortniteapi.io/v1/loot/list?lang=ru";

const shop_block = document.querySelector("#shop_block");
function showLoader() {
  document.getElementById("loader").style.display = "flex";
}

function hideLoader() {
  document.getElementById("loader").style.display = "none";
}

async function getItemsForId(itemId, itemDiv, event) {
  console.log(itemId);
  try {
    const response = await fetch(`${getsItemId}&id=${itemId}`, {
      headers: {
        Authorization: KEY,
      },
    });

    if (!response.ok) {
      throw new Error("Ошибка при получении магазина");
    }

    const data = await response.json();
    console.log(data);

    event.type === "mouseenter" ? addGrants(data, itemDiv) : openModal2(data);
  } catch (error) {
    console.error(error);
  }
}
async function getFortniteShop() {
  try {
    showLoader();
    const response = await fetch(shops, {
      headers: {
        Authorization: KEY,
      },
    });

    if (!response.ok) {
      throw new Error("Ошибка при получении магазина");
    }

    const data = await response.json();
    displayShop(data);
    console.log(data);
  } catch (error) {
    console.error(error);
  } finally {
    hideLoader();
  }
}

function addGrants({ item }, itemDiv) {
  const grantsGrid = itemDiv.querySelector(".grants-grid");
  grantsGrid.innerHTML = "";
  grantsGrid.style.display = "block";
  // проверяем, есть ли grants
  if (item.grants && item.grants.length > 0) {
    item.grants.forEach((grant) => {
      const img = document.createElement("img");
      img.src = grant.images?.icon || "../img/noImg.png";
      img.className = "grant-icon";
      grantsGrid.appendChild(img);
    });
  } else {
    grantsGrid.textContent = "Не имеет комплекта";
  }
  grantsGrid.classList.add("show");

  itemDiv.onmouseleave = () => {
    grantsGrid.classList.remove("show");
  };
}

function renderSparksSong(data) {
  render(data, shop_block.querySelector("#sparksSong"));
}
function renderShoes(data) {
  render(data, shop_block.querySelector("#shoes"));
}
function renderGlider(data) {
  render(data, shop_block.querySelector("#glider"));
}
function renderBackpack(data) {
  render(data, shop_block.querySelector("#backpack"));
}
function renderBundle(data) {
  const element = shop_block.querySelector("#shop");
  render(data, element);
}
// function renderSparks_guitar(data) {
//   render(data, parent);
// }
// function renderPickaxe(data) {
//   render(data, shop_block.getElementsById("sparksSong"));
// }
// function renderOutfit(data) {
//   render(data, shop_block.getElementsById("sparksSong"));
// }
// function renderRemote(data) {
//   render(data, parent);
// }
// function renderWrap(data) {
//   render(data, parent);
// }
// function renderVehicle_wheel(data) {
//   render(data, parent);
// }

// function renderVehicle_body(data) {
//   render(data, parent);
// }
// function renderSparks_keyboard(data) {
//   render(data, parent);
// }
// function renderSparks_bass(data) {
//   render(data, parent);
// }
// function renderSparks_microphone(data) {
//   render(data, parent);
// }

const rarityColors = {
  Common: "#BEBEBE",
  Uncommon: "#1EFF00",
  Rare: "#0070DD",
  Epic: "#A335EE",
  Legendary: "#FF8000",
};

function render(data, parent) {
  let offset = parseInt(parent.dataset.offset || "0", 10);

  const pageSize = 6;

  if (!parent.querySelector("h1")) {
    const h1 = document.createElement("h1");
    h1.textContent = parent.dataset.type;
    h1.style.width = "100%";
    parent.appendChild(h1);
  }

  let paginationBtn = parent.querySelector(".pagination-btn");
  if (!paginationBtn) {
    paginationBtn = document.createElement("span");
    paginationBtn.className = "pagination-btn";
    paginationBtn.textContent = "Показать ещё";
    paginationBtn.style.cursor = "pointer";
    paginationBtn.style.display = "none";
    parent.appendChild(paginationBtn);
  }

  let count = 0;
  const uniqueTypes = new Set();

  for (let i = offset; i < data.shop.length && count < pageSize; i++) {
    const item = data.shop[i];

    if (item.mainType === parent.dataset.type) {
      count++;
      const itemDiv = document.createElement("div");
      itemDiv.className = "card";

      itemDiv.onclick = (e) => getItemsForId(item.mainId, itemDiv, e);
      itemDiv.onmouseenter = (e) => getItemsForId(item.mainId, itemDiv, e);

      itemDiv.innerHTML = `
        <div class="card-image">
          <img src="${item.displayAssets[0]?.full_background}" />
        </div>
        <div class="card-content">
          <p>${item.displayDescription || "Я лучше промолчу"}</p>
        </div>
        <div class="grants-grid"></div>
      `;

      parent.insertBefore(itemDiv, paginationBtn);
    }
  }

  uniqueTypes.forEach((item) => {
    console.log(item);
  });

  offset += count;
  parent.dataset.offset = offset;

  if (
    offset <
    data.shop.filter((item) => item.mainType === parent.dataset.type).length
  ) {
    paginationBtn.style.display = "block";
  } else {
    paginationBtn.style.display = "none";
  }

  paginationBtn.onclick = () => {
    render(data, parent);
  };
}

function displayShop(data) {
  renderBundle(data);
  renderSparksSong(data);
  renderShoes(data);
  renderGlider(data);
  renderBackpack(data);
}
// Запуск
getFortniteShop();

const modal2 = document.getElementById("itemModal");
const closeBtn = document.querySelector(".close");
// .style.border = `3px solid ${
//    rarityColors[item.rarity.id]}
//
// Функция открыттия модалку2
function openModal2({ item }) {
  document.querySelector(".modal-content2").style.border = `6px solid ${
    rarityColors[item.rarity.id]
  }`;
  document.getElementById("itemImage").src =
    item.images.icon || item.displayAssets[0]?.url;
  document.getElementById("itemName").textContent = item.name;

  document.getElementById("itemRarity").textContent = item.rarity.name;
  document.getElementById("itemRarity").style.backgroundColor =
    rarityColors[item.rarity.id];

  document.getElementById("itemDescription").textContent =
    item.description || "Описание отсутствует.";
  document.getElementById("itemPrice").textContent = item.price || "—";
  document.getElementById("itemRelease").textContent = item.releaseDate || "—";
  document.getElementById("itemLast").textContent = item.lastAppearance || "—";
  document.getElementById("itemCount").textContent =
    item.shopHistory?.length || 0;
  document.getElementById("itemIntro").textContent =
    item.introduction?.text || "—";

  document.getElementById("itemSet").textContent = item.set?.name || "—";

  const tagsContainer = document.getElementById("itemTags");
  tagsContainer.innerHTML = "";
  if (item.gameplayTags && item.gameplayTags.length > 0) {
    item.gameplayTags.forEach((tag) => {
      const li = document.createElement("li");
      li.textContent = tag;
      tagsContainer.appendChild(li);
    });
  } else {
    const li = document.createElement("li");
    li.textContent = "Нет тегов";
    tagsContainer.appendChild(li);
  }

  modal2.style.display = "block";
}

// Закрыть по кнопке
closeBtn.onclick = () => {
  modal2.style.display = "none";
};

// Закрыть по клику вне окна
window.onclick = (event) => {
  if (event.target === modal2) {
    modal2.style.display = "none";
  }
};
