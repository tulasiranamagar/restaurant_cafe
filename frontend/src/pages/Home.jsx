import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Coffee,
  ShoppingCart,
  Check,
  Leaf,
  Heart,
  Armchair,
  Truck,
  Star,
  Quote,
} from "lucide-react";

import menuData from "../utils/menuData";
import { useCart } from "../context/useCart";

function Home() {
  const { addToCart } = useCart();
  const [addedItem, setAddedItem] = useState(null);

  const featuredItems = [1, 2, 3, 5]
    .map((id) => menuData.find((item) => item.id === id))
    .filter(Boolean);

  const handleAddToCart = (item) => {
    addToCart(item);
    setAddedItem(item.id);

    setTimeout(() => {
      setAddedItem(null);
    }, 1200);
  };

  const features = [
    {
      icon: Leaf,
      title: "Fresh Ingredients",
      description:
        "Quality ingredients carefully selected for every dish and drink.",
    },
    {
      icon: Coffee,
      title: "Handcrafted",
      description:
        "Every cup is prepared with passion, care, and attention to detail.",
    },
    {
      icon: Armchair,
      title: "Cozy Atmosphere",
      description:
        "A welcoming space to relax, connect, and enjoy good moments.",
    },
    {
      icon: Truck,
      title: "Quick Service",
      description:
        "Enjoy a smooth ordering experience and freshly prepared favorites.",
    },
  ];

  const reviews = [
    {
      name: "Maya Gupta",
      initials: "MG",
      rating: 5,
      review:
        "The coffee is amazing, and the atmosphere is so welcoming. A perfect place to relax and enjoy a peaceful afternoon!",
    },
    {
      name: "James Wantaki",
      initials: "JW",
      rating: 5,
      review:
        "A perfect spot to work remotely. Great WiFi, amazing coffee, and the staff are incredibly friendly.",
    },
    {
      name: "Sonam Mahato",
      initials: "SM",
      rating: 4,
      review:
        "Loved the drinks and freshly baked treats. Everything was delicious, and I would definitely visit again.",
    },
    {
      name: "Alex Thapa",
      initials: "AT",
      rating: 5,
      review:
        "One of my favorite places to enjoy coffee. The cappuccino is excellent, and the atmosphere is wonderful.",
    },
  ];

  return (
    <main className="min-h-screen bg-[#faf7f2]">

      <section className="relative flex min-h-[600px] items-center overflow-hidden bg-[#2b1b14]">

    
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=1800"
            alt="Warm and welcoming coffee shop interior"
            className="h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-[#1c100b]/95 via-[#2b1b14]/80 to-[#2b1b14]/30" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-24 sm:px-10 lg:px-12">

          <div className="max-w-2xl">

            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-2 text-sm font-medium text-amber-300">
              <Coffee size={16} />
              Welcome to Brew & Bloom
            </div>

            <h1 className="mb-6 text-4xl font-bold leading-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
              Good Coffee.
              <br />
              Great Food.
              <br />
              <span className="text-amber-400">
                Better Moments.
              </span>
            </h1>

            <p className="mb-9 max-w-xl text-base leading-8 text-stone-300 sm:text-lg">
              Discover your favorite coffee, freshly baked treats, and
              delicious moments. Your perfect place to relax, connect,
              and enjoy something special.
            </p>

            <div className="flex flex-wrap gap-4">

              <Link
                to="/menu"
                className="inline-flex items-center gap-2 rounded-full bg-amber-600 px-7 py-3.5 text-sm font-bold text-white transition hover:bg-amber-700"
              >
                Explore Menu
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/50 px-7 py-3.5 text-sm font-bold text-white transition hover:border-amber-400 hover:bg-white/10"
              >
                Reserve a Table
              </Link>

            </div>

          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10">

        <div className="mb-12 flex flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left">

          <div>
            <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-amber-700">
              Made with Love
            </p>

            <h2 className="text-3xl font-bold text-[#2b1b14] sm:text-4xl">
              Today's Favorites
            </h2>

            <p className="mt-3 text-stone-600">
              Discover some of our featured coffee and bakery favorites.
            </p>
          </div>

          <Link
            to="/menu"
            className="inline-flex items-center gap-2 text-sm font-bold text-amber-800 transition hover:text-amber-600"
          >
            View Full Menu
            <ArrowRight size={18} />
          </Link>

        </div>

        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">

          {featuredItems.map((item) => (
            <article
              key={item.id}
              className="group overflow-hidden rounded-2xl border border-stone-100 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="relative h-56 overflow-hidden">

                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                />

                <span className="absolute left-4 top-4 rounded-full bg-amber-600 px-3 py-1.5 text-xs font-bold text-white shadow-sm">
                  Featured
                </span>

              </div>

              <div className="p-5">

                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-amber-700">
                  {item.category}
                </p>

                <h3 className="mb-2 text-lg font-bold text-[#2b1b14]">
                  {item.name}
                </h3>

                <p className="mb-5 min-h-[60px] text-sm leading-6 text-stone-500">
                  {item.description}
                </p>

                <div className="flex items-center justify-between gap-3">

                  <span className="text-lg font-bold text-[#38251d]">
                    Rs. {item.price}
                  </span>

                  <button
                    type="button"
                    onClick={() => handleAddToCart(item)}
                    className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-bold transition ${
                      addedItem === item.id
                        ? "bg-green-700 text-white"
                        : "bg-[#38251d] text-white hover:bg-amber-800"
                    }`}
                  >
                    {addedItem === item.id ? (
                      <>
                        <Check size={15} />
                        Added
                      </>
                    ) : (
                      <>
                        <ShoppingCart size={15} />
                        Add
                      </>
                    )}
                  </button>

                </div>
              </div>
            </article>
          ))}

        </div>
      </section>

      <section className="bg-[#f0e9df] px-5 py-20 sm:px-8">

        <div className="mx-auto max-w-7xl">

          <div className="mb-14 text-center">

            <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-amber-700">
              The Brew & Bloom Experience
            </p>

            <h2 className="text-3xl font-bold text-[#2b1b14] sm:text-4xl">
              Why Choose Us?
            </h2>

            <p className="mt-3 text-stone-600">
              More than just coffee — it's an experience.
            </p>

          </div>

          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">

            {features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <div
                  key={index}
                  className="rounded-2xl bg-white p-8 text-center shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-lg"
                >

                  <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-amber-100 text-amber-800">
                    <Icon size={29} />
                  </div>

                  <h3 className="mb-3 text-lg font-bold text-[#2b1b14]">
                    {feature.title}
                  </h3>

                  <p className="text-sm leading-7 text-stone-500">
                    {feature.description}
                  </p>

                </div>
              );
            })}

          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10">

        <div className="mb-14 text-center">

          <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-amber-700">
            Words from Our Community
          </p>

          <h2 className="text-3xl font-bold text-[#2b1b14] sm:text-4xl">
            What Our Customers Say
          </h2>

          <p className="mt-3 text-stone-600">
            A few kind words about the Brew & Bloom experience.
          </p>

        </div>

        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">

          {reviews.map((review) => (
            <article
              key={review.initials}
              className="rounded-2xl border border-stone-100 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
            >

              <div className="mb-5 flex items-center gap-3">

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#38251d] text-sm font-bold text-amber-100">
                  {review.initials}
                </div>

                <div>
                  <h3 className="text-sm font-bold text-[#2b1b14]">
                    {review.name}
                  </h3>

                  <p className="text-xs text-stone-400">
                    Customer
                  </p>
                </div>

              </div>

              <div
                className="mb-5 flex gap-1"
                aria-label={`${review.rating} out of 5 stars`}
              >
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={index}
                    size={17}
                    className={
                      index < review.rating
                        ? "fill-amber-400 text-amber-400"
                        : "text-stone-300"
                    }
                  />
                ))}
              </div>

              <p className="min-h-[120px] text-sm leading-7 text-stone-600">
                {review.review}
              </p>

            </article>
          ))}

        </div>

      </section>

      <section className="relative overflow-hidden bg-[#2b1b14] px-5 py-20 text-center sm:px-8">

        <div className="absolute -left-20 -top-24 h-72 w-72 rounded-full bg-amber-600/10 blur-3xl" />

        <div className="absolute -bottom-28 -right-20 h-72 w-72 rounded-full bg-amber-500/10 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-3xl">

          <div className="mb-5 flex justify-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-amber-500/15 text-amber-400">
              <Heart size={28} />
            </div>
          </div>

          <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-amber-400">
            Your Table Is Waiting
          </p>

          <h2 className="mb-5 text-3xl font-bold text-white sm:text-4xl md:text-5xl">
            Make Every Moment Special
          </h2>

          <p className="mx-auto mb-9 max-w-xl text-base leading-7 text-stone-300">
            Whether it's a coffee date, a casual catch-up, or a relaxing
            afternoon, we'd love to welcome you to Brew & Bloom.
          </p>

          <div className="flex flex-wrap justify-center gap-4">

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-amber-600 px-7 py-3.5 text-sm font-bold text-white transition hover:bg-amber-700"
            >
              Reserve a Table
              <ArrowRight size={18} />
            </Link>

            <Link
              to="/menu"
              className="inline-flex items-center gap-2 rounded-full border border-white/40 px-7 py-3.5 text-sm font-bold text-white transition hover:bg-white/10"
            >
              Explore Menu
            </Link>

          </div>

        </div>
      </section>

    </main>
  );
}

export default Home;
