// React
import { useState } from "react";

// assets
import heroImage from "../assets/hero-image.svg";
import logo from "../assets/logo.svg";
import cartIcon from "../assets/cart-icon.svg";
import searchIcon from "../assets/search-icon.svg";

// data
import { heroTitle, heroSubtitle } from "../data";

// components
import FadeIn from "../components/FadeIn";
import NavLink from "../components/NavLink";

// icons
import { HiMenuAlt3 } from "react-icons/hi";
import { AiOutlineClose } from "react-icons/ai";

const Hero = () => {
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  return (
    <section
      className="relative h-screen w-full flex flex-col items-center overflow-hidden"
      style={{
        backgroundImage: `url(${heroImage})`,
        backgroundPosition: "center",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* DARK OVERLAY (fix readability issue) */}
      <div className="absolute inset-0 bg-black/40 z-0" />

      {/* NAVBAR */}
      <div className="relative z-20 w-full max-w-[1490px] flex items-center justify-between px-6 md:px-10 pt-8">
        {/* LOGO */}
        <img src={logo} alt="logo" className="h-10 w-auto" />

        {/* DESKTOP MENU */}
        <ul className="hidden md:flex items-center gap-10 text-white">
          <NavLink to="services">Services</NavLink>
          <NavLink to="products">Shop</NavLink>
          <NavLink to="reference">Reference</NavLink>
          <NavLink to="care">Care</NavLink>
        </ul>

        {/* CART */}
        <img
          src={cartIcon}
          alt="cart"
          className="hidden md:block cursor-pointer"
        />

        {/* MOBILE MENU ICON */}
        <HiMenuAlt3
          size={30}
          className="block md:hidden text-white cursor-pointer"
          onClick={() => setShowMobileMenu(true)}
        />
      </div>

      {/* MOBILE MENU (fixed + layered correctly) */}
      <div
        className={`fixed top-0 left-0 w-full h-[420px] bg-white z-50 transform transition-transform duration-500 ${
          showMobileMenu ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <AiOutlineClose
          size={24}
          className="absolute top-5 right-5 cursor-pointer"
          onClick={() => setShowMobileMenu(false)}
        />

        <ul className="flex flex-col items-center justify-center gap-8 mt-20">
          <NavLink to="services" mobileMenu>
            Services
          </NavLink>
          <NavLink to="products" mobileMenu>
            Shop
          </NavLink>
          <NavLink to="reference" mobileMenu>
            Reference
          </NavLink>
          <NavLink to="care" mobileMenu>
            Care
          </NavLink>
        </ul>

        <img
          src={cartIcon}
          alt="cart"
          className="mx-auto mt-10 cursor-pointer"
        />
      </div>

      {/* HERO CONTENT */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 mt-24">
        <FadeIn delay={0.2} direction="down" fullWidth>
          <h1 className="text-white text-4xl md:text-6xl font-bold max-w-4xl leading-tight">
            {heroTitle}
          </h1>
        </FadeIn>

        <FadeIn delay={0.4} direction="down" fullWidth>
          <p className="mt-6 text-white/90 text-lg md:text-xl max-w-xl">
            {heroSubtitle}
          </p>
        </FadeIn>

        {/* SEARCH */}
        <FadeIn delay={0.6} direction="up" fullWidth>
          <div className="relative mt-10 w-full max-w-md">
            <input
              type="text"
              placeholder="Search..."
              className="w-full py-4 pl-6 pr-14 rounded-full bg-white/20 text-white placeholder-white outline-none backdrop-blur-md"
            />
            <img
              src={searchIcon}
              alt="search"
              className="absolute right-4 top-1/2 -translate-y-1/2 w-6 h-6 cursor-pointer"
            />
          </div>
        </FadeIn>
      </div>

      {/* FADE BOTTOM */}
      <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-white to-transparent z-10" />
    </section>
  );
};

export default Hero;
