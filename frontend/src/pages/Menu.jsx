import { useEffect, useMemo, useState } from "react";
import { Search, ShoppingCart, Check, LoaderCircle, AlertCircle } from "lucide-react";
import { useCart } from "../context/useCart";

const API_URL = `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/menu`;

function Menu() {
  const [menuItems, setMenuItems] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchInput, setSearchInput] = useState("");
  const [addedItem, setAddedItem] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  const { addToCart } = useCart();

  useEffect(() => {
    const controller = new AbortController();

    const fetchMenu = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(API_URL, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Failed to fetch menu items.");
        }

        const result = await response.json();

        if (!result.success || !Array.isArray(result.data)) {
          throw new Error("Invalid menu data received from server.");
        }

        const formattedItems = result.data
          .filter((item) => item.available !== false)
          .map((item) => ({
            ...item,
            id: item._id || item.id,
          }));

        setMenuItems(formattedItems);
      } catch (err) {
        if (err.name !== "AbortError") {
          console.error("Menu fetching error:", err);
          setError(err.message || "Something went wrong.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchMenu();

    return () => controller.abort();
  }, [retryCount]);

  
  const categories = useMemo(() => {
    return [
      "All",
      ...new Set(menuItems.map((item) => item.category)),
    ];
  }, [menuItems]);

  const filteredItems = useMemo(() => {
    const searchValue = searchInput.trim().toLowerCase();

    return menuItems.filter((item) => {
      const matchesCategory =
        activeCategory === "All" ||
        item.category === activeCategory;

      const matchesSearch =
        searchValue === "" ||
        item.name.toLowerCase().startsWith(searchValue);

      return matchesCategory && matchesSearch;
    });
  }, [menuItems, activeCategory, searchInput]);

 
  const handleAddToCart = (item) => {
    addToCart(item);
    setAddedItem(item.id);

    setTimeout(() => {
      setAddedItem(null);
    }, 1200);
  };

  return (
    <main className="min-h-screen bg-[#faf7f2]">

     
      <section className="relative overflow-hidden bg-[#2b1b14] px-6 py-24 text-center text-white">
        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-amber-400">
            Freshly Brewed, Carefully Made
          </p>

          <h1 className="mb-5 text-4xl font-bold sm:text-5xl md:text-6xl">
            Our <span className="text-amber-400">Menu</span>
          </h1>

          <p className="mx-auto max-w-xl text-base leading-7 text-stone-300 sm:text-lg">
            Discover your favorite coffee, refreshing drinks, and freshly
            baked treats. Every cup and bite is made with love.
          </p>
        </div>

        <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-amber-600/10 blur-3xl" />
        <div className="absolute -bottom-24 -right-20 h-72 w-72 rounded-full bg-amber-500/10 blur-3xl" />
      </section>

     
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">

      
        <div className="mb-10 text-center">
          <p className="mb-2 text-sm font-bold uppercase tracking-widest text-amber-700">
            Taste Something Special
          </p>

          <h2 className="text-3xl font-bold text-[#2b1b14] sm:text-4xl">
            Explore Our Menu
          </h2>

          <p className="mt-3 text-stone-600">
            Find something delicious for every moment.
          </p>
        </div>

     
        {loading ? (
          <div className="flex flex-col items-center justify-center py-24">
            <LoaderCircle
              size={42}
              className="animate-spin text-amber-700"
            />

            <p className="mt-4 font-medium text-stone-600">
              Loading our delicious menu...
            </p>
          </div>
        ) : error ? (
        
          <div className="py-20 text-center">
            <AlertCircle
              size={42}
              className="mx-auto mb-4 text-red-500"
            />

            <h3 className="mb-2 text-xl font-bold text-[#2b1b14]">
              Unable to Load Menu
            </h3>

            <p className="mb-6 text-stone-500">
              {error}
            </p>

            <button
              type="button"
              onClick={() => setRetryCount((count) => count + 1)}
              className="rounded-full bg-[#3b2418] px-6 py-3 text-sm font-semibold text-white transition hover:bg-amber-800"
            >
              Try Again
            </button>
          </div>
        ) : menuItems.length === 0 ? (
    
          <div className="py-20 text-center">
            <Search
              size={42}
              className="mx-auto mb-4 text-stone-300"
            />

            <h3 className="mb-2 text-xl font-bold text-[#2b1b14]">
              No Menu Items Available
            </h3>

            <p className="text-stone-500">
              Please check back later for our delicious menu.
            </p>
          </div>
        ) : (
          <>
          
            <div className="mx-auto mb-8 max-w-xl">
              <div className="flex items-center gap-3 rounded-full border border-stone-200 bg-white px-5 py-3 shadow-sm transition focus-within:border-amber-600 focus-within:ring-2 focus-within:ring-amber-100">

                <Search size={20} className="shrink-0 text-stone-400" />

                <input
                  type="text"
                  value={searchInput}
                  onChange={(event) => setSearchInput(event.target.value)}
                  placeholder="Search by product name..."
                  className="w-full bg-transparent text-sm text-stone-800 outline-none placeholder:text-stone-400"
                />

                {searchInput && (
                  <button
                    type="button"
                    onClick={() => setSearchInput("")}
                    className="shrink-0 text-sm font-semibold text-amber-700 hover:text-amber-900"
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>

            <div className="mb-12 flex flex-wrap justify-center gap-3">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-6 py-2.5 text-sm font-semibold transition ${
                    activeCategory === category
                      ? "bg-[#3b2418] text-white shadow-md"
                      : "border border-stone-200 bg-white text-stone-700 hover:border-amber-600 hover:text-amber-700"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

         
            {filteredItems.length > 0 ? (
              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">

                {filteredItems.map((item) => (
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

                      <span className="absolute left-4 top-4 rounded-full bg-white/95 px-4 py-1.5 text-xs font-bold text-amber-800 shadow-sm">
                        {item.category}
                      </span>
                    </div>

              
                    <div className="p-6">
                      <div className="mb-3 flex items-start justify-between gap-3">
                        <h3 className="text-xl font-bold text-[#2b1b14]">
                          {item.name}
                        </h3>

                        <span className="shrink-0 text-lg font-bold text-amber-700">
                          Rs. {item.price}
                        </span>
                      </div>

                      <p className="mb-6 min-h-12 text-sm leading-6 text-stone-500">
                        {item.description}
                      </p>

              
                      <button
                        type="button"
                        onClick={() => handleAddToCart(item)}
                        className={`flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold transition ${
                          addedItem === item.id
                            ? "bg-green-700 text-white"
                            : "bg-[#3b2418] text-white hover:bg-amber-800"
                        }`}
                      >
                        {addedItem === item.id ? (
                          <>
                            <Check size={18} />
                            Added to Cart
                          </>
                        ) : (
                          <>
                            <ShoppingCart size={18} />
                            Add to Cart
                          </>
                        )}
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              
              <div className="py-16 text-center">
                <Search
                  size={40}
                  className="mx-auto mb-4 text-stone-300"
                />

                <h3 className="mb-2 text-xl font-bold text-[#2b1b14]">
                  No items found
                </h3>

                <p className="mb-6 text-stone-500">
                  No products start with "{searchInput}".
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setSearchInput("");
                    setActiveCategory("All");
                  }}
                  className="rounded-full bg-[#3b2418] px-6 py-3 text-sm font-semibold text-white transition hover:bg-amber-800"
                >
                  View All Items
                </button>
              </div>
            )}
          </>
        )}
      </section>
    </main>
  );
}

export default Menu;
