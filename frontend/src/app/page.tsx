"use client";

import { useState } from "react";
import Header from '../components/header';
import Footer from '../components/footer/footer';
import BookCard from '../components/books/bookcard';
import PinkButton from "@/components/buttons/pink_button";
import '../app/globals.css';

import PotterImage from '../components/books/pictures/Potter.webp';
import FiftyImage from '../components/books/pictures/Fifty.jpg';


import Popup from "@/components/popup/popup";

export default function Home() {
  const [isLoggedIn, setIsLoggedIn] = useState(false); 
  const [data, setData] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [isPopupVisible, setPopupVisible] = useState(false);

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
    } catch (error) {
      
    } finally {
      setLoading(false);
    }
  };

  const togglePopup = () => {
    setPopupVisible((prev) => !prev);
  };

  const closePopup = () => {
    setPopupVisible(false);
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
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-52">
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
        <PinkButton onClick={togglePopup} label="Click Me!" />
          
        <Popup isVisible={isPopupVisible} onClose={closePopup}>
          <h2 className="text-[#E31A7E]">Popup test</h2>
          <p className="text-[#E31A7E]">Popupi sisu saab vastavalt vajadusele muuta</p>
          <PinkButton onClick={closePopup} label="Close popup"/>
        </Popup>

      </main>
      <Footer />
    </div>
  );
}