"use client";

import { useCallback, useState } from "react";

import { validateUserForm } from "@/lib/validators";
import { submitUserDetails } from "@/services/api";
import type { FormFieldError, FormStatus, UserFormData } from "@/types";

const INITIAL_DATA: UserFormData = { name: "", email: "", phone: "" };

export function useFormSubmit() {
  const [formData, setFormData] = useState<UserFormData>(INITIAL_DATA);
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errors, setErrors] = useState<FormFieldError[]>([]);
  const [serverError, setServerError] = useState<string | null>(null);

  const updateField = useCallback(
    (field: keyof UserFormData, value: string) => {
      setFormData((prev) => ({ ...prev, [field]: value }));
      setErrors((prev) => prev.filter((e) => e.field !== field));
    },
    [],
  );

  const getFieldError = useCallback(
    (field: keyof UserFormData): string | undefined =>
      errors.find((e) => e.field === field)?.message,
    [errors],
  );

  const handleSubmit = useCallback(async () => {
    setServerError(null);

    const validationErrors = validateUserForm(formData);
    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus("submitting");

    try {
      await submitUserDetails(formData);
      setStatus("success");
      setFormData(INITIAL_DATA);
    } catch (err) {
      setStatus("error");
      setServerError(
        err instanceof Error ? err.message : "Something went wrong",
      );
    }
  }, [formData]);

  const reset = useCallback(() => {
    setFormData(INITIAL_DATA);
    setStatus("idle");
    setErrors([]);
    setServerError(null);
  }, []);

  return {
    formData,
    status,
    errors,
    serverError,
    updateField,
    getFieldError,
    handleSubmit,
    reset,
  };
}
