"use client";
import { MdOutlineShoppingCart } from "react-icons/md"; // Shopping cart icon
import { CgProfile } from "react-icons/cg"; // Profile icon
import Link from 'next/link';

const Header = ({ isLoggedIn, onLoginLogout }) => {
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
            <CgProfile
              size={32}
              className="cursor-pointer text-white hover:text-[#E31A7E]"
              onClick={onLoginLogout}
            />
          )}
          <a href="#" className="flex items-center gap-2 hover:text-[#E31A7E]">
            <MdOutlineShoppingCart size={32} />
          </a>
        </div>
      </div>
      <div className="w-full bg-[#4AAEC5] py-3">
        <nav className="flex justify-center gap-10">
          <a href="#" className="hover:text-[#E31A7E]">Kultuur ja ühiskond</a>
          <a href="#" className="hover:text-[#E31A7E]">Õppekirjandus</a>
          <a href="#" className="hover:text-[#E31A7E]">Teaduskirjandus</a>
          <a href="#" className="hover:text-[#E31A7E]">Hobid</a>
          {isLoggedIn && (
            <>
              <a href="#" className="hover:text-[#E31A7E]">Minu Raamatud</a>
              <a href="#" className="hover:text-[#E31A7E]">Lisa Raamat</a>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;
