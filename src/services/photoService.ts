import { api } from '../config/api';

export interface UploadImagePayload {
  name: string;
  email?: string | null;
  message?: string | null;
  file: File;
}

export interface UploadImageResponse {
  message: string;
  id: string;
  s3_key: string;
}

export const uploadImage = async (payload: UploadImagePayload): Promise<UploadImageResponse> => {
  const form = new FormData();
  form.append('name', payload.name);
  if (payload.email) form.append('email', payload.email);
  if (payload.message) form.append('message', payload.message);
  form.append('upload_image', payload.file);

  const res = await api.post<UploadImageResponse>('/upload-img/', form, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return res.data;
};


