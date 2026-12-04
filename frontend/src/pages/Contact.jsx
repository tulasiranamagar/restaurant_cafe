import { useState, useEffect } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  Minus,
  Plus,
  CalendarDays,
  Users,
  Coffee,
  LoaderCircle,
  CheckCircle2,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaWhatsapp,
} from "react-icons/fa";

const API_URL = `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api`;

const getTodayDate = () => {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [contactLoading, setContactLoading] = useState(false);
  const [contactSuccess, setContactSuccess] = useState(false);
  const [contactError, setContactError] = useState("");

  
  const [reservation, setReservation] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    guests: 2,
    message: "",
  });

  const [reservationSubmitted, setReservationSubmitted] = useState(false);
  const [reservationLoading, setReservationLoading] = useState(false);
  const [reservationSuccess, setReservationSuccess] = useState(false);
  const [reservationError, setReservationError] = useState("");

  useEffect(() => {
    if (!submitted) return;

    const timeout = setTimeout(() => {
      setSubmitted(false);
    }, 5000);

    return () => clearTimeout(timeout);
  }, [submitted]);

  useEffect(() => {
    if (!reservationSubmitted) return;

    const timeout = setTimeout(() => {
      setReservationSubmitted(false);
    }, 5000);

    return () => clearTimeout(timeout);
  }, [reservationSubmitted]);

  useEffect(() => {
    if (!contactSuccess) return;

    const timeout = setTimeout(() => {
      setContactSuccess(false);
    }, 1500);

    return () => clearTimeout(timeout);
  }, [contactSuccess]);

  useEffect(() => {
    if (!reservationSuccess) return;

    const timeout = setTimeout(() => {
      setReservationSuccess(false);
    }, 1500);

    return () => clearTimeout(timeout);
  }, [reservationSuccess]);

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });

    setSubmitted(false);
    setContactError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.subject.trim() ||
      !formData.message.trim()
    ) {
      setContactError("Please complete all contact form fields.");
      return;
    }

    try {
      setContactLoading(true);
      setSubmitted(false);
      setContactSuccess(false);
      setContactError("");

      const response = await fetch(`${API_URL}/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          subject: formData.subject.trim(),
          message: formData.message.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to send your message.");
      }

      setSubmitted(true);
      setContactSuccess(true);

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      console.error("Contact form error:", error);

      setContactError(
        error.message || "Something went wrong. Please try again."
      );
    } finally {
      setContactLoading(false);
    }
  };

  const handleReservationChange = (event) => {
    setReservation({
      ...reservation,
      [event.target.name]: event.target.value,
    });

    setReservationSubmitted(false);
    setReservationError("");
  };

  const updateGuests = (amount) => {
    setReservation((current) => ({
      ...current,
      guests: Math.min(20, Math.max(1, current.guests + amount)),
    }));

    setReservationSubmitted(false);
    setReservationError("");
  };

  const handleReservationSubmit = async (event) => {
    event.preventDefault();

    if (
      !reservation.name.trim() ||
      !reservation.phone.trim() ||
      !reservation.date ||
      !reservation.time
    ) {
      setReservationError("Please complete all required reservation fields.");
      return;
    }

    if (reservation.date < getTodayDate()) {
      setReservationError("Please select today or a future date.");
      return;
    }

    try {
      setReservationLoading(true);
      setReservationSubmitted(false);
      setReservationSuccess(false);
      setReservationError("");

      const response = await fetch(`${API_URL}/reservations`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: reservation.name.trim(),
          email: reservation.email.trim(),
          phone: reservation.phone.trim(),
          date: reservation.date,
          time: reservation.time,
          guests: reservation.guests,
          message: reservation.message.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to submit your reservation."
        );
      }

      setReservationSubmitted(true);
      setReservationSuccess(true);
 
      setReservation({
        name: "",
        email: "",
        phone: "",
        date: "",
        time: "",
        guests: 2,
        message: "",
      });
    } catch (error) {
      console.error("Reservation form error:", error);

      setReservationError(
        error.message || "Something went wrong. Please try again."
      );
    } finally {
      setReservationLoading(false);
    }
  };

  const contactDetails = [
    {
      icon: MapPin,
      title: "Address",
      detail: "Bharatpur, Chitwan, Nepal",
    },
    {
      icon: Phone,
      title: "Phone",
      detail: "+977 9800000000",
    },
    {
      icon: Mail,
      title: "Email",
      detail: "hello@brewandbloom.com",
    },
    {
      icon: Clock,
      title: "Hours",
      detail: "Every day: 8:00 AM – 8:00 PM",
    },
  ];

  const socialLinks = [
    {
      icon: FaFacebookF,
      label: "Facebook",
      hoverColor: "hover:bg-[#1877F2]",
      url: "#",
    },
    {
      icon: FaInstagram,
      label: "Instagram",
      hoverColor: "hover:bg-[#E4405F]",
      url: "#",
    },
    {
      icon: FaWhatsapp,
      label: "WhatsApp",
      hoverColor: "hover:bg-[#25D366]",
      url: "#",
    },
  ];

  return (
    <main className="overflow-hidden bg-[#fffdf9]">

      <section className="relative flex min-h-[350px] items-center justify-center px-5 py-20 text-center">
        <img
          src="https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=1600&q=80"
          alt="Cozy coffee shop"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-[#21150f]/65" />

        <div className="relative z-10">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-amber-300">
            We'd love to hear from you
          </p>

          <h1 className="mt-4 text-5xl font-bold text-white md:text-6xl">
            Get in Touch
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-stone-200 md:text-base">
            Have a question, want to make a reservation, or simply say hello?
            We'd love to hear from you.
          </p>
        </div>
      </section>


      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:grid-cols-2 md:px-8">

        <div>
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-amber-800">
            Get in touch
          </p>

          <h2 className="mt-3 text-3xl font-bold text-[#38251d] md:text-4xl">
            We'd Love to Hear from You.
          </h2>

          <p className="mt-5 text-sm leading-7 text-stone-500">
            Have a question or want to share your experience? Send us a
            message. Whether it's about our menu, services, or reservations,
            we're always happy to help.
          </p>

          <div className="mt-9 grid gap-7 sm:grid-cols-2">
            {contactDetails.map((item) => {
              const Icon = item.icon;

              return (
                <div key={item.title} className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-800">
                    <Icon size={22} />
                  </div>

                  <div>
                    <h3 className="font-bold text-[#38251d]">
                      {item.title}
                    </h3>

                    <p className="mt-1 text-sm leading-6 text-stone-500">
                      {item.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-10 border-t border-stone-200 pt-7">
            <h3 className="font-bold text-[#38251d]">
              Follow Us
            </h3>

            <div className="mt-4 flex gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.label}
                    href={social.url}
                    aria-label={social.label}
                    onClick={(event) => {
                      if (social.url === "#") {
                        event.preventDefault();
                      }
                    }}
                    className={`flex h-11 w-11 items-center justify-center rounded-full bg-[#38251d] text-white transition ${social.hoverColor}`}
                  >
                    <Icon size={20} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>


        <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm md:p-9">
          <h3 className="text-2xl font-bold text-[#38251d]">
            Send Us a Message
          </h3>

          <p className="mt-2 text-sm text-stone-500">
            Fill in the details below and we'll be in touch.
          </p>

          {submitted && (
            <div
              role="status"
              className="mt-5 rounded-lg border border-green-200 bg-green-50 p-4 text-sm text-green-800"
            >
              Thank you! Your message has been submitted successfully.
            </div>
          )}

          {contactError && (
            <div
              role="alert"
              className="mt-5 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700"
            >
              {contactError}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-7 space-y-5">

            <div>
              <label htmlFor="name" className="mb-2 block text-sm font-semibold text-stone-700">
                Your Name
              </label>

              <input
                id="name"
                name="name"
                type="text"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                className="w-full rounded-lg border border-stone-300 px-4 py-3 text-sm outline-none transition focus:border-amber-700 focus:ring-2 focus:ring-amber-100"
              />
            </div>

            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-semibold text-stone-700">
                Email Address
              </label>

              <input
                id="email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                className="w-full rounded-lg border border-stone-300 px-4 py-3 text-sm outline-none transition focus:border-amber-700 focus:ring-2 focus:ring-amber-100"
              />
            </div>

            <div>
              <label htmlFor="subject" className="mb-2 block text-sm font-semibold text-stone-700">
                Subject
              </label>

              <input
                id="subject"
                name="subject"
                type="text"
                required
                value={formData.subject}
                onChange={handleChange}
                placeholder="What is this about?"
                className="w-full rounded-lg border border-stone-300 px-4 py-3 text-sm outline-none transition focus:border-amber-700 focus:ring-2 focus:ring-amber-100"
              />
            </div>

            <div>
              <label htmlFor="message" className="mb-2 block text-sm font-semibold text-stone-700">
                Your Message
              </label>

              <textarea
                id="message"
                name="message"
                required
                rows="5"
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message..."
                className="w-full resize-none rounded-lg border border-stone-300 px-4 py-3 text-sm outline-none transition focus:border-amber-700 focus:ring-2 focus:ring-amber-100"
              />
            </div>

            <button
              type="submit"
              disabled={contactLoading || contactSuccess}
              aria-busy={contactLoading}
              className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-4 text-sm font-bold text-white transition-all duration-300 disabled:cursor-not-allowed ${
                contactSuccess
                  ? "bg-green-700"
                  : "bg-[#38251d] hover:bg-amber-800 disabled:opacity-70"
              }`}
            >
              {contactLoading ? (
                <>
                  <LoaderCircle size={18} className="animate-spin" />
                  Sending...
                </>
              ) : contactSuccess ? (
                <>
                  <CheckCircle2 size={18} className="animate-in zoom-in duration-300" />
                  Message Sent
                </>
              ) : (
                <>
                  Send Message
                  <Send size={17} />
                </>
              )}
            </button>
          </form>
        </div>
      </section>


      <section className="bg-[#f7f2eb] px-5 py-20 md:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 text-center">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-amber-800">
              Come visit us
            </p>

            <h2 className="mt-3 text-3xl font-bold text-[#38251d] md:text-4xl">
              Find Us
            </h2>

            <p className="mt-4 text-sm leading-7 text-stone-500">
              We'd love to welcome you. Stop by and enjoy your favorite coffee.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm">
            <iframe
              title="Brew and Bloom location - Bharatpur, Chitwan"
              src="https://www.google.com/maps?q=Bharatpur,Chitwan,Nepal&output=embed"
              width="100%"
              height="420"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-sm text-stone-500">
            <MapPin size={17} className="text-amber-800" />
            Bharatpur, Chitwan, Nepal
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#2b1b14] px-5 py-20 md:px-8 md:py-24">

        <div className="absolute -left-20 -top-24 h-72 w-72 rounded-full bg-amber-600/10 blur-3xl" />
        <div className="absolute -bottom-28 -right-20 h-72 w-72 rounded-full bg-amber-500/10 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-4xl">

          <div className="mb-12 text-center">
            <div className="mb-5 flex justify-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-amber-500/15 text-amber-400">
                <Coffee size={28} />
              </div>
            </div>

            <p className="text-xs font-bold uppercase tracking-[0.25em] text-amber-400">
              Save your seat
            </p>

            <h2 className="mt-4 text-3xl font-bold text-white md:text-5xl">
              Make a Reservation
            </h2>

            <p className="mt-4 text-sm leading-7 text-stone-300 md:text-base">
              Book a table for your special occasions, coffee dates, and
              memorable moments.
            </p>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-xl md:p-10">

            {reservationSubmitted && (
              <div
                role="status"
                className="mb-6 rounded-lg border border-green-200 bg-green-50 p-4 text-sm leading-6 text-green-800"
              >
                Your reservation request has been submitted successfully!
                Our team will contact you to confirm your booking.
              </div>
            )}

            {reservationError && (
              <div
                role="alert"
                className="mb-6 rounded-lg border border-red-200 bg-red-50 p-4 text-sm leading-6 text-red-700"
              >
                {reservationError}
              </div>
            )}

            <form onSubmit={handleReservationSubmit}>
              <div className="grid gap-6 md:grid-cols-2">


                <div>
                  <label htmlFor="reservationName" className="mb-2 block text-sm font-semibold text-stone-700">
                    Your Name
                  </label>

                  <input
                    id="reservationName"
                    name="name"
                    type="text"
                    required
                    value={reservation.name}
                    onChange={handleReservationChange}
                    placeholder="Enter your name"
                    className="w-full rounded-lg border border-stone-300 px-4 py-3 text-sm outline-none transition focus:border-amber-700 focus:ring-2 focus:ring-amber-100"
                  />
                </div>


                <div>
                  <label htmlFor="reservationEmail" className="mb-2 block text-sm font-semibold text-stone-700">
                    Email Address
                    <span className="ml-2 font-normal text-stone-400">
                      (Optional)
                    </span>
                  </label>

                  <input
                    id="reservationEmail"
                    name="email"
                    type="email"
                    value={reservation.email}
                    onChange={handleReservationChange}
                    placeholder="Enter your email"
                    className="w-full rounded-lg border border-stone-300 px-4 py-3 text-sm outline-none transition focus:border-amber-700 focus:ring-2 focus:ring-amber-100"
                  />
                </div>


                <div>
                  <label htmlFor="reservationPhone" className="mb-2 block text-sm font-semibold text-stone-700">
                    Phone Number
                  </label>

                  <input
                    id="reservationPhone"
                    name="phone"
                    type="tel"
                    required
                    value={reservation.phone}
                    onChange={handleReservationChange}
                    placeholder="e.g. 9800000000"
                    className="w-full rounded-lg border border-stone-300 px-4 py-3 text-sm outline-none transition focus:border-amber-700 focus:ring-2 focus:ring-amber-100"
                  />
                </div>


                <div>
                  <label htmlFor="reservationDate" className="mb-2 block text-sm font-semibold text-stone-700">
                    Reservation Date
                  </label>

                  <div className="relative">
                    <CalendarDays
                      size={18}
                      className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-amber-800"
                    />

                    <input
                      id="reservationDate"
                      name="date"
                      type="date"
                      required
                      min={getTodayDate()}
                      value={reservation.date}
                      onChange={handleReservationChange}
                      className="w-full rounded-lg border border-stone-300 py-3 pr-4 pl-11 text-sm text-stone-600 outline-none transition focus:border-amber-700 focus:ring-2 focus:ring-amber-100"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="reservationTime" className="mb-2 block text-sm font-semibold text-stone-700">
                    Reservation Time
                  </label>

                  <div className="relative">
                    <Clock
                      size={18}
                      className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-amber-800"
                    />

                    <input
                      id="reservationTime"
                      name="time"
                      type="time"
                      required
                      min="08:00"
                      max="20:00"
                      value={reservation.time}
                      onChange={handleReservationChange}
                      className="w-full rounded-lg border border-stone-300 py-3 pr-4 pl-11 text-sm text-stone-600 outline-none transition focus:border-amber-700 focus:ring-2 focus:ring-amber-100"
                    />
                  </div>

                  <p className="mt-1 text-xs text-stone-400">
                    Available hours: 8:00 AM – 8:00 PM
                  </p>
                </div>
              </div>


              <div className="mt-7 rounded-xl bg-[#f7f2eb] p-5">
                <div className="flex flex-wrap items-center justify-between gap-5">
                  <div>
                    <div className="flex items-center gap-2 text-[#38251d]">
                      <Users size={20} />
                      <h3 className="font-bold">
                        Number of Guests
                      </h3>
                    </div>

                    <p className="mt-1 text-xs text-stone-500">
                      Select how many people will be joining.
                    </p>
                  </div>

                  <div className="flex items-center gap-4">
                    <button
                      type="button"
                      onClick={() => updateGuests(-1)}
                      disabled={reservation.guests <= 1 || reservationLoading}
                      aria-label="Decrease guests"
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-stone-300 bg-white text-[#38251d] transition hover:border-amber-700 hover:text-amber-800 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <Minus size={17} />
                    </button>

                    <span className="min-w-8 text-center text-xl font-bold text-[#38251d]">
                      {reservation.guests}
                    </span>

                    <button
                      type="button"
                      onClick={() => updateGuests(1)}
                      disabled={reservation.guests >= 20 || reservationLoading}
                      aria-label="Increase guests"
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-stone-300 bg-white text-[#38251d] transition hover:border-amber-700 hover:text-amber-800 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <Plus size={17} />
                    </button>
                  </div>
                </div>
              </div>

   
              <div className="mt-7">
                <label htmlFor="reservationMessage" className="mb-2 block text-sm font-semibold text-stone-700">
                  Special Requests / Notes
                  <span className="ml-2 font-normal text-stone-400">
                    (Optional)
                  </span>
                </label>

                <textarea
                  id="reservationMessage"
                  name="message"
                  rows="3"
                  value={reservation.message}
                  onChange={handleReservationChange}
                  placeholder="Any special requests? Let us know..."
                  className="w-full resize-none rounded-lg border border-stone-300 px-4 py-3 text-sm outline-none transition focus:border-amber-700 focus:ring-2 focus:ring-amber-100"
                />
              </div>


              <button
                type="submit"
                disabled={reservationLoading || reservationSuccess}
                aria-busy={reservationLoading}
                className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-4 text-sm font-bold text-white transition-all duration-300 disabled:cursor-not-allowed ${
                  reservationSuccess
                    ? "bg-green-700"
                    : "bg-amber-700 hover:bg-amber-800 disabled:opacity-70"
                }`}
              >
                {reservationLoading ? (
                  <>
                    <LoaderCircle size={18} className="animate-spin" />
                    Reserving...
                  </>
                ) : reservationSuccess ? (
                  <>
                    <CheckCircle2 size={18} className="animate-in zoom-in duration-300" />
                    Reservation Submitted
                  </>
                ) : (
                  <>
                    Reserve Table
                    <CalendarDays size={18} />
                  </>
                )}
              </button>

              <p className="mt-4 text-center text-xs leading-6 text-stone-400">
                Your reservation request will be submitted to our restaurant.
                Your booking is subject to confirmation by our team.
              </p>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Contact;
