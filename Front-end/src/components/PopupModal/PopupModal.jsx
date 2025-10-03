import Button from '../Button/Button';
import styles from './PopupModal.module.scss';

const PopupModal = ({ isOpen, message, onConfirm, onCancel }) => {
    if (!isOpen) return null;

    return (
        <div className={styles.overlay}>
            <div className={styles.modal}>
                <p>{message}</p>
                <div className={styles.buttons}>
                    <Button className={styles.yes} onClick={onConfirm} title="Yes" style="square"/>
                    <Button className={styles.cancel} onClick={onCancel} title="Cancel" style="square" />
                </div>
            </div>
        </div>
    );
};

export default PopupModal;