import {
  Coffee,
  Heart,
  Leaf,
  Users,
  Award,
  Truck,
  Flame,
  Store,
} from "lucide-react";

function About() {
  const journey = [
    {
      year: "2018",
      title: "A Dream Begins",
      description:
        "Brew & Bloom began with a simple dream: to create a welcoming place for great coffee and meaningful connections.",
      icon: Store,
    },
    {
      year: "2019",
      title: "Our Signature Coffee",
      description:
        "We introduced our signature coffee blends and started creating drinks that customers could call their favorites.",
      icon: Coffee,
    },
    {
      year: "2020",
      title: "Serving Beyond Our Doors",
      description:
        "We expanded our service to reach coffee lovers at home and continued bringing comfort through every cup.",
      icon: Truck,
    },
    {
      year: "2021",
      title: "Growing Together",
      description:
        "Our little coffee corner grew into a community where friends, families, and coffee lovers could come together.",
      icon: Users,
    },
    {
      year: "2023",
      title: "More Than Just Coffee",
      description:
        "We expanded our menu with delicious treats and fresh favorites to make every visit even more special.",
      icon: Flame,
    },
    {
      year: "2024",
      title: "A Community of Coffee Lovers",
      description:
        "We continue to grow through the support of our customers, one cup and one memorable visit at a time.",
      icon: Heart,
    },
  ];

  const team = [
    {
      initials: "BB",
      name: "Our Founder",
      role: "Founder",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQX7Aq3ssFX1vqlOUGy6j1dX6ioMZxKms866ew77_BeGw&s=10",
    },
    {
      initials: "HC",
      name: "Our Head Chef",
      role: "Head Chef",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_mCDYPOp_fuit6dD3INYoIxfCq7P5l6dW9siOFURz1w&s=10",
    },
    {
      initials: "CM",
      name: "Our Manager",
      role: "Restaurant Manager",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxKd-L0DXa93Bzs7MGVJQpvV3S6QPQaFdyH-OcsHMnag&s=10",
    },
    {
      initials: "BT",
      name: "Our Barista",
      role: "Coffee Specialist",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTOe9BlUGWDItOQF8cHiW1HpVuvvnuhyMpaE6-9G4FIbQ&s=10",
    },
  ];

  const values = [
    {
      icon: Coffee,
      title: "Passion for Coffee",
      description:
        "We love great coffee and take care in every cup we prepare.",
    },
    {
      icon: Heart,
      title: "Made with Care",
      description:
        "We put thought and attention into every detail of your visit.",
    },
    {
      icon: Users,
      title: "Community First",
      description:
        "We create a welcoming place where everyone feels at home.",
    },
    {
      icon: Leaf,
      title: "Freshness Matters",
      description:
        "We believe fresh ingredients make every experience better.",
    },
  ];

  return (
    <main className="overflow-hidden bg-[#fffdf9]">
     
      <section className="relative flex min-h-[430px] items-center justify-center px-5 py-24 text-center">
        <img
          src="https://images.unsplash.com/photo-1453614512568-c4024d13c247?w=1600&q=80"
          alt="Warm and welcoming coffee shop interior"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-[#21150f]/65" />

        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-amber-300">
            A little about us
          </p>

          <h1 className="mt-5 text-5xl font-bold tracking-tight text-white md:text-7xl">
            Our Story
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-8 text-stone-200 md:text-base">
            A warm corner in the heart of the community, where great coffee,
            delicious food, and meaningful moments come together.
          </p>
        </div>
      </section>

    
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 md:grid-cols-2 md:px-8 md:py-28">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-amber-800">
            Where it all began
          </p>

          <h2 className="mt-4 text-3xl leading-tight font-bold text-[#38251d] md:text-5xl">
            A Small Coffee Shop with a Big Heart.
          </h2>

          <p className="mt-6 text-sm leading-8 text-stone-600">
            Brew & Bloom was born from a simple belief: that a coffee shop
            should be more than just a place to grab a drink. It should be
            somewhere people can slow down, connect, and feel at home.
          </p>

          <p className="mt-4 text-sm leading-8 text-stone-600">
            What started as a love for good coffee has grown into a welcoming
            space for friends, families, students, and travelers. From carefully
            prepared coffee to delicious treats, we put care into everything
            we serve.
          </p>

          <p className="mt-4 text-sm leading-8 text-stone-600">
            Whether you're starting your morning, catching up with a friend,
            or simply taking a well-deserved break, there's always a place
            for you at Brew & Bloom.
          </p>

          <div className="mt-8 border-l-4 border-amber-700 pl-5">
            <p className="text-lg leading-8 font-medium text-[#563a2b] italic">
              "Every cup of coffee is a conversation, and every visit is a
              chance to make a memory."
            </p>
            <p className="mt-3 text-xs font-bold uppercase tracking-widest text-amber-800">
              — The Brew & Bloom Team
            </p>
          </div>
        </div>

        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=1000&q=80"
            alt="Barista carefully preparing fresh coffee"
            className="h-[420px] w-full rounded-2xl object-cover shadow-xl md:h-[550px]"
          />

          <div className="absolute -bottom-6 -left-3 rounded-xl bg-[#38251d] px-7 py-5 text-white shadow-lg sm:-left-6">
            <Coffee size={26} className="mb-2 text-amber-300" />
            <p className="text-lg font-bold">Brew with Love</p>
            <p className="mt-1 text-xs text-stone-300">
              Bloom with Happiness
            </p>
          </div>
        </div>
      </section>

      
      <section className="bg-[#38251d] px-5 py-20 text-white md:px-8 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 md:gap-20">
          <div>
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-amber-400/15 text-amber-300">
              <Heart size={27} />
            </div>

            <p className="mt-7 text-xs font-bold uppercase tracking-[0.25em] text-amber-300">
              Why we exist
            </p>

            <h2 className="mt-3 text-3xl font-bold md:text-4xl">
              Our Mission
            </h2>

            <p className="mt-5 text-sm leading-8 text-stone-300">
              To serve exceptional coffee and delicious food that brings
              people together. We aim to create a friendly environment where
              everyone feels welcome, every ingredient is thoughtfully
              selected, and every experience is worth remembering.
            </p>
          </div>

          <div className="border-t border-white/15 pt-10 md:border-t-0 md:border-l md:pt-0 md:pl-12">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-amber-400/15 text-amber-300">
              <Leaf size={27} />
            </div>

            <p className="mt-7 text-xs font-bold uppercase tracking-[0.25em] text-amber-300">
              Where we are going
            </p>

            <h2 className="mt-3 text-3xl font-bold md:text-4xl">
              Our Vision
            </h2>

            <p className="mt-5 text-sm leading-8 text-stone-300">
              To become a beloved neighborhood destination known not only
              for great coffee and food, but also for the connections and
              memories created around every table. We want every visit to
              feel like coming home.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#f7f2eb] px-5 py-20 md:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-amber-800">
              What makes us special
            </p>

            <h2 className="mt-4 text-3xl font-bold text-[#38251d] md:text-4xl">
              The Values Behind Every Cup
            </h2>

            <p className="mt-4 text-sm leading-7 text-stone-500">
              The little things that make the Brew & Bloom experience special.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <div
                key={value.title}
                className="rounded-2xl bg-white p-7 text-center shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-lg"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-amber-100 text-amber-800">
                  <value.icon size={26} />
                </div>

                <h3 className="mt-5 text-lg font-bold text-[#38251d]">
                  {value.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-stone-500">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-amber-800">
              Growing together
            </p>

            <h2 className="mt-4 text-3xl font-bold text-[#38251d] md:text-4xl">
              Our Journey
            </h2>

            <p className="mt-4 text-sm leading-7 text-stone-500">
              Every step has been part of our story. Here's a look at how
              Brew & Bloom continues to grow.
            </p>
          </div>

          <div className="relative">
            <div className="absolute top-0 bottom-0 left-5 w-px bg-amber-200 md:left-1/2 md:-translate-x-1/2" />

            <div className="space-y-12">
              {journey.map((item, index) => (
                <div
                  key={item.year}
                  className={`relative flex flex-col gap-6 pl-16 md:w-1/2 md:pl-0 ${
                    index % 2 === 0
                      ? "md:mr-auto md:flex-row-reverse md:pr-14 md:text-right"
                      : "md:ml-auto md:pl-14"
                  }`}
                >
                  <div className="absolute top-0 left-0 z-10 flex h-10 w-10 items-center justify-center rounded-full border-4 border-[#fffdf9] bg-amber-700 text-white shadow md:left-auto md:right-[-20px]">
                    <item.icon size={16} />
                  </div>

                  {index % 2 !== 0 && (
                    <div className="absolute top-0 left-[-20px] z-10 hidden h-10 w-10 items-center justify-center rounded-full border-4 border-[#fffdf9] bg-amber-700 text-white shadow md:left-[-20px] md:flex">
                      <item.icon size={16} />
                    </div>
                  )}

                  <div className="flex-1 rounded-2xl border border-stone-100 bg-white p-6 shadow-sm transition hover:shadow-md">
                    <p className="text-sm font-bold tracking-widest text-amber-800">
                      {item.year}
                    </p>

                    <h3 className="mt-2 text-xl font-bold text-[#38251d]">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-stone-500">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f7f2eb] px-5 py-20 md:px-8 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-amber-800">
              The people behind the experience
            </p>

            <h2 className="mt-4 text-3xl font-bold text-[#38251d] md:text-4xl">
              Meet Our Team
            </h2>

            <p className="mt-4 text-sm leading-7 text-stone-500">
              Great experiences start with great people. Meet the team
              who bring warmth and care to every visit.
            </p>
          </div>

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => (
              <div
                key={member.role}
                className="group overflow-hidden rounded-2xl bg-white text-center shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-lg"
              >
                <div className="overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="h-72 w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="px-5 py-6">
                  <h3 className="text-lg font-bold text-[#38251d]">
                    {member.name}
                  </h3>

                  <p className="mt-2 text-xs font-semibold uppercase tracking-widest text-amber-800">
                    {member.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default About;
