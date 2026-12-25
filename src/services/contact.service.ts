export const CONTACT_SUBJECTS = [
  "General Inquiry",
  "Sales & Pricing",
  "Technical Support",
  "Enterprise Solutions",
  "Partnership",
  "Other",
] as const;

export type ContactSubjectOption = (typeof CONTACT_SUBJECTS)[number];

export interface ContactUsPayload {
  fullName: string;
  workEmail: string;
  companyName?: string;
  subject: ContactSubjectOption;
  message: string;
  website?: string;
}

export interface ContactUsResponse {
  success: boolean;
  message?: string;
  error?: string;
  data?: {
    _id: string;
    fullName: string;
    workEmail: string;
    companyName?: string | null;
    subject: string;
    message: string;
    createdAt: string;
  };
}

export const contactService = {
  async submitContactForm(payload: ContactUsPayload): Promise<ContactUsResponse> {
    const response = await fetch("/api/v3/contact-us", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const data = (await response.json().catch(() => ({}))) as ContactUsResponse;

    if (!response.ok) {
      throw new Error(
        data.message ||
          data.error ||
          "Something went wrong while sending your message. Please try again."
      );
    }

    return data;
  },
};
