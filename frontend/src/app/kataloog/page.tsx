"use client";
import React, { useEffect, useState } from 'react';
import Catalog from '../../components/catalog_template/catalog';
import Header from '../../components/header';
import Footer from '../../components/footer/footer';
import FiftyImage from '../../components/books/pictures/Fifty.jpg';
import PotterImage from '../../components/books/pictures/Potter.jpg';
import { useLoginService } from '../../components/login/login_service';

const CatalogPage = () => {
  const { isLoggedIn, handleLoginLogout } = useLoginService();
  const [catalogName, setCatalogName] = useState<string | undefined>(undefined);
  const [loading, setLoading] = useState(true);  // Track loading state

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const catalogName = urlParams.get('catalogName'); // Get the catalogName from URL
    if (catalogName) {
      setCatalogName(catalogName); // Set catalogName if it's available
    }
    setLoading(false); // Set loading to false once catalogName is fetched
  }, []);

  const books = [
    {
      title: "Harry Potter and the Deathly Hallows",
      author: "J.K. Rowling",
      price: "€3.99",
      imageUrl: PotterImage,
      description: "The final book in the Harry Potter series, filled with adventure and suspense.",
    },
    {
      title: "Fifty Shades of Grey",
      author: "E.L. James",
      price: "€4.99",
      imageUrl: FiftyImage,
      description: "A passionate romance novel that captivated millions worldwide.",
    },
    {
      title: "Harry Potter and the Deathly Hallows",
      author: "J.K. Rowling",
      price: "€3.99",
      imageUrl: PotterImage,
      description: "The final book in the Harry Potter series, filled with adventure and suspense.",
    },
    {
      title: "Fifty Shades of Grey",
      author: "E.L. James",
      price: "€4.99",
      imageUrl: FiftyImage,
      description: "A passionate romance novel that captivated millions worldwide.",
    },
    {
      title: "Harry Potter and the Deathly Hallows",
      author: "J.K. Rowling",
      price: "€3.99",
      imageUrl: PotterImage,
      description: "The final book in the Harry Potter series, filled with adventure and suspense.",
    },
    {
      title: "Fifty Shades of Grey",
      author: "E.L. James",
      price: "€4.99",
      imageUrl: FiftyImage,
      description: "A passionate romance novel that captivated millions worldwide.",
    },
  ];
  
return (
  <div>
    {loading ? (
      <div>Loading...</div> // Show loading message until catalogName is set
    ) : (
      <div className="flex flex-col min-h-screen max-w-[1920px] mx-auto font-[family-name:var(--font-geist-sans)]">
        <Header isLoggedIn={isLoggedIn} onLoginLogout={handleLoginLogout} />
        <main className="flex-grow">
          <Catalog bookList={books} catalogName={catalogName} />
        </main>
        <Footer />
      </div>
    )}
  </div>
);
};

export default CatalogPage;