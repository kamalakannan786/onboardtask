export interface UserFormData {
  name: string;
  email: string;
  phone: string;
}

export interface UserResponse {
  id: number;
  name: string;
  email: string;
  phone: string;
  created_at: string;
}

export interface SubmitResponse {
  message: string;
  user: UserResponse;
}

export interface FormFieldError {
  field: keyof UserFormData;
  message: string;
}

export type FormStatus = "idle" | "submitting" | "success" | "error";
