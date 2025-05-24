// copied from Christine (Oblig 3)
import styles from './Button.module.scss'
import clsx from 'clsx';

const Button = ({ onClick, title, disabled, variant }) => {
    return (
        <button 
            className={clsx(styles.button, { [styles.border]: variant === 'border' })} 
            onClick={onClick} 
            disabled={disabled}
        >
            {title}
        </button>
    )
}

export default Button;
