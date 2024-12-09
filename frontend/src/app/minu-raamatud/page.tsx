"use client"
import { useEffect, useState } from "react";
import MyBookRow from "../../components/books/MyBookRow";
import { Book } from "../../components/models/book";
import Header from "../../components/header";
import Footer from "../../components/footer/footer";

const MyBooksPage: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false); // Track login state
  const [userID, setUserID] = useState<string | null>(null); // Store the userID
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Check if the user is logged in and fetch userID from sessionStorage
  useEffect(() => {
    const userData = sessionStorage.getItem("user");
    if (userData) {
      const user = JSON.parse(userData);
      setIsLoggedIn(user.isLoggedIn);
      setUserID(user.userID); // Assuming userID is stored in the session
    }
  }, []);

  // Fetch the books for the logged-in user
  const fetchUserBooks = async () => {
    if (!isLoggedIn) {
      setError("You must be logged in to view your books.");
      setLoading(false);
      return;
    }

    if (!userID) {
      setError("User ID is not available.");
      setLoading(false);
      return;
    }

    try {
      const response = await fetch(`http://localhost:8080/getUserBooks?user_id=${userID}`);
      if (!response.ok) {
        throw new Error("Failed to fetch books.");
      }
      const data: Book[] = await response.json();
      setBooks(data);
    } catch (err) {
      console.error(err);
      setError("Failed to load your books.");
    } finally {
      setLoading(false);
    }
  };

  // Fetch books when the component mounts or userID changes
  useEffect(() => {
    if (isLoggedIn && userID) {
      fetchUserBooks();
    }
  }, [isLoggedIn, userID]);

  const handleEdit = (bookId: number) => {
    console.log(`Edit book with ID: ${bookId}`);
    // You can navigate to an edit page or show a modal to edit the book
  };

  const handleDelete = async (bookId: number) => {
    try {
      const response = await fetch(`http://localhost:8080/deleteBook?id=${bookId}`, {
        method: "DELETE",
      });
      if (!response.ok) {
        throw new Error("Failed to delete book");
      }
      setBooks(books.filter((book) => book.id !== bookId));
    } catch (err) {
      console.error(err);
      setError("Failed to delete the book.");
    }
  };

  // Handle login/logout
  const handleLoginLogout = () => {
    if (isLoggedIn) {
      sessionStorage.removeItem("user");
    }
    setIsLoggedIn(!isLoggedIn);
  };

  // Loading and error states
  if (loading) return <p className="text-center py-10 text-gray-600">Loading...</p>;
  if (error) return <p className="text-center py-10 text-red-600">{error}</p>;

  return (
    <div className="max-w-[1920px] mx-auto min-h-screen flex flex-col bg-gray-50">
      <Header isLoggedIn={isLoggedIn} onLoginLogout={handleLoginLogout} />

      <main className="flex-grow px-4 py-8">
        <h1 className="text-2xl font-bold text-center text-gray-800 mb-6">Minu raamatud</h1>

        {/* Display message if no books */}
        {books.length === 0 ? (
          <p className="text-center text-gray-600">Lisatud raamatud puuduvad.</p>
        ) : (
          <div className="flex flex-col gap-6">
            {books.map((book) => (
              <MyBookRow
                key={book.id}
                book={book}
                onEdit={() => handleEdit(book.id)}
                onDelete={() => handleDelete(book.id)}
              />
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default MyBooksPage;
