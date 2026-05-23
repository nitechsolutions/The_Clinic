"use client";

import Link from "next/link";
import {
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaEnvelope,
  FaFacebookF,
  FaInstagram,
  FaWhatsapp,
  FaClock,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#124733] text-white pt-12 pb-2 overflow-hidden">
      <div className="container-custom">
        {/* TOP GRID */}
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-14">
          {/* BRAND */}
          <div>
            <Link href="/" className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-white/10 border border-white/10 flex items-center justify-center text-2xl font-bold font-heading">
                SC
              </div>

              <div>
                <h2 className="font-heading text-3xl font-bold">
                  Satya Clinic
                </h2>

                <p className="text-white/60 text-sm mt-1">
                  Trusted Family Healthcare
                </p>
              </div>
            </Link>

            <p className="mt-8 text-white/70 leading-8">
              Complete healthcare solutions with OPD consultation, pathology,
              pharmacy, and family medical care under one roof.
            </p>

            {/* SOCIAL */}
            <div className="flex gap-4 mt-8">
              <a
                href="#"
                className="w-12 h-12 rounded-2xl bg-white/10 hover:bg-[#1a6b4a] transition flex items-center justify-center"
              >
                <FaFacebookF />
              </a>

              <a
                href="#"
                className="w-12 h-12 rounded-2xl bg-white/10 hover:bg-[#1a6b4a] transition flex items-center justify-center"
              >
                <FaInstagram />
              </a>

              <a
                href="https://wa.me/917999999999"
                target="_blank"
                className="w-12 h-12 rounded-2xl bg-white/10 hover:bg-[#1a6b4a] transition flex items-center justify-center"
              >
                <FaWhatsapp />
              </a>
            </div>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="font-heading text-3xl font-bold">
              Quick Links
            </h3>

            <div className="mt-8 flex flex-col gap-5">
              <a
                href="#about"
                className="text-white/70 hover:text-white transition"
              >
                About Clinic
              </a>

              <a
                href="#services"
                className="text-white/70 hover:text-white transition"
              >
                Services
              </a>

              <a
                href="#doctor"
                className="text-white/70 hover:text-white transition"
              >
                Doctor
              </a>

              <a
                href="#pathology"
                className="text-white/70 hover:text-white transition"
              >
                Pathology
              </a>

              <a
                href="#contact"
                className="text-white/70 hover:text-white transition"
              >
                Contact
              </a>
            </div>
          </div>

          {/* SERVICES */}
          <div>
            <h3 className="font-heading text-3xl font-bold">
              Services
            </h3>

            <div className="mt-8 flex flex-col gap-5">
              <p className="text-white/70">
                OPD Consultation
              </p>

              <p className="text-white/70">
                Pathology Lab
              </p>

              <p className="text-white/70">
                Satya Medico
              </p>

              <p className="text-white/70">
                Injection Services
              </p>

              <p className="text-white/70">
                Family Healthcare
              </p>
            </div>
          </div>

          {/* CONTACT */}
          <div>
            <h3 className="font-heading text-3xl font-bold">
              Contact Info
            </h3>

            <div className="mt-8 space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center shrink-0">
                  <FaPhoneAlt />
                </div>

                <div>
                  <p className="text-white/50 text-sm">
                    Phone Number
                  </p>

                  <a
                    href="tel:+917999999999"
                    className="text-white text-lg font-medium mt-1 block"
                  >
                    +91 79999 99999
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center shrink-0">
                  <FaMapMarkerAlt />
                </div>

                <div>
                  <p className="text-white/50 text-sm">
                    Clinic Address
                  </p>

                  <p className="text-white  leading-7 mt-1">
                    Satya Clinic, Mungeli Road,
                    <br />
                    Bhopal, Madhya Pradesh
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center shrink-0">
                  <FaClock />
                </div>

                <div>
                  <p className="text-white/50 text-sm">
                    OPD Timings
                  </p>

                  <p className="text-white text-lg leading-7 mt-1">
                    Mon – Sat
                    <br />
                    9 AM – 2 PM
                    <br />
                    5 PM – 9 PM
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

      

        {/* BOTTOM */}
        <div className="border-t border-white/10 mt-2  flex flex-col md:flex-row items-center justify-between gap-5">
          <p className="text-white/50 text-center md:text-left">
            © 2026 Satya Clinic. All Rights Reserved.
          </p>

          <div className="flex items-center gap-3 text-white/50">
            <FaEnvelope />

            <a
              href="mailto:info@satyaclinic.com"
              className="hover:text-white transition"
            >
              info@satyaclinic.com
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}