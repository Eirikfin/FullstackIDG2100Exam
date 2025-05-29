// const baseUrl = import.meta.env.VITE_API_URL;

// const getQuizResponses = async (accessToken, quizId) => {
//     const url = `${baseUrl}/api/v1/session/${quizId}`;

//     const response = await fetch(url, {
//         method: 'GET',
//         headers: {
//             Authorization: `Bearer ${accessToken}`
//         },
//     });

//     if (!response.ok) {
//         const errText = await response.text();
//         throw new Error(errText || 'Failed to get responses.');
//     }

//     return await response.json();
// };

// const sessionService = {
//     getQuizResponses
// }

// export default sessionService;