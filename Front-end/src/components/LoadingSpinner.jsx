import { ClipLoader } from 'react-spinners';

export default function LoadingSpinner() {
    const overlayStyle = {
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        background: 'rgba(255, 255, 255, 0.05)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 500,
    };

  return (
    <div style={overlayStyle}>
        <ClipLoader color="var(--accent-color)" size={50} />
    </div>
  );
}
