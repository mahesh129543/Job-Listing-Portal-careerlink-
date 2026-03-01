import React from "react";
import {
  FaFacebookF,
  FaLinkedinIn,
  FaTwitter,
  FaYoutube,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#0A3D4C] text-gray-200 pt-12 pb-6">

      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">

        {/* About */}
        <div>
          <h3 className="text-lg font-bold mb-3 text-white">About Us</h3>
          <p className="text-sm text-gray-300 leading-relaxed">
            CareerLink connects job seekers with top employers. Build your
            profile, upload resumes, explore jobs, and apply instantly.
          </p>

          <div className="flex gap-3 mt-4 text-lg">
            <a href="#" className="hover:text-teal-400 transition">
              <FaFacebookF />
            </a>
            <a href="#" className="hover:text-teal-400 transition">
              <FaLinkedinIn />
            </a>
            <a href="#" className="hover:text-teal-400 transition">
              <FaTwitter />
            </a>
            <a href="#" className="hover:text-teal-400 transition">
              <FaYoutube />
            </a>
          </div>
        </div>

        {/* Useful Links */}
        <div>
          <h3 className="text-lg font-bold mb-3 text-white">Useful Links</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-teal-400 transition">About Us</a></li>
            <li><a href="#" className="hover:text-teal-400 transition">FAQs</a></li>
            <li><a href="#" className="hover:text-teal-400 transition">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-teal-400 transition">Terms & Conditions</a></li>
            <li><a href="#" className="hover:text-teal-400 transition">Contact Us</a></li>
          </ul>
        </div>

        {/* Job Types */}
        <div>
          <h3 className="text-lg font-bold mb-3 text-white">Jobs</h3>
          <ul className="space-y-2 text-sm">
            <li className="text-teal-400 font-semibold">Full Time</li>
            <li className="hover:text-teal-400 transition">Part Time</li>
            <li className="hover:text-teal-400 transition">Remote</li>
            <li className="hover:text-teal-400 transition">Work From Home</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-lg font-bold mb-3 text-white">Contact Info</h3>

          <div className="flex items-start gap-2 mb-3 text-sm">
            <FaMapMarkerAlt className="text-teal-400 mt-1" />
            <span>
             Pune, <br />
              Maharashtra, <br />
              India
            </span>
          </div>

          <div className="flex items-center gap-2 mb-3 text-sm">
            <FaPhoneAlt className="text-teal-400" />
            <span>+1 234 567 7890</span>
          </div>

          <div className="flex items-center gap-2 text-sm">
            <FaEnvelope className="text-teal-400" />
            <span>careerlink@gmail.com</span>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-white/20 mt-10 pt-4 text-center text-sm text-gray-400">
        © 2026 CareerLink • All rights reserved
      </div>

    </footer>
  );
};

export default Footer;