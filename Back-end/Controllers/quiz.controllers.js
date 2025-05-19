import Quiz from "../models/quizzes.model.js";


export const createQuiz = async (req, res) => {
    try{

        //if no file was uploade, create a default one:
        if(!req.file) {
            req.file = {
                originalname: "default.jpg",
                path: "/uploads/temp_profile.jpg"
            }
        };

        //get title and description from request
        const {title, description} = req.body;
        
        //store the cover
        const cover = {
            title: title,
            description: description,
            img: {
                name: req.file.originalname,
                path: req.file.path
            }
        }
        //save to db:
        const quiz = new Quiz(cover)
        await quiz.save();


        return res.status(201).json(quiz);
    }catch(err){
        console.log(err)
        return res.status(500).json({message: err});
    }
}
