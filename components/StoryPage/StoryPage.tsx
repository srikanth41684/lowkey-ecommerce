import Image from "next/image";
import Link from "next/link";
import Footer from "../footer/Footer";
import Navbar from "../navbar/Navbar";

const values = [
  {
    number: "01",
    title: "Keep it simple",
    description:
      "A good routine should feel easy to come back to. We focus on everyday essentials that fit real life.",
  },
  {
    number: "02",
    title: "Choose with care",
    description:
      "Each part of your routine should have a purpose, helping you make thoughtful choices for your skin.",
  },
  {
    number: "03",
    title: "Make room for you",
    description:
      "Skincare can be a small moment in your day that belongs to you, with no pressure to make it complicated.",
  },
];

export default function StoryPage() {
  return (
    <main>
      <Navbar />

      <div className="mx-auto max-w-[1260px] px-5 pb-16 sm:px-7 xl:px-0">
        <section className="relative mt-4 grid overflow-hidden rounded-[24px] bg-[#f4e9e4] sm:mt-8 sm:rounded-[28px] md:min-h-[500px] md:grid-cols-2">
          <div className="relative z-10 flex flex-col justify-center px-6 py-9 sm:px-10 sm:py-12 lg:px-16">
            <p className="text-[10px] font-semibold tracking-[0.2em] text-[#88645c]">
              A LITTLE ABOUT US
            </p>
            <h1 className="mt-4 font-serif text-[clamp(2.25rem,9vw,3.5rem)] leading-[0.98] tracking-[-0.05em] text-[#350b17] sm:mt-5 sm:text-6xl lg:text-7xl">
              Skincare,
              <br />
              <em className="font-normal text-[#986458]">made simple.</em>
            </h1>
            <p className="mt-5 max-w-md text-sm leading-7 text-[#70645d] sm:text-base">
              LOWKEY is about making space for the essentials: thoughtful
              everyday care that fits your routine and your real life.
            </p>
            <Link
              href="/categories"
              className="mt-7 inline-flex min-h-12 w-fit items-center justify-center gap-4 rounded-md bg-[#4a1020] px-5 text-[11px] font-medium text-[#fffaf5] transition-colors hover:bg-[#651a2c]"
            >
              Explore our categories <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <div className="relative min-h-[230px] sm:min-h-[320px] md:min-h-full">
            <Image
              src="/hero-right.png"
              alt="LOWKEY daily skincare essentials"
              fill
              priority
              sizes="(max-width: 767px) 100vw, 50vw"
              className="object-cover object-center"
            />
          </div>
        </section>

        <section className="mx-auto grid max-w-5xl gap-5 py-12 sm:gap-6 sm:py-20 md:grid-cols-[0.8fr_1.2fr] md:gap-12">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.2em] text-[#88645c]">
              THE LOWKEY WAY
            </p>
            <h2 className="mt-3 font-serif text-3xl leading-tight text-[#4A0718] sm:text-4xl">
              Less fuss.
              <br />
              More feel-good.
            </h2>
          </div>
          <div className="space-y-4 text-sm leading-7 text-[#70645d] sm:text-base">
            <p>
              Your routine doesn&apos;t need to be a long list. It can be a few
              considered steps that feel good in the morning, wind you down at
              night, and work around the life you already have.
            </p>
            <p>
              That&apos;s the idea behind LOWKEY: straightforward skincare
              essentials and a little encouragement to keep your routine your
              own. No big routine required.
            </p>
          </div>
        </section>

        <section
          className="rounded-[28px] bg-[#f4e9e4] px-6 py-10 sm:px-10 sm:py-14 lg:px-14"
          aria-labelledby="values-heading"
        >
          <div className="mb-8 max-w-xl">
            <p className="text-[10px] font-semibold tracking-[0.2em] text-[#88645c]">
              WHAT MATTERS TO US
            </p>
            <h2
              id="values-heading"
              className="mt-3 font-serif text-3xl text-[#4A0718] sm:text-4xl"
            >
              Everyday care, thoughtfully considered.
            </h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {values.map((value) => (
              <article
                key={value.number}
                className="rounded-[20px] bg-[#fffaf7] p-6 sm:p-7"
              >
                <span className="text-xs tracking-[0.15em] text-[#986458]">
                  {value.number}
                </span>
                <h3 className="mt-5 font-serif text-2xl text-[#4A0718]">
                  {value.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-[#70645d]">
                  {value.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="px-2 py-12 text-center sm:px-0 sm:py-20">
          <p className="text-[10px] font-semibold tracking-[0.2em] text-[#88645c]">
            YOUR ROUTINE, YOUR WAY
          </p>
          <h2 className="mx-auto mt-3 max-w-2xl font-serif text-3xl text-[#4A0718] sm:text-4xl">
            Find the little things that feel right for you.
          </h2>
          <Link
            href="/categories"
            className="mt-6 inline-flex min-h-12 items-center justify-center rounded-md bg-[#4a1020] px-6 text-sm font-medium text-white transition-colors hover:bg-[#651a2c]"
          >
            Browse categories
          </Link>
        </section>
      </div>

      <Footer />
    </main>
  );
}
