import type { NextPage } from 'next';
import PinkButton from '../buttons/pink_button';

export type FeedbackSuccessType = {
    className?: string;
    onClick?: () => void;
};

const FeedbackSuccess: NextPage<FeedbackSuccessType> = ({ className = "", onClick }) => {
    return (
        <div className="p-8 ">
            <div className="flex justify-center p-8">
                <p className="text-2xl text-black leading-6">Aitäh tagasiside eest!</p>
            </div>
            <div className="flex justify-center">
                <PinkButton label="Sulge" onClick={onClick} className="px-6 py-3 text-lg"/>
            </div>
        </div>
    );
};

export default FeedbackSuccess;
