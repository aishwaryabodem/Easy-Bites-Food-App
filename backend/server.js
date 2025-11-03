const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 4000;

app.use(cors());

const foods = [
  { id: 1, name: "Margherita Pizza", price: 180, image: "pizza1.jpg" },
  { id: 2, name: "Cheese Burst Pizza", price: 220, image: "pizza2.jpg" },
  { id: 3, name: "Veggie Delight Pizza", price: 200, image: "pizza3.jpg" },
  { id: 4, name: "Paneer Tikka Pizza", price: 250, image: "pizza4.jpg" },
  { id: 5, name: "Classic Fries", price: 80, image: "fries.jpg" },
  { id: 6, name: "Peri Peri Fries", price: 100, image: "fries2.jpg" },
  { id: 7, name: "Cheese Garlic Bread", price: 120, image: "bread.jpg" },
  { id: 8, name: "Stuffed Garlic Bread", price: 130, image: "bread2.jpg" },
  { id: 9, name: "Veg Burger", price: 150, image: "burger1.jpg" },
  { id: 10, name: "Paneer Burger", price: 170, image: "burger2.jpg" },
  { id: 11, name: "Cold Coffee", price: 90, image: "coffee.jpg" },
  { id: 12, name: "Chocolate Shake", price: 120, image: "shake.jpg" },
  { id: 13, name: "Choco Lava Cake", price: 140, image: "cake.jpg" },
  { id: 14, name: "French Toast", price: 110, image: "toast.jpg" },
  { id: 15, name: "Mojito", price: 100, image: "mojito.jpg" }
];

app.get("/api/foods", (req, res) => {
  res.json(foods);
});

app.listen(PORT, () => {
  console.log(`✅ Easy Bites backend running at http://localhost:${PORT}`);
});
