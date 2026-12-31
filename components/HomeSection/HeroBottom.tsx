import Icon from "../common/Icon";

export default function HeroBottom() {
  return (
    <section className="mt-4 grid grid-cols-2 gap-x-3 gap-y-4 rounded-xl bg-[#f4e9e4] p-4 sm:mt-7 sm:grid-cols-4 sm:gap-4 sm:p-5">
      <div className="flex items-center gap-3">
        <Icon name="customer" size={22} />
        <p className="flex flex-col">
          <strong className="text-xs sm:text-sm">100k+</strong>
          <span className="text-[10px] leading-4 sm:text-xs">Happy Customers</span>
        </p>
      </div>
      <div className="flex items-center gap-3">
        <Icon name="star" size={22} />
        <p className="flex flex-col">
          <strong className="text-xs sm:text-sm">4.9/5</strong>
          <span className="text-[10px] leading-4 sm:text-xs">Average Rating</span>
        </p>
      </div>

      <div className="flex items-center gap-3">
        <Icon name="heart" size={22} />
        <p className="flex flex-col">
          <strong className="text-xs sm:text-sm">Easy routines</strong>
          <span className="text-[10px] leading-4 sm:text-xs">Care without clutter</span>
        </p>
      </div>

      <div className="flex items-center gap-3">
        <Icon name="truck" size={22} />
        <p className="flex flex-col">
          <strong className="text-xs sm:text-sm">Thoughtful delivery</strong>
          <span className="text-[10px] leading-4 sm:text-xs">Free over ₹2,000</span>
        </p>
      </div>
    </section>
  );
}
