"use client"
import React from 'react';
import CatalogBookCard from '../books/catalog_bookcard';

type Book = {
  title: string;
  author: string;
  price: string;
  imageUrl: {
    src: string;
  };
};

interface CatalogProps {
  catalogName: String | undefined
  bookList: Book[]; // Define the structure of the books prop
}
const Catalog: React.FC<CatalogProps> = ({ bookList, catalogName }) => {
  
    return (
      <div>
        {/* Catalog Section */}
        <div className="w-full flex flex-col items-center p-10 gap-10">
          <h1 className="text-4xl font-bold text-[#E31A7E] self-start ml-5 mb-2">{catalogName}</h1>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-20">
            {bookList.map((book, index) => (
              <CatalogBookCard key={index} book={book} />
            ))}
          </div>
        </div>
      </div>
    );
  };
  
  export default Catalog;
