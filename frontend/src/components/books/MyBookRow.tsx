import Image from "next/image";
import { Book } from "../models/book";
import PinkButton from "../buttons/pink_button";

interface MyBookRowProps {
  book: Book;
  onEdit: () => void;
  onDelete: () => void;
}

const MyBookRow: React.FC<MyBookRowProps> = ({ book, onEdit, onDelete }) => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-between bg-gray-100 border border-pink-200 rounded-lg p-4 gap-6">
      <div className="relative w-24 h-36 md:w-32 md:h-48">
        <Image
          src={book.picture_url}
          alt={book.title}
          layout="fill"
          objectFit="cover"
          className="rounded-md"
        />
      </div>

      <div className="flex flex-col flex-grow text-left gap-2">
        <h2 className="text-lg font-semibold text-gray-800">{book.title}</h2>
        <p className="text-sm text-gray-600">{book.author}</p>
        <p className="text-sm text-gray-500">{book.description}</p>
        <span className="text-lg font-bold text-[#E31A7E]">{book.price} €</span>
      </div>

      <div className="flex flex-col md:flex-row items-center gap-4">
        <PinkButton label="Eemalda" onClick={onDelete}/>
      </div>
    </div>
  );
};

export default MyBookRow;
