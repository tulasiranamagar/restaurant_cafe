const ContactMessage = require("../models/ContactMessage");

const createContactMessage = async (req, res) => {
  const { name, email, subject, message } = req.body;

  if (!name || !email || !subject || !message) {
    return res.status(400).json({
      success: false,
      message: "Please complete all contact form fields.",
    });
  }

  const contact = await ContactMessage.create({
    name,
    email,
    subject,
    message,
  });

  res.status(201).json({
    success: true,
    message: "Your message has been sent successfully.",
    data: contact,
  });
};

module.exports = { createContactMessage };
