import type { SubmitResponse, UserFormData } from "@/types";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export interface CampaignStatus {
  id: number;
  name: string;
  goal_amount: number;
  raised_amount: number;
}

export async function submitUserDetails(data: UserFormData): Promise<SubmitResponse> {
  const response = await fetch(`${API_BASE_URL}/submit`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.detail || "Submission failed");
  }

  return response.json();
}

export async function getCampaignStatus(): Promise<CampaignStatus> {
  const response = await fetch(`${API_BASE_URL}/campaign`);
  if (!response.ok) {
    throw new Error("Failed to fetch campaign status");
  }
  return response.json();
}

export async function submitDonation(amount: number): Promise<CampaignStatus> {
  const response = await fetch(`${API_BASE_URL}/campaign/donate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ amount }),
  });
  if (!response.ok) {
    throw new Error("Failed to submit donation");
  }
  return response.json();
}
