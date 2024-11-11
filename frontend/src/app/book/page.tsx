"use client";

import type { NextPage } from 'next';
import { useState, useCallback } from 'react';
import { useRouter } from 'next/compat/router';
import styles from '../../components/book/index.module.css';
import PortalPopup from '../../components/book/portal_popup';
import BookSuccess from '../../components/book/book_success';
import Header from '../../components/header';
import Footer from '../../components/footer/footer';

const Book: NextPage = () => {
    const [isBookSuccessOpen, setBookSuccessOpen] = useState(false);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [price, setPrice] = useState<number>(0);
    const [picture, setPicture] = useState<File | null>(null);
    const [userId, setUserId] = useState<number | undefined>(undefined);
    const router = useRouter();

    const openBookSuccess = useCallback(() => {
        setBookSuccessOpen(true);
    }, []);

    const closeBookSuccess = useCallback(() => {
        setBookSuccessOpen(false);
    }, []);

    const onFeedbackButtonClick = useCallback(() => {
        if (router) {
            router.push('/');
        }
    }, [router]);

    const handleLoginLogout = () => {
        setIsLoggedIn(!isLoggedIn);
    };

    return (
        <div className="grid grid-rows-[auto_1fr_auto] items-center justify-items-center min-h-screen p-0 gap-16 font-[family-name:var(--font-geist-sans)]">
            <Header isLoggedIn={isLoggedIn} onLoginLogout={handleLoginLogout} />
            <div className={styles.bookContainer}>
                <div className={styles.bookTitle}>Lisa raamat</div>
                <div className={styles.frameContainer}>
                    <div className={styles.titleContainer}>
                        <div className={styles.titleText}>Pealkiri</div>
                        <div className={styles.titleDivider} />
                        <input
                            type="text"
                            className={styles.bookInput}
                            placeholder="Sisesta raamatu pealkiri"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                        />
                    </div>
                    <div className={styles.dislikesContainer}>
                        <div className={styles.descriptionText}>Kirjeldus</div>
                        <div className={styles.descriptionDivider} />
                        <textarea
                            className={styles.bookInput}
                            placeholder="Sisesta raamatu kirjeldus"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                        />
                    </div>
                    <div className={styles.priceContainer}>
                        <div className={styles.priceText}>Hind</div>
                        <input
                            type="number"
                            className={styles.bookInput}
                            placeholder="Sisesta hind"
                            value={price}
                            onChange={(e) => setPrice(Number(e.target.value))}
                        />
                        <div className={styles.pictureText}>Pilt</div>
                        <input
                            type="file"
                            accept="image/*"
                            className={styles.bookInput}
                            onChange={(e) => {
                                if (e.target.files && e.target.files[0]) {
                                    setPicture(e.target.files[0]);
                                }
                            }}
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
                        <div className={styles.submitResponseButton} onClick={openBookSuccess}>
                            <div className={styles.submitFeedback}>Lisa raamat</div>
                        </div>
                    </div>
                    {isBookSuccessOpen && (
                    <PortalPopup onOutsideClick={closeBookSuccess}>
                        <BookSuccess onClose={async () => {
                            try {
                                const formData = new FormData();
                                formData.append('title', title);
                                formData.append('description', description);
                                formData.append('price', price.toString());
                                if (picture) {
                                    formData.append('picture', picture);
                                }
                                if (userId) {
                                    formData.append('user_id', userId.toString());
                                }

                                const response = await fetch('http://localhost:8080/addBook', {
                                    method: 'POST',
                                    body: formData
                                });

                                if (response.ok) {
                                    closeBookSuccess();
                                    // Reset form
                                    setTitle('');
                                    setDescription('');
                                    setPrice(0);
                                    setPicture(null);
                                } else {
                                    console.error('Failed to add book:', await response.text());
                                }
                            } catch (error) {
                                console.error('Error adding book:', error);
                            }
                        }} />
                    </PortalPopup>
                    )}
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default Book;
