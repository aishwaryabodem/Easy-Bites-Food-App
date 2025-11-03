var backendURL = "http://localhost:4000/api/foods";

window.onload = function () {
  var menuList = document.getElementById("menuList");
  var foodSelect = document.getElementById("foodSelect");

  var request = new XMLHttpRequest();
  request.open("GET", backendURL, true);

  request.onload = function () {
    if (request.status === 200) {
      var foods = JSON.parse(request.responseText);

      if (menuList) {
        menuList.innerHTML = "";
        for (var i = 0; i < foods.length; i++) {
          var food = foods[i];
          var item = document.createElement("div");
          item.className = "menu-item";
          item.innerHTML =
            "<img src='images/" + food.image + "'>" +
            "<h3>" + food.name + "</h3>" +
            "<p>₹" + food.price + "</p>";
          menuList.appendChild(item);
        }
      }

      if (foodSelect) {
        foodSelect.innerHTML = "";
        for (var j = 0; j < foods.length; j++) {
          var opt = document.createElement("option");
          opt.value = foods[j].name;
          opt.textContent = foods[j].name;
          foodSelect.appendChild(opt);
        }
      }
    }
  };

  request.send();
};

function placeOrder() {
  var food = document.getElementById("foodSelect").value;
  var qty = document.getElementById("qty").value;
  var result = document.getElementById("orderResult");
  if (food && qty > 0) {
    result.textContent = "✅ Order placed for " + qty + " " + food + "(s).";
  } else {
    result.textContent = "❌ Please select an item and quantity.";
  }
}
