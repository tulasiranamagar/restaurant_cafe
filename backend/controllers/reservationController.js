const Reservation = require("../models/Reservation");

const createReservation = async (req, res, next) => {
  try {
    const { name, email, phone, date, time, guests, message } = req.body;

    if (!name || !phone || !date || !time || guests === undefined) {
      return res.status(400).json({
        success: false,
        message: "Please complete all required reservation fields.",
      });
    }

    const guestCount = Number(guests);

    if (!Number.isInteger(guestCount) || guestCount < 1 || guestCount > 20) {
      return res.status(400).json({
        success: false,
        message: "Guest count must be between 1 and 20.",
      });
    }

    const reservationDate = new Date(date);

    if (Number.isNaN(reservationDate.getTime())) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid reservation date.",
      });
    }

    if (reservationDate < new Date(new Date().setHours(0, 0, 0, 0))) {
      return res.status(400).json({
        success: false,
        message: "Reservation date cannot be in the past.",
      });
    }

    const reservation = await Reservation.create({
      name: name.trim(),
      email: email ? email.trim() : "",
      phone: phone.trim(),
      date: reservationDate,
      time,
      guests: guestCount,
      message: message || "",
    });

    return res.status(201).json({
      success: true,
      message: "Your reservation request has been submitted.",
      data: reservation,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { createReservation };
