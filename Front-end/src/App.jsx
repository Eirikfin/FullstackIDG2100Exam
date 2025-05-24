import { Route, Routes, BrowserRouter } from "react-router-dom";
import BaseLayout from "./components/layouts/Layout";
import * as Pages from "./pages";
import { NewQuizFront } from "./pages/NewQuizPage/NewQuizFront/NewQuizFront";
import { NewQuizQuestion } from "./pages/NewQuizPage/NewQuizQuestion/NewQuizQuestion";
import VerifyEmail from "./pages/AuthPages/Verification";
import DashboardWrapper from "./pages/DashboardWrapper";
import { SelectPreviousArtifact } from "./pages/NewQuizPage/NewQuizQuestion/pagecomponents/selectPreviousArtifact/SelectPreviousArtifact";

function App() {
  return (
    <BrowserRouter>

			<Routes>
				<Route path="/" element={<BaseLayout />}>
					<Route index element={<Pages.Home />} />
				</Route>

				<Route path="/dashboard" element={<DashboardWrapper />} />

				<Route path="/login" element={<Pages.Login />} />
				<Route path="/signup" element={<Pages.Signup />} />
				<Route path="/verify-email" element={<VerifyEmail />} />
				{/*       <ProtectedRoute> */}
				{/* <Route path="/dashboard" element={<Dashboard />}/> */}
				{/*       </ProtectedRoute> */}
				<Route path="/new-quiz" element={<NewQuizFront />} />
				<Route path="/new-quiz/:quizId/question/:index" element={<NewQuizQuestion/>}/>
        <Route path="/test" element={<SelectPreviousArtifact/>}/>
			</Routes>
	
    </BrowserRouter>
  );
}

export default App;
