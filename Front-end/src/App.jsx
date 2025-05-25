import { Route, Routes, BrowserRouter } from "react-router-dom";
import BaseLayout from "@/layouts/BaseLayout";
import * as Pages from "./pages";
import { NewQuizFront } from "./pages/NewQuizPage/NewQuizFront/NewQuizFront";
import { NewQuizQuestion } from "./pages/NewQuizPage/NewQuizQuestion/NewQuizQuestion";
import VerifyEmail from "./pages/AuthPages/Verification";
import DashboardWrapper from "./pages/DashboardWrapper";
import { SelectPreviousArtifact } from "./pages/NewQuizPage/NewQuizQuestion/pagecomponents/selectPreviousArtifact/SelectPreviousArtifact";
import ProtectedRoute from "./components/ProtectedRoute"
import QuizProvider from "./context/QuizProvider";

function App() {
	return (
		<BrowserRouter>
			<Routes>
				<Route path="/" element={<BaseLayout />}>
					<Route index element={<Pages.Home />} />
				</Route>


				<Route path="/dashboard" element={
					<ProtectedRoute>
						<DashboardWrapper />
					</ProtectedRoute>
				}
				/>

				<Route path="/login" element={<Pages.Login />} />
				<Route path="/signup" element={<Pages.Signup />} />
				<Route path="/forgot-password" element={<Pages.ForgotPassword />} />
				<Route path="/reset-password" element={<Pages.ResetPassword />} />
				<Route path="/contributors" element={<Pages.ResearchersPage />} />
				<Route path="/verify-email" element={<VerifyEmail />} />
				<Route path="/new-quiz" element={<NewQuizFront />} />
				<Route path="/new-quiz/:quizId/question/:index" element={<NewQuizQuestion />} />
				<Route path="/test" element={<SelectPreviousArtifact />} />
				<Route path="/researcher/:id" element={<Pages.ResearcherProfile />} />
        <Route element={<BaseLayout />}>
          <Route path="/new-quiz" element={<NewQuizFront/>} />
				  <Route path="/new-quiz/:quizId/question/:index" element={<NewQuizQuestion/>}/>

          <Route path="quiz/:quizId" element={<QuizProvider/>}>
            <Route index element={<Pages.QuizFront/>}/>
            <Route path="session/:sessionId/question/:questionIndex" element={<Pages.QuizQuestion/>}/>
          </Route>
        </Route>
        <Route path="/test" element={<SelectPreviousArtifact/>}/>
        <Route path="/researcher/:id" element={<Pages.ResearcherProfile />} />
				<Route path="/quizzes" element={<Pages.ListQuizzes />} />
			</Routes>
		</BrowserRouter>
	);
}

export default App;
