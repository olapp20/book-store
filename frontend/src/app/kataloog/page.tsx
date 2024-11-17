"use client"
import React from 'react';
import { useState } from 'react';
import Catalog from '../../components/catalog_template/catalog';
import Header from '../../components/header';
import Footer from '../../components/footer/footer';

const CatalogPage = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLoginLogout = () => {
    setIsLoggedIn(!isLoggedIn);
};

  return (
    <div>
      <Header isLoggedIn={isLoggedIn} onLoginLogout={handleLoginLogout} />
      <Catalog />
      <Footer />
    </div>
  );
};

export default CatalogPage;