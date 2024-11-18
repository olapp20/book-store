"use client";

import type { NextPage } from 'next';
import { useState, useCallback } from 'react';
import { useRouter } from 'next/compat/router';
import PortalPopup from '../../components/feedback/portal_popup';
import FeedbackSuccess from '../../components/feedback/feedback_success';
import Header from '../../components/header';
import Footer from '../../components/footer/footer';
import PinkButton from '@/components/buttons/pink_button';
import TextField from '@/components/field/text_field';
import RecommendationRadio from '@/components/field/recommendation_radio';

const Feedback: NextPage = () => {
    const [isFeedbackSuccessOpen, setFeedbackSuccessOpen] = useState(false);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [likesInput, setLikesInput] = useState('');
    const [dislikesInput, setDislikesInput] = useState('');
    const [recommendationValue, setRecommendationValue] = useState<boolean | null>(null);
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
            <div className="flex flex-col items-center justify-center w-full min-h-[80vh] gap-24 mx-auto">
                <div className="text-[48px] text-pink-600 font-serif text-left mt-5 pr-[60%]">
                    Tagasiside
                </div>
                <div className="w-[885px] flex flex-col gap-5 mt-10">
                    <TextField fieldPrompt='Mis meeldib?' setInput={setLikesInput} />
                    <TextField fieldPrompt='Mis ei meeldi?' setInput={setDislikesInput} />
                    <RecommendationRadio
                        recommendationValue={recommendationValue}
                        setRecommendationValue={setRecommendationValue}
                    />
                    <div className="flex justify-end">
                        <PinkButton onClick={openFeedbackSuccess} label='Saada vastus'/>
                    </div>
                    {isFeedbackSuccessOpen && (
                    <PortalPopup onOutsideClick={closeFeedbackSuccess}>
                        <FeedbackSuccess onClose={async () => {
                            try {
                                const response = await fetch('http://localhost:8080/addFeedback', {
                                    method: 'POST',
                                    headers: {
                                        'Content-Type': 'application/json'
                                    },
                                    body: JSON.stringify({
                                        likes: likesInput,
                                        dislikes: dislikesInput,
                                        recommendation: recommendationValue
                                    })
                                });
                                if (response.ok) {
                                    closeFeedbackSuccess();
                                }
                            } catch (error) {
                                console.error('Error submitting feedback:', error);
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

export default Feedback;
