import type { NextPage } from 'next';
import Image from "next/image";
import PotterImage from "../books/pictures/Potter.webp"
const Offer: NextPage = () => {
  return (
    <div className="relative w-full flex flex-row items-center justify-center pt-10 pb-10 gap-16 box-border text-left text-xl text-black font-sans">
      <div className="relative w-[344px] h-[550px]">
        <Image src={PotterImage} alt="Book cover" layout="fill" objectFit="cover" />
      </div>

      <div className="w-[364px] flex flex-col items-center justify-center gap-10">
        <h1 className="w-full flex items-center text-2xl font-semibold">Harry Potter ja surma vägised</h1>
        <h2 className="w-full flex items-center text-gray-600 text-lg">J.K. Rowling</h2>
        <p className="w-full text-lg leading-snug">Raamatu lühitutvustuse koht. Raamat on poisist kes elas. Talle meeldib võlukepiga vehkida. Viimane raamat seerias. Väga põnev</p>
        <span className="relative text-3xl">€3.99</span>

        <button className="w-[151px] h-[68px] bg-[#E31A7E] rounded-full flex items-center justify-center text-white text-lg hover:bg-[#C40079] transition">
          Lisa ostukorvi
        </button>
      </div>
    </div>
  );
};

export default Offer;
