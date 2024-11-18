"use client"

import type { NextPage } from 'next';
import { useState, useCallback, ChangeEvent } from 'react';
import { useRouter } from 'next/navigation';
import Header from '../../components/header';
import Footer from '../../components/footer/footer';
import PinkButton from '@/components/buttons/pink_button';
import Popup from '@/components/popup/popup';
import TextField from '@/components/field/text_field';
import BookSuccess from '../../components/book/bood_add_suc';

interface JSX {
    IntrinsicElements: {
        div: React.DetailedHTMLProps<React.HTMLAttributes<HTMLDivElement>, HTMLDivElement>;
        label: React.DetailedHTMLProps<React.LabelHTMLAttributes<HTMLLabelElement>, HTMLLabelElement>;
        input: React.DetailedHTMLProps<React.InputHTMLAttributes<HTMLInputElement>, HTMLInputElement>;
        img: React.DetailedHTMLProps<React.ImgHTMLAttributes<HTMLImageElement>, HTMLImageElement>;
    }
}

const Book: NextPage = () => {
    const [isBookSuccessOpen, setBookSuccessOpen] = useState(false);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [title, setTitle] = useState('');
    const [author, setAuthor] = useState('');
    const [category, setCategory] = useState('');
    const [description, setDescription] = useState('');
    const [price, setPrice] = useState<number>(0);
    const [picture, setPicture] = useState<File | null>(null);
    const router = useRouter();

    const postFormData = useCallback(async () => {
        const formData = new FormData();
        formData.append('title', title);
        formData.append('author', author);
        formData.append('category', category);
        formData.append('description', description);
        formData.append('price', price.toString());
        if (picture) {
            formData.append('picture', picture);
        }

        try {
            const response = await fetch('http://localhost:8080/addBook', {
                method: 'POST',
                body: formData
            });

            if (response.ok) {
                setBookSuccessOpen(true);
            } else {
                console.error('Failed to add book');
            }
        } catch (error) {
            console.error('Error adding book:', error);
        }
    }, [title, author, category, description, price, picture]);

    const closeBookSuccess = useCallback(() => {
        setBookSuccessOpen(false);
    }, []);

    const onBookButtonClick = useCallback(() => {
        if (router) {
            router.push('/');
        }
    }, [router]);

    const handleLoginLogout = () => {
        setIsLoggedIn(!isLoggedIn);
    };

    const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setPicture(e.target.files[0]);
        }
    };

    const handlePriceChange = (value: string) => {
        setPrice(Number(value));
    };

    return (
        <div className="grid grid-rows-[auto_1fr_auto] items-center justify-items-center min-h-screen p-0 gap-16 font-[family-name:var(--font-geist-sans)]">
            <Header isLoggedIn={isLoggedIn} onLoginLogout={handleLoginLogout} />
            <div className="flex flex-col items-center justify-center w-full min-h-[80vh] gap-24 mx-auto">
                <div className="text-[48px] text-pink-600 font-serif text-left mt-5 pr-[60%]">
                    Lisa raamat
                </div>
                <div className="w-[885px] flex flex-col gap-5 mt-10">
                    <TextField fieldPrompt='Raamatu nimi' setInput={setTitle} />
                    <TextField fieldPrompt='Autor' setInput={setAuthor} />
                    <TextField fieldPrompt='Kategooria' setInput={setCategory} />
                    <TextField fieldPrompt='Kirjeldus' setInput={setDescription} />
                    <TextField fieldPrompt='Hind' setInput={handlePriceChange} />
                    <div className="flex flex-col gap-2">
                        <label className="text-lg">Pilt</label>
                        <input
                            type="file"
                            accept="image/*"
                            className="w-full p-2 border rounded"
                            onChange={handleFileChange}
                        />
                        {picture && (
                            <div className="mt-4">
                                <img 
                                    src={URL.createObjectURL(picture)}
                                    alt="Book preview"
                                    className="max-w-[200px] max-h-[200px] object-contain"
                                />
                            </div>
                        )}
                    </div>
                    <div className="flex justify-end">
                        <PinkButton onClick={postFormData} label='Lisa raamat'/>
                    </div>
                    {isBookSuccessOpen && (
                        <Popup isVisible={isBookSuccessOpen} onClose={closeBookSuccess}>
                            <BookSuccess onClick={closeBookSuccess} />
                        </Popup>
                    )}
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default Book;
