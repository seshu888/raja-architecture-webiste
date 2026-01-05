import React from "react";
import { logo1 } from "./assets";
import { styles } from "./styles";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer
      className={`bg-white ${styles.paddingX} pt-24 pb-10 border-t border-gray-200`}
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-center md:text-left">
        {/* Logo & Name */}
        <div className="flex items-center gap-3">
          <img src={logo1} alt="logo" className="w-10 h-10 object-contain" />
          <p className="text-black text-lg font-bold">RT DESIGNS</p>
        </div>

        {/* Quick Links */}
        <ul className="flex flex-wrap justify-center md:justify-start gap-6 text-gray-600 text-sm font-medium mt-6 md:mt-0">
          <li className="hover:text-black cursor-pointer transition-colors">
            <a href="#about">About</a>
          </li>
          <li className="hover:text-black cursor-pointer transition-colors">
            <a href="#projects">Projects</a>
          </li>
          <li className="hover:text-black cursor-pointer transition-colors">
            <a href="#team">Team</a>
          </li>
          <li className="hover:text-black cursor-pointer transition-colors">
            <a href="#testimonials">Testimonials</a>
          </li>
          <li className="hover:text-black cursor-pointer transition-colors">
            <a href="#contact">Contact</a>
          </li>
        </ul>

        {/* Social Icons */}
        <div className="flex gap-4 mt-6 md:mt-0">
          <a href="#" className="text-gray-600 hover:text-black text-lg transition-colors">
            <FaFacebookF />
          </a>
          <a href="#" className="text-gray-600 hover:text-black text-lg transition-colors">
            <FaTwitter />
          </a>
          <a href="#" className="text-gray-600 hover:text-black text-lg transition-colors">
            <FaInstagram />
          </a>
          <a href="#" className="text-gray-600 hover:text-black text-lg transition-colors">
            <FaLinkedinIn />
          </a>
        </div>
      </div>

      {/* Copyright */}
      <div className="text-center text-gray-600 text-sm mt-8 border-t border-gray-200 pt-4">
        © {new Date().getFullYear()} RT DESIGNS. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
