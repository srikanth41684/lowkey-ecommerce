import Image from "next/image";
import Icon from "../common/Icon";

export default function HeroSection() {
  return (
    <section className="rounded-[28px] bg-[#f4e9e4] flex">
      <div className="relative z-10 flex flex-col justify-center sm:px-10 lg:px-16">
        <p className="flex items-center text-[10px] font-semibold tracking-[0.22em] text-[#88645c]">
          <span className="mr-3 h-px w-8 bg-[#88645c]" />
          GOOD SKIN, NO BIG ROUTINE
        </p>
        <h1 className="mt-5 font-serif text-[54px] leading-[0.95] tracking-[-0.055em] text-[#350b17] sm:text-[68px] lg:text-[82px]">
          Simple rituals,
          <br />
          <em className="font-normal text-[#986458]">lasting glow.</em>
        </h1>
        <p className="mt-5 max-w-[390px] text-[13px] leading-7 text-[#70645d] sm:text-[14px]">
          Face washes, serums and daily care, chosen to fit your routine — and
          your real life.
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-5">
          <button className="inline-flex min-h-12 items-center justify-center gap-5 rounded-md bg-[#4a1020] px-5 text-[11px] font-medium text-[#fffaf5] transition-transform hover:-translate-y-0.5 hover:bg-[#651a2c]">
            Find your routine <Icon name="arrow" size={18} />
          </button>
          <a className="inline-flex items-center gap-2 py-2 text-[11px] text-[#4a1020]" href="#story">
            A little about us <span>↗</span>
          </a>
        </div>
        <div className="mt-8 text-[10px] text-[#877b72]">
          <span className="mr-2 tracking-[0.12em] text-[#aa7750]">★★★★★</span>
          Thoughtful care, loved daily
        </div>
      </div>

      <div className="">
        <Image
          src="/hero-right.png"
          alt="LOWKEY daily skincare essentials"
          width={800}
          height={800}
          className="h-full w-full object-cover object-fill"
        //   fill
          priority
            // sizes="(max-width: 767px) 100vw, 45vw"
        //   className="w-[20%] h-[200px]"
        />
      </div>
    </section>
  );
}
