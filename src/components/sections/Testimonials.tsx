"use client";

import { motion } from "framer-motion";
import { FaStar, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";

const reviews = [
  {
    name: "Anajan Miri",
    date: "2025-08-02",
    review:
      "Satya Clinic has advanced facilities and is very well maintained. The doctor explains treatment clearly and the staff is cooperative.",
    avatar: "A",
    color: "bg-orange-600",
  },
  {
    name: "Suraj Sahu",
    date: "2025-08-01",
    review:
      "Treatment is very good and affordable. Dr. Sahu listens carefully and provides proper guidance. Staff behaviour and cleanliness are also excellent.",
    avatar: "S",
    color: "bg-cyan-600",
  },
  {
    name: "Nikhil Kashyap",
    date: "2025-07-26",
    review:
      "Very good clinic with clean environment and supportive staff. My family received proper treatment and we are fully satisfied.",
    avatar: "N",
    color: "bg-pink-600",
  },
];

export default function Testimonials() {
  return (
    <section className="relative overflow-hidden bg-[#f8f9f7] py-12">
      {/* Pattern Background */}
      <div className="absolute inset-0 opacity-[0.04]">
        <div
          className="h-full w-full"
          style={{
            backgroundImage:
              "radial-gradient(#124733 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="container-custom relative z-10">
        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <span className="text-[#1a6b4a] text-sm font-semibold rounded-full border border-[#1a6b4a]/20 bg-[#e7f0eb] px-5 py-2">
            Testimonial
          </span>

          <h2 className="mt-6 font-heading text-4xl lg:text-5xl font-bold text-[#124733]">
            What Patients Say About Us.
          </h2>

          <div className="mx-auto mt-6 h-1 w-28 rounded-full bg-[#8be28f]" />
        </motion.div>

        {/* REVIEWS */}
        <div className="relative mt-12">
          {/* Left Arrow */}
          <button className="absolute -left-5 top-1/2 z-20 hidden h-14 w-14 -translate-y-1/2 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-500 shadow-lg transition hover:bg-[#1a6b4a] hover:text-white lg:flex">
            <FaChevronLeft />
          </button>

          {/* Right Arrow */}
          <button className="absolute -right-5 top-1/2 z-20 hidden h-14 w-14 -translate-y-1/2 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-500 shadow-lg transition hover:bg-[#1a6b4a] hover:text-white lg:flex">
            <FaChevronRight />
          </button>

          {/* Cards */}
          <div className="grid gap-8 lg:grid-cols-3">
            {reviews.map((item, index) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.08,
                }}
                viewport={{ once: true }}
                className="rounded bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                {/* TOP */}
                <div className="flex items-start justify-between">
                  <div className="flex gap-4">
                    {/* Avatar */}
                    <div
                      className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full text-2xl font-bold text-white ${item.color}`}
                    >
                      {item.avatar}
                    </div>

                    {/* Info */}
                    <div>
                      <h3 className="text-xl font-semibold text-black">
                        {item.name}
                      </h3>

                      <p className="mt-1 text-base text-gray-500">
                        {item.date}
                      </p>
                    </div>
                  </div>

                  {/* Google Icon */}
                  <FcGoogle className="text-4xl" />
                </div>

                {/* Stars */}
                <div className="mt-4 flex items-center gap-1 text-[#f4b400]">
                  {[...Array(5)].map((_, i) => (
                    <FaStar key={i} className="text-lg" />
                  ))}
                </div>

                {/* Review */}
                <p className="mt-4 leading-9 text-[#222]">
                  {item.review}
                </p>

                {/* Read More */}
                <button className="mt-5 text-lg font-medium text-gray-400 transition hover:text-[#1a6b4a]">
                  Read more
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}