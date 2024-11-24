"use client";

import Offer from '../../components/product_view/offer';
import Header from '../../components/header';
import Footer from '../../components/footer/footer';
import { useLoginService } from '../../components/login/login_service';

export default function ProductViewPage() {
    const { isLoggedIn, handleLoginLogout } = useLoginService();

    return (
        <div className="max-w-[1920px] mx-auto min-h-screen flex flex-col items-center justify-between font-[family-name:var(--font-geist-sans)]">
            <Header isLoggedIn={isLoggedIn} onLoginLogout={handleLoginLogout} />
            <main className="flex-grow flex items-center justify-center w-full">
                <Offer />
            </main>
            <Footer />
        </div>
    );
}
