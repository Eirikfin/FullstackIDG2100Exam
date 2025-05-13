import express from "express";



const app = express();

app.get("/", (req, res) => {res.send("API is Live!")})

app.listen(9003, () => {console.log("Listening on Port: 9003")}); 