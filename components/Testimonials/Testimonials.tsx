import Link from "next/link";

const reviews = [
  {
    id: 1,
    name: "Jessica M.",
    image: "https://i.pravatar.cc/100?img=47",
    rating: 5,
    review:
      "LOWKEY makes it easy to maintain a better skincare routine. Their products are thoughtfully designed for healthy, glowing skin.",
    verified: true,
  },
  {
    id: 2,
    name: "Evelyn B.",
    image: "https://i.pravatar.cc/100?img=44",
    rating: 5,
    review:
      "My skin feels so much better since I started using LOWKEY products. I've noticed a beautiful difference in just a few weeks.",
    verified: true,
  },
  {
    id: 3,
    name: "Lucas Martin",
    image: "https://i.pravatar.cc/100?img=12",
    rating: 5,
    review:
      "The products feel luxurious, gentle and easy to use. LOWKEY has become an essential part of my daily skincare routine.",
    verified: true,
  },
];

function ReviewCard({ review }: { review: typeof reviews[0] }) {
  return (
    <div className="flex min-h-[235px] flex-col rounded-[22px] border border-[#C9BFB0] p-5 transition-all duration-300 hover:border-[#4A0718] hover:shadow-md">
      {/* Stars */}
      <div className="mb-3 flex gap-1 text-xl text-[#D99A24]">
        {Array.from({ length: review.rating }).map((_, index) => (
          <span key={index}>★</span>
        ))}
      </div>

      {/* Review */}
      <p className="text-[15px] leading-[1.4] text-[#222222]">
        {review.review}
      </p>

      {/* Divider */}
      <div className="mt-auto pt-6">
        <div className="border-t border-[#E7DFD2] pt-4">
          <div className="flex items-center gap-3">
            {/* Avatar */}
            <img
              src={review.image}
              alt={review.name}
              className="h-11 w-11 rounded-full object-cover"
            />

            {/* Customer Details */}
            <div>
              <h3 className="text-base font-medium text-[#111111]">
                {review.name}
              </h3>

              {review.verified && (
                <p className="mt-0.5 text-xs text-[#77716C]">
                  Verified Customer
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="mx-auto max-w-[1260px] px-4 pt-14 sm:px-6 sm:pt-20 xl:px-0">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-serif text-3xl text-[#4A0718] md:text-4xl">
              Real People. Brighter Days.
            </h2>

            <p className="mt-3 text-base text-[#77716C] md:text-lg">
              Here's what our community has to say about LOWKEY.
            </p>
          </div>

          {/* <Link
            href="/reviews"
            className="flex items-center gap-2 text-sm font-medium text-[#111111] transition-colors hover:text-[#4A0718]"
          >
            View All Reviews
            <span className="text-xl">→</span>
          </Link> */}
        </div>

        {/* Review Cards */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {reviews.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>
      </div>
    </section>
  );
}
