import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/useCart";
import toast from "react-hot-toast";

import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  Truck,
  Store,
  MapPin,
  CreditCard,
  CheckCircle2,
  ArrowLeft,
  ShoppingCart,
  Receipt,
  Banknote,
} from "lucide-react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";
const DELIVERY_FEE = 50;

function Cart() {
  const {
    cartItems,
    cartCount,
    cartTotal,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  const [customer, setCustomer] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    notes: "",
  });

  const [orderType, setOrderType] = useState("delivery");
  const [paymentMethod, setPaymentMethod] = useState("cod");

  const [placedOrder, setPlacedOrder] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const deliveryFee = orderType === "delivery" ? DELIVERY_FEE : 0;
  const finalTotal = cartTotal + deliveryFee;

  const handleChange = (event) => {
    setCustomer({
      ...customer,
      [event.target.name]: event.target.value,
    });
  };

  const handleCheckout = async (event) => {
    event.preventDefault();

    if (cartItems.length === 0 || submitting) return;

    try {
      setSubmitting(true);

      const invalidItem = cartItems.find(
        (item) =>
          !item._id ||
          typeof item._id !== "string" ||
          !/^[a-f\d]{24}$/i.test(item._id)
      );

      if (invalidItem) {
        throw new Error(
          `Invalid product ID for ${invalidItem.name}. Please remove it and add the product again.`
        );
      }

      const orderPayload = {
        customer: {
          name: customer.name.trim(),
          email: customer.email.trim(),
          phone: customer.phone.trim(),
          address: customer.address.trim(),
        },
        orderType,
        paymentMethod,
        notes: customer.notes.trim(),
        items: cartItems.map((item) => ({
          menuItemId: item._id,
          quantity: item.quantity,
        })),
      };

      const response = await fetch(`${API_URL}/api/orders`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(orderPayload),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Unable to place your order."
        );
      }

      setPlacedOrder(result.data);
      clearCart();

    } catch (error) {
      console.error("Checkout error:", error);

      toast.error(
        error.message || "Something went wrong. Please try again."
      );

    } finally {
      setSubmitting(false);
    }
  };

  if (placedOrder) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-[#fffdf9] px-5 py-20">
        <div className="w-full max-w-xl text-center">
          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-green-100 text-green-700">
            <CheckCircle2 size={52} />
          </div>

          <p className="mt-7 text-xs font-bold uppercase tracking-[0.25em] text-amber-800">
            Order Confirmed
          </p>

          <h1 className="mt-4 text-3xl font-bold text-[#38251d] md:text-4xl">
            Order Placed Successfully!
          </h1>

          <p className="mt-5 text-sm leading-7 text-stone-500 md:text-base">
            We'll prepare your order with care. Thank you for your order!
          </p>

          <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              to="/"
              className="rounded-full border border-[#38251d] px-8 py-4 text-sm font-bold text-[#38251d] transition hover:bg-[#38251d] hover:text-white"
            >
              Back to Home
            </Link>

            <Link
              to="/menu"
              className="rounded-full bg-[#38251d] px-8 py-4 text-sm font-bold text-white transition hover:bg-amber-800"
            >
              Order More
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#fffdf9] px-5 py-14 md:px-8 md:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-amber-800">
            Your selection
          </p>

          <h1 className="mt-3 text-4xl font-bold text-[#38251d] md:text-5xl">
            Your Cart
          </h1>

          <p className="mt-3 text-sm text-stone-500">
            {cartCount} {cartCount === 1 ? "item" : "items"} in your cart
          </p>
        </div>

        {cartItems.length === 0 ? (
          <div className="rounded-2xl border border-stone-200 bg-white px-6 py-16 text-center">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-amber-100 text-amber-800">
              <ShoppingCart size={35} />
            </div>

            <h2 className="mt-5 text-2xl font-bold text-[#38251d]">
              Your cart is empty
            </h2>

            <p className="mt-3 text-sm text-stone-500">
              Looks like you haven't added anything yet.
              Explore our menu and find something delicious!
            </p>

            <Link
              to="/menu"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#38251d] px-7 py-4 text-sm font-bold text-white transition hover:bg-amber-800"
            >
              <ShoppingBag size={17} />
              Explore Our Menu
            </Link>
          </div>
        ) : (
          <div className="grid items-start gap-10 lg:grid-cols-[1.5fr_1fr]">
            <section>
              <div className="mb-5 flex items-center justify-between">
                <h2 className="text-xl font-bold text-[#38251d]">
                  Cart Items
                </h2>

                <span className="text-sm text-stone-500">
                  {cartItems.length} products
                </span>
              </div>

              <div className="space-y-5">
                {cartItems.map((item) => (
                  <article
                    key={item._id}
                    className="flex flex-col gap-4 rounded-2xl border border-stone-200 bg-white p-4 shadow-sm transition hover:shadow-md sm:flex-row sm:items-center"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-40 w-full rounded-xl object-cover sm:h-32 sm:w-32"
                    />

                    <div className="flex-1">
                      <p className="text-xs font-semibold uppercase tracking-wider text-amber-800">
                        {item.category}
                      </p>

                      <h3 className="mt-2 text-lg font-bold text-[#38251d]">
                        {item.name}
                      </h3>

                      <p className="mt-2 text-sm text-stone-500">
                        Rs. {item.price} each
                      </p>

                      <div className="mt-4 flex flex-wrap items-center gap-4">
                        <div className="flex items-center overflow-hidden rounded-full border border-stone-300">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item._id, item.quantity - 1)
                            }
                            disabled={item.quantity <= 1}
                            className="px-4 py-2 text-stone-700 transition hover:bg-stone-100 disabled:cursor-not-allowed disabled:opacity-40"
                            aria-label={`Decrease ${item.name} quantity`}
                          >
                            <Minus size={15} />
                          </button>

                          <span className="min-w-10 text-center text-sm font-semibold text-[#38251d]">
                            {item.quantity}
                          </span>

                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item._id, item.quantity + 1)
                            }
                            className="px-4 py-2 text-stone-700 transition hover:bg-stone-100"
                            aria-label={`Increase ${item.name} quantity`}
                          >
                            <Plus size={15} />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeFromCart(item._id)}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-red-600 transition hover:text-red-800"
                        >
                          <Trash2 size={15} />
                          Remove
                        </button>
                      </div>
                    </div>

                    <div className="sm:self-start sm:pt-2">
                      <p className="text-lg font-bold text-[#38251d]">
                        Rs. {item.price * item.quantity}
                      </p>
                    </div>
                  </article>
                ))}
              </div>

              <Link
                to="/menu"
                className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-amber-800 transition hover:text-amber-950"
              >
                <ArrowLeft size={16} />
                Continue Shopping
              </Link>
            </section>

            <section className="space-y-6">
              <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm md:p-7">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-amber-800">
                    <Receipt size={20} />
                  </div>

                  <h2 className="text-xl font-bold text-[#38251d]">
                    Order Summary
                  </h2>
                </div>

                <div className="mt-6 space-y-4 border-b border-stone-200 pb-6">
                  {cartItems.map((item) => (
                    <div
                      key={item._id}
                      className="flex justify-between gap-3 text-sm"
                    >
                      <span className="text-stone-600">
                        {item.name} × {item.quantity}
                      </span>

                      <span className="shrink-0 font-semibold text-[#38251d]">
                        Rs. {item.price * item.quantity}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-5 space-y-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-stone-500">
                      Subtotal
                    </span>

                    <span className="font-semibold text-[#38251d]">
                      Rs. {cartTotal}
                    </span>
                  </div>

                  <div className="flex justify-between text-sm">
                    <span className="text-stone-500">
                      Delivery Fee
                    </span>

                    <span className="font-semibold text-[#38251d]">
                      {deliveryFee === 0
                        ? "Free"
                        : `Rs. ${deliveryFee}`}
                    </span>
                  </div>

                  <div className="flex justify-between border-t border-stone-200 pt-5">
                    <span className="font-bold text-[#38251d]">
                      Total
                    </span>

                    <span className="text-xl font-bold text-amber-800">
                      Rs. {finalTotal}
                    </span>
                  </div>
                </div>
              </div>

              <form
                onSubmit={handleCheckout}
                className="space-y-6 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm md:p-7"
              >
                <div>
                  <h3 className="text-lg font-bold text-[#38251d]">
                    Order Type
                  </h3>

                  <p className="mt-1 text-sm text-stone-500">
                    Choose how you'd like to receive your order.
                  </p>

                  <div className="mt-4 grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setOrderType("delivery")}
                      aria-pressed={orderType === "delivery"}
                      className={`flex flex-col items-center justify-center gap-2 rounded-xl border p-4 transition ${
                        orderType === "delivery"
                          ? "border-amber-700 bg-amber-50 text-amber-900 ring-1 ring-amber-700"
                          : "border-stone-200 text-stone-600 hover:border-amber-300"
                      }`}
                    >
                      <Truck size={23} />

                      <span className="text-sm font-bold">
                        Delivery
                      </span>

                      <span className="text-xs">
                        Rs. 50
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setOrderType("pickup")}
                      aria-pressed={orderType === "pickup"}
                      className={`flex flex-col items-center justify-center gap-2 rounded-xl border p-4 transition ${
                        orderType === "pickup"
                          ? "border-amber-700 bg-amber-50 text-amber-900 ring-1 ring-amber-700"
                          : "border-stone-200 text-stone-600 hover:border-amber-300"
                      }`}
                    >
                      <Store size={23} />

                      <span className="text-sm font-bold">
                        Pickup
                      </span>

                      <span className="text-xs">
                        Free
                      </span>
                    </button>
                  </div>
                </div>

                <div className="border-t border-stone-200 pt-6">
                  <h3 className="text-lg font-bold text-[#38251d]">
                    Your Details
                  </h3>

                  <p className="mt-1 text-sm text-stone-500">
                    Enter your contact information.
                  </p>

                  <div className="mt-5 space-y-4">
                    <div>
                      <label
                        htmlFor="customerName"
                        className="mb-2 block text-sm font-semibold text-stone-700"
                      >
                        Full Name
                      </label>

                      <input
                        id="customerName"
                        type="text"
                        name="name"
                        value={customer.name}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        required
                        autoComplete="name"
                        className="w-full rounded-lg border border-stone-300 px-4 py-3 text-sm outline-none transition focus:border-amber-700 focus:ring-2 focus:ring-amber-100"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="customerEmail"
                        className="mb-2 block text-sm font-semibold text-stone-700"
                      >
                        Email Address
                      </label>

                      <input
                        id="customerEmail"
                        type="email"
                        name="email"
                        value={customer.email}
                        onChange={handleChange}
                        placeholder="Enter your email"
                        required
                        autoComplete="email"
                        className="w-full rounded-lg border border-stone-300 px-4 py-3 text-sm outline-none transition focus:border-amber-700 focus:ring-2 focus:ring-amber-100"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="customerPhone"
                        className="mb-2 block text-sm font-semibold text-stone-700"
                      >
                        Phone Number
                      </label>

                      <input
                        id="customerPhone"
                        type="tel"
                        name="phone"
                        value={customer.phone}
                        onChange={handleChange}
                        placeholder="e.g. 9800000000"
                        required
                        autoComplete="tel"
                        className="w-full rounded-lg border border-stone-300 px-4 py-3 text-sm outline-none transition focus:border-amber-700 focus:ring-2 focus:ring-amber-100"
                      />
                    </div>

                    {orderType === "delivery" && (
                      <div>
                        <label
                          htmlFor="customerAddress"
                          className="mb-2 flex items-center gap-2 text-sm font-semibold text-stone-700"
                        >
                          <MapPin size={16} className="text-amber-800" />
                          Delivery Address
                        </label>

                        <textarea
                          id="customerAddress"
                          name="address"
                          value={customer.address}
                          onChange={handleChange}
                          placeholder="Enter your complete delivery address"
                          rows="3"
                          required
                          autoComplete="street-address"
                          className="w-full resize-none rounded-lg border border-stone-300 px-4 py-3 text-sm outline-none transition focus:border-amber-700 focus:ring-2 focus:ring-amber-100"
                        />
                      </div>
                    )}
                  </div>
                </div>

                <div className="border-t border-stone-200 pt-6">
                  <h3 className="text-lg font-bold text-[#38251d]">
                    Payment Method
                  </h3>

                  <p className="mt-1 text-sm text-stone-500">
                    Select your preferred payment method.
                  </p>

                  <div className="mt-4 space-y-3">
                    <label
                      className={`flex cursor-pointer items-center justify-between rounded-xl border p-4 transition ${
                        paymentMethod === "cod"
                          ? "border-amber-700 bg-amber-50"
                          : "border-stone-200 hover:border-amber-300"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-100 text-green-700">
                          <Banknote size={21} />
                        </div>

                        <div>
                          <p className="text-sm font-bold text-[#38251d]">
                            Cash on Delivery
                          </p>

                          <p className="mt-1 text-xs text-stone-500">
                            Pay when you receive your order
                          </p>
                        </div>
                      </div>

                      <input
                        type="radio"
                        name="paymentMethod"
                        value="cod"
                        checked={paymentMethod === "cod"}
                        onChange={(event) =>
                          setPaymentMethod(event.target.value)
                        }
                        className="h-4 w-4 accent-amber-800"
                      />
                    </label>

                    <label
                      className={`flex cursor-pointer items-center justify-between rounded-xl border p-4 transition ${
                        paymentMethod === "esewa"
                          ? "border-amber-700 bg-amber-50"
                          : "border-stone-200 hover:border-amber-300"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-100 text-green-700">
                          <CreditCard size={21} />
                        </div>

                        <div>
                          <p className="text-sm font-bold text-[#38251d]">
                            eSewa
                          </p>

                          <p className="mt-1 text-xs text-stone-500">
                            Digital wallet payment
                          </p>
                        </div>
                      </div>

                      <input
                        type="radio"
                        name="paymentMethod"
                        value="esewa"
                        checked={paymentMethod === "esewa"}
                        onChange={(event) =>
                          setPaymentMethod(event.target.value)
                        }
                        className="h-4 w-4 accent-amber-800"
                      />
                    </label>

                    <label
                      className={`flex cursor-pointer items-center justify-between rounded-xl border p-4 transition ${
                        paymentMethod === "khalti"
                          ? "border-amber-700 bg-amber-50"
                          : "border-stone-200 hover:border-amber-300"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-100 text-purple-700">
                          <CreditCard size={21} />
                        </div>

                        <div>
                          <p className="text-sm font-bold text-[#38251d]">
                            Khalti
                          </p>

                          <p className="mt-1 text-xs text-stone-500">
                            Digital wallet payment
                          </p>
                        </div>
                      </div>

                      <input
                        type="radio"
                        name="paymentMethod"
                        value="khalti"
                        checked={paymentMethod === "khalti"}
                        onChange={(event) =>
                          setPaymentMethod(event.target.value)
                        }
                        className="h-4 w-4 accent-amber-800"
                      />
                    </label>
                  </div>
                </div>

                <div className="border-t border-stone-200 pt-6">
                  <label
                    htmlFor="orderNotes"
                    className="mb-2 block text-lg font-bold text-[#38251d]"
                  >
                    Special Notes

                    <span className="ml-2 text-sm font-normal text-stone-400">
                      (Optional)
                    </span>
                  </label>

                  <textarea
                    id="orderNotes"
                    name="notes"
                    value={customer.notes}
                    onChange={handleChange}
                    rows="3"
                    placeholder="Any special instructions for your order?"
                    className="w-full resize-none rounded-lg border border-stone-300 px-4 py-3 text-sm outline-none transition focus:border-amber-700 focus:ring-2 focus:ring-amber-100"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#38251d] px-6 py-4 text-sm font-bold text-white transition duration-300 hover:bg-amber-800 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <ShoppingBag size={18} />

                  {submitting
                    ? "Placing Order..."
                    : `Place Order · Rs. ${finalTotal}`}
                </button>

                <p className="text-center text-xs leading-5 text-stone-400">
                  Your order will be saved securely. eSewa and Khalti payments are not yet activated.
                </p>
              </form>
            </section>
          </div>
        )}
      </div>
    </main>
  );
}

export default Cart;
