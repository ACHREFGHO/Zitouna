"use client";

import { useActionState } from "react";
import { subscribe, type SubscribeState } from "@/app/actions";
import { Button } from "@/components/button";
import { useLanguage } from "@/components/language-provider";
import { Reveal } from "@/components/reveal";

const initial: SubscribeState = { status: "idle" };

export function Newsletter() {
  const { t } = useLanguage();
  const [state, action, pending] = useActionState(subscribe, initial);

  // Success and errors are confirmed right under the field, where the visitor is looking, and read once
  // by screen readers (aria-live). No toast as well: it said the same thing twice, and was announced twice.
  const message = state.status === "error" ? t.newsletter.invalid : state.status === "success" ? t.newsletter.success : "";

  return (
    <section id="newsletter" className="shell pb-16 lg:pb-32">
      <Reveal className="flex flex-col gap-8 rounded-md bg-cream-200 p-8 sm:p-12 lg:flex-row lg:items-center lg:justify-between lg:p-16">
        <div className="flex flex-col gap-4">
          <h2 className="type-display-lg">{t.newsletter.title}</h2>
          <p className="type-body text-muted">{t.newsletter.text}</p>
        </div>

        <form action={action} noValidate className="flex w-full flex-col gap-2 lg:max-w-[440px]">
          <label htmlFor="email" className="type-label">
            {t.newsletter.email}
          </label>
          <div className="flex flex-col gap-2 sm:flex-row">
            <input
              id="email"
              name="email"
              type="email"
              dir="ltr"
              autoComplete="email"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              enterKeyHint="send"
              placeholder={t.newsletter.placeholder}
              required
              aria-invalid={state.status === "error"}
              aria-describedby="email-message"
              className="h-12 min-w-0 flex-1 rounded-sm border-[1.5px] border-muted bg-cream-50 px-4 type-body text-ink placeholder:text-muted/80 aria-invalid:border-clay-600 rtl:text-right"
            />
            <Button type="submit" variant="dark" disabled={pending} className="h-12">
              {pending ? t.newsletter.subscribing : t.newsletter.subscribe}
            </Button>
          </div>
          <p
            id="email-message"
            aria-live="polite"
            className={state.status === "error" ? "type-caption text-clay-600" : "type-caption text-olive-700"}
          >
            {message}
          </p>
        </form>
      </Reveal>
    </section>
  );
}
