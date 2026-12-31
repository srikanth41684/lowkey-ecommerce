import Image from "next/image";
import Link from "next/link";

export default function SeasonalOffers() {
  return (
    <section className="mx-auto max-w-[1260px] px-4 pt-14 sm:px-6 sm:pt-20 xl:px-0">
      <div className="mx-auto grid max-w-7xl items-center gap-6 sm:gap-10 lg:grid-cols-2">
        {/* Left Content */}
        <div className="order-2 flex flex-col gap-4 sm:gap-5 lg:order-1">
          {/* Brand */}
          {/* <h2 className="mb-8 font-serif text-3xl font-bold tracking-wide text-[#4A0718]">
            LOWKEY<span className="text-xl">✦</span>
          </h2> */}

          {/* Offer Label */}
          <div className="flex">
            <div className="flex items-center justify-start gap-2 rounded-full bg-[#4A0718] px-5 py-2.5 text-sm tracking-wider text-[#FFF1DC]">
              <span>✦</span>
              SEASONAL OFFER
            </div>
          </div>

          {/* Heading */}
          <div className="font-serif text-[clamp(2.5rem,11vw,3.5rem)] leading-[1.08] text-[#4A0718] sm:text-[56px]">
            20% Off
            <br />
            Serum & Sun Care
            <br />
            Essentials
          </div>

          {/* Description */}
          <p className="max-w-md text-base leading-relaxed text-[#77716C]">
            Make space for what matters with essentials that help you feel good
            inside and out.
          </p>

          {/* CTA */}
          <div className="flex flex-wrap items-center gap-3">
            <Link href="/categories">
              <span className="rounded-full bg-[#4A0718] px-8 py-4 text-sm text-[#ffffff] font-medium transition-all duration-300 hover:bg-[#111111]">
                Shop The Offer
              </span>
            </Link>

            <Link href="/categories" aria-label="Explore offers">
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#4A0718] text-xl text-[#4A0718] transition-all duration-300 hover:bg-[#4A0718] hover:text-white">
                ↗
              </span>
            </Link>
          </div>
        </div>

        {/* Right Product Image */}
        <div className="order-1 lg:order-2">
          <div className="relative aspect-[1.6/1] w-full overflow-hidden rounded-[28px]">
            <Image
              src="/lowkey_seasonal_offer_products.png"
              alt="LOWKEY premium skincare seasonal collection"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
