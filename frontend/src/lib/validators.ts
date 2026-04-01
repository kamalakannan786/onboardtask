import type { FormFieldError, UserFormData } from "@/types";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^\+?[\d\s\-()]{7,20}$/;

export function validateUserForm(data: UserFormData): FormFieldError[] {
  const errors: FormFieldError[] = [];

  if (!data.name.trim()) {
    errors.push({ field: "name", message: "Name is required" });
  } else if (data.name.trim().length < 2) {
    errors.push({ field: "name", message: "Name must be at least 2 characters" });
  }

  if (!data.email.trim()) {
    errors.push({ field: "email", message: "Email is required" });
  } else if (!EMAIL_REGEX.test(data.email)) {
    errors.push({ field: "email", message: "Please enter a valid email" });
  }

  if (!data.phone.trim()) {
    errors.push({ field: "phone", message: "Phone number is required" });
  } else if (!PHONE_REGEX.test(data.phone)) {
    errors.push({ field: "phone", message: "Please enter a valid phone number" });
  }

  return errors;
}
