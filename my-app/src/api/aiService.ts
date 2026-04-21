import { apiClient } from "./client";
import {
  ApiResponse,
  AiAskRequest,
  AnalyzeCvRequest,
  AnalyzeCvResponse,
  SkillGapResponse,
  ImproveJobRequest,
  ImproveJobResponse,
  DraftCoverLetterRequest,
  DraftResponse,
  DraftMessageRequest,
} from "../types/ai";

export const aiService = {
  /**
   * General AI question
   */
  ask: async (data: AiAskRequest): Promise<ApiResponse<string>> => {
    const response = await apiClient.post<ApiResponse<string>>("/Ai/ask", data);
    return response.data;
  },

  /**
   * Analyze CV text or file URL
   */
  analyzeCv: async (data: AnalyzeCvRequest): Promise<ApiResponse<AnalyzeCvResponse>> => {
    const response = await apiClient.post<ApiResponse<AnalyzeCvResponse>>("/Ai/analyze-cv", data);
    return response.data;
  },

  /**
   * Get skill gap between user and job
   */
  getSkillGap: async (userId: number, jobId: number): Promise<ApiResponse<SkillGapResponse>> => {
    const response = await apiClient.get<ApiResponse<SkillGapResponse>>(`/Ai/skill-gap/${userId}/${jobId}`);
    return response.data;
  },

  /**
   * Improve job description
   */
  improveJob: async (data: ImproveJobRequest): Promise<ApiResponse<ImproveJobResponse>> => {
    const response = await apiClient.post<ApiResponse<ImproveJobResponse>>("/Ai/improve-job", data);
    return response.data;
  },

  /**
   * Draft cover letter
   */
  draftCoverLetter: async (data: DraftCoverLetterRequest): Promise<ApiResponse<DraftResponse>> => {
    const response = await apiClient.post<ApiResponse<DraftResponse>>("/Ai/draft-cover-letter", data);
    return response.data;
  },

  /**
   * Draft a message
   */
  draftMessage: async (data: DraftMessageRequest): Promise<ApiResponse<DraftResponse>> => {
    const response = await apiClient.post<ApiResponse<DraftResponse>>("/Ai/draft-message", data);
    return response.data;
  },
};
