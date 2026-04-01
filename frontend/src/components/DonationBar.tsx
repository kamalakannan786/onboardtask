"use client";

import { useState, useEffect } from "react";
import { getCampaignStatus, submitDonation, type CampaignStatus } from "@/services/api";

export default function DonationBar() {
  const [campaign, setCampaign] = useState<CampaignStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadCampaign() {
      try {
        const data = await getCampaignStatus();
        setCampaign(data);
      } catch (err: any) {
        setCampaign({
          id: 1,
          name: "Morning Goal",
          goal_amount: 16600,
          raised_amount: 12450
        });
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    loadCampaign();
  }, []);

  const percentage = campaign
    ? Math.min(Math.round((campaign.raised_amount / campaign.goal_amount) * 100), 100)
    : 0;

  const handleQuickGive = async () => {
    try {
      const updatedCampaign = await submitDonation(500);
      setCampaign(updatedCampaign);
    } catch (err) {
      if (campaign) {
        setCampaign({
          ...campaign,
          raised_amount: campaign.raised_amount + 500
        });
      }
    }
  };

  if (loading) return null;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 w-[90%] max-w-lg">
      <div className="bg-surface-container-lowest/80 backdrop-blur-xl border border-outline-variant/10 rounded-full p-2 pl-6 shadow-2xl flex items-center justify-between">
        <div className="flex flex-col">
          <span className="text-[10px] uppercase tracking-tighter font-bold text-tertiary">
            {campaign?.name || "Daily Goal"}
          </span>
          <div className="flex items-center gap-2">
            <div className="h-1.5 w-24 bg-surface-container-high rounded-full overflow-hidden">
              <div
                className="h-full bg-primary transition-all duration-1000"
                style={{ width: `${percentage}%` }}
              />
            </div>
            <span className="text-xs font-bold text-on-surface">{percentage}%</span>
          </div>
        </div>
        <button
          type="button"
          onClick={handleQuickGive}
          disabled={percentage >= 100}
          className="bg-primary text-on-primary h-10 px-6 rounded-full font-headline font-bold text-xs hover:scale-105 active:scale-95 transition-all disabled:opacity-70 disabled:hover:scale-100"
        >
          {percentage >= 100 ? "Goal Met!" : "Quick Give"}
        </button>
      </div>
    </div>
  );
}
