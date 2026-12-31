import Image from "next/image";
import Link from "next/link";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";

const font = DM_Sans({ subsets: ["latin"] });
const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["600"] });

type FooterLink = { label: string; href: string };
type Column = { title: string; links: FooterLink[] };

// Replace the placeholder links and contact details with your own
const columns: Column[] = [
  {
    title: "Main links",
    links: [
      { label: "Home", href: "/" },
      { label: "Categories", href: "/categories" },
      { label: "Our Story", href: "/story" },
      { label: "My orders", href: "/orders" },
      { label: "Track an order", href: "/track" },
    ],
  },
  {
    title: "Follow us",
    links: [
      { label: "Facebook", href: "https://facebook.com" },
      { label: "Instagram", href: "https://instagram.com" },
      { label: "YouTube", href: "https://youtube.com" },
      { label: "X-Twitter", href: "https://x.com" },
    ],
  },
  {
    title: "Get in touch",
    links: [
      { label: "hello@lowkey.example", href: "mailto:hello@lowkey.example" },
      { label: "+91 00000 00000", href: "tel:+910000000000" },
      { label: "Hyderabad, India", href: "/contact" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="@container mx-4 mt-12 max-w-[1260px] rounded-t-[24px] bg-[#f4e9e4] sm:mx-6 sm:mt-[60px] sm:rounded-t-4xl lg:mx-auto">
      {/* Desktop positions follow a 1277 x 660 artboard; cqw keeps them in proportion */}
      <div className="relative aspect-[1277/611] overflow-hidden @max-[800px]:flex @max-[800px]:aspect-auto @max-[800px]:flex-col">
        <div className="absolute top-[3.4cqw] left-[2.66cqw] z-30 w-[35cqw] @max-[800px]:static @max-[800px]:w-auto @max-[800px]:px-5 @max-[800px]:pt-8">
          <span
            className={`${serif.className} flex items-center gap-2 text-[2.6cqw] leading-none tracking-[0.08em] text-[#480715] @max-[800px]:text-3xl`}
          >
            <svg
              width="42"
              height="42"
              viewBox="0 0 48 48"
              fill="none"
              stroke="#4A0718"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M24 40C24 22 13 13 5 17C5 29 13 37 24 40Z" />
              <path d="M24 40C24 22 35 13 43 17C43 29 35 37 24 40Z" />
              <path d="M24 40V8C14 15 14 28 24 40Z" />
              <path d="M24 40C24 27 24 17 24 8" />
            </svg>
            LOWKEY
          </span>
          <p className="mt-[1.4cqw] text-[14px] leading-[1.15] text-[#6b5358] @max-[800px]:mt-3 @max-[800px]:text-[15px]">
            Thoughtfully made healthcare and beauty essentials for your everyday
            routine.
          </p>
        </div>

        <nav
          aria-label="Footer"
          className="absolute top-[3.6cqw] right-[50px] z-30 grid grid-cols-[11.8cqw_11.45cqw_auto] @max-[800px]:static @max-[800px]:grid-cols-2 @max-[800px]:gap-6 @max-[800px]:px-5 @max-[800px]:py-7"
        >
          {columns.map((col) => (
            <div
              className={
                col.title === "Get in touch"
                  ? "@max-[800px]:col-span-2"
                  : undefined
              }
              key={col.title}
            >
              {/* <h3 className="mb-[1.7cqw] text-[18px] font-medium whitespace-nowrap @max-[800px]:mb-3 @max-[800px]:text-lg">
                {col.title}
              </h3> */}
              <ul className="grid gap-[0.9cqw] @max-[800px]:gap-2">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-[16px] whitespace-nowrap hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#480715] @max-[800px]:text-sm @max-[800px]:break-words @max-[800px]:whitespace-normal"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 @max-[800px]:relative @max-[800px]:aspect-[16/10]"
        >
          <div
            className={`${serif.className} absolute top-[15.3cqw] right-[5.1cqw] left-[2.66cqw] flex justify-between text-[17cqw] leading-none text-[#480715] [mask-image:linear-gradient(to_bottom,#000_55%,transparent_85%)] @max-[800px]:top-[8cqw]`}
          >
            {"LOWKEY".split("").map((letter, i) => (
              <span key={i}>{letter}</span>
            ))}
          </div>
          <Image
            className="absolute bottom-0 left-1/2 z-20 h-auto w-[40cqw] -translate-x-1/2 @max-[800px]:w-[94%]"
            src="/footer.png"
            alt=""
            width={1760}
            height={861}
          />
        </div>

        <div className="absolute right-[5.1cqw] bottom-0 left-[2.66cqw] flex h-[7cqw] items-center justify-between border-t border-[#ddd0c6] text-[14px] text-[#6b5358] @max-[800px]:static @max-[800px]:h-auto @max-[800px]:flex-wrap @max-[800px]:gap-2 @max-[800px]:px-5 @max-[800px]:py-4 @max-[800px]:text-[13px]">
          <span>© 2026 LOWKEY. All rights reserved.</span>
          <span>
            Made by{" "}
            <strong className="font-medium text-[#2a070e]">Srikanth</strong>
          </span>
        </div>
      </div>
    </footer>
  );
}
