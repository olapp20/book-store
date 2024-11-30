"use client";
import React, { useEffect, useState } from "react";
import Catalog from "../../components/catalog_template/catalog";
import Header from "../../components/header";
import Footer from "../../components/footer/footer";
import { useLoginService } from "../../components/login/login_service";
import { Book } from "../../components/models/book";

const CatalogPage = () => {
  const { isLoggedIn, handleLoginLogout } = useLoginService();
  const [catalogName, setCatalogName] = useState<string | undefined>(undefined);
  const [loading, setLoading] = useState(true);
  const [books, setBooks] = useState<Book[]>([]); // Store fetched books
  const [error, setError] = useState<string | null>(null); // Handle errors

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const catalogName = urlParams.get("catalogName");
    if (catalogName) {
      setCatalogName(catalogName);
      fetchBooks(catalogName); // Fetch books based on catalog name
    } else {
      setLoading(false);
    }
  }, []);

  const fetchBooks = async (tag: string) => {
    try {
      const response = await fetch(
        `http://localhost:8080/getBooksByTag?tag=${encodeURIComponent(tag)}`
      );
      if (!response.ok) {
        throw new Error("Failed to fetch books");
      }
      const data = await response.json();
      const booksData = data.map((book: any) => ({
        id: book.id,
        user_id: book.user_id, // Replace with actual user_id if needed
        title: book.title,
        author: book.author, // If author is not included, leave blank or replace
        description: book.description,
        category: book.category, // Add category if available
        price: book.price,
        picture_url: book.picture_url, // Add pictureURL if using direct URLs
        picture: book.picture, // Base64 encoded picture
        created_at: book.created_at,
      }));
      setBooks(booksData);
    } catch (err) {
      console.error(err);
      setError("Failed to load books.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {loading ? (
        <div>Loading...</div>
      ) : error ? (
        <div>Error: {error}</div>
      ) : (
        <div className="flex flex-col min-h-screen max-w-[1920px] mx-auto font-[family-name:var(--font-geist-sans)]">
          <Header isLoggedIn={isLoggedIn} onLoginLogout={handleLoginLogout} />
          <main className="flex-grow">
            <Catalog bookList={books} catalogName={catalogName} />
          </main>
          <Footer />
        </div>
      )}
    </div>
  );
};

export default CatalogPage;