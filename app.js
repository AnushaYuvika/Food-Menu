document.addEventListener("DOMContentLoaded", getMenu);

// Menu Function

function getMenu() {
  const menuContainer = document.querySelector("#menuItems");
  menuContainer.innerHTML = "";

  fetch("menu.json")
    .then((response) => {
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      return response.json();
    })

    .then((data) => {
      data.forEach((item) => {
        const card = document.createElement("div");
        card.classList.add("menu-card");
        card.innerHTML = `
          <img src="${item.imgSrc}" alt="${item.name}" />
          <div class="menu-details">
            <div class="menu-info">
              <h4>${item.name}</h4>
              <p>$${item.price.toFixed(2)}/-</p>
            </div>
            <button class="add-btn"><i class="fa-solid fa-plus"></i></button>
          </div>
        `;

        menuContainer.appendChild(card);
        const btn = card.querySelector(".add-btn");
        btn.addEventListener("click", () => {
          TakeOrder().then((order) => {
            localStorage.setItem("userOrder", JSON.stringify(order));
            window.location.href = "orders.html";
          });
      });
    });
  })

  .catch((error) => {
    console.error("Error fetching menu:", error);
    menuContainer.innerHTML = "<p>Failed to load menu items.</p>";
  });
}





// Take Order
function TakeOrder() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      fetch("menu.json")
        .then((response) => response.json())
        .then((data) => {
          const randomBurgers = [];
          for (let i = 0; i < 3; i++) {
            const randomIndex = Math.floor(Math.random() * data.length);
            randomBurgers.push(data[randomIndex]);
          }

          const order = { order: randomBurgers };
          console.log("Order placed:", order);
          resolve(order);
        })
        .catch((err) => reject("Failed to take order: " + err));
    }, 2500);
  });
}
