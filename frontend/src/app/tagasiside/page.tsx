"use client"

import type { NextPage } from 'next';
import { useState, useCallback, useEffect } from 'react';
import { useRouter } from 'next/compat/router';
import FeedbackSuccess from '../../components/feedback/feedback_success';
import Header from '../../components/header';
import Footer from '../../components/footer/footer';
import PinkButton from '@/components/buttons/pink_button';
import Popup from '@/components/popup/popup';
import TextField from '@/components/field/text_field';
import RecommendationRadio from '@/components/field/recommendation_radio';

const Feedback: NextPage = () => {
    const [isFeedbackSuccessOpen, setFeedbackSuccessOpen] = useState(false);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [likesInput, setLikesInput] = useState('');
    const [dislikesInput, setDislikesInput] = useState('');
    const [recommendationValue, setRecommendationValue] = useState<boolean | null>(null);
    const router = useRouter();

    useEffect(() => {
        // Check if user data exists in sessionStorage
        const userData = sessionStorage.getItem('user');
        if (userData) {
          const user = JSON.parse(userData);
          setIsLoggedIn(user.isLoggedIn);
        }
    }, []);

    const handleLoginLogout = () => {
        if (isLoggedIn) {
          // Clear session storage on logout
          sessionStorage.removeItem('user');
        }
        setIsLoggedIn(!isLoggedIn);
    };

    const openFeedbackSuccess = useCallback(() => {
        setFeedbackSuccessOpen(true);
    }, []);
    const postFormData = useCallback(async () => {
        // Ensure the latest form entries are used
        const formData = {
            likes: likesInput,
            dislikes: dislikesInput,
            recommendation: recommendationValue,
        };
    
        try {
            // Send the data to the backend
            const response = await fetch('http://localhost:8080/addFeedback', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });
    
            if (response.ok) {
                // Open the feedback success popup after the form is successfully submitted
                setFeedbackSuccessOpen(true);
            } else {
                console.error('Failed to submit feedback');
            }
        } catch (error) {
            console.error('Error submitting feedback:', error);
        }
    
        
    }, [likesInput, dislikesInput, recommendationValue]);

    const closeFeedbackSuccess = useCallback(() => {
        setFeedbackSuccessOpen(false);
    }, []);

    const onFeedbackButtonClick = useCallback(() => {
        if (router) {
            router.push('/');
        }
    }, [router]);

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
                        <PinkButton onClick={postFormData} label='Saada vastus' className='py-4'/>
                    </div>
                    {isFeedbackSuccessOpen && (
                        <Popup isVisible={isFeedbackSuccessOpen} onClose={closeFeedbackSuccess}>
                            <FeedbackSuccess onClick={closeFeedbackSuccess} />
                        </Popup>
                    )}
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default Feedback;