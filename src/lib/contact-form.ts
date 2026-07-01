export type ContactFormData = {
  name: string;
  email: string;
  message: string;
};

type Web3FormsResponse = {
  success: boolean;
  message?: string;
};

function formatSubmittedAt(): string {
  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  }).format(new Date());
}

/** Sends via Web3Forms → subikshan390@gmail.com */
export async function sendContactEmail(data: ContactFormData): Promise<void> {
  const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

  if (!accessKey) {
    throw new Error(
      "Contact form is not configured yet. Add VITE_WEB3FORMS_ACCESS_KEY to your .env file.",
    );
  }

  const submittedAt = formatSubmittedAt();
  const visitorName = data.name.trim();
  const visitorEmail = data.email.trim();
  const inquiry = data.message.trim();
  const visitorLine = `${visitorName}  ·  ${visitorEmail}  ·  ${submittedAt}`;

  const response = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      access_key: accessKey,
      name: visitorName,
      email: visitorEmail,
      replyto: visitorEmail,
      subject: `Say Hello — ${visitorName}`,
      from_name: "Portfolio · Subikshan D",
      /* {{message}} in HTML template = visitor text only */
      message: inquiry,
      visitor_line: visitorLine,
      subject_name: visitorName,
    }),
  });

  const result = (await response.json()) as Web3FormsResponse;

  if (!response.ok || !result.success) {
    throw new Error(result.message ?? "Failed to send message. Please try again.");
  }
}
