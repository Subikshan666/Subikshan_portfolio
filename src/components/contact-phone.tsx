import { useState, useCallback, type FormEvent } from "react";
import { ArrowUpRight, Loader2, X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { sendContactEmail } from "@/lib/emailjs";

function VintagePhoneIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M22 10c-4 8-4 18 0 26" />
      <path d="M22 36c-6 2-10 6-12 12l8 6 10-8c5 3 11 4 17 2 9-3 15-12 15-22S44 8 32 8c-4 0-7 1-10 2" />
      <ellipse cx="46" cy="22" rx="5" ry="7" />
      <path d="M46 15v14" />
      <circle cx="46" cy="19" r="1.5" fill="currentColor" stroke="none" />
      <path d="M12 48l-3 8 7 3" strokeWidth="1.1" />
    </svg>
  );
}

function SayHelloBadge() {
  return (
    <div className="relative mx-auto flex h-36 w-36 items-center justify-center">
      <span
        className="absolute inset-0 rounded-full border border-accent/25"
        aria-hidden
      />
      <span
        className="absolute inset-[-10px] rounded-full border border-accent/15"
        aria-hidden
      />
      <span
        className="absolute right-1 top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-accent"
        aria-hidden
      />
      <div className="relative flex h-28 w-28 flex-col items-center justify-center rounded-full border border-dashed border-blueprint/35 bg-background shadow-sm">
        <span className="font-serif text-xl text-ink">Say Hello</span>
        <ArrowUpRight className="mt-1 h-4 w-4 text-ink" strokeWidth={1.5} />
      </div>
    </div>
  );
}

export function ContactPhone() {
  const [open, setOpen] = useState(false);
  const [ringing, setRinging] = useState(false);
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handlePhoneClick = useCallback(() => {
    setRinging(true);
    window.setTimeout(() => setRinging(false), 1200);
    window.setTimeout(() => setOpen(true), 400);
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSending(true);

    try {
      await sendContactEmail(form);
      setSent(true);
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Could not send your message. Please try again.";
      setError(message);
    } finally {
      setSending(false);
    }
  };

  const handleOpenChange = (next: boolean) => {
    setOpen(next);
    if (!next) {
      setSent(false);
      setError(null);
      setSending(false);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={handlePhoneClick}
        aria-label="Ring to open contact form"
        className={cn(
          "fixed bottom-6 right-6 z-50 flex h-16 w-16 items-center justify-center rounded-full",
          "border border-blueprint/40 bg-paper paper-card text-blueprint shadow-lg",
          "transition-transform hover:scale-105 hover:border-blueprint/60",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blueprint focus-visible:ring-offset-2",
          ringing && "animate-phone-ring",
        )}
      >
        <VintagePhoneIcon className="h-9 w-9" />
        {ringing && (
          <span className="absolute -right-0.5 -top-0.5 flex h-3 w-3">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
            <span className="relative inline-flex h-3 w-3 rounded-full bg-accent" />
          </span>
        )}
      </button>

      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogContent
          className={cn(
            "max-w-md border-blueprint/30 bg-background/95 p-0 shadow-xl",
            "sm:rounded-sm overflow-hidden",
            "[&>button]:hidden",
          )}
        >
          <DialogTitle className="sr-only">Contact form — Say Hello</DialogTitle>

          <button
            type="button"
            onClick={() => handleOpenChange(false)}
            className="absolute right-4 top-4 z-10 rounded-sm p-1 text-blueprint/60 transition-colors hover:text-ink"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="border-b border-blueprint/20 bg-paper/80 px-8 pb-6 pt-10">
            <SayHelloBadge />
            <p className="mt-4 text-center font-body text-base italic text-ink/75">
              Leave a note — I&apos;ll get back to you soon.
            </p>
          </div>

          <div className="px-8 py-6">
            {sent ? (
              <div className="py-6 text-center">
                <p className="font-serif text-xl text-ink">Thank you!</p>
                <p className="mt-2 font-body text-base italic text-ink/70">
                  Your message was sent. I&apos;ll reply as soon as I can.
                </p>
                <button
                  type="button"
                  onClick={() => handleOpenChange(false)}
                  className="mt-6 border border-blueprint px-6 py-2.5 font-mono-tech text-[10px] uppercase tracking-[0.25em] text-ink hover:bg-blueprint hover:text-background transition-colors"
                >
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {error && (
                  <p
                    role="alert"
                    className="border border-destructive/40 bg-destructive/5 px-3 py-2 font-mono-tech text-[10px] uppercase tracking-[0.15em] text-destructive"
                  >
                    {error}
                  </p>
                )}
                <div className="space-y-2">
                  <Label
                    htmlFor="contact-name"
                    className="font-mono-tech text-[10px] uppercase tracking-[0.25em] text-blueprint/70"
                  >
                    Name
                  </Label>
                  <Input
                    id="contact-name"
                    required
                    disabled={sending}
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    className="rounded-sm border-blueprint/30 bg-background font-body"
                    placeholder="Your name"
                  />
                </div>
                <div className="space-y-2">
                  <Label
                    htmlFor="contact-email"
                    className="font-mono-tech text-[10px] uppercase tracking-[0.25em] text-blueprint/70"
                  >
                    Email
                  </Label>
                  <Input
                    id="contact-email"
                    type="email"
                    required
                    disabled={sending}
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    className="rounded-sm border-blueprint/30 bg-background font-body"
                    placeholder="you@example.com"
                  />
                </div>
                <div className="space-y-2">
                  <Label
                    htmlFor="contact-message"
                    className="font-mono-tech text-[10px] uppercase tracking-[0.25em] text-blueprint/70"
                  >
                    Message
                  </Label>
                  <Textarea
                    id="contact-message"
                    required
                    rows={4}
                    disabled={sending}
                    value={form.message}
                    onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                    className="resize-none rounded-sm border-blueprint/30 bg-background font-body"
                    placeholder="Tell me about your project..."
                  />
                </div>
                <button
                  type="submit"
                  disabled={sending}
                  className="group flex w-full items-center justify-center gap-2 border border-ink bg-ink py-3 font-mono-tech text-xs uppercase tracking-[0.3em] text-background transition-all hover:gap-3 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {sending ? (
                    <>
                      <Loader2 size={14} className="animate-spin" />
                      Sending…
                    </>
                  ) : (
                    <>
                      Send message
                      <ArrowUpRight
                        size={14}
                        className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
