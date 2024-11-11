import type { NextPage } from 'next';
import styles from './book_success.module.css';

export type BookSuccessType = {
    className?: string;
    onClose?: () => void;
};

const BookSuccess: NextPage<BookSuccessType> = ({ className = "", onClose }) => {
    return (
        <div className={styles.overlay}>
            <div className={[styles.feedbackModal, className].join(' ')}>
                <div className={styles.feedbackTextWrapper}>
                    <p className={styles.feedbackText}>Raamat on edukalt lisatud!</p>
                </div>
                <button className={styles.closeButton} onClick={onClose}>
                    Sulge
                </button>
            </div>
        </div>
    );
};

export default BookSuccess;
