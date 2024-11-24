import Image, { StaticImageData } from 'next/image';
import Link from 'next/link';

interface BookCardProps {
  title: string;
  author: string;
  price: string;
  imageUrl: string | StaticImageData;
  offerLabel: string;
}

const BookCard: React.FC<BookCardProps> = ({ title, author, price, imageUrl, offerLabel }) => {
  return (
    <Link href="/tootevaade">
      <div className="max-w-full p-4 sm:p-6 bg-white rounded-lg shadow-md flex flex-col">
        <h3 className="text-pink-600 font-semibold text-xl sm:text-2xl mb-6 sm:mb-10">{offerLabel}</h3>
        <div className="w-[200px] h-[300px] sm:h-[375px] lg:w-[300px] lg:h-[450px] mb-6 sm:mb-8">
          <Image 
            src={imageUrl} 
            alt={title}
            className="w-full rounded-lg"
            layout="responsive"
          />
        </div>
        <h4 className="text-sm sm:text-lg font-semibold text-gray-800">{title}</h4>
        <p className="text-sm sm:text-base text-gray-500">{author}</p>
        <p className="text-sm sm:text-base text-gray-800 font-semibold mt-1">{price}</p>
      </div>
    </Link>
  );
};

export default BookCard;