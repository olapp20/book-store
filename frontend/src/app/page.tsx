"use client";

import { useState } from "react";
import Header from '../components/header';
import Footer from '../components/footer/footer';
import BookCard from '../components/books/bookcard';
import '../app/globals.css';

import PotterImage from '../components/books/pictures/Potter.jpg';
import FiftyImage from '../components/books/pictures/Fifty.jpg';

export default function Home() {
  const [isLoggedIn, setIsLoggedIn] = useState(false); 
  const [data, setData] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleLoginLogout = () => {
    setIsLoggedIn(!isLoggedIn);
  };

  const handleRequest = async () => {
    setLoading(true);
    try {
      const response = await fetch("http://localhost:8080/");
      const result = await response.json();
      window.open(`${result.url}?autoplay=1`, "_blank");
      setData(result);
    } finally {
      setLoading(false);
    }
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
    <div className="grid grid-rows-[auto_1fr_auto] items-center justify-items-center min-h-screen p-0 gap-16 font-[family-name:var(--font-geist-sans)]">
      <Header isLoggedIn={isLoggedIn} onLoginLogout={handleLoginLogout} />
      <main className="border border-pink-500 border-solid flex flex-col gap-4 row-start-2 items-center sm:items-start">
        <div className="flex gap-4 items-center flex-col sm:flex-row">
          <button
            className="rounded-full border border-solid border-transparent transition-colors flex items-center justify-center bg-foreground text-background gap-2 hover:bg-[#383838] dark:hover:bg-[#ccc] text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5"
            onClick={handleRequest}
          >
            Request Data
          </button>
        </div>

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
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mt-8">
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