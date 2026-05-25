"use client";

import { motion } from "framer-motion";
import {
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaUserMd,
  FaClock,
} from "react-icons/fa";
import { useState } from "react";
import { sendToWhatsapp } from "@/utils/whatsapp";

export default function Appointment() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    age: "",
    service: "OPD Consultation",
    date: "",
    time: "Morning (9AM – 2PM)",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    sendToWhatsapp(form);
  };

  return (
    <section
      id="contact"
      className="bg-white py-12 overflow-hidden"
    >
      <div className="container-custom">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-start">
          {/* LEFT SIDE */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            {/* Badge */}
            <div className="inline-flex rounded-full border border-[#1a6b4a]/20 bg-[#e7f0eb] px-5 py-2">
              <span className="text-sm font-semibold tracking-wide text-[#1a6b4a]">
                Get In Touch
              </span>
            </div>

            {/* Heading */}
            <h2 className="mt-7 font-heading text-4xl lg:text-5xl font-bold leading-tight text-[#124733]">
              Book Your Appointment
            </h2>

            {/* Description */}
            <p className="mt-6 max-w-xl lg:text-lg leading-9 text-gray-600">
              Schedule a consultation with Dr. Gajendra Sahu or inquire
              about our pathology and pharmacy services. We respond
              promptly to all appointment requests.
            </p>

            {/* INFO LIST */}
            <div className="mt-12 space-y-6">
              {/* Phone */}
              <div className="flex items-start gap-5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#e7f0eb] text-[#1a6b4a]">
                  <FaPhoneAlt />
                </div>

                <div>
                  <p className="text-sm uppercase tracking-wide text-gray-500">
                    Phone / WhatsApp
                  </p>

                  <h3 className="mt-1 text-lg lg:text-2xl font-semibold text-[#111827]">
                    +91 79999 99999
                  </h3>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-start gap-5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#e7f0eb] text-[#1a6b4a]">
                  <FaMapMarkerAlt />
                </div>

                <div>
                  <p className="text-sm uppercase tracking-wide text-gray-500">
                    Address
                  </p>

                  <h3 className="mt-1 text-lg lg:text-xl font-medium leading-8 text-[#111827]">
                    Satya Clinic, Near Main Road, Your City,
                    Madhya Pradesh
                  </h3>
                </div>
              </div>

              {/* Doctor */}
              <div className="flex items-start gap-5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#e7f0eb] text-[#1a6b4a]">
                  <FaUserMd />
                </div>

                <div>
                  <p className="text-sm uppercase tracking-wide text-gray-500">
                    Doctor
                  </p>

                  <h3 className="mt-1 text-lg lg:text-xl font-medium text-[#111827]">
                    Dr. Gajendra Sahu — BAMS, MBBS, MD
                  </h3>
                </div>
              </div>

              {/* Timings */}
              <div className="flex items-start gap-5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#e7f0eb] text-[#1a6b4a]">
                  <FaClock />
                </div>

                <div>
                  <p className="text-sm uppercase tracking-wide text-gray-500">
                    OPD Timings
                  </p>

                  <h3 className="mt-1 text-lg lg:text-xl font-medium text-[#111827]">
                    Mon–Sat: 11AM–2 PM & 6–9 PM
                  </h3>
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT SIDE FORM */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="rounded-[32px] border border-[#dbe7df] bg-[#f8f9f7] p-8 shadow-sm lg:p-10"
          >
            {/* Title */}
            <h3 className="font-heading text-3xl lg:text-4xl font-bold text-[#124733]">
              Request an Appointment
            </h3>

            {/* Form Grid */}
            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {/* Name */}
              <div>
                <label className=" block text-sm font-semibold text-[#111827]">
                  Full Name *
                </label>

                <input
                  type="text"
                  required
                  placeholder="Your full name"
                  className="h-10 w-full rounded-xl border border-[#d5ddd8] bg-white px-5 text-gray-700 outline-none transition focus:border-[#1a6b4a]"
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                />
              </div>

              {/* Phone */}
              <div>
                <label className=" block text-sm font-semibold text-[#111827]">
                  Phone Number *
                </label>

                <input
                  type="tel"
                  required
                  placeholder="+91 XXXXX XXXXX"
                  className="h-10 w-full rounded-xl border border-[#d5ddd8] bg-white px-5 text-gray-700 outline-none transition focus:border-[#1a6b4a]"
                  onChange={(e) =>
                    setForm({ ...form, phone: e.target.value })
                  }
                />
              </div>

              {/* Age */}
              <div>
                <label className="block text-sm font-semibold text-[#111827]">
                  Age
                </label>

                <input
                  type="number"
                  placeholder="Your age"
                  className="h-10 w-full rounded-xl border border-[#d5ddd8] bg-white px-5 text-gray-700 outline-none transition focus:border-[#1a6b4a]"
                  onChange={(e) =>
                    setForm({ ...form, age: e.target.value })
                  }
                />
              </div>

              {/* Service */}
              <div>
                <label className="block text-sm font-semibold text-[#111827]">
                  Service Required
                </label>

                <select
                  className="h-10 w-full rounded-xl border border-[#d5ddd8] bg-white px-5 text-gray-700 outline-none transition focus:border-[#1a6b4a]"
                  onChange={(e) =>
                    setForm({ ...form, service: e.target.value })
                  }
                >
                  <option>OPD Consultation</option>
                  <option>Pathology Test</option>
                  <option>Injection Service</option>
                  <option>Health Checkup</option>
                </select>
              </div>

              {/* Date */}
              <div>
                <label className="block text-sm font-semibold text-[#111827]">
                  Preferred Date
                </label>

                <input
                  type="date"
                  className="h-10 w-full rounded-xl border border-[#d5ddd8] bg-white px-5 text-gray-700 outline-none transition focus:border-[#1a6b4a]"
                  onChange={(e) =>
                    setForm({ ...form, date: e.target.value })
                  }
                />
              </div>

              {/* Time */}
              <div>
                <label className="block text-sm font-semibold text-[#111827]">
                  Preferred Time
                </label>

                <select
                  className="h-10 w-full rounded-xl border border-[#d5ddd8] bg-white px-5 text-gray-700 outline-none transition focus:border-[#1a6b4a]"
                  onChange={(e) =>
                    setForm({ ...form, time: e.target.value })
                  }
                >
                  <option>Morning (9AM – 2PM)</option>
                  <option>Evening (5PM – 9PM)</option>
                </select>
              </div>
            </div>

            {/* Message */}
            <div className="mt-6">
              <label className=" block text-sm font-semibold text-[#111827]">
                Symptoms / Message
              </label>

              <textarea
                rows={5}
                placeholder="Briefly describe your symptoms or any special requirements..."
                className="w-full rounded-xl border border-[#d5ddd8] bg-white px-5 py-4 text-gray-700 outline-none transition focus:border-[#1a6b4a]"
                onChange={(e) =>
                  setForm({ ...form, message: e.target.value })
                }
              />
            </div>

            {/* Button */}
            <button
              type="submit"
              className="mt-6 flex h-14 w-full items-center justify-center rounded-2xl bg-[#1a6b4a] text-lg font-semibold text-white transition hover:bg-[#124733]"
            >
              Request Appointment →
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}