import { Route, Routes, BrowserRouter } from "react-router-dom";
import BaseLayout from "./components/layouts/Layout";
import * as Pages from "./pages";
import { NewQuizFront } from "./pages/NewQuizPage/NewQuizFront/NewQuizFront";
import { NewQuizQuestion } from "./pages/NewQuizPage/NewQuizQuestion/NewQuizQuestion";
import AuthProvider from "./context/AuthProvider";
import VerifyEmail from "./pages/AuthPages/Verification";
import DashboardWrapper from "./pages/DashboardWrapper";

function App() {
	return (
		<BrowserRouter>
			<AuthProvider>
				<Routes>
					<Route path="/" element={<BaseLayout />}>
						<Route index element={<Pages.Home />} />
					</Route>

					<Route path="/dashboard" element={<DashboardWrapper />} />
					<Route path="/contributors" element={<Pages.ResearchersPage />} />
					<Route path="/researcher/:id" element={<Pages.ResearcherProfile />} />
					<Route path="/quizzes" element={<Pages.ListQuizzes />} />

					<Route path="/login" element={<Pages.Login />} />
					<Route path="/signup" element={<Pages.Signup />} />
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
