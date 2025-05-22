/* import { useState } from 'react' */
import { Route, Routes, BrowserRouter } from "react-router-dom";
import Login from "./authentication/Login";
import Signup from "./authentication/Signup";
import "./App.css";
/* import ProtectedRoute from './authentication/ProtectedRoute'; */

import { NewQuizFront } from "./pages/NewQuizPage/NewQuizFront/NewQuizFront";
import { NewQuizQuestion } from "./pages/NewQuizPage/NewQuizQuestion/NewQuizQuestion";
import AuthProvider from "./context/AuthProvider";
import Layout from './components/layouts/Layout';
import * as Pages from './pages';
import HomePage from "./pages/HomePage/HomePage";
import DashboardPage from "./pages/DashboardPage/DashboardPage";
import VerifyEmail from "./authentication/Verification";



function App() {
  return (
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            <Route path="/" element={<HomePage/>}/>
            <Route path="/dashboard" element={<DashboardPage/>}/>
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/verify-email" element={<VerifyEmail />} />
            {/*       <ProtectedRoute> */}
            {/* <Route path="/dashboard" element={<Dashboard />}/> */}
            {/*       </ProtectedRoute> */}
            <Route path="/new-quiz" element={<NewQuizFront />} />
            <Route
              path="/new-quiz/:quizId/question/:index"
              element={<NewQuizQuestion />}
            />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
  );
}

export default App;
