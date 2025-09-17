
import { GoogleGenAI, Type } from "@google/genai";
import { Question } from '../types';
import { LANGUAGES } from '../constants';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    language: {
      type: Type.STRING,
      description: 'The name of the programming language for the code snippet.',
    },
    snippet: {
      type: Type.STRING,
      description: 'A 5-10 line code snippet in the specified language, demonstrating a common syntax feature.',
    },
    options: {
      type: Type.ARRAY,
      description: 'An array of 4 unique language names, including the correct one and three plausible distractors, shuffled.',
      items: {
        type: Type.STRING,
      },
    },
  },
  required: ['language', 'snippet', 'options'],
};

export const generateCodeQuestion = async (): Promise<Question> => {
  const prompt = `
    Generate a code identification question for a game. Follow these rules:
    1.  Randomly select a programming language from this list: ${LANGUAGES.join(', ')}. This will be the correct answer.
    2.  Create a short, characteristic code snippet (5-10 lines) in that language. The snippet should be a good, clear example of the language's syntax (e.g., a 'hello world', a simple function, a class definition, or a common pattern). Do not include comments that reveal the language name.
    3.  Create an array of 4 language options. This array must include the correct language and 3 other different, plausible languages from the provided list as distractors.
    4.  Shuffle the array of 4 options randomly.
    5.  Return the data strictly in the specified JSON format. The snippet should be a single string with newline characters (\\n).
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 1.0, 
      },
    });

    const jsonString = response.text;
    if (!jsonString) {
        throw new Error("API returned an empty response.");
    }

    const parsedData = JSON.parse(jsonString);

    // Basic validation to ensure the response shape is correct
    if (
        !parsedData.language ||
        !parsedData.snippet ||
        !Array.isArray(parsedData.options) ||
        parsedData.options.length !== 4
    ) {
        throw new Error("Invalid data structure received from API.");
    }
    
    return parsedData as Question;

  } catch (error) {
    console.error("Error fetching or parsing data from Gemini API:", error);
    throw new Error("Failed to generate code question. Please try again.");
  }
};
