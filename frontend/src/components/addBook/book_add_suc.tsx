import type { NextPage } from 'next';
import PinkButton from '../buttons/pink_button';

export type BookSuccessType = {
    className?: string;
    onClick?: () => void;
};

const BookSuccess: NextPage<BookSuccessType> = ({ className = "", onClick }) => {
    return (
        <div className={`p-4 sm:p-6 md:p-8 ${className}`}>
            <div className="flex justify-center p-4 sm:p-6 md:p-8">
                <p className="text-lg sm:text-xl md:text-2xl text-black leading-6">Raamat on lisatud!</p>
            </div>
            <div className="flex justify-center">
                <PinkButton label="Sulge" onClick={onClick} className="px-4 py-2 sm:px-5 sm:py-2.5 md:px-6 md:py-3 text-base sm:text-lg md:text-xl"/>
            </div>
        </div>
    );
};

export default BookSuccess;
