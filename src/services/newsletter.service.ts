import type { NewsletterAction, NewsletterResponse } from "@/lib/newsletter";

export interface NewsletterSubmitPayload {
  email?: string;
  action: NewsletterAction;
  consent?: boolean;
  token?: string;
}

export interface NewsletterConfirmResponse {
  ok: boolean;
  email?: string;
  status?: string;
  message?: string;
}

const NEWSLETTER_API_BASE = "/api/v3/newsletter";

export const newsletterService = {
  /**
   * Calls POST /api/v3/newsletter to subscribe or unsubscribe.
   */
  async submit(payload: NewsletterSubmitPayload): Promise<Partial<NewsletterResponse>> {
    const response = await fetch(NEWSLETTER_API_BASE, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = (await response.json().catch(() => ({}))) as Partial<NewsletterResponse> & {
      error?: string;
      message?: string;
    };

    if (!response.ok) {
      throw new Error(
        data.error ||
          data.message ||
          "Unable to update email preferences right now. Please try again.",
      );
    }

    return data;
  },

  /**
   * Calls GET /api/v3/newsletter/confirm to verify a subscription confirmation token.
   */
  async confirm(token: string): Promise<NewsletterConfirmResponse> {
    const response = await fetch(
      `${NEWSLETTER_API_BASE}/confirm?token=${encodeURIComponent(token)}`,
    );

    const data = (await response.json().catch(() => ({}))) as Partial<NewsletterConfirmResponse> & {
      error?: string;
    };

    if (!response.ok) {
      throw new Error(data.error || "Invalid or expired confirmation link.");
    }

    return {
      ok: true,
      email: data.email || "",
      status: data.status,
      message: data.message || "Your newsletter subscription is now confirmed.",
    };
  },
};
