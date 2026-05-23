"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaDirections,
  FaClinicMedical,
  FaCapsules,
} from "react-icons/fa";

import hospital from "@/assets/Skin-Hair-Clinic-Sign-Board..jpg";
import medico from "@/assets/satya-medicos.png";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.name || !form.phone) {
      alert("Please fill all required fields");
      return;
    }

    const whatsappNumber = "917999999999";

    const text = `
*New Contact Inquiry*

👤 Name: ${form.name}
📱 Mobile: ${form.phone}
💬 Message: ${form.message || "No message"}
    `;

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      text,
    )}`;

    window.open(url, "_blank");
  };

  return (
    <main className="overflow-hidden bg-[#f8f9f7]">
      {/* HERO */}
      <section className="bg-[#0f5b45] py-14 text-white">
        <div className="container-custom text-center">
          {/* Badge */}
          <div className="inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-1.5">
            <span className="text-xs font-medium uppercase tracking-wide">
              Contact Us
            </span>
          </div>

          {/* Heading */}
          <h1 className="mt-5 font-heading text-3xl font-semibold leading-tight lg:text-5xl">
            Get In Touch
          </h1>

          {/* Description */}
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-white/75 lg:text-base">
            Contact Satya Clinic and Satya Medico for appointments,
            consultations, pathology services, and healthcare support.
          </p>
        </div>
      </section>

      {/* CONTACT FORM */}
      <section className="relative overflow-hidden py-12">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-[0.025]">
          <div
            className="h-full w-full"
            style={{
              backgroundImage:
                "radial-gradient(#124733 1px, transparent 1px)",
              backgroundSize: "36px 36px",
            }}
          />
        </div>

        <div className="container-custom relative z-10">
          <div className="grid gap-8 lg:grid-cols-2">
            {/* LEFT */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              {/* Heading */}
              <h2 className="font-heading text-2xl font-semibold text-[#124733] lg:text-3xl">
                Get in Touch
              </h2>

              {/* Line */}
              <div className="mt-3 h-[2px] w-16 rounded-full bg-[#8be28f]" />

              {/* Contact List */}
              <div className="mt-8 space-y-7">
                {/* Phone */}
                <div className="flex items-start gap-3">
                  <div className="mt-1 text-base text-black">
                    <FaPhoneAlt />
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-[#124733]">
                      Phone Number
                    </h3>

                    <p className="mt-1 text-sm leading-7 text-gray-600">
                      +91 7747001096
                      <br />
                      07752-434322
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3">
                  <div className="mt-1 text-base text-black">
                    <FaEnvelope />
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-[#124733]">
                      Email
                    </h3>

                    <p className="mt-1 text-sm text-gray-600">
                      admin@satyaclinic.org
                    </p>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-start gap-3">
                  <div className="mt-1 text-base text-black">
                    <FaMapMarkerAlt />
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-[#124733]">
                      Address
                    </h3>

                    <p className="mt-1 max-w-md text-sm leading-7 text-gray-600">
                      Satya Clinic, Main Road,
                      <br />
                      Your City, Madhya Pradesh 495001
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* RIGHT FORM */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="overflow-hidden rounded-[20px] border border-[#dbe7df] bg-white shadow-sm"
            >
              {/* Top */}
              <div className="px-6 pt-6">
                <h2 className="font-heading text-2xl font-semibold text-[#124733] lg:text-3xl">
                  Send Us a Message
                </h2>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="mt-5">
                {/* Name */}
                <div className="border-b border-[#dbe7df] px-6 py-4">
                  <input
                    type="text"
                    required
                    placeholder="Your Name"
                    className="w-full bg-transparent text-sm text-[#124733] outline-none placeholder:text-gray-500"
                    onChange={(e) =>
                      setForm({
                        ...form,
                        name: e.target.value,
                      })
                    }
                  />
                </div>

                {/* Mobile */}
                <div className="border-b border-[#dbe7df] px-6 py-4">
                  <input
                    type="tel"
                    required
                    placeholder="Mobile No"
                    className="w-full bg-transparent text-sm text-[#124733] outline-none placeholder:text-gray-500"
                    onChange={(e) =>
                      setForm({
                        ...form,
                        phone: e.target.value,
                      })
                    }
                  />
                </div>

                {/* Message */}
                <div className="px-6 py-4">
                  <textarea
                    rows={4}
                    placeholder="Your Message (optional)"
                    className="w-full resize-none bg-transparent text-sm text-[#124733] outline-none placeholder:text-gray-500"
                    onChange={(e) =>
                      setForm({
                        ...form,
                        message: e.target.value,
                      })
                    }
                  />
                </div>

                {/* Button */}
                <div className="border-t border-[#dbe7df] p-6">
                  <button
                    type="submit"
                    className="h-11 w-full rounded-lg bg-[#9ae79d] text-sm font-medium text-[#124733] transition hover:bg-[#82df86]"
                  >
                    Submit
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* LOCATIONS */}
      <section className="pb-14">
        <div className="container-custom">
          <div className="grid gap-8 lg:grid-cols-2">
            {/* CLINIC */}
            <motion.div
              initial={{ opacity: 0, x: -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="overflow-hidden rounded-[24px] border border-[#dbe7df] bg-white shadow-sm"
            >
              {/* IMAGE */}
              <div className="relative h-[220px] overflow-hidden">
                <Image
                  src={hospital}
                  alt="Satya Clinic"
                  fill
                  className="object-cover"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                {/* Content */}
                <div className="absolute bottom-5 left-5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/90 text-base text-[#1a6b4a]">
                    <FaClinicMedical />
                  </div>

                  <h2 className="mt-3 text-2xl font-semibold text-white">
                    Satya Clinic
                  </h2>
                </div>
              </div>

              {/* MAP */}
              <div className="h-[280px] overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18..."
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full"
                />
              </div>

              {/* INFO */}
              <div className="bg-[#e7f0eb] p-6">
                <h3 className="text-lg font-semibold text-[#124733]">
                  Clinic Address
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-600">
                  Satya Clinic, Near Main Road,
                  <br />
                  Your City, Madhya Pradesh
                </p>

                <a
                  href="#"
                  className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#1a6b4a] px-5 py-2.5 text-xs font-medium text-white transition hover:bg-[#124733]"
                >
                  <FaDirections />
                  Get Directions
                </a>
              </div>
            </motion.div>

            {/* MEDICO */}
            <motion.div
              initial={{ opacity: 0, x: 25 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="overflow-hidden rounded-[24px] border border-[#dbe7df] bg-white shadow-sm"
            >
              {/* IMAGE */}
              <div className="relative h-[220px] overflow-hidden">
                <Image
                  src={medico}
                  alt="Satya Medico"
                  fill
                  className="object-cover"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                {/* Content */}
                <div className="absolute bottom-5 left-5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/90 text-base text-[#d6a623]">
                    <FaCapsules />
                  </div>

                  <h2 className="mt-3 text-2xl font-semibold text-white">
                    Satya Medico
                  </h2>
                </div>
              </div>

              {/* MAP */}
              <div className="h-[280px] overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18..."
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full"
                />
              </div>

              {/* INFO */}
              <div className="bg-[#fff7e3] p-6">
                <h3 className="text-lg font-semibold text-[#124733]">
                  Pharmacy Address
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-600">
                  Satya Medico, Attached to Satya Clinic,
                  <br />
                  Main Road, Your City
                </p>

                <a
                  href="#"
                  className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#d6a623] px-5 py-2.5 text-xs font-medium text-white transition hover:opacity-90"
                >
                  <FaDirections />
                  Visit Pharmacy
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}