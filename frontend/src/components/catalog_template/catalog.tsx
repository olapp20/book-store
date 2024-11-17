"use client"
import React from 'react';
import PotterImage from '../../components/books/pictures/Potter.webp'; // Replace with actual image paths.
import FiftyImage from '../../components/books/pictures/Fifty.jpg'; // Replace with actual image paths.
import { useState } from 'react';
import Link from 'next/link';
import CatalogBookCard from '../books/catalog_bookcard';


const Catalog = () => {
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
        {/* Catalog Section */}
        <div className="w-full flex flex-col items-center p-10 gap-10">
          <h1 className="text-4xl font-bold text-[#E31A7E] self-start ml-5 mb-2">Hobid</h1>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-20">
            {books.map((book, index) => (
              <CatalogBookCard key={index} book={book} />
            ))}
          </div>
        </div>
      </div>
    );
  };
  
  export default Catalog;
