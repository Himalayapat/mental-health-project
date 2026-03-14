const { OpenAI } = require('openai');
const dotenv = require('dotenv');
dotenv.config();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const analyzeSentimentAndRisk = async (text) => {
  try {
    const prompt = `Analyze the following journal entry written by a user on a mental health platform.
Provide a JSON response with the following strictly formatted structure:
{
  "score": a number between -1 (very negative) and 1 (very positive),
  "label": "Positive" or "Negative" or "Neutral",
  "riskLevel": "Low" or "Medium" or "High" (High risk implies suicidal thoughts or severe self-harm ideation)
}

Journal Entry:
"${text}"
`;

    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: prompt }],
      temperature: 0,
      response_format: { type: "json_object" }
    });

    const parsedResponse = JSON.parse(response.choices[0].message.content);
    return parsedResponse;
  } catch (error) {
    console.error("OpenAI Error:", error);
    // Fallback if API fails
    return {
      score: 0,
      label: "Neutral",
      riskLevel: "Low"
    };
  }
};

const getChatbotResponse = async (messages) => {
  try {
    const systemPrompt = {
      role: "system",
      content: "You are a highly empathetic, supportive, and professional AI mental health assistant. Your goal is to provide emotional support, active listening, and evidence-based coping strategies (like CBT techniques or mindfulness). Do not diagnose conditions or prescribe medication. If a user expresses severe risk of harm or suicide, immediately provide emergency helpline suggestions and encourage professional help. Keep responses concise, warm, and natural."
    };

    const apiMessages = [systemPrompt, ...messages.map(m => ({ role: m.role, content: m.content }))];

    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: apiMessages,
      temperature: 0.7,
    });

    return response.choices[0].message.content;
  } catch (error) {
    console.error("OpenAI Error:", error);
    return "I'm having trouble connecting to my service right now. Please try again later. If this is an emergency, please contact your local helpline immediately.";
  }
};

module.exports = {
  analyzeSentimentAndRisk,
  getChatbotResponse
};
