import { useState } from 'react';
import { MdOutlineShoppingCart } from 'react-icons/md';
import { CgProfile } from 'react-icons/cg';
import Link from 'next/link';
import LoginRegister from './login/login_register';

interface HeaderProps {
  isLoggedIn: boolean;
  onLoginLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ isLoggedIn, onLoginLogout }) => {
  const [isAuthPopupOpen, setAuthPopupOpen] = useState(false);

  const handleProfileClick = () => {
    if (!isLoggedIn) {
      setAuthPopupOpen(true); // Open the popup when user is not logged in
    } else {
      onLoginLogout(); // Log out if user is already logged in
    }
  };

  const closeAuthPopup = () => {
    setAuthPopupOpen(false); // Close the popup
  };

  const handleLoginSuccess = () => {
    onLoginLogout(); // Update login state
    closeAuthPopup(); // Close the popup
  };

  return (
    <header className="w-full flex flex-col shadow-md">
      <div className="flex justify-between items-center p-4 bg-[#3A2F6F] text-white">
        <Link href="/" className="instrumentserif" style={{ fontSize: '28px' }}>
          Raamatupood
        </Link>
        <div className="flex items-center ml-auto gap-4">
          <div
            className="cursor-pointer text-white hover:text-[#E31A7E]"
            onClick={handleProfileClick}
          >
            <CgProfile size={32} />
          </div>
          <Link href="#" className="flex items-center gap-2 hover:text-[#E31A7E]">
            <MdOutlineShoppingCart size={32} />
          </Link>
        </div>
      </div>
      <div className="w-full bg-[#4AAEC5] py-3">
        <nav className="flex justify-center gap-10">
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
              <Link href="#" className="hover:text-[#E31A7E]">Minu Raamatud</Link>
              <Link href="#" className="hover:text-[#E31A7E]">Lisa Raamat</Link>
            </>
          )}
        </nav>
      </div>

      {/* Render AuthPopup if open */}
      <LoginRegister isVisible={isAuthPopupOpen} onClose={closeAuthPopup} onLogin={handleLoginSuccess} />
    </header>
  );
};

export default Header;
