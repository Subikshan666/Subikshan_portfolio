import emailjs from "@emailjs/browser";

export type ContactFormData = {
  name: string;
  email: string;
  message: string;
};

function getEmailJsConfig() {
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

  if (!serviceId || !templateId || !publicKey) {
    return null;
  }

  return { serviceId, templateId, publicKey };
}

export function isEmailJsConfigured(): boolean {
  return getEmailJsConfig() !== null;
}

/**
 * Sends the contact form via EmailJS.
 * Template variables (set these in your EmailJS dashboard):
 * - from_name, from_email, message, reply_to
 */
export async function sendContactEmail(data: ContactFormData): Promise<void> {
  const config = getEmailJsConfig();
  if (!config) {
    throw new Error(
      "Email is not configured. Add VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, and VITE_EMAILJS_PUBLIC_KEY to a .env file.",
    );
  }

  await emailjs.send(
    config.serviceId,
    config.templateId,
    {
      from_name: data.name,
      from_email: data.email,
      reply_to: data.email,
      message: data.message,
      subject: `Portfolio message from ${data.name}`,
    },
    config.publicKey,
  );
}
