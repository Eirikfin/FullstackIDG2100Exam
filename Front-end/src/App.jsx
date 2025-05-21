/* import { useState } from 'react' */
import { Route, Routes, BrowserRouter } from 'react-router-dom';
import Login from './authentication/Login'
import Signup from './authentication/Signup'
import './App.css'
/* import ProtectedRoute from './authentication/ProtectedRoute'; */
import Layout from './components/layouts/Layout';
import * as Pages from './pages';
import { NewQuizFront } from './pages/NewQuizPage/NewQuizFront/NewQuizFront';
import { NewQuizQuestion } from './pages/NewQuizPage/NewQuizQuestion/NewQuizQuestion';


function App() {

  /*   const [count, setCount] = useState(0) */

  return (
    <>
      <BrowserRouter>
        <Routes>
						<Route path="/" element={<Layout />}>
							<Route index element={<Pages.Home />} />
							<Route path="/admin" element={<Pages.Admin />} />
            </Route>
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/new-quiz" element={<NewQuizFront/>}/>
            <Route path="/new-quiz/:quizId/question/:index" element={<NewQuizQuestion/>}/>   
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App