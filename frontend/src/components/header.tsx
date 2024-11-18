"use client";
import { useState } from "react";
import { MdOutlineShoppingCart } from "react-icons/md";
import { CgProfile } from "react-icons/cg";
import Link from "next/link";
import LoginRegister from "./login/login_register";
import DropdownMenu from "./drop-down menu/drop_down";

interface HeaderProps {
  isLoggedIn: boolean;
  onLoginLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ isLoggedIn, onLoginLogout }) => {
  const [isAuthPopupOpen, setAuthPopupOpen] = useState(false);
  const [isDropdownOpen, setDropdownOpen] = useState(false);

  const handleProfileClick = () => {
    if (!isLoggedIn) {
      setAuthPopupOpen(true);
    } else {
      onLoginLogout();
    }
  };

  const handleCartClick = () => {
    setDropdownOpen(!isDropdownOpen);
  };

  const closeAuthPopup = () => {
    setAuthPopupOpen(false);
  };

  return (
    <header className="w-full flex flex-col shadow-md">
      <div className="flex justify-between items-center p-4 bg-[#3A2F6F] text-white">
        <Link href="/" className="instrumentserif" style={{ fontSize: "28px" }}>
          Raamatupood
        </Link>
        <div className="flex items-center ml-auto gap-4">
          <div
            className="cursor-pointer text-white hover:text-[#E31A7E]"
            onClick={handleProfileClick}
          >
            <CgProfile size={32} />
          </div>
          <div
            className="cursor-pointer flex items-center gap-2 hover:text-[#E31A7E]"
            onClick={handleCartClick}
          >
            <MdOutlineShoppingCart size={32} />
          </div>
        </div>
      </div>

      <div className="w-full bg-[#4AAEC5] py-3">
        <nav className="flex justify-center gap-10">
          <a
            href="/kataloog?catalogName=Kultuur%20ja%20ühiskond"
            className="hover:text-[#E31A7E]"
          >
            Kultuur ja ühiskond
          </a>
          <a
            href="/kataloog?catalogName=Õppekirjandus"
            className="hover:text-[#E31A7E]"
          >
            Õppekirjandus
          </a>
          <a
            href="/kataloog?catalogName=Teaduskirjandus"
            className="hover:text-[#E31A7E]"
          >
            Teaduskirjandus
          </a>
          <a
            href="/kataloog?catalogName=Hobid"
            className="hover:text-[#E31A7E]"
          >
            Hobid
          </a>
          <a href="/addBook" className="hover:text-[#E31A7E]">
            RaamatuLisamine
          </a>
          {isLoggedIn && (
            <>
              <Link href="#" className="hover:text-[#E31A7E]">
                Minu Raamatud
              </Link>
              <Link href="/book" className="hover:text-[#E31A7E]">
                Lisa Raamat
              </Link>
            </>
          )}
        </nav>
      </div>

      {isDropdownOpen && (
        <div>
          <DropdownMenu />
        </div>
      )}

      <LoginRegister isVisible={isAuthPopupOpen} onClose={closeAuthPopup} onLogin={onLoginLogout} />
    </header>
  );
};

export default Header;
