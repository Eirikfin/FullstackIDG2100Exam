// copied from Christine (Oblig 3)
import styles from './Button.module.scss'
import clsx from 'clsx';

const Button = ({ className, type, onClick, title, disabled, variant, style = 'round', size }) => {
    return (
        <button 
            type={type}
            className={clsx(styles.button,
                { [styles.round]: style === 'round' },
                { [styles.square]: style === 'square' },
                { [styles.small]: size === 'small' },
                { [styles.border]: variant === 'border' },
                className)
            } 
            onClick={onClick} 
            disabled={disabled}
        >
            {title}
        </button>
    )
}

export default Button;
