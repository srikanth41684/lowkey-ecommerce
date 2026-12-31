"use client";

import { useState } from "react";

interface FAQ {
  id: number;
  question: string;
  answer: string;
}

const faqs: FAQ[] = [
  {
    id: 1,
    question: "How do I choose the right products for me?",
    answer:
      "Discover your skin type and concerns before choosing your skincare routine. LOWKEY offers carefully selected products to help nourish, protect and enhance your natural beauty.",
  },
  {
    id: 2,
    question: "Are your products natural and safe?",
    answer:
      "Our products are designed with skincare in mind. Please check individual product descriptions and ingredient lists to find the right products for your skin.",
  },
  {
    id: 3,
    question: "Are your products cruelty-free?",
    answer:
      "We believe in thoughtful beauty. Please refer to our product information for the latest details about ingredients and cruelty-free standards.",
  },
  {
    id: 4,
    question: "Do you ship internationally?",
    answer:
      "We currently offer shipping options based on your delivery location. Enter your address at checkout to check availability.",
  },
  {
    id: 5,
    question: "What is your return policy?",
    answer:
      "If you receive a damaged or incorrect product, please contact our customer support team with your order details for assistance.",
  },
];

export default function FAQSection() {
  const [activeFAQ, setActiveFAQ] = useState<number | null>(1);

  const toggleFAQ = (id: number) => {
    setActiveFAQ((prev) => (prev === id ? null : id));
  };

  return (
    <section className="mx-auto max-w-[1260px] px-4 pt-14 sm:px-6 sm:pt-20 xl:px-0">
      <div className="mx-auto grid max-w-7xl gap-7 sm:gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        {/* Left Content */}
        <div>
          <div className="mb-4 flex items-center gap-2 text-sm font-semibold tracking-[3px] text-[#4A0718]">
            <span className="text-xl">✦</span>
            FAQS
          </div>

          <h2 className="max-w-lg font-serif text-[clamp(2rem,8vw,3rem)] leading-[1.08] text-[#4A0718] sm:text-5xl">
            Common questions{" "}
            <br className="hidden sm:block" />
            clear expert answers
          </h2>

          <p className="mt-6 max-w-md text-[14px] leading-relaxed text-[#77716C]">
            Quick answers to help you discover the right skincare products and
            build your perfect LOWKEY beauty routine.
          </p>
        </div>

        {/* Right Accordion */}
        <div className="space-y-2">
          {faqs.map((faq) => {
            const isOpen = activeFAQ === faq.id;

            return (
              <div
                key={faq.id}
                className={`rounded-[22px] transition-all duration-300 ${
                  isOpen
                    ? "bg-[#f4e9e4]"
                    : "bg-transparent hover:bg-[#f4e9e4]/60"
                }`}
              >
                {/* Question */}
                <button
                  type="button"
                  onClick={() => toggleFAQ(faq.id)}
                  aria-expanded={isOpen}
                  className="flex min-h-14 w-full items-center justify-between gap-3 px-4 py-4 text-left sm:gap-5 sm:px-6 sm:py-6"
                >
                  <span className="text-sm font-medium leading-6 text-[#111111] sm:text-lg">
                    {faq.question}
                  </span>

                  <span className="flex h-7 w-7 shrink-0 items-center justify-center text-2xl text-[#4A0718]">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>

                {/* Answer */}
                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-4 pb-6 text-sm leading-relaxed text-[#55514C] sm:px-6 sm:pb-7 sm:text-base">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
