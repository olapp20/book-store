"use client";

import { useEffect, useState } from "react";
import MyBookRow from "../../components/books/MyBookRow";
import { Book } from "../../components/models/book";
import Header from "../../components/header";
import Footer from "../../components/footer/footer";

const MyBooksPage: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userID, setUserID] = useState<number | null>(null);
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    // Retrieve user data from sessionStorage
    const userData = sessionStorage.getItem("user");
    if (userData) {
      try {
        const user = JSON.parse(userData);
        setIsLoggedIn(user.isLoggedIn);
        setUserID(user.userId !== undefined ? user.userId : null); // Check for undefined
      } catch (error) {
        console.error('Failed to parse user data:', error);
        setIsLoggedIn(false);
        setUserID(null);
        sessionStorage.removeItem('user'); // Clear corrupted data
      }
    } else {
      setIsLoggedIn(false);
      setUserID(null);
    }
  }, []);

  useEffect(() => {
    // Fetch user books when logged in and userID is available
    const fetchUserBooks = async () => {
      if (userID === null) return;
      setLoading(true);
      setError("");

      try {
        const response = await fetch(`http://localhost:8080/GetBooksByUserID?user_id=${userID}`);
        if (!response.ok) {
          throw new Error(`Error fetching books: ${response.status}`);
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

    if (isLoggedIn && userID !== null) {
      fetchUserBooks();
    }
  }, [isLoggedIn, userID]);

  const handleEditBook = (bookID: number) => {
    console.log(`Edit book with ID: ${bookID}`);
    // Add navigation or edit logic
  };

  const handleDeleteBook = async (bookID: number) => {
    try {
      const response = await fetch(`http://localhost:8080/deleteBook?id=${bookID}`, {
        method: "DELETE",
      });
      if (!response.ok) {
        throw new Error("Failed to delete the book.");
      }
      setBooks(books.filter((book) => book.id !== bookID));
    } catch (err) {
      console.error(err);
      setError("Failed to delete the book.");
    }
  };

  if (loading) return <p className="text-center py-10 text-gray-600">Loading...</p>;
  if (error) return <p className="text-center py-10 text-red-600">{error}</p>;

  return (
    <div className="max-w-[1920px] mx-auto min-h-screen flex flex-col bg-gray-50">
      <Header isLoggedIn={isLoggedIn} onLoginLogout={() => setIsLoggedIn(!isLoggedIn)} />
      <main className="flex-grow px-4 py-8">
        <h1 className="text-2xl font-bold text-center text-gray-800 mb-6">Minu raamatud</h1>
        {books.length === 0 ? (
          <p className="text-center text-gray-600">Lisatud raamatud puuduvad.</p>
        ) : (
          <div className="flex flex-col gap-6">
            {books.map((book) => (
              <MyBookRow
                key={book.id}
                book={book}
                onEdit={() => handleEditBook(book.id)}
                onDelete={() => handleDeleteBook(book.id)}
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
