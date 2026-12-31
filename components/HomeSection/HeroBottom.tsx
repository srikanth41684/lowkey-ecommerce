import Icon from "../common/Icon";

export default function HeroBottom() {
  return (
    <section className="bg-[#f4e9e4] flex justify-between rounded-xl p-4 mt-7">
      <div className="flex items-center gap-3">
        <Icon name="customer" size={24} />
        <p className="flex flex-col">
          <strong className="text-[16px]">100k+</strong>
          <span>Happy Customers</span>
        </p>
      </div>
      <div className="flex items-center gap-3">
        <Icon name="star" size={24} />
        <p className="flex flex-col">
          <strong className="text-[16px]">4.9/5</strong>
          <span>Average Rating</span>
        </p>
      </div>
      
      <div className="flex items-center gap-3">
        <Icon name="heart" size={24} />
        <p className="flex flex-col">
          <strong className="text-[16px]">Easy routines</strong>
          <span>care without the clutter</span>
        </p>
      </div>

      <div className="flex items-center gap-3">
        <Icon name="truck" size={24} />
        <p className="flex flex-col">
          <strong className="text-[16px]">Easy routines</strong>
          <span>care without the clutter</span>
        </p>
      </div>
    </section>
  );
}
