import Link from "next/link";
import Icon from "../common/Icon";
import Image from "next/image";

const categories = {
  success: true,
  message: "Categories fetched successfully",
  theme: {
    primary: "#4A0718",
    secondary: "#FFF1DC",
    dark: "#111111",
    background: "#F8F3EA",
  },
  data: [
    {
      id: 1,
      name: "Serums",
      slug: "serums",
      description: "Targeted skincare for healthy, radiant skin.",
      image: "/best-seller1.png",
      imageAlt: "Premium serum bottle",
      themeColor: "#4A0718",
      status: "active",
    },
    {
      id: 2,
      name: "Cleansers",
      slug: "cleansers",
      description: "Gentle cleansing for fresh and clean skin.",
      image: "/best-seller2.png",
      imageAlt: "Minimal face cleanser",
      themeColor: "#F8F3EA",
      status: "active",
    },
    {
      id: 3,
      name: "Sun Care",
      slug: "sun-care",
      description: "Everyday sun protection and skin defence.",
      image: "/best-seller3.png",
      imageAlt: "Premium sunscreen",
      themeColor: "#FFF1DC",
      status: "active",
    },
    {
      id: 4,
      name: "Moisturisers",
      slug: "moisturisers",
      description: "Deep hydration for soft and nourished skin.",
      image: "/lowkey_moisturisers.png",
      imageAlt: "Luxury moisturising cream",
      themeColor: "#F8F3EA",
      status: "active",
    },
    {
      id: 5,
      name: "Body Care",
      slug: "body-care",
      description: "Complete body care for everyday nourishment.",
      image: "/lowkey_body-care.png",
      imageAlt: "Premium body lotion",
      themeColor: "#4A0718",
      status: "active",
    },
  ],
};

export default function HomeCategory() {
  const activeCategories = categories?.data
    ?.filter((category) => category.status === "active")
    .slice(0, 3);

  return (
    <section className="mx-auto max-w-[1260px] pt-[50px]">
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-10 flex items-center justify-between">
          <h2 className="mt-3 font-serif text-2xl text-[#4A0718] md:text-5xl">
            Explore Our Categories
          </h2>
          <Link
            href="/categories"
            className="mt-2 flex items-center gap-2 text-sm text-[#4A0718] underline"
          >
            View All Categories <Icon name="arrow" size={16} />
          </Link>
        </div>

        {/* Category Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {activeCategories?.map((category) => (
            <Link
              href={`/categories/${category.slug}`}
              key={category.id}
              className="group rounded-[24px] bg-[#f4e9e4] p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              {/* Category Image */}
              <div className="overflow-hidden rounded-[16px]">
                <Image
                  src={category?.image}
                  alt={category?.imageAlt}
                  className="h-[220px] w-full object-cover transition-transform duration-500 group-hover:scale-105 sm:h-[240px]"
                  width={400}
                  height={240}
                />
              </div>

              {/* Category Details */}
              <div className="flex items-center justify-between gap-3 px-1 pb-1 pt-6">
                <div>
                  <h3 className="font-serif text-2xl text-[#4A0718] md:text-3xl">
                    {category.name}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-[#77716C]">
                    {category.description}
                  </p>
                </div>

                {/* Arrow Button */}
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#4A0718] text-[#4A0718] transition-all duration-300 group-hover:bg-[#4A0718] group-hover:text-white">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="21"
                    height="21"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M7 17 17 7" />
                    <path d="M7 7h10v10" />
                  </svg>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
