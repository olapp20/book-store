"use client";

import Offer from '../../components/product_view/offer';
import Header from '../../components/header';
import Footer from '../../components/footer/footer';
import { useLoginService } from '../../components/login/login_service';
import { Suspense } from 'react';
import { Book } from '@/components/models/book';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/compat/router';

export default function ProductViewPage() {
    const { isLoggedIn, handleLoginLogout } = useLoginService();
    const router = useRouter();
    const searchParams = new URLSearchParams(router?.asPath.split('?')[1]);

    const [book, setBook] = useState<Book | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const bookID = searchParams.get("bookID") || "Error";
        if (bookID !== "Error") {
            fetchBookByID(bookID);
        } else {
            setError("Invalid book ID.");
            setLoading(false);
        }
    }, [searchParams]);

    const fetchBookByID = async (id: string) => {
        try {
            const response = await fetch(
                `http://localhost:8080/getBookByID?id=${encodeURIComponent(id)}`
            );
            if (!response.ok) {
                throw new Error("Failed to fetch book");
            }
            const bookData = await response.json();
            setBook(bookData);
        } catch (err) {
            console.error(err);
            setError("Failed to load book.");
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <p>Loading...</p>;
    if (error) return <p>{error}</p>;
    return (
        <div className="max-w-[1920px] mx-auto min-h-screen flex flex-col items-center justify-between font-[family-name:var(--font-geist-sans)]">
            <Header isLoggedIn={isLoggedIn} onLoginLogout={handleLoginLogout} />
            <main className="flex-grow flex items-center justify-center w-full">
                <Offer
                book={book}/>
            </main>
            <Footer />
        </div>
    );
}
