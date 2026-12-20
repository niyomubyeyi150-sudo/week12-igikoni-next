
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  ChefHat,
  Sparkles,
  Heart,
  Leaf,
  Globe2,
  CookingPot,
  Clock3,
} from "lucide-react";

const categories = [
  {
    name: "Breakfast",
    description: "Beautiful mornings begin with a good meal.",
    image:
      "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=700&q=85",
    color: "bg-[#FFBE45]",
  },
  {
    name: "Lunch",
    description: "Fresh ideas for your midday meals.",
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?w=700&q=85",
    color: "bg-[#78A66A]",
  },
  {
    name: "Dinner",
    description: "Make your evenings more delicious.",
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?w=700&q=85",
    color: "bg-[#F6C5A5]",
  },
];

const benefits = [
  {
    icon: CookingPot,
    title: "Discover recipes",
    description:
      "Find inspiration for everyday meals and special occasions.",
    color: "bg-[#FFBE45]/25 text-[#A76A0B]",
  },
  {
    icon: Globe2,
    title: "Explore cuisines",
    description:
      "Discover dishes and flavours inspired by food cultures around the world.",
    color: "bg-[#78A66A]/15 text-[#5E8C51]",
  },
  {
    icon: Heart,
    title: "Save your favourites",
    description:
      "Keep the recipes you love together and easily find them again.",
    color: "bg-[#E85D3F]/10 text-[#E85D3F]",
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#FFF8ED] text-[#392923]">

      {/* HERO SECTION */}
      <section className="mx-auto grid max-w-[1440px] items-center gap-10 px-5 py-10 sm:px-8 sm:py-12 lg:min-h-[calc(100svh-100px)] lg:grid-cols-[0.95fr_1.05fr] lg:gap-12 lg:px-12 lg:py-10">

        {/* LEFT CONTENT */}
        <div className="max-w-xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#F0E2D3] bg-white px-4 py-2">
            <Sparkles size={15} className="text-[#E85D3F]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E85D3F]">
              Welcome to Igikoni
            </span>
          </div>

          <h1 className="font-serif text-[clamp(2.8rem,5vw,4.8rem)] font-semibold leading-[1.08] tracking-[-0.04em] text-[#392923]">
            Discover the joy of{" "}
            <span className="italic text-[#E85D3F]">
              cooking.
            </span>
          </h1>

          <p className="mt-5 max-w-lg text-sm leading-7 text-[#82736C] sm:text-base sm:leading-8">
            Explore delicious recipes, discover new flavours
            and bring people together through the beautiful
            experience of cooking. Your next favourite meal
            starts here.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href="/recipes"
              className="inline-flex items-center gap-2 rounded-full bg-[#E85D3F] px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-[#E85D3F]/15 transition-all hover:-translate-y-1 hover:bg-[#CB4931]"
            >
              Explore recipes
              <ArrowUpRight size={17} />
            </Link>

            <Link
              href="/about"
              className="inline-flex items-center gap-2 rounded-full border border-[#392923]/20 px-6 py-3.5 text-sm font-semibold text-[#392923] transition-colors hover:bg-white"
            >
              Our story
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="mt-8 flex items-center gap-3 border-t border-[#F0E2D3] pt-5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FFBE45]/30">
              <ChefHat size={21} className="text-[#E85D3F]" />
            </div>
            <div>
              <p className="text-sm font-semibold text-[#392923]">
                Made for food lovers
              </p>
              <p className="mt-1 text-xs text-[#82736C]">
                Inspiration for every kitchen.
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="relative mx-auto w-full max-w-[570px] lg:ml-auto">
          <div className="absolute -right-2 -top-2 h-full w-full rounded-[2rem] border border-[#FFBE45] sm:-right-4 sm:-top-4" />

          <div className="relative aspect-[5/4] max-h-[480px] overflow-hidden rounded-[2rem] bg-[#F6C5A5]">
            <div
              role="img"
              aria-label="Freshly prepared colourful meal"
              className="h-full w-full bg-cover bg-center transition-transform duration-700 hover:scale-105"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1547592180-85f173990554?w=1000&q=85')",
              }}
            />
          </div>

          <div className="absolute -bottom-4 left-4 rounded-2xl bg-white p-4 shadow-lg sm:-bottom-5 sm:-left-5 sm:p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#78A66A]/15">
                <Leaf size={21} className="text-[#78A66A]" />
              </div>
              <div>
                <p className="text-sm font-bold text-[#392923]">
                  A world of flavours
                </p>
                <p className="mt-1 text-xs text-[#82736C]">
                  Find your next favourite dish.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BRAND MESSAGE STRIP */}
      <section className="bg-[#E85D3F] px-5 py-5 text-white">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-center gap-x-8 gap-y-3 text-center text-xs font-bold uppercase tracking-[0.16em] sm:text-sm">
          <span>Discover</span>
          <span className="text-[#FFBE45]">✦</span>
          <span>Cook</span>
          <span className="text-[#FFBE45]">✦</span>
          <span>Share</span>
          <span className="text-[#FFBE45]">✦</span>
          <span>Enjoy</span>
        </div>
      </section>

      {/* FOOD CATEGORIES */}
      <section className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#E85D3F]">
              Find your inspiration
            </span>
            <h2 className="mt-3 font-serif text-3xl font-bold text-[#392923] sm:text-4xl">
              What are you craving?
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-7 text-[#82736C]">
              Discover something delicious for every moment
              of your day.
            </p>
          </div>

          <Link
            href="/recipes"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#E85D3F] hover:text-[#CB4931]"
          >
            Explore all recipes
            <ArrowRight size={17} />
          </Link>
        </div>

        <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <Link
              key={category.name}
              href="/recipes"
              className="group overflow-hidden rounded-3xl border border-[#F0E2D3] bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#F6C5A5]">
                <div
                  role="img"
                  aria-label={`${category.name} inspiration`}
                  className="h-full w-full bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                  style={{
                    backgroundImage: `url('${category.image}')`,
                  }}
                />

                <span className={`absolute left-4 top-4 rounded-full px-4 py-2 text-xs font-bold text-[#392923] ${category.color}`}>
                  Explore
                </span>
              </div>

              <div className="flex items-center justify-between gap-3 p-5">
                <div>
                  <h3 className="font-serif text-2xl font-bold text-[#392923]">
                    {category.name}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#82736C]">
                    {category.description}
                  </p>
                </div>

                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FFF0E7] text-[#E85D3F] transition-colors group-hover:bg-[#E85D3F] group-hover:text-white">
                  <ArrowUpRight size={19} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ABOUT IGIKONI */}
      <section id="about" className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto grid max-w-[1200px] items-center gap-10 lg:grid-cols-2 lg:gap-16">

          <div className="relative mx-auto w-full max-w-[520px]">
            <div className="absolute -bottom-4 -left-4 h-full w-full rounded-[2rem] bg-[#78A66A]/20" />

            <div
              role="img"
              aria-label="Beautiful modern kitchen and cooking preparation"
              className="relative aspect-[5/4] rounded-[2rem] bg-cover bg-center"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1556911220-bff31c812dba?w=1000&q=85')",
              }}
            />
          </div>

          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#78A66A]">
              Get to know us
            </span>

            <h2 className="mt-4 font-serif text-3xl font-bold leading-tight text-[#392923] sm:text-4xl lg:text-5xl">
              More than recipes.
              <span className="text-[#E85D3F]"> A love for food.</span>
            </h2>

            <p className="mt-6 text-sm leading-8 text-[#82736C] sm:text-base">
              Igikoni is a cooking and recipe discovery platform
              created for people who love food, enjoy learning
              and want to explore new culinary experiences.
            </p>

            <p className="mt-4 text-sm leading-8 text-[#82736C] sm:text-base">
              We believe cooking is more than preparing a meal.
              It is a way to express creativity, discover cultures
              and bring people together around the table.
            </p>

            <Link
              href="/about"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#78A66A] px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#5E8C51]"
            >
              Discover our story
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* OUR MISSION */}
      <section id="mission" className="bg-[#FFF0E7] px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto max-w-[1000px] text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#E85D3F]/10">
            <Heart size={26} className="text-[#E85D3F]" />
          </div>

          <span className="mt-5 block text-xs font-bold uppercase tracking-[0.2em] text-[#E85D3F]">
            Our mission
          </span>

          <h2 className="mt-4 font-serif text-3xl font-bold leading-tight text-[#392923] sm:text-4xl lg:text-5xl">
            Making cooking inspiring, accessible and enjoyable for everyone.
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-[#82736C] sm:text-base">
            Our mission is to help people discover delicious food,
            explore different cuisines and build confidence in
            the kitchen through accessible recipe inspiration.
          </p>
        </div>
      </section>

      {/* WHY CHOOSE IGIKONI */}
      <section className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#E85D3F]">
            Why Igikoni?
          </span>

          <h2 className="mt-3 font-serif text-3xl font-bold text-[#392923] sm:text-4xl">
            Your kitchen, your inspiration.
          </h2>

          <p className="mt-4 text-sm leading-7 text-[#82736C]">
            Everything you need to make your cooking journey
            more exciting and enjoyable.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <div
                key={benefit.title}
                className="rounded-3xl border border-[#F0E2D3] bg-white p-7 transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <div className={`flex h-14 w-14 items-center justify-center rounded-2xl ${benefit.color}`}>
                  <Icon size={27} />
                </div>

                <h3 className="mt-6 font-serif text-xl font-bold text-[#392923]">
                  {benefit.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#82736C]">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* FINAL CALL TO ACTION */}
      <section className="px-5 pb-16 sm:px-8 sm:pb-20 lg:px-12">
        <div className="relative mx-auto max-w-[1200px] overflow-hidden rounded-[2rem] bg-[#E85D3F] px-6 py-14 text-center text-white sm:px-12 sm:py-16">
          <div className="absolute -right-10 -top-16 h-56 w-56 rounded-full bg-[#FFBE45]/25" />
          <div className="absolute -bottom-24 -left-10 h-64 w-64 rounded-full bg-[#78A66A]/30" />

          <div className="relative z-10">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#FFE2B2]">
              Your next meal starts here
            </span>

            <h2 className="mx-auto mt-5 max-w-2xl font-serif text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
              Ready to discover something delicious?
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/90 sm:text-base">
              Explore new recipes, find your inspiration and
              bring something special to your table.
            </p>

            <Link
              href="/recipes"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#FFBE45] px-7 py-4 text-sm font-bold text-[#392923] transition-all hover:-translate-y-1 hover:bg-[#FFD078]"
            >
              Explore Igikoni
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}
