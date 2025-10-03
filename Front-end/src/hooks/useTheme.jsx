// Taken from Oblig 3, VulcanicLogic / Adrian

// importing useContext to read the context from theme context
import { useContext } from 'react';
// importing the context 
import ThemeContext from '../context/ThemeContext';

// custom hook to return theme and toggle from the context
export default function useTheme() {
    // will be used by any component calling it to re-render whenever the theme/toggle from the context changes
    return useContext(ThemeContext);
}