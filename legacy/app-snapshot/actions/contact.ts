"use server";

import { contact } from "../data/content";

export type ContactFormState = {
  ok: boolean;
  message: string;
};

export async function submitContact(
  _prev: ContactFormState | undefined,
  formData: FormData
): Promise<ContactFormState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const need = String(formData.get("need") ?? "").trim();
  const budget = String(formData.get("budget") ?? "").trim();

  if (!name || !email || !need) {
    return { ok: false, message: "Please fill in name, email, and what you need." };
  }

  const endpoint = contact.formEndpoint?.trim() ?? "";
  if (!endpoint) {
    return {
      ok: false,
      message: `Email ${contact.email} or message me on Telegram (@calledarian) for now — the form backend is not wired yet.`,
    };
  }

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        email,
        need,
        budget,
        _subject: `New inquiry from ${name}`,
      }),
    });

    if (res.ok) {
      return { ok: true, message: "Thanks — I got your message and will reply soon." };
    }
    return { ok: false, message: "Something went wrong sending your message. Please try again or email me directly." };
  } catch {
    return { ok: false, message: "Could not reach the form service. Please try again later." };
  }
}