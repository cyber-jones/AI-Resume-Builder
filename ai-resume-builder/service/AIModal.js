import { GoogleGenAI } from "@google/genai";

const AIChatSession = async function main(prompt) {
  const ai = new GoogleGenAI({
    apiKey: import.meta.env.VITE_GEMINI_API_KEY,
  });
  const tools = [
    {
      googleSearch: {},
    },
  ];
  const config = {
    thinkingConfig: {
      thinkingBudget: -1,
    },
    tools,
  };
  const model = "gemini-flash-latest";
  const contents = [
    {
      role: "user",
      parts: [
        {
          text: prompt,
        },
      ],
    },
  ];

  const response = await ai.models.generateContentStream({
    model,
    config,
    contents,
  });

//   let fileIndex = 0;
  for await (const chunk of response) {
    console.log(chunk.text);
    return chunk.text;
  }
};

export default AIChatSession;
