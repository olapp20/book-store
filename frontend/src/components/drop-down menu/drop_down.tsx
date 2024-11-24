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
        <h2 className="mr-5 text-white font-bold text-4xl sm:text-5xl md:text-6xl">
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
          className="text-white font-medium hover:text-[#E31A7E] text-xl sm:text-2xl md:text-3xl"
        >
          Kultuur ja ühiskond
        </a>
        <a
          href="/kataloog?catalogName=Õppekirjandus"
          className="text-white font-medium hover:text-[#E31A7E] text-xl sm:text-2xl md:text-3xl"
        >
          Õppekirjandus
        </a>
        <a
          href="/kataloog?catalogName=Teaduskirjandus"
          className="text-white font-medium hover:text-[#E31A7E] text-xl sm:text-2xl md:text-3xl"
        >
          Teaduskirjandus
        </a>
        <a
          href="/kataloog?catalogName=Hobid"
          className="text-white font-medium hover:text-[#E31A7E] text-xl sm:text-2xl md:text-3xl"
        >
          Hobid
        </a>
        {isLoggedIn && (
          <>
            <li className="text-white font-medium hover:underline text-xl sm:text-2xl md:text-3xl">
              Minu raamatud
            </li>
            <li className="text-white font-medium hover:underline text-xl sm:text-2xl md:text-3xl">
              Lisa raamat
            </li>
          </>
        )}
      </ul>

      <div className="mt-12 flex justify-center">
        {isLoggedIn && (
          <PinkButton
          label="Logi välja"
          onClick={handleToggleLogin}
          />
        )}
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
