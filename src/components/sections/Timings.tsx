"use client";

import { motion } from "framer-motion";

const opdSchedule = [
  {
    day: "Monday",
    time: "11AM – 2PM, 6 – 9PM",
  },
  {
    day: "Tuesday",
    time: "11AM – 2PM, 6 – 9PM",
  },
  {
    day: "Wednesday",
    time: "11AM – 2PM, 6 – 9PM",
  },
  {
    day: "Thursday",
    time: "11AM – 2PM, 6 – 9PM",
  },
  {
    day: "Friday",
    time: "11AM – 2PM, 6 – 9PM",
  },
  {
    day: "Saturday",
    time: "11AM – 2PM, 6 – 9PM",
  },
  {
    day: "Sunday",
    time: "11AM – 2PM, (Emergency: Call)",
    muted: true,
  },
];

const medicoSchedule = [
  {
    day: "Mon – Sat",
    time: "9AM – 9PM",
  },
  {
    day: "Sunday",
    time: "10AM – 2PM",
  },
];

const pathologySchedule = [
  {
    day: "Sample Collection",
    time: "7AM – 11AM",
  },
  {
    day: "Reports",
    time: "Same / Next Day",
  },
  {
    day: "Sun Collection",
    time: "7AM – 9AM",
  },
];

export default function Timings() {
  return (
    <section className="relative overflow-hidden bg-[#0f5b45] py-12 text-white">
      <div className="container-custom relative z-10">
        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center"
        >
          {/* Badge */}
          <div className="inline-flex rounded-full border border-white/15 bg-white/10 px-5 py-2">
            <span className="text-sm font-semibold uppercase tracking-wide">
              Clinic Timings
            </span>
          </div>

          {/* Heading */}
          <h2 className="mt-7 font-heading text-5xl font-bold leading-tight">
            When We Are Available
          </h2>
        </motion.div>

        {/* CONTENT */}
        <div className="mt-20 grid gap-10 lg:grid-cols-[1.2fr_1.2fr_0.9fr]">
          {/* LEFT - OPD */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-heading font-bold uppercase text-[#d6a623]">
              OPD Schedule
            </h3>

            <div className="mt-8 space-y-5">
              {opdSchedule.map((item) => (
                <div
                  key={item.day}
                  className="flex items-center justify-between border-b border-white/10 pb-2"
                >
                  <h4 className=" font-medium">{item.day}</h4>

                  <p
                    className={` font-semibold ${
                      item.muted ? "text-white/45" : "text-[#58e0ae]"
                    }`}
                  >
                    {item.time}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* CENTER */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {/* MEDICO */}
            <div>
              <h3 className="text-3xl font-heading font-bold uppercase text-[#d6a623]">
                Satya Medico
              </h3>

              <div className="mt-8 space-y-5">
                {medicoSchedule.map((item) => (
                  <div
                    key={item.day}
                    className="flex items-center justify-between border-b border-white/10 pb-4"
                  >
                    <h4 className=" font-medium">{item.day}</h4>

                    <p className=" font-semibold text-[#58e0ae]">
                      {item.time}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* PATHOLOGY */}
            <div>
              <h3 className="text-3xl font-heading font-bold uppercase text-[#d6a623]">
                Pathology Lab
              </h3>

              <div className="mt-8 space-y-5">
                {pathologySchedule.map((item) => (
                  <div
                    key={item.day}
                    className="flex items-center justify-between border-b border-white/10 pb-4"
                  >
                    <h4 className=" font-medium">{item.day}</h4>

                    <p className=" font-semibold text-[#58e0ae]">
                      {item.time}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* RIGHT CARD */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="rounded-[30px] border border-white/10 bg-white/10 p-8 backdrop-blur-md"
          >
            <p className="text-sm font-semibold uppercase tracking-wide text-white/60">
              Emergency Contact
            </p>

            <h3 className="mt-5 font-heading text-3xl font-bold leading-tight">
              Need Immediate Help?
            </h3>

            <p className="mt-5  leading-8 text-white/75">
              For urgent medical queries or emergencies, call us directly.
              Dr. Sahu is available for telephonic consultation outside clinic
              hours.
            </p>

            <div className="mt-8 text-3xl font-bold text-[#d6a623]">
              +91 79999 99999
            </div>

            <a
              href="tel:+917999999999"
              className="mt-5 inline-flex items-center justify-center rounded-2xl bg-[#d6a623] px-6 py-3 font-semibold text-white transition hover:opacity-90"
            >
              Call Now
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}