import express from "express";
import router from "./router/userRouter.js";

const app = express();

app.use(express.json());

app.use("/", router)

app.get("/", (req,res) => {
    res.send("Server is Working");
});

app.listen(5001, () => {
    console.log("Server Running at http://localhost:5001");
    
});