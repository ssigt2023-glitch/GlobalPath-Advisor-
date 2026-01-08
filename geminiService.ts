
import { GoogleGenAI, Type } from "@google/genai";
import { 
  SUBPROMPT_COURSE_MATCH, 
  SUBPROMPT_COUNTRY_MATCH, 
  SUBPROMPT_FUNDING, 
  SUBPROMPT_JOB_OUTCOMES 
} from "./constants";
import { 
  StudentProfile, 
  AdvisorResponse,
  SearchSource,
  GuidanceAdvice
} from "./types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

interface AIResult {
  data: any;
  sources: SearchSource[];
}

async function getAIResponse(prompt: string, inputData: any, useSearch: boolean = false): Promise<AIResult> {
  try {
    const config: any = {
      responseMimeType: "application/json",
    };

    if (useSearch) {
      config.tools = [{ googleSearch: {} }];
    }

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        { role: "user", parts: [{ text: `${prompt}\n\nINPUT DATA:\n${JSON.stringify(inputData, null, 2)}` }] }
      ],
      config
    });

    const text = response.text || "";
    let parsedData = {};
    try {
      parsedData = JSON.parse(text);
    } catch (e) {
      console.error("Failed to parse JSON from AI response", text);
      parsedData = {};
    }

    const sources: SearchSource[] = [];
    const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
    if (chunks) {
      chunks.forEach((chunk: any) => {
        if (chunk.web) {
          sources.push({
            title: chunk.web.title,
            uri: chunk.web.uri
          });
        }
      });
    }

    return { data: parsedData, sources };
  } catch (error) {
    console.error("AI Generation Error:", error);
    throw error;
  }
}

export async function getFormGuidance(partialProfile: Partial<StudentProfile>): Promise<GuidanceAdvice> {
  const prompt = `
    ROLE: Interactive Student Advisor Assistant.
    TASK: Based on the student's current partial profile, provide a helpful tip and suggest 3 interests or target countries that match their background.
    
    OUTPUT FORMAT (JSON):
    {
      "tip": "string (short, encouraging, and informative)",
      "suggestions": {
        "interests": ["string", "string", "string"],
        "targetCountries": ["string", "string", "string"]
      }
    }
  `;
  
  const result = await getAIResponse(prompt, partialProfile);
  return result.data as GuidanceAdvice;
}

export async function generateAdvisorPlan(student: StudentProfile): Promise<AdvisorResponse> {
  const allSources: SearchSource[] = [];

  // Step 1: Course clusters
  const courseResult = await getAIResponse(SUBPROMPT_COURSE_MATCH, student, true);
  const courseClusters = courseResult.data.courseClusters || [];
  allSources.push(...courseResult.sources);

  // Step 2: Country and institutions
  const countryResult = await getAIResponse(SUBPROMPT_COUNTRY_MATCH, { student, courseClusters }, true);
  const countryMatches = countryResult.data.matches || [];
  allSources.push(...countryResult.sources);

  // Step 3: Funding
  const fundingResult = await getAIResponse(SUBPROMPT_FUNDING, { student, countryMatches }, true);
  const fundingOptions = fundingResult.data.fundingOptions || [];
  allSources.push(...fundingResult.sources);

  // Step 4: Job outcomes
  const jobResult = await getAIResponse(SUBPROMPT_JOB_OUTCOMES, { countryMatches }, true);
  const jobOutcomes = jobResult.data.jobOutcomes || [];
  allSources.push(...jobResult.sources);

  // De-duplicate sources
  const uniqueSources = Array.from(new Map(allSources.map(s => [s.uri, s])).values());

  return {
    studentProfile: student,
    courseClusters,
    countryMatches,
    fundingOptions,
    jobOutcomes,
    nextSteps: [
      "Review the top 3 recommended course + country combinations in your dashboard.",
      "Check official university websites linked in the matches for latest deadlines.",
      "Book an English proficiency test (IELTS/TOEFL) if required by your top choice.",
      "Draft a Statement of Purpose (SOP) emphasizing your interests in your chosen field.",
      "Gather financial documents for visa and scholarship applications."
    ],
    sources: uniqueSources
  };
}
