import Image, { StaticImageData } from 'next/image';

interface BookCardProps {
  title: string;
  author: string;
  price: string;
  imageUrl: string | StaticImageData;
  offerLabel: string;
}

const BookCard: React.FC<BookCardProps> = ({ title, author, price, imageUrl, offerLabel }) => {
  return (
    <div className="w-full max-w-lg p-4 bg-white rounded-lg shadow-md">
      <h3 className="text-pink-600 font-semibold text-lg mb-2">{offerLabel}</h3>
      <div className="w-full h-auto mb-4">
        <Image 
          src={imageUrl} 
          alt={title}
          width={600} 
          height={800}
          className="w-full rounded-lg"
          layout="responsive"
        />
      </div>
      <h4 className="text-lg font-semibold text-gray-800">{title}</h4>
      <p className="text-gray-500">{author}</p>
      <p className="text-gray-800 font-semibold mt-1">{price}</p>
    </div>
  );
};

export default BookCard;