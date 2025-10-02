import { api } from '../config/api';

export interface LeaveMessageRequest {
  name: string;
  message: string;
  email?: string | null;
}

export interface LeaveMessageResponse {
  message: string;
  id: string;
}

export const leaveMessage = async (
  payload: LeaveMessageRequest
): Promise<LeaveMessageResponse> => {
  const response = await api.post<LeaveMessageResponse>('/leave-message/', payload);
  return response.data;
};


