"use client";

import { motion } from "framer-motion";
import {
  FaUserMd,
  FaFlask,
  FaPills,
  FaSyringe,
  FaHeartbeat,
  FaStethoscope,
} from "react-icons/fa";

const services = [
  {
    icon: FaUserMd,
    title: "OPD Consultation",
    desc: "Morning and evening OPD by Dr. Gajendra Sahu for general ailments, fever, infections, chronic diseases and family healthcare needs.",
  },
  {
    icon: FaFlask,
    title: "Pathology Lab",
    desc: "Comprehensive diagnostic blood tests, urine analysis, CBC, blood sugar, lipid profile, thyroid and more — with quick and accurate results.",
  },
  {
    icon: FaPills,
    title: "Satya Medico",
    desc: "On-premises pharmacy with a wide range of medicines, ensuring patients get prescribed drugs immediately without needing to visit outside.",
  },
  {
    icon: FaSyringe,
    title: "Injection Services",
    desc: "Safe and sterile administration of all types of injections by trained nursing staff — IV, IM, SC injections given with professional care.",
  },
  {
    icon: FaHeartbeat,
    title: "Health Checkups",
    desc: "Preventive health screenings for diabetes, hypertension, thyroid, anemia and general wellness — affordable packages for all age groups.",
  },
  {
    icon: FaStethoscope,
    title: "Dressing & Wound Care",
    desc: "Professional wound dressing, suture care, and post-surgical dressing performed hygienically by skilled nursing staff at the clinic.",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-12 bg-[#e8f5ee]">
      <div className="container-custom">
        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto"
        >
          <div className="inline-block bg-white text-[#1a6b4a] border border-[#1a6b4a]/20 px-5 py-2 rounded-full font-semibold text-sm">
            Our Services
          </div>

          <h2 className="mt-6 font-heading text-4xl lg:text-5xl font-bold text-[#124733]">
            Complete Healthcare Under One Roof
          </h2>

          <p className="mt-7 text-gray-600 text-lg leading-8">
            We provide modern healthcare services with advanced diagnostics,
            treatment, and pharmacy support for your entire family.
          </p>
        </motion.div>

        {/* GRID */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.10,
                  delay: index * 0.1 ,
                }}
                whileHover={{ y: -8 }}
                className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-200 border border-transparent hover:border-[#1a6b4a]/70"
              >
                <div className="w-16 h-16 rounded-2xl bg-[#e8f5ee] flex items-center justify-center text-[#1a6b4a] text-3xl">
                  <Icon />
                </div>

                <h3 className="mt-7 font-heading text-3xl font-bold text-[#124733]">
                  {service.title}
                </h3>

                <p className="mt-5 text-gray-600 leading-8">
                  {service.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}