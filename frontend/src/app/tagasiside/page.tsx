"use client";

import type { NextPage } from 'next';
import { useState, useCallback } from 'react';
import { useRouter } from 'next/compat/router';
import styles from '../../components/feedback/index.module.css';
import PortalPopup from '../../components/feedback/portal_popup';
import FeedbackSuccess from '../../components/feedback/feedback_success';
import Header from '../../components/header';
import Footer from '../../components/footer/footer';

const Feedback: NextPage = () => {
    const [isFeedbackSuccessOpen, setFeedbackSuccessOpen] = useState(false);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const router = useRouter();

    const openFeedbackSuccess = useCallback(() => {
        setFeedbackSuccessOpen(true);
    }, []);

    const closeFeedbackSuccess = useCallback(() => {
        setFeedbackSuccessOpen(false);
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
            <div className={styles.feedbackContainer}>
                <div className={styles.feedbackTitle}>Tagasiside</div>
                <div className={styles.frameContainer}>
                    <div className={styles.likesContainer}>
                        <div className={styles.likesText}>Mis meeldib?</div>
                        <div className={styles.likesDivider} />
                        <textarea className={styles.feedbackInput} placeholder="Kirjuta oma vastus siia" />
                    </div>
                    <div className={styles.dislikesContainer}>
                        <div className={styles.dislikesText}>Mis ei meeldi?</div>
                        <div className={styles.dislikesDivider} />
                        <textarea className={styles.feedbackInput} placeholder="Kirjuta oma vastus siia" />
                    </div>
                    <div className={styles.recommendationContainer}>
                        <div className={styles.recommendationText}>Soovitaksite sõbrale?</div>
                        <div className={styles.checkboxes}>
                            <label className={styles.option}>
                                <input type="radio" name="recommendation" className={styles.radioInput} />
                                <span className={styles.radioLabel}>Jah</span>
                            </label>
                            <label className={styles.option}>
                                <input type="radio" name="recommendation" className={styles.radioInput} />
                                <span className={styles.radioLabel}>Ei</span>
                            </label>
                        </div>
                        <div className={styles.submitResponseButton} onClick={openFeedbackSuccess}>
                            <div className={styles.submitFeedback}>Saada vastus</div>
                        </div>
                    </div>
                    {isFeedbackSuccessOpen && (
                    <PortalPopup onOutsideClick={closeFeedbackSuccess}>
                        <FeedbackSuccess onClose={closeFeedbackSuccess} /> {/* Pass close function here */}
                    </PortalPopup>
                    )}
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default Feedback;
