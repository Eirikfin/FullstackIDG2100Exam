
import {Route, Routes, BrowserRouter} from "react-router-dom";
import { NewQuizFront } from './pages/NewQuizPage/NewQuizFront/NewQuizFront';
import { NewQuizQuestion } from './pages/NewQuizPage/NewQuizQuestion/NewQuizQuestion';


function App() {


  return (
    <>
      <BrowserRouter>
        <Routes>
            <Route path="/new-quiz" element={<NewQuizFront/>}/>
            <Route path="/new-quiz/:quizId/question/:index" element={<NewQuizQuestion/>}/>   
          
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
