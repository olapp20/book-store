"use client";

import { useState } from "react";
import PinkButton from "../buttons/pink_button";
import LoginRegister from "../login/login_register";

const DropdownMenu = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isOpen, setIsOpen] = useState(true);
  const [isLoginVisible, setIsLoginVisible] = useState(false);

  const handleToggleLogin = () => {
    setIsLoggedIn(!isLoggedIn);
  };

  const handleCloseMenu = () => {
    setIsOpen(false);
  };

  const openLoginPopup = () => {
    setIsLoginVisible(true);
  };

  const closeLoginPopup = () => {
    setIsLoginVisible(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed top-0 left-0 bg-[#4FC1E9] p-10 sm:p-14 md:p-16 lg:p-18 xl:p-20 w-full min-h-[500px] z-50">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-white font-bold text-4xl sm:text-5xl md:text-6xl">
          Kategooriad
        </h2>

        <button
          onClick={handleCloseMenu}
          className="text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl hover:text-[#E31A7E]"
        >
          &times;
        </button>
      </div>

      <ul className="flex flex-col gap-6">
        <a
          href="/kataloog?catalogName=Kultuur%20ja%20ühiskond"
          className="text-white font-medium hover:text-[#E31A7E] text-2xl sm:text-3xl md:text-4xl"
        >
          Kultuur ja ühiskond
        </a>
        <a
          href="/kataloog?catalogName=Õppekirjandus"
          className="text-white font-medium hover:text-[#E31A7E] text-2xl sm:text-3xl md:text-4xl"
        >
          Õppekirjandus
        </a>
        <a
          href="/kataloog?catalogName=Teaduskirjandus"
          className="text-white font-medium hover:text-[#E31A7E] text-2xl sm:text-3xl md:text-4xl"
        >
          Teaduskirjandus
        </a>
        <a
          href="/kataloog?catalogName=Hobid"
          className="text-white font-medium hover:text-[#E31A7E] text-2xl sm:text-3xl md:text-4xl"
        >
          Hobid
        </a>
        {isLoggedIn && (
          <>
            <li className="text-white font-medium hover:underline text-2xl sm:text-3xl md:text-4xl">
              Minu raamatud
            </li>
            <li className="text-white font-medium hover:underline text-2xl sm:text-3xl md:text-4xl">
              Lisa raamat
            </li>
          </>
        )}
      </ul>

      <div className="mt-12 flex justify-center">
        <PinkButton
          label={isLoggedIn ? "Logi välja" : "Logi sisse"}
          onClick={isLoggedIn ? handleToggleLogin : openLoginPopup}
        />
      </div>

      {isLoginVisible && (
        <LoginRegister
          isVisible={isLoginVisible}
          onClose={closeLoginPopup}
        />
      )}
    </div>
  );
};

export default DropdownMenu;
