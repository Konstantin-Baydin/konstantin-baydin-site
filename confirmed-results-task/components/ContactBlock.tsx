import { Mail, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/Button";

type ContactData = {
  title: string;
  phone: string;
  email: string;
  telegram: string;
  telegramHref: string;
  emailHref: string;
};

export function ContactBlock({ contacts }: { contacts: ContactData }) {
  return (
    <div className="surface-card grid gap-8 p-6 md:p-8 lg:grid-cols-[1fr_320px]">
      <div>
        <h2 className="text-balance max-w-3xl text-display-2 font-semibold text-ink">
          {contacts.title}
        </h2>
        <div className="mt-8 grid gap-4 text-base text-muted md:grid-cols-3">
          <div className="rounded-3xl border border-line p-4">
            <Phone className="mb-3 h-5 w-5 text-accent" />
            <p className="text-sm font-semibold text-ink">Телефон</p>
            <p className="mt-1">{contacts.phone}</p>
          </div>
          <div className="rounded-3xl border border-line p-4">
            <Mail className="mb-3 h-5 w-5 text-accent" />
            <p className="text-sm font-semibold text-ink">Email</p>
            <p className="mt-1 whitespace-nowrap text-[15px] md:text-sm">
              {contacts.email}
            </p>
          </div>
          <div className="rounded-3xl border border-line p-4">
            <MessageCircle className="mb-3 h-5 w-5 text-accent" />
            <p className="text-sm font-semibold text-ink">Telegram</p>
            <p className="mt-1">{contacts.telegram}</p>
          </div>
        </div>
      </div>
      <div className="flex flex-col justify-center gap-4">
        <Button href={contacts.telegramHref} fullWidth>
          Написать в Telegram
        </Button>
        <Button href={contacts.emailHref} variant="secondary" fullWidth>
          Написать на email
        </Button>
      </div>
    </div>
  );
}
