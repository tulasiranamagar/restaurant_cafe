require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("./config/db");
const Menu = require("./models/Menu");

const menuData = [
  {
    name: "Classic Cappuccino",
    category: "Coffee",
    price: 220,
    description: "Rich espresso topped with silky steamed milk and foam.",
    image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=700",
  },
  {
    name: "Caramel Latte",
    category: "Coffee",
    price: 260,
    description: "Smooth espresso blended with milk and sweet caramel.",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=700",
  },
  {
    name: "Iced Americano",
    category: "Cold Drinks",
    price: 190,
    description: "Bold espresso served over ice for a refreshing finish.",
    image: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=700",
  },
  {
    name: "Iced Mocha",
    category: "Cold Drinks",
    price: 280,
    description: "Chocolate, espresso, and cold milk come together perfectly.",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=700",
  },
  {
    name: "Chocolate Croissant",
    category: "Bakery",
    price: 180,
    description: "Flaky, buttery pastry filled with delicious chocolate.",
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=700",
  },
  {
    name: "Blueberry Muffin",
    category: "Bakery",
    price: 160,
    description: "Freshly baked muffin packed with juicy blueberries.",
    image: "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=700",
  },
];

const seedMenu = async () => {
  try {
    await connectDB();

    const operations = menuData.map((item) => ({
      updateOne: {
        filter: { name: item.name },
        update: { $set: item },
        upsert: true,
      },
    }));

    await Menu.bulkWrite(operations);

    const count = await Menu.countDocuments();

    console.log("Menu seeded successfully!");
    console.log(`Total menu items in database: ${count}`);
  } catch (error) {
    console.error("Menu seeding failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

seedMenu();
