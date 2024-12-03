"use client";

import { useState, useEffect } from "react";
import Header from '../components/header';
import Footer from '../components/footer/footer';
import BookCard from '../components/books/bookcard';
import '../app/globals.css';

import PotterImage from '../components/books/pictures/Potter.webp';
import FiftyImage from '../components/books/pictures/Fifty.jpg';

export default function Home() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [data] = useState<string | null>(null);
  const [loading] = useState(false);

  useEffect(() => {
    // Check if user data exists in sessionStorage
    const userData = sessionStorage.getItem('user');
    if (userData) {
      const user = JSON.parse(userData);
      setIsLoggedIn(user.isLoggedIn);
    }
  }, []);

  const handleLoginLogout = () => {
    if (isLoggedIn) {
      // Clear session storage on logout
      sessionStorage.removeItem('user');
    }
    setIsLoggedIn(!isLoggedIn);
  };
  // Sample data for two books
  const books = [
    {
      title: "Harry Potter",
      author: "Rowling",
      price: "$10.00",
      imageUrl: PotterImage,
      offerLabel: "Kuupakkumine",
    },
    {
      title: "Fifty shades",
      author: "??",
      price: "$12.00",
      imageUrl: FiftyImage,
      offerLabel: "Nädalapakkumine",
    },
  ];

  return (
    <div className="max-w-[1920px] mx-auto grid grid-rows-[auto_1fr_auto] items-center justify-items-center min-h-screen p-0 gap-20 font-[family-name:var(--font-geist-sans)]">
      <Header isLoggedIn={isLoggedIn} onLoginLogout={handleLoginLogout} />
      <main className="flex flex-col gap-2 row-start-2 items-center sm:items-start">

        {loading && <p>Loading...</p>}
        {data && (
          <div className="text-center">
            <h2>Rasponse:</h2>
            <pre className="bg-gray-200 p-4 rounded text-black">
              {JSON.stringify(data, null, 2)}
            </pre>
          </div>
        )}

        {/* Book cards section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 md:gap-20">
          {books.map((book, index) => (
            <BookCard 
              key={index}
              title={book.title}
              author={book.author}
              price={book.price}
              imageUrl={book.imageUrl} 
              offerLabel={book.offerLabel}            />
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}