import type { NextPage } from 'next';
import Image from "next/image";
import PotterImage from "../books/pictures/Potter.webp";
import PinkButton from '../buttons/pink_button';
import { useState } from 'react';

const ShoppingCart: NextPage = () => {
  const [items, setItems] = useState([
    { id: 1, image: PotterImage, name: "Avatud südamega", quantity: 1, price: "6,99 €" },
    { id: 2, image: PotterImage, name: "Piibli mõistatused", quantity: 2, price: "10,99 €" },
    { id: 3, image: PotterImage, name: "Tuna", quantity: 3, price: "7,99 €" },
    { id: 4, image: PotterImage, name: "Kuulsad naised", quantity: 1, price: "10,99 €" },
    { id: 5, image: PotterImage, name: "Fifty Shades of Grey", quantity: 4, price: "69,69 €" },
  ]);

  const incrementQuantity = (id: number) => {
    setItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const decrementQuantity = (id: number) => {
    setItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id && item.quantity > 1 ? { ...item, quantity: item.quantity - 1 } : item
      )
    );
  };

  return (
    <div className="flex flex-col items-center bg p-4 sm:p-8">
      {/* Table Container */}
      <div className="border border-[#E31A7E] bg-gray-150 w-full max-w-4xl mx-auto rounded-lg shadow-md">
        {/* Table Headers */}
        <div className="hidden sm:flex flex-row justify-between border-b border-[#E31A7E] py-4 px-4 text-lg text-[#000000]">
          <div className="flex-1 text-center mb-2 sm:mb-0">Pilt</div>
          <div className="flex-1 text-center mb-2 sm:mb-0">Nimi</div>
          <div className="flex-1 text-center mb-2 sm:mb-0">Kogus</div>
          <div className="flex-1 text-center mb-2 sm:mb-0">Hind</div>
        </div>

        {/* Table Rows */}
        {items.map((item) => (
          <div
            key={item.id}
            className="flex flex-col sm:flex-row justify-between items-center text-black border-b border-[#E31A7E] py-4 px-4"
          >
            {/* Image */}
            <div className="flex-1 flex justify-center mb-2 sm:mb-0">
              <Image
                src={item.image}
                alt={item.name}
                width={88}
                height={128}
                className="object-cover"
              />
            </div>

            {/* Name */}
            <div className="flex-1 text-center mb-2 sm:mb-0">{item.name}</div>

            {/* Quantity Controls */}
            <div className="flex-1 flex justify-center items-center gap-2 mb-2 sm:mb-0">
              <button
                className="px-3 py-1 border-gray-400"
                onClick={() => decrementQuantity(item.id)}
              >
                -
              </button>
              <div className="px-2 py-1 border border-[#E31A7E] rounded bg-gray-100 text-black">
                {item.quantity}
              </div>
              <button
                className="px-3 py-1 border-gray-400"
                onClick={() => incrementQuantity(item.id)}
              >
                +
              </button>
            </div>

            {/* Price */}
            <div className="flex-1 text-center mb-2 sm:mb-0">{item.price}</div>
          </div>
        ))}

        {/* Total Row */}
        <div className="flex flex-col sm:flex-row justify-between border-t border-[#E31A7E] py-4 px-4 font-semibold text-lg text-black">
          <div className="flex-1 text-center mb-2 sm:mb-0">Kokku</div>
          <div className="flex-1"></div>
          <div className="flex-1"></div>
          <div className="flex-1 text-center mb-2 sm:mb-0">25,66 €</div>
        </div>
      </div>

      {/* Payment Button */}
      <div className="mt-8 w-full max-w-xs sm:max-w-md flex justify-center">
        <PinkButton label="Maksma" className="px-6 py-4 text-lg" />
      </div>
    </div>
  );
};

export default ShoppingCart;
