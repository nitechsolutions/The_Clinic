"use client";

import { motion } from "framer-motion";
import {
  FaFlask,
  FaTint,
  FaHeartbeat,
  FaMicroscope,
  FaNotesMedical,
  FaSearch,
  FaVirus,
  FaBookMedical,
  FaPlayCircle,
  FaFileMedical,
  FaBolt,
} from "react-icons/fa";

const pathologyTests = [
  {
    title: "Complete Blood Count (CBC)",
    icon: FaNotesMedical,
  },
  {
    title: "Blood Sugar Test (FBS/RBS/PPBS)",
    icon: FaFlask,
  },
  {
    title: "Lipid Profile",
    icon: FaTint,
  },
  {
    title: "Thyroid Function Test (TFT)",
    icon: FaMicroscope,
  },
  {
    title: "Kidney Function Test (KFT)",
    icon: FaHeartbeat,
  },
  {
    title: "Liver Function Test (LFT)",
    icon: FaBookMedical,
  },
  {
    title: "Urine Routine Examination",
    icon: FaSearch,
    active: true,
  },
  {
    title: "Dengue / Malaria Test",
    icon: FaVirus,
  },
  {
    title: "Widal Test / Typhoid",
    icon: FaFileMedical,
  },
  {
    title: "ESR & CRP Test",
    icon: FaPlayCircle,
  },
  {
    title: "HbA1c (Diabetes Monitoring)",
    icon: FaFileMedical,
  },
  {
    title: "Pregnancy Test (UPT/Serum)",
    icon: FaBolt,
  },
];

export default function Pathology() {
  return (
    <section id="pathology" className="bg-[#f8f9f7] py-12">
      <div className="container-custom">
        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="max-w-3xl"
        >
          {/* Badge */}
          <div className="inline-flex rounded-full border border-[#1a6b4a]/20 bg-[#e7f0eb] px-5 py-2">
            <span className="text-sm font-semibold uppercase tracking-wide text-[#1a6b4a]">
              Diagnostics
            </span>
          </div>

          {/* Heading */}
          <h2 className="mt-7 font-heading text-4xl lg:text-5xl font-bold leading-tight text-[#124733]">
            Pathology Services
          </h2>

          {/* Description */}
          <p className="mt-6 lg:text-lg leading-9 text-gray-600">
            Accurate and affordable lab tests with fast turnaround time.
            Blood samples collected at clinic with report delivery on the
            same day or next morning.
          </p>
        </motion.div>

        {/* TEST GRID */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {pathologyTests.map((test, index) => {
            const Icon = test.icon;

            return (
              <motion.div
                key={test.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.05,
                }}
                viewport={{ once: true }}
                className={`group rounded-2xl border p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#1a6b4a] hover:bg-[#eef5f1] shadow-sm border-gray-200 bg-white  hover:shadow-md"
                }`}
              >
                <div className="flex items-center gap-4">
                  {/* Icon */}
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#e7f0eb] text-xl text-[#1a6b4a]">
                    <Icon />
                  </div>

                  {/* Title */}
                  <h3 className="text-base font-medium leading-6 text-[#111827]">
                    {test.title}
                  </h3>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* BOTTOM CTA */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mt-16 flex flex-col items-start justify-between gap-8 rounded-[30px] border border-[#dbe7df] bg-[#e7f0eb] p-8 lg:flex-row lg:items-center lg:px-10"
        >
          {/* Left */}
          <div>
            <h3 className="text-3xl font-bold text-[#124733]">
              Sample Collection at Clinic
            </h3>

            <p className="mt-4 max-w-3xl text-lg leading-8 text-gray-600">
              Fasting samples collected early morning. Reports ready same
              day or by next morning. Trusted lab partnerships for advanced
              tests.
            </p>
          </div>

          {/* Button */}
          <a
            href="#contact"
            className="inline-flex items-center justify-center whitespace-nowrap rounded-2xl bg-[#1a6b4a] px-8 py-4 font-semibold text-white transition hover:bg-[#124733]"
          >
            Book a Lab Test
          </a>
        </motion.div>
      </div>
    </section>
  );
}