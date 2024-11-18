"use client";

import Offer from '../../components/product_view/offer';
import Header from '../../components/header';
import Footer from '../../components/footer/footer';
import { useLoginService } from '../../components/login/login_service';

export default function ProductViewPage() {
    const { isLoggedIn, handleLoginLogout } = useLoginService();

    return (
        <div className="grid grid-rows-[auto_1fr_auto] items-center justify-items-center min-h-screen p-0 gap-16 font-[family-name:var(--font-geist-sans)]">
            <Header isLoggedIn={isLoggedIn} onLoginLogout={handleLoginLogout} />
            <main className="flex-grow flex items-center justify-center">
                <Offer />
            </main>
            <Footer />
        </div>
    );
}
