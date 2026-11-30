const Menu = require("../models/Menu");

const getMenu = async (req, res) => {
  const menu = await Menu.find({ available: true }).sort({ category: 1, name: 1 });
  res.status(200).json({ success: true, count: menu.length, data: menu });
};

module.exports = { getMenu };
