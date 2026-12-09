import ai from "../config/gemini.js";
import sanitizeOutput from "../utils/sanitizeOutput.js";

export const askGemini = async (req, res) => {
  try {
    const { question } = req.body;

    if(!question || !question.trim() || typeof question !== "string") {
      return res.status(400).json({
         message: "Please enter a question" 
        });
    }
    const response = await ai.models.generateContent({
        model: "gemini-3.5-flash-lite",
        contents:question.trim()
    });


    const answer = sanitizeOutput(response.text || "");
    return res.status(200).json({
        success:true,
        answer 
    });

    } catch (error) {
        console.error("Gemini API Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Unable to generate ai response"
        });
 }
}; 

export default { askGemini };