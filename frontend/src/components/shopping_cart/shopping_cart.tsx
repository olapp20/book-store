import type { NextPage } from 'next';
import Image from "next/image";
import PotterImage from "../books/pictures/Potter.webp";
import PinkButton from '../buttons/pink_button';
import { useState, useMemo } from 'react';

const ShoppingCart: NextPage = () => {
  const [items, setItems] = useState([
    { id: 1, image: PotterImage, name: "Avatud südamega", quantity: 1, price: "6,99 €" },
    { id: 2, image: PotterImage, name: "Piibli mõistatused", quantity: 2, price: "10,99 €" },
    { id: 3, image: PotterImage, name: "Tuna", quantity: 3, price: "7,99 €" },
    { id: 4, image: PotterImage, name: "Kuulsad naised", quantity: 1, price: "10,99 €" },
    { id: 5, image: PotterImage, name: "Fifty Shades of Grey", quantity: 4, price: "69,69 €" },
  ]);

  // Function to parse price and return a number
  const parsePrice = (price: string) => {
    return parseFloat(price.replace(' €', '').replace(',', '.'));
  };

  // Calculate total price for an item based on quantity and unit price
  const calculateItemTotal = (price: string, quantity: number) => {
    const unitPrice = parsePrice(price);
    return (unitPrice * quantity).toFixed(2);
  };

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

  // Calculate total price of all items in the cart
  const totalPrice = useMemo(() => {
    return items.reduce((total, item) => {
      const itemTotal = parsePrice(item.price) * item.quantity;
      return total + itemTotal;
    }, 0);
  }, [items]);

  return (
    <div className="flex flex-col items-center bg p-4 sm:p-8">
      <div className="border border-[#E31A7E] bg-gray-150 w-full max-w-4xl mx-auto rounded-lg shadow-md">
        <div className="hidden sm:flex flex-row justify-between border-b border-[#E31A7E] py-4 px-4 text-lg text-[#000000]">
          <div className="flex-1 text-center mb-2 sm:mb-0">Pilt</div>
          <div className="flex-1 text-center mb-2 sm:mb-0">Nimi</div>
          <div className="flex-1 text-center mb-2 sm:mb-0">Kogus</div>
          <div className="flex-1 text-center mb-2 sm:mb-0">Hind</div>
        </div>
        {items.map((item) => (
          <div
            key={item.id}
            className="flex flex-col sm:flex-row justify-between items-center text-black border-b border-[#E31A7E] py-4 px-4"
          >
            <div className="flex-1 flex justify-center mb-2 sm:mb-0">
              <Image
                src={item.image}
                alt={item.name}
                width={88}
                height={128}
                className="object-cover"
              />
            </div>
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

            {/* Price (updated to show price * quantity) */}
            <div className="flex-1 text-center mb-2 sm:mb-0">
              {calculateItemTotal(item.price, item.quantity)} €
            </div>
          </div>
        ))}

        {/* Total Row */}
        <div className="flex flex-col sm:flex-row justify-between border-t border-[#E31A7E] py-4 px-4 font-semibold text-lg text-black">
          <div className="flex-1 text-center mb-2 sm:mb-0">Kokku</div>
          <div className="flex-1"></div>
          <div className="flex-1"></div>
          <div className="flex-1 text-center mb-2 sm:mb-0">{totalPrice.toFixed(2).replace('.', ',')} €</div>
        </div>
      </div>

      <div className="mt-8 w-full max-w-xs sm:max-w-md flex justify-center">
        <PinkButton label="Maksma" className="px-6 py-4 text-lg" />
      </div>
    </div>
  );
};

export default ShoppingCart;
