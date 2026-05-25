"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { FaNotesMedical, FaHome } from "react-icons/fa";
import clinic from "../../assets/Skin-Hair-Clinic-Sign-Board..jpg";

export default function About() {
  return (
    <section id="about" className="py-12 bg-white">
      <div className="container-custom grid lg:grid-cols-2 lg:gap-20 items-center">
        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="inline-block bg-[#e8f5ee] text-[#1a6b4a] px-5 py-2 rounded-full font-semibold text-sm border border-[#1a6b4a]/20">
            About Satya Clinic
          </div>

          <h2 className="mt-4 font-heading lg:text-4xl text-3xl font-bold text-[#124733] leading-tight">
            Caring for Families Since 2010
          </h2>

          <p className="mt-2 text-gray-600 lg:text-lg leading-8">
            Satya Clinic is a trusted healthcare center offering complete family
            medical care with consultation, pathology, pharmacy, and nursing
            support under one roof. Led by Dr. Gajendra Sahu, our clinic
            combines modern medical science with compassionate patient care for
            all age groups.
          </p>

          <div className="grid sm:grid-cols-3 gap-6 mt-12">
            
            <div className="bg-[#e8f5ee] rounded-xl px-1 py-3 flex flex-col items-center justify-center border border-[#1a6b4a]/20">
              <h2 className="text-3xl font-heading font-bold text-[#1a6b4a]">
                3-In-1
              </h2>
              <p className="mt-3 text-sm text-gray-600">Clinic + Lab + Pharmacy</p>
            </div>
            <div className="bg-[#e8f5ee] rounded-xl px-1 py-3 flex flex-col items-center justify-center border border-[#1a6b4a]/20">
              <h2 className="text-3xl font-heading font-bold text-[#1a6b4a]">
                200₹
              </h2>
              <p className="mt-3 text-sm text-gray-600">Affordable Consultation</p>
            </div>
            <div className="bg-[#e8f5ee] rounded-xl px-1 py-3 flex flex-col items-center justify-center border border-[#1a6b4a]/20">
              <h2 className="text-3xl font-heading font-bold text-[#1a6b4a]">
                All Ages
              </h2>
              <p className="mt-3 text-sm text-gray-600">Family Care for Everyone</p>
            </div>
          </div>
        </motion.div>

        {/* RIGHT */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="grid gap-6"
        >
          <div className="relative w-full h-[480px]">
            <Image
              src={clinic}
              alt="Dr. Gajendra Sahu"
              fill
              priority
              className="object-contain"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
