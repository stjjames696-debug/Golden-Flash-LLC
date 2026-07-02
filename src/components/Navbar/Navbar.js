import React from "react";
import { Link } from "react-router-dom";
import logo from "../../images/logo.svg";
import { COMPANY } from "../../constants/company";

export const navLinks = [
  { text: "Home", link: "/" },
  { text: "About", link: "/about" },
  { text: "Testimonials", link: "/testimonials" },
  { text: "FAQ", link: "/faq" },
  { text: "Contact", link: "/contact" },
];

const Navbar = () => {
  const handleClick = () => {
    const element = document.querySelector("#navContent");
    element.classList.toggle("block");
    element.classList.toggle("hidden");
  };

  return (
    <header>
      <nav
        className="glass-nav w-full lg:px-10 sm:px-10 px-2 sm:flex justify-between z-20 sticky top-0"
        aria-label="Main navigation"
      >
        <div className="flex px-4 justify-between sm:py-2 pb-1 items-center w-full sm:w-auto">
          <Link to="/" className="flex items-center gap-2">
            <img src={logo} alt={`${COMPANY.legalName} logo`} className="site-logo" />
            <span className="font-bold text-blue-600 text-lg tracking-tight hidden sm:inline">
              {COMPANY.legalName}
            </span>
          </Link>

          <button
            className="text-blue-700 text-3xl sm:hidden block focus:outline-none"
            onClick={handleClick}
            aria-label="Toggle menu"
          >
            &#9776;
          </button>
        </div>

        <ul className="hidden sm:flex cursor-pointer items-center" id="navContent">
          {navLinks.map((link, i) => (
            <li
              key={i}
              className="py-5 px-4 lg:hover:text-blue-500 transition duration-200 text-blue-700"
            >
              <Link to={link.link}>
                <span className="antialiased text-sm font-medium">{link.text}</span>
              </Link>
            </li>
          ))}
          <li className="ml-2">
            <Link to="/contact" className="btn-primary text-sm py-2 px-4">
              Request a quote
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
