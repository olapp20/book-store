import React, { useState } from 'react';
import LoginForm from './login_component';
import Popup from '../popup/popup';

interface LoginRegisterProps {
  isVisible: boolean;
  onClose: () => void;
}

const LoginRegister: React.FC<LoginRegisterProps> = ({ isVisible, onClose }) => {
  const [isLoginActive, setIsLoginActive] = useState(true);

  const toggleTab = (tab: 'login' | 'register') => {
    setIsLoginActive(tab === 'login');
  };

  return (
    <Popup isVisible={isVisible} onClose={onClose}>
      {/* Tabs for Login and Register */}
      <div className="flex justify-center gap-4">
        <button
          onClick={() => toggleTab('login')}
          className={`text-lg pb-1 text-black ${isLoginActive ? 'border-b-2 border-pink-600 text-black font-bold' : ''}`}
        >
          Logi sisse
        </button>
        <button
          onClick={() => toggleTab('register')}
          className={`text-lg pb-1 text-black ${!isLoginActive ? 'border-b-2 border-pink-600 text-black font-bold' : ''}`}
        >
          Registreeru
        </button>
      </div>

      {/* Forms */}
      {isLoginActive ? (
        <LoginForm buttonLabel="Logi sisse" />
      ) : (
        <LoginForm buttonLabel="Registreeru" />
      )}
    </Popup>
  );
};

export default LoginRegister;
