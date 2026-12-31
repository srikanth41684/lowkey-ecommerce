import Image from "next/image";
import Link from "next/link";
import Icon from "../common/Icon";

export default function HeroSection() {
  return (
    <section className="grid overflow-hidden rounded-[28px] bg-[#f4e9e4] md:min-h-[470px] md:grid-cols-[1.05fr_0.95fr]">
      <div className="relative z-10 flex flex-col justify-center px-6 py-9 sm:px-10 sm:py-12 lg:px-16">
        <p className="flex items-center text-[10px] font-semibold tracking-[0.22em] text-[#88645c]">
          <span className="mr-3 h-px w-8 bg-[#88645c]" />
          GOOD SKIN, NO BIG ROUTINE
        </p>
        <h1 className="mt-4 font-serif text-[clamp(2.35rem,10vw,4.25rem)] leading-[0.98] tracking-[-0.055em] text-[#350b17] sm:mt-5 sm:text-[68px] lg:text-[78px]">
          Simple rituals,
          <br />
          <em className="font-normal text-[#986458]">lasting glow.</em>
        </h1>
        <p className="mt-4 max-w-[390px] text-[13px] leading-6 text-[#70645d] sm:mt-5 sm:text-[14px] sm:leading-7">
          Face washes, serums and daily care, chosen to fit your routine — and
          your real life.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
          <Link
            className="inline-flex min-h-12 items-center justify-center gap-3 rounded-md bg-[#4a1020] px-4 text-[11px] font-medium text-[#fffaf5] transition-colors hover:bg-[#651a2c] sm:gap-5 sm:px-5"
            href="/categories"
          >
            Find your routine <Icon name="arrow" size={18} />
          </Link>
          <Link className="inline-flex min-h-11 items-center gap-2 py-2 text-[11px] text-[#4a1020]" href="/story">
            A little about us <span>↗</span>
          </Link>
        </div>
        <div className="mt-6 text-[10px] text-[#877b72] sm:mt-8">
          <span className="mr-2 tracking-[0.12em] text-[#aa7750]">★★★★★</span>
          Thoughtful care, loved daily
        </div>
      </div>

      <div className="relative min-h-[235px] sm:min-h-[330px] md:min-h-full">
        <Image
          src="/hero-right.png"
          alt="LOWKEY daily skincare essentials"
          fill
          sizes="(max-width: 767px) 100vw, 45vw"
          className="object-cover object-center"
          priority
        />
      </div>
    </section>
  );
}
