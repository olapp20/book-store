"use client";

import React from 'react';
import Link from 'next/link';

type BookProps = {
  book: {
    title: string;
    author: string;
    price: string;
    imageUrl: {
      src: string;
    };
  };
  small?: boolean;
};

const CatalogBookCard: React.FC<BookProps> = ({ book }) => {
  return (
    <Link href={"/tootevaade"} passHref>
      <div className="flex flex-col items-center gap-4 cursor-pointer">
        {/* Book Image */}
        <div className="relative w-[150px] h-[250px] sm:w-[175px] sm:h-[250px] lg:w-[300px] lg:h-[450px]">
          <img
            src={book.imageUrl.src}
            alt={book.title}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              borderRadius: "0.375rem",
            }}
            className="shadow"
          />
        </div>

        {/* Book Info */}
        <div className="text-center">
          <h2 className="text-sm sm:text-base lg:text-lg text-[#000000]">
            {book.title}
          </h2>
          <p className="text-xs sm:text-sm lg:text-base text-gray-600">
            {book.author}
          </p>
          <p className="text-sm sm:text-base lg:text-lg text-gray-800 font-medium mt-1">
            {book.price}
          </p>
        </div>
      </div>
    </Link>
  );
};

export default CatalogBookCard;
