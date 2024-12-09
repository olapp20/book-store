import Image from "next/image";
import { Book } from "../models/book";

interface MyBookRowProps {
  book: Book;
  onEdit: () => void;
  onDelete: () => void;
}

const MyBookRow: React.FC<MyBookRowProps> = ({ book, onEdit, onDelete }) => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-between bg-gray-100 border border-pink-200 rounded-lg p-4 gap-6">
      {/* Book Image */}
      <div className="relative w-24 h-36 md:w-32 md:h-48">
        <Image
          src={book.picture_url}
          alt={book.title}
          layout="fill"
          objectFit="cover"
          className="rounded-md"
        />
      </div>

      {/* Book Details */}
      <div className="flex flex-col flex-grow text-left gap-2">
        <h2 className="text-lg font-semibold text-gray-800">{book.title}</h2>
        <p className="text-sm text-gray-600">{book.author}</p>
        <p className="text-sm text-gray-500">{book.description}</p>
        <span className="text-lg font-bold text-pink-700">{book.price} €</span>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col md:flex-row items-center gap-4">
        <button
          onClick={onEdit}
          className="bg-pink-500 text-white px-4 py-2 rounded-md hover:bg-pink-600 transition"
        >
          Edit
        </button>
        <button
          onClick={onDelete}
          className="bg-gray-300 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-400 transition"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default MyBookRow;
