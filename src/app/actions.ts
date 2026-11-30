"use server";

/** The visible message is chosen on the client from the dictionaries, so the action only returns a status. */
export type SubscribeState = {
  status: "idle" | "success" | "error";
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function subscribe(_prev: SubscribeState, formData: FormData): Promise<SubscribeState> {
  const email = String(formData.get("email") ?? "").trim();

  if (!EMAIL.test(email)) {
    return { status: "error" };
  }

  // TODO: save the address to a real list (a database, Resend, Mailchimp…).
  // For now it is only logged on the server.
  console.log(`[newsletter] new subscriber: ${email}`);

  return { status: "success" };
}
