import { Route, Routes, BrowserRouter } from "react-router-dom";
import BaseLayout from "@/layouts/BaseLayout";
import * as Pages from "./pages";
import VerifyEmail from "./pages/AuthPages/Verification";
import DashboardWrapper from "./pages/DashboardWrapper";
import ProtectedRoute from "./components/ProtectedRoute"
import QuizProvider from "./context/QuizProvider";

function App() {
  return (
    <BrowserRouter>
		<Routes>
			<Route path="/" element={<BaseLayout isHomePage={true} />}>
				<Route index element={<Pages.Home />} />
			</Route>

			<Route path="/" element={<BaseLayout />}>
				<Route path="/quizzes" element={<Pages.ListQuizzes />} />
				<Route path="/contributors" element={<Pages.ResearchersPage />} />
			<Route path="/researcher/:id" element={<Pages.ResearcherProfile />} />
			</Route>

			<Route path="/login" element={<Pages.Login />} />
			<Route path="/signup" element={<Pages.Signup />} />
			<Route path="/forgot-password" element={<Pages.ForgotPassword />} />
			<Route path="/reset-password" element={<Pages.ResetPassword />} />
			<Route path="/verify-email" element={<VerifyEmail />} />

			<Route path="/dashboard" element={
					<ProtectedRoute>
						<DashboardWrapper />
					</ProtectedRoute>
				}
			/>

			<Route element={<BaseLayout variant="quizEditor" />}>
				<Route path="/quiz/new" element={<Pages.QuizEditor/>} />
				<Route path="/quiz/:quizId" element={<Pages.QuizEditor/>} />
				<Route path="/quiz/:quizId/edit" element={<Pages.QuizEditor/>} />
				<Route path="/quiz/:quizId/analytics" element={<Pages.QuizEditor/>} />
				<Route path="/quiz/:quizId/details" element={<Pages.QuizEditor/>} />
			</Route>

			<Route element={<BaseLayout variant="quiz" />}>
				<Route index element={<Pages.QuizFront/>}/>
					<Route path="quiz/:quizId" element={<QuizProvider/>}>
					<Route path="session/:sessionId/question/:questionIndex" element={<Pages.QuizQuestion/>}/>
					<Route path="session/:sessionId/demographics" element={<Pages.SessionDemographics/>}/>
					<Route path="session/:sessionId/results" element={<Pages.SessionResult/>}/>
				</Route>
			</Route>
		</Routes>
    </BrowserRouter>
  );
}

export default App;
