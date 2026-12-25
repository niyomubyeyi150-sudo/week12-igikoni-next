
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Heart,
  Leaf,
  CookingPot,
  Users,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Discover the story behind Igikoni, a place where food, creativity and the joy of cooking come together.",
};

const values = [
  {
    icon: Heart,
    title: "Made with passion",
    description:
      "We believe every meal has a story. Our goal is to make cooking an enjoyable and meaningful experience.",
  },
  {
    icon: Leaf,
    title: "Explore new flavours",
    description:
      "Discover dishes from different cuisines, try new ingredients and bring fresh inspiration into your kitchen.",
  },
  {
    icon: Users,
    title: "Food brings us together",
    description:
      "Cooking is more than preparing food. It is about sharing experiences, creating memories and connecting with others.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-[#FFF8ED] text-[#392923]">
      {/* Hero */}
      <section className="relative overflow-hidden px-6 py-24 sm:py-32">
        <div className="mx-auto max-w-5xl text-center">
          <span className="inline-block rounded-full bg-[#FCE5D9] px-5 py-2 text-sm font-semibold text-[#E85D3F]">
            OUR STORY
          </span>

          <h1 className="mx-auto mt-7 max-w-4xl font-serif text-5xl font-bold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
            More than recipes.
            <span className="block text-[#E85D3F]">
              A love for food.
            </span>
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-[#76665B] sm:text-lg">
            Welcome to Igikoni, a place created for people who love
            discovering food, exploring flavours and making something
            special in the kitchen.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="bg-white px-6 py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
          <div>
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#78A66A]">
              The idea behind Igikoni
            </span>

            <h2 className="mt-5 font-serif text-4xl font-bold leading-tight sm:text-5xl">
              Every great meal begins with a little inspiration.
            </h2>

            <div className="mt-7 space-y-5 text-base leading-8 text-[#76665B]">
              <p>
                Igikoni, meaning kitchen, is built around a simple idea:
                making it easier and more exciting to discover what to
                cook next.
              </p>

              <p>
                We bring recipes together in one place so that you can
                explore different cuisines, learn new cooking ideas and
                find dishes for every occasion.
              </p>

              <p>
                Whether you are preparing your first meal or looking
                for your next kitchen adventure, Igikoni is here to
                inspire you.
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-[2rem] bg-[#F4E5D4]">
              <img
                src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=1000&auto=format&fit=crop&q=85"
                alt="A welcoming kitchen prepared for cooking"
                className="h-[420px] w-full object-cover"
              />
            </div>

            <div className="absolute -bottom-7 -left-5 rounded-2xl bg-[#78A66A] px-7 py-5 text-white shadow-lg sm:-left-8">
              <CookingPot size={27} />
              <p className="mt-2 font-serif text-xl font-bold">
                Cook. Discover. Enjoy.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#E85D3F]">
              What matters to us
            </span>

            <h2 className="mt-4 font-serif text-4xl font-bold sm:text-5xl">
              The heart of Igikoni
            </h2>

            <p className="mt-5 leading-7 text-[#76665B]">
              Everything we do is guided by our love for food and
              the experiences that come with it.
            </p>
          </div>

          <div className="mt-14 grid gap-7 md:grid-cols-3">
            {values.map((value) => {
              const Icon = value.icon;

              return (
                <article
                  key={value.title}
                  className="rounded-3xl border border-[#EADFD2] bg-white p-8 transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FCE5D9] text-[#E85D3F]">
                    <Icon size={27} />
                  </div>

                  <h3 className="mt-7 font-serif text-2xl font-bold">
                    {value.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-[#76665B]">
                    {value.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-24">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-[#392923] px-7 py-16 text-center sm:px-14">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#FFBE45]">
            Your next kitchen adventure
          </span>

          <h2 className="mx-auto mt-5 max-w-2xl font-serif text-4xl font-bold text-white sm:text-5xl">
            Ready to discover something delicious?
          </h2>

          <p className="mx-auto mt-5 max-w-xl leading-7 text-white/70">
            Explore recipes, find inspiration and make your next
            meal memorable.
          </p>

          <Link
            href="/recipes"
            className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#E85D3F] px-7 py-4 font-semibold text-white transition hover:bg-[#d94c30]"
          >
            Explore recipes
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
}
