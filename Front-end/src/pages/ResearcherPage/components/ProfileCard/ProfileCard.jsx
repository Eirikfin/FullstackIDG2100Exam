// taken from Christine (oblig 3)
import styles from './ProfileCard.module.scss';

const ProfileCard = ({ profile }) => {
    const fullName = `${profile.firstname} ${profile.lastname}`;
    
    return (
        <div className={styles.cont}>
            <div className={styles.row}>
                <img src={`${import.meta.env.VITE_API_URL}${profile.profilePicFilename}`}  alt={`profile of ${fullName}`} className={styles.img} />
                <div className={styles.col}>
                    <div className={styles.heading}>
                        <span>{ profile.title }</span>
                        <h2 className="title-h2">{fullName}</h2>
                    </div>
                    <p className={styles.desc}>{ profile.description }</p>
                </div>
            </div>
        </div>
    )
}

export default ProfileCard;
