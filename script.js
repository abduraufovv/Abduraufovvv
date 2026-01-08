let box = document.querySelector(".box");
let apiURL = "https://dummyjson.com/carts";

function apiFunk(url) {
  fetch(url)
    .then(res => res.json())
    .then(data => {

      let allProducts = data.carts.flatMap(cart => cart.products);


      allProducts.map(item => {
        let titleText = document.createElement("h2");
        let priceText = document.createElement("p");
        let quantityText = document.createElement("h6");
        let itemBox = document.createElement("article");
        itemBox.setAttribute("class", "item");

        titleText.textContent = item.title;
        priceText.textContent = "Price: $" + item.price;
        quantityText.textContent = "Quantity: " + item.quantity;

        if (item.price > 40) {
          itemBox.append(titleText, priceText, quantityText);
          box.append(itemBox);
        }
      });
    })
    .catch(err => {
      console.error("Xatolik:", err);
      box.innerHTML = "<p>Xatolik yuz berdi 😢</p>";
    });
}

apiFunk(apiURL);
