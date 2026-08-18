import app from "./app.js";
import dotenv from "dotenv";
dotenv.config();

import connectdb from "./config/db.js"; 

const PORT = process.env.PORT || 8000;

app.listen(PORT, () =>{
connectdb();
    console.log(`Server is running on port ${PORT} 🚀`)
})