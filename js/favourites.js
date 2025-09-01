window.favorites = [];

// Render favourites section
function renderFavourites() {
  const favList = document.querySelector(".favourites-list");
  favList.innerHTML = "";

  if (window.favorites.length === 0) {
    favList.innerHTML = `<p class="empty-msg"> No favourites yet. Go add some</p>`;
    return;
  }

  window.favorites.forEach((meal) => {
    favList.innerHTML += `
      <div class="meal-card">
        <img src="${meal.img}" alt="${meal.name}">
        <h3>${meal.name}</h3>
        <p>${meal.kcal}</p>
        <span>${meal.tag}</span>
        <i class="fa-solid fa-star favorite-icon" data-id="${meal.name}"></i>
      </div>
    `;
  });

  // attach remove events for favourites stars
  document
    .querySelectorAll(".favourites-list .favorite-icon")
    .forEach((star) => {
      star.addEventListener("click", function (e) {
        e.stopPropagation(); // prevents opening modal
        const mealId = this.getAttribute("data-id");
        const card = this.closest(".meal-card");
        showCardMessage(card, "Removed from favourites");
        // remove from favourites
        window.favorites = window.favorites.filter(
          (fav) => fav.name !== mealId
        );

        renderFavourites();
        updateMainStars(); // sync main meals list
      });
    });
}

function showCardMessage(starElement, text) {
  // Create message element
  const msg = document.createElement("div");
  msg.className = "card-message";
  msg.textContent = text;

  // Position near clicked star
  const rect = starElement.getBoundingClientRect();
  msg.style.position = "absolute";
  msg.style.top = `${rect.top + window.scrollY - 25}px`;
  msg.style.left = `${rect.left + window.scrollX + 25}px`;

  document.body.appendChild(msg);

  // Animate & remove after 1.5s
  setTimeout(() => {
    msg.style.opacity = "0";
    setTimeout(() => msg.remove(), 300);
  }, 1500);
}

// Attach toggle events for main meals list
function attachFavoriteEvents() {
  document.querySelectorAll(".meals-list .favorite-icon").forEach((star) => {
    star.addEventListener("click", function (e) {
      e.stopPropagation(); // prevents opening modal
      const mealId = this.getAttribute("data-id");

      const meal = window.currentMeals.find((m) => m.name === mealId);
      if (!meal) return;
      let messageText = "";

      if (window.favorites.some((fav) => fav.name === meal.name)) {
        // Remove from favourites
        window.favorites = window.favorites.filter(
          (fav) => fav.name !== meal.name
        );
        messageText = "Removed from favourites";
      } else {
        // Add to favourites
        window.favorites.push(meal);
        messageText = "Added to favourites";
      }

      updateMainStars();
      renderFavourites();
      showCardMessage(this, messageText);
    });
  });
}

// Sync stars in main meals list
function updateMainStars() {
  document.querySelectorAll(".meals-list .favorite-icon").forEach((star) => {
    const mealId = star.getAttribute("data-id");
    if (window.favorites.some((fav) => fav.name === mealId)) {
      star.classList.remove("fa-regular");
      star.classList.add("fa-solid");
    } else {
      star.classList.remove("fa-solid");
      star.classList.add("fa-regular");
    }
  });
}

// Make these functions available to main.js
window.attachFavoriteEvents = attachFavoriteEvents;
window.renderFavourites = renderFavourites;
window.updateMainStars = updateMainStars;
