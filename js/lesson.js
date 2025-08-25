let showSlider;

document.addEventListener("DOMContentLoaded", function () {
  getWeapons();
  showSlider = new Swiper(".showcase-carousel", {
    loop: true,
    slidesPerView: 3,
    speed: 1500,
    centeredSlides: true,
    navigation: {
      nextEl: ".showcase-navigation__next",
      prevEl: ".showcase-navigation__prev",
    },
  });

  document.querySelector("video").playbackRate = 3;
});
function showLoader() {
  document.getElementById("loader").style.display = "flex";
}

function hideLoader() {
  document.getElementById("loader").style.display = "none";
}
const weapon = "https://fortniteapi.io/v1/loot/list?lang=ru";
const KEY = "79cde983-a62a1291-c7e1cbbe-31bc06f3";

async function getWeapons() {
  try {
    showLoader();
    const response = await fetch(`${weapon}`, {
      headers: {
        Authorization: KEY,
      },
    });

    if (!response.ok) {
      throw new Error("Ошибка при получении магазина");
    }

    const data = await response.json();
    displayWeapon(data);
    console.log(data);
  } catch (error) {
    console.error(error);
  } finally {
    hideLoader();
  }
}

function displayWeapon(data) {
  const shopDiv = document.querySelector(".swiper-wrapper");
  shopDiv.innerHTML = ""; // очистка перед выводом

  data.weapons.forEach((item, index) => {
    if (item.type !== "standard") {
      const itemDiv = document.createElement("div");

      itemDiv.onclick = (e) => {
        getItemsForId(item.gameplayTags);
      };

      itemDiv.className = "swiper-slide showcase-carousel__item";
      itemDiv.innerHTML = `
       <div class="showcase-carousel__description">${
         item.description || "Описание отсутствует"
       }</div>
			<div class="showcase-carousel__image-wrapper">
      
				<div class="showcase-carousel__image-left">
					<div class="showcase-carousel__image" style="background-image: url(${
            item.images.icon
          });"></div>
				</div>
				<div class="showcase-carousel__image-right">
					<div class="showcase-carousel__image" style="background-image: url(${
            item.images.icon
          });"></div>
				</div>
			</div>
			<p>${item.name}</p>
				
        
    `;
      if (showSlider) showSlider.update();

      shopDiv.appendChild(itemDiv);
    }
  });
}

const weaponForId = "https://fortniteapi.io/v2/items/list?lang=ru";

async function getItemsForId(gameplayTags) {
  try {
    const response = await fetch(`${weaponForId}`, {
      headers: {
        Authorization: KEY,
      },
    });

    if (!response.ok) {
      throw new Error("Ошибка при получении магазина");
    }

    const data = await response.json();
    console.log(data);
    showTagsItems(data, gameplayTags);
    if (data.result === false) {
      throw new Error("API вернуло ошибку: " + (data.error || "Неизвестная"));
    }
  } catch (error) {
    console.error(error);
  }
}

function showTagsItems({ items }, gameplayTags) {
  // Если есть совпадение — возвращаем item, иначе ничего не возвращаем
}
