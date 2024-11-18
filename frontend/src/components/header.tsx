import { useState } from "react";
import { MdOutlineShoppingCart } from "react-icons/md";
import { CgProfile } from "react-icons/cg";
import Link from "next/link";
import LoginRegister from "./login/login_register";
import DropdownMenu from "./drop-down menu/drop_down";
import PinkButton from "./buttons/pink_button";

interface HeaderProps {
  isLoggedIn: boolean;
  onLoginLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ isLoggedIn, onLoginLogout }) => {
  const [isAuthPopupOpen, setAuthPopupOpen] = useState(false);
  const [isDropdownOpen, setDropdownOpen] = useState(false); 
  const [isNavbarOpen, setNavbarOpen] = useState(false); 

  const handleProfileClick = () => {
    if (!isLoggedIn) {
      setAuthPopupOpen(true);
    } else {
      onLoginLogout();
    }
  };

  const handleDropDownClick = () => {
    setDropdownOpen(!isDropdownOpen);  
    setNavbarOpen(false);  
  };

  const closeAuthPopup = () => {
    setAuthPopupOpen(false);
  };

  return (
    <header className="w-full flex flex-col shadow-md">
      <div className="flex justify-between items-center p-4 gap-2 bg-[#3A2F6F] text-white">
        {/* Dropdown Button for Mobile */}
        <div className="lg:hidden cursor-pointer" onClick={handleDropDownClick}>
          <span className="text-3xl">&#9776;</span>
        </div>

        <Link href="/" className="instrumentserif" style={{ fontSize: "28px" }}>
          Raamatupood
        </Link>

        <div className="flex items-center ml-auto gap-4">
        {!isLoggedIn && (
            <div
              className="cursor-pointer text-white hover:text-[#E31A7E]"
              onClick={handleProfileClick}
            >
              <CgProfile size={32} />
            </div>
          )}

          {isLoggedIn && (
            <div className="lg:block">
              <PinkButton label="Logi välja" onClick={handleProfileClick} className="px-4 py-2" />
            </div>
          )}

          <div
            className="cursor-pointer flex items-center gap-2 hover:text-[#E31A7E]"
          >
            <MdOutlineShoppingCart size={32} />
          </div>
        </div>
      </div>

      {isNavbarOpen && (
          <div>
          {isDropdownOpen && <DropdownMenu />}
        </div>
      )}

      {/* Desktop Navbar */}
      <div className="hidden lg:flex w-full bg-[#4AAEC5] py-3">
        <nav className="flex justify-center gap-10 w-full">
          <a href="/kataloog?catalogName=Kultuur%20ja%20ühiskond" className="hover:text-[#E31A7E]">
            Kultuur ja ühiskond
          </a>
          <a href="/kataloog?catalogName=Õppekirjandus" className="hover:text-[#E31A7E]">
            Õppekirjandus
          </a>
          <a href="/kataloog?catalogName=Teaduskirjandus" className="hover:text-[#E31A7E]">
            Teaduskirjandus
          </a>
          <a href="/kataloog?catalogName=Hobid" className="hover:text-[#E31A7E]">
            Hobid
          </a>
    {isLoggedIn && (
      <>
        <Link href="#" className="hover:text-[#E31A7E]">
          Minu Raamatud
        </Link>
        <Link href="#" className="hover:text-[#E31A7E]">
          Lisa Raamat
        </Link>
      </>
    )}
  </nav>
      </div>

      {isDropdownOpen && <DropdownMenu />}
      <LoginRegister isVisible={isAuthPopupOpen} onClose={closeAuthPopup} />
    </header>
  );
};

export default Header;
