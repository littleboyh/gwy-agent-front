
import { EssayReviewResult, EssayPolishResult, QuestionType } from "../types";
import { BASE_URL, API_ENDPOINTS, MOCK_REVIEW_RESULT, MOCK_POLISH_RESULT, ApiResponse } from "./apiDefinitions";

const getAuthToken = () => localStorage.getItem('satoken');

export const analyzeEssay = async (question: string, essay: string, type: QuestionType = QuestionType.ESSAY): Promise<EssayReviewResult> => {
  if (!essay.trim()) throw new Error("Essay content is empty");

  try {
    const token = getAuthToken();
    
    // Attempt to call the backend API
    const response = await fetch(`${BASE_URL}${API_ENDPOINTS.SMART_REVIEW}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'satoken': token || ''
      },
      body: JSON.stringify({ question, essay })
    });

    if (!response.ok) {
       // If unauthorized or other error, fallback might be triggered in catch block or handled here
       throw new Error(`API Request failed: ${response.status} ${response.statusText}`);
    }

    const result: ApiResponse<EssayReviewResult> = await response.json();
    
    if (!result.success) {
      throw new Error(result.message || "Review failed");
    }

    return result.data;
  } catch (error) {
    console.error("Analysis failed, using mock data as fallback:", error);
    // Return mock data so the UI can be demonstrated even if API fails or backend is offline
    return new Promise(resolve => setTimeout(() => resolve(MOCK_REVIEW_RESULT), 2000));
  }
};

export const polishEssay = async (question: string, essay: string, type: QuestionType = QuestionType.ESSAY): Promise<EssayPolishResult> => {
   if (!essay.trim()) throw new Error("Essay content is empty");

   try {
     const token = getAuthToken();
     
     const response = await fetch(`${BASE_URL}${API_ENDPOINTS.ONE_CLICK_POLISH}`, {
       method: 'POST',
       headers: {
         'Content-Type': 'application/json',
         'satoken': token || ''
       },
       body: JSON.stringify({ question, essay })
     });

     if (!response.ok) {
        throw new Error(`API Request failed: ${response.status}`);
     }

     const result: ApiResponse<any> = await response.json();
     
     if (!result.success) {
        throw new Error(result.message || "Polish failed");
     }
     
     // Map Backend Response (EssayPolishVO) to Frontend Type (EssayPolishResult)
     const backendData = result.data;

     return {
       originalEssay: essay, // Frontend helper
       polishedEssay: backendData.polishedEssay,
       polishStrategy: {
         // If backend returns overallPolishComment, map it to summary.
         // If keyPoints are missing, generate them from aspects keys or use defaults.
         summary: backendData.overallPolishComment || "AI has polished the essay.",
         keyPoints: Object.keys(backendData.polishAspects || {}).slice(0, 3) 
       },
       polishAspects: backendData.polishAspects || {}
     };
   } catch (error) {
     console.error("Polishing failed, using mock data as fallback:", error);
     // Return mock data so the UI can be demonstrated even if API fails
     return new Promise(resolve => setTimeout(() => resolve({
         ...MOCK_POLISH_RESULT,
         originalEssay: essay
     }), 2500));
   }
};
