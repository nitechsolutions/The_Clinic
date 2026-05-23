"use client";

import { motion } from "framer-motion";
import { FaMapMarkerAlt } from "react-icons/fa";

export default function LocationSection() {
  return (
    <section className="overflow-hidden bg-[#f8f9f7] py-12">
      <div className="container-custom">
        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="max-w-3xl"
        >
          <div className="inline-flex rounded-full border border-[#1a6b4a]/20 bg-[#e7f0eb] px-5 py-2">
            <span className="text-sm font-semibold uppercase tracking-wide text-[#1a6b4a]">
              Find Us
            </span>
          </div>

          <h2 className="mt-7 font-heading text-5xl font-bold text-[#124733]">
            Our Locations
          </h2>
        </motion.div>

        {/* GRID */}
        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {/* SATYA CLINIC */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="overflow-hidden rounded-xl border border-[#dbe7df] bg-white shadow-sm"
          >
            {/* MAP */}
            <div className="h-[300px] overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d836.3311365170821!2d82.1094661206561!3d22.09912004747789!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a280c610d0e72f3%3A0x3d8e3682c69c54ac!2sSatya%20Clinic!5e1!3m2!1sen!2sin!4v1779215923202!5m2!1sen!2sin"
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
            <div className="border-t border-[#dbe7df] bg-[#e7f0eb] px-8 py-7">
              <div className="flex items-start gap-5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white text-[#1a6b4a]">
                  <FaMapMarkerAlt />
                </div>

                <div>
                  <h4 className="text-2xl font-semibold text-[#124733]">
                    Satya Clinic
                  </h4>

                  <p className="mt-3 text-lg leading-8 text-gray-600">
                    Near Main Road, Your City <br />
                    Madhya Pradesh, India
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* SATYA MEDICO */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="overflow-hidden rounded-xl border border-[#dbe7df] bg-white shadow-sm"
          >
            {/* MAP */}
            <div className="h-[300px] overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d836.3311365170821!2d82.1094661206561!3d22.09912004747789!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a280c610d0e72f3%3A0x3d8e3682c69c54ac!2sSatya%20Clinic!5e1!3m2!1sen!2sin!4v1779215923202!5m2!1sen!2sin"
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
            <div className="border-t border-[#dbe7df] bg-[#fff7e3] px-8 py-7">
              <div className="flex items-start gap-5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white text-[#d6a623]">
                  <FaMapMarkerAlt />
                </div>

                <div>
                  <h4 className="text-2xl font-semibold text-[#124733]">
                    Satya Medico
                  </h4>

                  <p className="mt-3 text-lg leading-8 text-gray-600">
                    Attached to Satya Clinic <br />
                    Main Road, Your City <br />
                    Madhya Pradesh, India
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
