'use client';

import React, { useState, useEffect, useRef } from 'react';
import LoginFormComponent from './login_component';
import Popup from '../popup/popup';

interface LoginRegisterProps {
  isVisible: boolean;
  onClose: () => void;
  onLogin?: () => void;
}

interface AuthPopupProps {
  onClose: () => void;
  onLogin?: () => void;
}

const AuthPopup: React.FC<AuthPopupProps> = ({ onClose, onLogin }) => {
  const [isLoginActive, setIsLoginActive] = useState(true);
  const popupRef = useRef<HTMLDivElement>(null);

  const toggleTab = (tab: 'login' | 'register') => {
    setIsLoginActive(tab === 'login');
  };

  return (
    <div className="fixed inset-0 bg-gray-900 bg-opacity-50 flex items-center justify-center z-50">
      <div ref={popupRef} className="relative bg-white rounded-lg w-full max-w-md mx-4 p-6">
        <button onClick={onClose} className="absolute top-2 right-4 text-[#E31A7E] text-4xl">
          &times;
        </button>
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
        {isLoginActive ? <LoginFormComponent onClose={onClose} onLogin={onLogin} /> : <RegisterForm />}
      </div>
    </div>
  );
};

// Login Form Component
const LoginForm: React.FC<{ onClose: () => void; onLogin?: () => void }> = ({ onClose, onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      const response = await fetch('http://localhost:8080/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password }),
      });

      if (response.ok) {
        const data = await response.json();
        // Store user data in sessionStorage
        sessionStorage.setItem('user', JSON.stringify({
          username: data.username,
          isLoggedIn: true
        }));
        console.log('Sisselogimine õnnestus');
        if (onLogin) onLogin();
        onClose();
      } else {
        const data = await response.text();
        setError(data || 'Sisselogimine ebaõnnestus. Palun kontrollige oma kasutajanime ja parooli.');
      }
    } catch (error) {
      setError('Võrgu viga. Palun proovige uuesti.');
      console.error('Viga sisselogimisel:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mt-4 space-y-4 text-black">
      {error && (
        <div className="text-red-500 text-center mb-4">
          {error}
        </div>
      )}
      <div>
        <input 
          type="text" 
          value={username}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setUsername(e.target.value)}
          className="w-full border rounded px-3 py-2 mt-2" 
          placeholder="Kasutajanimi" 
          required 
        />
      </div>
      <div>
        <input 
          type="password" 
          value={password}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
          className="w-full border rounded px-3 py-2 mt-2 mb-2" 
          placeholder="Parool" 
          required 
        />
      </div>
      <div className='flex justify-center'>
        <button type="submit" className="bg-[#E31A7E] text-white rounded-full px-4 py-3 mt-2 hover:bg-[#C40079] transition">
          Logi sisse
        </button>
      </div>
    </form>
  );
};

// Register Form Component
const RegisterForm: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      const response = await fetch('http://localhost:8080/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password }),
      });

      if (response.ok) {
        const data = await response.json();
        // Store user data in sessionStorage after successful registration
        sessionStorage.setItem('user', JSON.stringify({
          username: data.username,
          isLoggedIn: true
        }));
        console.log('Registreerimine õnnestus');
      } else {
        const data = await response.text();
        setError(data || 'Registreerimine ebaõnnestus. Palun proovige uuesti.');
      }
    } catch (error) {
      setError('Võrgu viga. Palun proovige uuesti.');
      console.error('Viga registreerimisel:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mt-4 space-y-4 text-black">
      {error && (
        <div className="text-red-500 text-center mb-4">
          {error}
        </div>
      )}
      <div>
        <input 
          type="text"
          value={username}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setUsername(e.target.value)}
          className="w-full border rounded px-3 py-2 mt-2" 
          placeholder="Kasutajanimi" 
          required 
        />
      </div>
      <div>
        <input 
          type="password"
          value={password}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
          className="w-full border rounded px-3 py-2 mt-2 mb-2" 
          placeholder="Parool" 
          required 
        />
      </div>
      <div className='flex justify-center'>
        <button type="submit" className="bg-[#E31A7E] text-white rounded-full px-4 py-3 mt-2 hover:bg-[#C40079] transition">
          Registreeru
        </button>
      </div>
    </form>
  );
};

const LoginRegister: React.FC<LoginRegisterProps> = ({ isVisible, onClose, onLogin }) => {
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
        <LoginForm onClose={onClose} onLogin={onLogin} />
      ) : (
        <RegisterForm />
      )}
    </Popup>
  );
};

export default LoginRegister;
