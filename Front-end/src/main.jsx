/* import { StrictMode } from 'react' */
import '@/styles/main.scss';
import { createRoot } from 'react-dom/client'

import App from './App.jsx'
import AuthProvider from "./context/AuthProvider";
import { ThemeProvider } from './provider/ThemeProvider.jsx';


createRoot(document.getElementById('root')).render(
    /*   <StrictMode> */
    <ThemeProvider>
        <AuthProvider>
            <App />
        </AuthProvider>
    </ThemeProvider>
    /*   </StrictMode>, */
)