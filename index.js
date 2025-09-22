import { GoogleGenAI } from "@google/genai";
import "dotenv/config";
import express from "express";
import multer from "multer";
import fs from "fs/promises";
import cors from "cors";

const app = express();
const upload = multer();
const ai = new GoogleGenAI({
  apiKey: process.env.GOOGLE_API_KEY
});

// instalisasi model AI
const geminiModels = {
  text: "gemini-2.5-flash-lite",
  image: "gemini-2.5-flash",
  audio: "gemini-2.5-flash",
  document: "gemini-2.5-flash-lite"
};

//instalasi aplikasi back-end/server
app.use(cors()); //.use() --> panggil/bikin middleware
// app.use(() => {}); -->pakai madleware sendiri
app.use(express.json()); //--> untuk membolehkan kita menggunakan  ' contant-type: aplication/json' di header

//instalisasi raute-nya
app.post('/generate-text',async (req, res) => {
  //handel bagaimana req di terima oleh youser
  const {message} = req?.body ||{};
  
  if (!message || typeof message !== 'string') {
    res.status(400).json("pesan tidak ada atau format-nya tidak sesuai.");
    return; 
  }
  
const response = await ai.models.generateContent({
 contents:message,
 model: geminiModels.text
});
  res.status(200).json({
   reply: response.text
  });
});

// async function main() {
//   const response = await ai.models.generateContent({
//     model: "gemini-2.5-flash",
//     contents: "hello",
//   });
//   console.log(response.text);
// }

// await main();


const port = 3000;

app.listen(port, () => {
    console.log("I OVE YOU", port);
});