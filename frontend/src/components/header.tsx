import { MdOutlineShoppingCart } from "react-icons/md";
import { CgProfile } from "react-icons/cg";
import Link from 'next/link';
import React from 'react';

interface HeaderProps {
  isLoggedIn: boolean;
  onLoginLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ isLoggedIn, onLoginLogout }) => {
  return (
    <header className="w-full flex flex-col shadow-md">
      <div className="flex justify-between items-center p-4 bg-[#3A2F6F] text-white">
        <Link href="/" className="instrumentserif" style={{ fontSize: '28px' }}>
          Raamatupood
        </Link>
        <div className="flex items-center ml-auto gap-4">
          {isLoggedIn ? (
            <button
              onClick={onLoginLogout}
              className="bg-[#E31A7E] rounded-full text-white px-4 py-2 hover:bg-[#C40079] transition"
            >
              Logi välja
            </button>
          ) : (
            <div className="cursor-pointer text-white hover:text-[#E31A7E]" onClick={onLoginLogout}>
               <CgProfile size={32} />
            </div>
          )}
          <Link href="#" className="flex items-center gap-2 hover:text-[#E31A7E]">
            <MdOutlineShoppingCart size={32} />
          </Link>
        </div>
      </div>
      <div className="w-full bg-[#4AAEC5] py-3">
        <nav className="flex justify-center gap-10">
          <Link href="#" className="hover:text-[#E31A7E]">Kultuur ja ühiskond</Link>
          <Link href="#" className="hover:text-[#E31A7E]">Õppekirjandus</Link>
          <Link href="#" className="hover:text-[#E31A7E]">Teaduskirjandus</Link>
          <Link href="#" className="hover:text-[#E31A7E]">Hobid</Link>
          {isLoggedIn && (
            <>
              <Link href="#" className="hover:text-[#E31A7E]">Minu Raamatud</Link>
              <Link href="#" className="hover:text-[#E31A7E]">Lisa Raamat</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;
