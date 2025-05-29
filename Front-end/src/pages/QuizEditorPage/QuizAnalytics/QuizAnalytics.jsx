import { useState, useEffect } from "react"
import { useParams } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { quizService } from "@/services";
import QuestionStatsCard from './components/QuestionStatsCard';
import LoadingSpinner from "@/components/LoadingSpinner";
import styles from "./QuizAnalytics.module.scss";

const QuizAnalytics = () => {
    const { quizId } = useParams();
    const { accessToken } = useAuth();
    const [responses, setResponses] = useState([]);
    const [quiz, setQuiz] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

	const [filters, setFilters] = useState({
        status: "",
        gender: "",
        ageGroup: "",
        aiFamiliarity: ""
    });

    const handleFilterChange = (e) => {
        setFilters({ ...filters, [e.target.name]: e.target.value });
    };

    useEffect(() => {
        const getResponses = async () => {
            setLoading(true);
            try {
                const res = await quizService.getQuizResponses(accessToken, quizId, filters);
                setQuiz(res.quiz);
                setResponses(res.sessions);
            } catch (err) {
                console.error(err);
                setError("Failed to load responses.");
            } finally {
                setLoading(false);
            }
        };

        getResponses();
    }, [accessToken, quizId, filters]);

	const accumulateAnswers = (quiz, responses) => {
		if (!quiz?.questions?.length || responses.length === 0) {
			console.log("No questions or responses to process");
			return {};
		}
	
		const questionStats = {};
	
		// there's only two question types for now... hard-coded right now due to not tracking options
		const getOptionsForQuestion = (questionType) => {
			if (questionType === 'isAi') return ["true", "false"];
			if (questionType === "selectAi") return ["Artifact1", "Artifact2"];
		};
	

		// add key for each question id, and set relevant data as the value
		quiz.questions.forEach(q => {
			const possibleOptions = getOptionsForQuestion(q.questionType);
			const counts = {};
			possibleOptions.forEach(option => counts[option] = 0);
	
			questionStats[q._id] = {
				id: q._id,
				questionText: q.questionText,
				questionType: q.questionType,
				totalAnswers: 0,
				counts: counts,
				correctAnswer: q.correctAnswer,
				totalTime: 0,
				averageTime: 0 
			};
		});
	
		// build the count and who responded to what by looping over each response
		responses.forEach(response => {
			response.answers.forEach(ans => {
				if (questionStats[ans.questionId]) {
					const stat = questionStats[ans.questionId];
	
					stat.totalAnswers++;
					stat.counts[ans.selectedAnswer] += 1;
	
					if (typeof ans.timetaken === 'number') {
						stat.totalTime += ans.timetaken;
					}
				}
			});
		});
	
		// compute percentages and average time
		Object.values(questionStats).forEach(stat => {
			stat.percentages = {};
			Object.entries(stat.counts).forEach(([answer, count]) => {
				stat.percentages[answer] = ((count / stat.totalAnswers) * 100).toFixed(2);
			});
	
			if (stat.totalAnswers > 0) {
				stat.averageTime = Math.round(stat.totalTime / stat.totalAnswers);
			}
		});
	
		return questionStats;
	};	
        
    console.log(accumulateAnswers(quiz, responses));

    if (loading) return <LoadingSpinner />;
    if (error) return <div className={styles.cont}>{error}</div>;

    return (
        <div className={styles.cont}>
            <div className={styles.card}>
                <h1 className={styles.h1}>Responses</h1>
				<div className={styles.responses}>
					<span>Total responses: <span>{responses.length}</span></span>
					<span>Partial responses: <span>{responses.filter(r => r.status !== "finished").length}</span></span>
					<span>Complete responses: <span>{responses.filter(r => r.status === "finished").length}</span></span>
				</div>
            </div>

			<div className={styles.card}>
				<div className={styles.row}>
					<select name="status" onChange={handleFilterChange} value={filters.status}>
						<option value="">All statuses</option>
						<option value="finished">Finished</option>
						<option value="active">Active</option>
						<option value="abandoned">Abandoned</option>
					</select>

					<select name="gender" onChange={handleFilterChange} value={filters.gender}>
						<option value="">All genders</option>
						<option value="Male">Male</option>
						<option value="Female">Female</option>
						<option value="Other">Other</option>
					</select>

					<select name="ageGroup" onChange={handleFilterChange} value={filters.ageGroup}>
						<option value="">All ages</option>
						<option value="less than 18">Less than 18</option>
						<option value="18 to 24">18 to 24</option>
						<option value="25 to 35">25 to 35</option>
						<option value="36 to 55">36 to 55</option>
						<option value="56 or older">56 or older</option>
					</select>

					<select name="aiFamiliarity" onChange={handleFilterChange} value={filters.aiFamiliarity}>
						<option value="">AI familiarity</option>
						{[1,2,3,4,5,6,7].map(val => (
							<option key={val} value={val}>{val}</option>
						))}
					</select>
				</div>
			</div>

			{Object.values(accumulateAnswers(quiz, responses)).map((q) => 
				<QuestionStatsCard key={q.id} question={q} />
			)}
        </div>
		
    );
};

export default QuizAnalytics;
