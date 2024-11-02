import type { NextPage } from 'next';
import styles from './feedback_success.module.css';

export type FeedbackSuccessType = {
    className?: string;
    onClose?: () => void;
};

const FeedbackSuccess: NextPage<FeedbackSuccessType> = ({ className = "", onClose }) => {
    return (
        <div className={styles.overlay}>
            <div className={[styles.feedbackModal, className].join(' ')}>
                <div className={styles.feedbackTextWrapper}>
                    <p className={styles.feedbackText}>Aitäh tagasiside eest!</p>
                </div>
                <button className={styles.closeButton} onClick={onClose}>
                    Sulge
                </button>
            </div>
        </div>
    );
};

export default FeedbackSuccess;
