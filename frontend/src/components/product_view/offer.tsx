import type { NextPage } from 'next';
import Image from "next/image";
import PotterImage from "../books/pictures/Potter.webp";
import PinkButton from '../buttons/pink_button';

const Offer: NextPage = () => {
  const handleGoBack = () => {
    window.history.back();
  };

  return (
    <div className="max-w-[1920px] mx-auto px-4 box-border text-left text-xl text-black font-sans relative pb-20 pt-20">

      {/* Responsive Layout */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-8">

        {/* Back Button Section */}
        <div className="self-start pr-8">
          <button
            onClick={handleGoBack}
            className="text-lg sm:text-xl font-semibold text-[#E31A7E] hover:text-[#C40079] transition"
          >
            ← Tagasi
          </button>
        </div>

        {/* Image Section - Centered in its own flex box */}
        <div className="relative w-full min-w-[280px] sm:max-w-[350px] md:max-w-[400px] aspect-[2/3]">
          <Image src={PotterImage} alt="Book cover" layout="fill" objectFit="cover" />
        </div>

        {/* Book Information Section */}
        <div className="flex flex-col items-center justify-center gap-6 sm:gap-8 text-center max-w-[300px] sm:max-w-[350px] md:max-w-[400px]">
          <h1 className="text-xl sm:text-2xl md:text-3xl font-semibold">
            Harry Potter ja surma vägised
          </h1>
          <h2 className="text-gray-600 text-base sm:text-lg">
            J.K. Rowling
          </h2>
          <p className="text-sm sm:text-base leading-snug">
            Raamatu lühitutvustuse koht. Raamat on poisist kes elas. Talle meeldib võlukepiga vehkida. Viimane raamat seerias. Väga põnev
          </p>

          {/* Price and Button Section */}
          <div className="flex flex-col items-center gap-4 sm:gap-6 mt-4">
            <span className="text-2xl sm:text-3xl md:text-4xl">€3.99</span>

            <PinkButton 
              label="Lisa ostukorvi" 
              className="w-[150px] sm:w-[150px] h-[50px] md:h-[60px] bg-[#E31A7E] rounded-full flex items-center justify-center text-white text-sm sm:text-lg hover:bg-[#C40079] transition"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Offer