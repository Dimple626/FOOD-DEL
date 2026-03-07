import FormData from "form-data";
import fs from "fs";
import path from "path";
import fetch from "node-fetch";

const API_URL = "http://localhost:4001/api/food/add";

// Map of all "Top dishes near you" items to seed via the same API
const dishes = [
  { name: "Greek salad", price: 12, category: "Salad", imageFile: "food_1.png" },
  { name: "Veg salad", price: 18, category: "Salad", imageFile: "food_2.png" },
  { name: "Clover Salad", price: 16, category: "Salad", imageFile: "food_3.png" },
  { name: "Chicken Salad", price: 24, category: "Salad", imageFile: "food_4.png" },
  { name: "Lasagna Rolls", price: 14, category: "Rolls", imageFile: "food_5.png" },
  { name: "Peri Peri Rolls", price: 12, category: "Rolls", imageFile: "food_6.png" },
  { name: "Chicken Rolls", price: 20, category: "Rolls", imageFile: "food_7.png" },
  { name: "Veg Rolls", price: 15, category: "Rolls", imageFile: "food_8.png" },
  { name: "Ripple Ice Cream", price: 14, category: "Deserts", imageFile: "food_9.png" },
  { name: "Fruit Ice Cream", price: 22, category: "Deserts", imageFile: "food_10.png" },
  { name: "Jar Ice Cream", price: 10, category: "Deserts", imageFile: "food_11.png" },
  { name: "Vanilla Ice Cream", price: 12, category: "Deserts", imageFile: "food_12.png" },
  { name: "Chicken Sandwich", price: 12, category: "Sandwich", imageFile: "food_13.png" },
  { name: "Vegan Sandwich", price: 18, category: "Sandwich", imageFile: "food_14.png" },
  { name: "Grilled Sandwich", price: 16, category: "Sandwich", imageFile: "food_15.png" },
  { name: "Bread Sandwich", price: 24, category: "Sandwich", imageFile: "food_16.png" },
  { name: "Cup Cake", price: 14, category: "Cake", imageFile: "food_17.png" },
  { name: "Vegan Cake", price: 12, category: "Cake", imageFile: "food_18.png" },
  { name: "Butterscotch Cake", price: 20, category: "Cake", imageFile: "food_19.png" },
  { name: "Sliced Cake", price: 15, category: "Cake", imageFile: "food_20.png" },
  { name: "Garlic Mushroom", price: 14, category: "Pure Veg", imageFile: "food_21.png" },
  { name: "Fried Cauliflower", price: 22, category: "Pure Veg", imageFile: "food_22.png" },
  { name: "Mix Veg Pulao", price: 10, category: "Pure Veg", imageFile: "food_23.png" },
  { name: "Rice Zucchini", price: 12, category: "Pure Veg", imageFile: "food_24.png" },
  { name: "Cheese Pasta", price: 12, category: "Pasta", imageFile: "food_25.png" },
  { name: "Tomato Pasta", price: 18, category: "Pasta", imageFile: "food_26.png" },
  { name: "Creamy Pasta", price: 16, category: "Pasta", imageFile: "food_27.png" },
  { name: "Chicken Pasta", price: 24, category: "Pasta", imageFile: "food_28.png" },
  { name: "Buttter Noodles", price: 14, category: "Noodles", imageFile: "food_29.png" },
  { name: "Veg Noodles", price: 12, category: "Noodles", imageFile: "food_30.png" },
  { name: "Somen Noodles", price: 20, category: "Noodles", imageFile: "food_31.png" },
  { name: "Cooked Noodles", price: 15, category: "Noodles", imageFile: "food_32.png" },
];

// When run from Backend folder, frontend assets live at ../frontend/src/assets
const FRONTEND_ASSETS_DIR = path.resolve(process.cwd(), "../frontend/src/assets");

async function seedOne(dish) {
  const imagePath = path.join(FRONTEND_ASSETS_DIR, dish.imageFile);
  if (!fs.existsSync(imagePath)) {
    console.warn(`Skipping ${dish.name}: image file not found at ${imagePath}`);
    return;
  }

  const fd = new FormData();
  fd.append("name", dish.name);
  fd.append("description", "Food provides essential nutrients for overall health and well-being");
  fd.append("price", String(dish.price));
  fd.append("category", dish.category);
  fd.append("image", fs.createReadStream(imagePath));

  const res = await fetch(API_URL, {
    method: "POST",
    body: fd,
    headers: fd.getHeaders(),
  });

  const text = await res.text();
  console.log(`Seed "${dish.name}" → status ${res.status}: ${text}`);
}

async function main() {
  for (const dish of dishes) {
    try {
      await seedOne(dish);
    } catch (e) {
      console.error(`Error seeding "${dish.name}":`, e?.message || e);
    }
  }
}

main();

