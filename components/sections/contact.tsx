"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import dynamic from "next/dynamic";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Code2,
  Globe,
  Hammer,
  LayoutDashboard,
  MessageCircle,
  RefreshCw,
  ShoppingBag,
  UtensilsCrossed,
  type LucideIcon,
  Mail,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Calendar,
  MessageSquare,
  MapPin,
  Linkedin,
} from "lucide-react";
import { SiGithub } from "@icons-pack/react-simple-icons";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { flow, LONGEST, recap, summary, type Answers } from "@/lib/prequote";

const PROJECT_ICON: Record<string, LucideIcon> = {
  artisan: Hammer,
  restaurant: UtensilsCrossed,
  vitrine: Globe,
  boutique: ShoppingBag,
  refonte: RefreshCw,
  application: LayoutDashboard,
  mission: Code2,
  autre: MessageCircle,
};

// Lazy load booking widget - only loads when user switches to booking tab
const BookingWidget = dynamic(
  () => import("@/components/booking-calendar/booking-widget").then(mod => ({ default: mod.BookingWidget })),
  {
    loading: () => (
      <div className="rounded-2xl border bg-card p-6">
        <div className="h-[500px] animate-pulse bg-muted rounded-lg" />
      </div>
    ),
    ssr: false,
  }
);

const EMPTY = { name: "", email: "", phone: "", message: "" };

/** `prices` : prix de départ par type de projet, lus sur les pages de service. */
export function Contact({ prices }: { prices: Record<string, string> }) {
  const t = useTranslations("contact");
  const locale = useLocale();
  const lang = locale === "en" ? "en" : "fr";
  const { elementRef, isVisible } = useScrollAnimation();
  const [formState, setFormState] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [formData, setFormData] = useState(EMPTY);
  // Pré-devis : une question par écran, la suite dépend des réponses
  // (arbre dans lib/prequote.ts), les coordonnées en dernier.
  const [answers, setAnswers] = useState<Answers>({});
  const [step, setStep] = useState(0);
  const questions = flow(answers);
  const question = questions[step];
  const total = answers.project ? questions.length + 1 : LONGEST;
  const percent = Math.round((step / total) * 100);
  const lines = recap(answers, lang);
  const price = prices[String(answers.project)];
  const answer = question ? answers[question.id] : undefined;
  const picked = Array.isArray(answer) ? answer : [];

  // Cal.com Event Type ID - à configurer dans .env.local
  const eventTypeId = process.env.NEXT_PUBLIC_CALCOM_EVENT_TYPE_ID || "";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Tant qu'il reste une question, « Continuer » valide le champ et avance.
    if (question) {
      setStep(step + 1);
      return;
    }
    setFormState("loading");
    const mail = summary(answers);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // Les réponses deviennent le sujet et le corps du message :
        // l'API garde ses quatre champs (name, email, subject, message).
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: mail[0].replace("Projet", "Pré-devis"),
          message: [
            ...mail,
            ...(price ? [`Tarif affiché : ${price}`] : []),
            ...(formData.phone ? [`Téléphone : ${formData.phone}`] : []),
            "",
            formData.message,
          ]
            .join("\n")
            .trim(),
          locale,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to send message");
      }

      setFormState("success");
      setFormData(EMPTY);
      setAnswers({});
      setStep(0);

      // Reset après 5 secondes
      setTimeout(() => setFormState("idle"), 5000);
    } catch {
      setFormState("error");
      setTimeout(() => setFormState("idle"), 5000);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden py-12 md:py-24 lg:py-32 container"
      ref={elementRef as React.RefObject<HTMLElement>}
    >
      {/* Halo radial : attire l'oeil vers l'appel a l'action (spotlight) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-8 z-0 h-[380px] w-[640px] max-w-[90%] -translate-x-1/2 rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, rgb(var(--primary) / 0.14), transparent 70%)" }}
      />
      <div className="relative z-10 mx-auto max-w-4xl">
        {/* En-tête */}
        <div className="mb-12 text-center">
          <h2
            className={`text-3xl font-bold leading-[1.1] sm:text-4xl md:text-5xl scroll-animate ${isVisible ? "scroll-animate-visible" : ""}`}
          >
            {t("title")}
          </h2>
          <p
            className={`mt-4 text-lg text-muted-foreground scroll-animate ${isVisible ? "scroll-animate-visible" : ""}`}
            style={{ transitionDelay: "0.1s" }}
          >
            {t("subtitle")}
          </p>
        </div>

        {/* Informations de contact */}
        <div
          className={`mb-8 scroll-animate ${isVisible ? "scroll-animate-visible" : ""}`}
          style={{ transitionDelay: "0.2s" }}
        >
          <div className="flex sm:flex-row flex-col justify-center items-center gap-4">
            <div className="flex items-center gap-3 bg-card/60 backdrop-blur-md px-4 py-3 border rounded-xl">
              <div className="flex justify-center items-center bg-primary/10 rounded-full w-10 h-10">
                <Mail className="w-4 h-4 text-primary" />
              </div>
              <a
                href="mailto:xavier.adda@gmail.com"
                className="font-medium text-foreground hover:text-primary transition-colors"
              >
                xavier.adda@gmail.com
              </a>
            </div>

            <div className="flex items-center gap-3 bg-card/60 backdrop-blur-md px-4 py-3 border rounded-xl">
              <div className="flex justify-center items-center bg-primary/10 rounded-full w-10 h-10">
                <MapPin className="w-4 h-4 text-primary" />
              </div>
              <span className="font-medium text-foreground">
                {t("locationValue")}
              </span>
            </div>

            <div className="flex gap-2">
              <Button
                variant="outline"
                size="icon"
                asChild
                className="hover:scale-110 transition-all"
              >
                <Link
                  href="https://github.com/kingluffyxx"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <SiGithub className="w-5 h-5" />
                  <span className="sr-only">{t("github")}</span>
                </Link>
              </Button>
              <Button
                variant="outline"
                size="icon"
                asChild
                className="hover:scale-110 transition-all"
              >
                <Link
                  href="https://www.linkedin.com/in/xavier-adda/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Linkedin className="w-5 h-5" style={{ color: "#0077b5" }} />
                  <span className="sr-only">{t("linkedin")}</span>
                </Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Tabs : Message / Réserver un appel */}
        <div
          className={`scroll-animate ${isVisible ? "scroll-animate-visible" : ""}`}
          style={{ transitionDelay: "0.3s" }}
        >
          <Tabs defaultValue="message" className="w-full">
            <TabsList className="grid grid-cols-2 mb-6 w-full">
              <TabsTrigger value="message" className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4" />
                {t("tabMessage")}
              </TabsTrigger>
              <TabsTrigger value="booking" className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                {t("tabBooking")}
              </TabsTrigger>
            </TabsList>

            {/* Tab Message */}
            <TabsContent value="message">
              {/* minmax(0,1fr) : sans lui, à 360 px, la rangée de boutons élargit la colonne hors de la carte. */}
              <div className="gap-8 grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,1fr)_280px] bg-card p-6 md:p-8 border rounded-2xl">
                <form onSubmit={handleSubmit} className="flex flex-col gap-7">
                  {/* Un pourcentage, pas « étape 3 sur 8 » : le nombre d'étapes change selon les réponses. */}
                  <div className="flex items-center gap-3">
                    <div
                      role="progressbar"
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={percent}
                      className="flex-1 bg-muted rounded-full h-2"
                    >
                      <div
                        className="bg-primary shadow-[0_0_14px_rgb(var(--primary)/0.7)] rounded-full h-full transition-all duration-500 ease-out"
                        style={{ width: `${Math.max(percent, 3)}%` }}
                      />
                    </div>
                    <p className="w-11 font-mono text-muted-foreground text-xs text-right tabular-nums">
                      {percent}&nbsp;%
                    </p>
                  </div>

                  {question ? (
                    <fieldset
                      key={question.id}
                      className="slide-in-from-right-6 flex-1 space-y-5 min-h-[230px] animate-in duration-300 fade-in"
                    >
                      <legend className="font-bold text-2xl md:text-3xl leading-tight [font-family:var(--font-display)]">
                        {question.title[lang]}
                      </legend>
                      {question.kind === "multi" && (
                        <p className="text-muted-foreground text-sm">
                          {t("formMulti")}
                        </p>
                      )}
                      {question.options && (
                        <div className="gap-3 grid sm:grid-cols-2">
                          {question.options.map((option, index) => {
                            const on =
                              answer === option.v || picked.includes(option.v);
                            const Icon =
                              question.id === "project"
                                ? PROJECT_ICON[option.v]
                                : undefined;
                            return (
                              <button
                                key={option.v}
                                type="button"
                                aria-pressed={on}
                                onClick={() => {
                                  if (question.kind === "multi") {
                                    setAnswers({
                                      ...answers,
                                      [question.id]: on
                                        ? picked.filter((v) => v !== option.v)
                                        : [...picked, option.v],
                                    });
                                    return;
                                  }
                                  // Choix unique : un clic répond et passe à la suite.
                                  setAnswers({
                                    ...answers,
                                    [question.id]: option.v,
                                  });
                                  setStep(step + 1);
                                }}
                                style={{ animationDelay: `${index * 40}ms` }}
                                className="group slide-in-from-bottom-2 flex items-center gap-3 bg-background/40 hover:bg-primary/5 aria-pressed:bg-primary/10 px-4 py-3.5 border hover:border-primary/60 aria-pressed:border-primary rounded-xl text-left transition-all hover:-translate-y-0.5 animate-in duration-300 cursor-pointer fade-in fill-mode-backwards"
                              >
                                {Icon && (
                                  <span className="flex justify-center items-center bg-primary/10 group-aria-pressed:bg-primary rounded-lg w-9 h-9 text-primary group-aria-pressed:text-primary-foreground transition-colors shrink-0">
                                    <Icon className="w-4 h-4" />
                                  </span>
                                )}
                                <span className="flex-1 font-medium text-sm leading-snug">
                                  {option[lang]}
                                </span>
                                {on ? (
                                  <Check className="w-4 h-4 text-primary shrink-0" />
                                ) : question.kind === "multi" ? (
                                  <span className="border rounded w-4 h-4 shrink-0" />
                                ) : (
                                  <ArrowRight className="opacity-0 group-hover:opacity-100 w-4 h-4 text-primary transition-all -translate-x-1 group-hover:translate-x-0 shrink-0" />
                                )}
                              </button>
                            );
                          })}
                        </div>
                      )}
                      {question.kind === "text" && (
                        <Input
                          autoFocus
                          aria-label={question.title[lang]}
                          value={typeof answer === "string" ? answer : ""}
                          onChange={(e) =>
                            setAnswers({
                              ...answers,
                              [question.id]: e.target.value,
                            })
                          }
                          placeholder={question.placeholder?.[lang]}
                          required
                          maxLength={200}
                          className="h-12 text-base"
                        />
                      )}
                      {question.kind === "long" && (
                        <Textarea
                          autoFocus
                          aria-label={question.title[lang]}
                          value={typeof answer === "string" ? answer : ""}
                          onChange={(e) =>
                            setAnswers({
                              ...answers,
                              [question.id]: e.target.value,
                            })
                          }
                          placeholder={question.placeholder?.[lang]}
                          required
                          maxLength={1500}
                          className="min-h-[120px] resize-none"
                        />
                      )}
                    </fieldset>
                  ) : (
                    <div className="slide-in-from-right-6 flex-1 space-y-5 animate-in duration-300 fade-in">
                  <p className="font-bold text-2xl md:text-3xl leading-tight [font-family:var(--font-display)]">
                    {t("formContact")}
                  </p>
                  <div className="gap-5 grid sm:grid-cols-2">
                    <div className="space-y-2">
                      <label htmlFor="name" className="font-medium text-sm">
                        {t("formName")}
                      </label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder={t("formNamePlaceholder")}
                        required
                        disabled={formState === "loading"}
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="email" className="font-medium text-sm">
                        {t("formEmail")}
                      </label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder={t("formEmailPlaceholder")}
                        required
                        disabled={formState === "loading"}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="phone" className="font-medium text-sm">
                      {t("formPhone")}
                    </label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      maxLength={30}
                      disabled={formState === "loading"}
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="message" className="font-medium text-sm">
                      {t("formMessage")}
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder={t("formMessagePlaceholder")}
                      disabled={formState === "loading"}
                      maxLength={1500}
                      className="min-h-[90px] resize-none"
                    />
                  </div>
                    </div>
                  )}

                  {/* Message de succès/erreur */}
                  {formState === "success" && (
                    <div className="flex items-center gap-2 bg-green-50 dark:bg-green-950/50 p-3 rounded-lg text-green-600 dark:text-green-400 text-sm">
                      <CheckCircle2 className="w-4 h-4" />
                      {t("formSuccess")}
                    </div>
                  )}
                  {formState === "error" && (
                    <div className="flex items-center gap-2 bg-red-50 dark:bg-red-950/50 p-3 rounded-lg text-red-600 dark:text-red-400 text-sm">
                      <AlertCircle className="w-4 h-4" />
                      {t("formError")}
                    </div>
                  )}

                  <div className="flex gap-3">
                  {step > 0 && (
                    <Button
                      type="button"
                      variant="outline"
                      size="lg"
                      onClick={() => setStep(step - 1)}
                      disabled={formState === "loading"}
                    >
                      <ArrowLeft className="sm:mr-2 w-4 h-4" />
                      <span className="max-sm:sr-only">{t("formBack")}</span>
                    </Button>
                  )}
                  {question && question.kind !== "choice" && (
                    <Button
                      type="submit"
                      size="lg"
                      className="flex-1"
                      disabled={
                        question.kind === "multi" &&
                        !question.optional &&
                        picked.length === 0
                      }
                    >
                      {t("formNext")}
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  )}
                  {!question && (
                  <Button
                    type="submit"
                    size="lg"
                    className="flex-1 hover:shadow-lg hover:shadow-primary/25 hover:scale-[1.02] transition-all"
                    disabled={formState === "loading"}
                  >
                    {formState === "loading" ? (
                      <>
                        <Loader2 className="mr-2 w-4 h-4 animate-spin" />
                        {t("formSending")}
                      </>
                    ) : (
                      <>
                        <Send className="mr-2 w-4 h-4" />
                        {t("formSubmit")}
                      </>
                    )}
                  </Button>
                  )}
                  </div>
                </form>

                {/* Le pré-devis s'écrit ligne après ligne, comme un ticket, à mesure des réponses. */}
                <aside
                  aria-live="polite"
                  className="self-start bg-muted/60 px-5 pt-5 pb-7 font-mono text-xs lg:rotate-1 hover:rotate-0 transition-transform duration-300"
                  style={{
                    // Bas du ticket en dents de scie.
                    mask: "conic-gradient(from -45deg at bottom, #0000, #000 1deg 89deg, #0000 90deg) 50% / 14px 100%",
                  }}
                >
                  <p className="flex justify-between pb-3 border-b border-dashed border-foreground/20 font-semibold uppercase tracking-widest">
                    {t("formSlipTitle")}
                    <span className="text-muted-foreground">
                      {String(lines.length).padStart(2, "0")}
                    </span>
                  </p>
                  {lines.length === 0 ? (
                    <p className="py-4 text-muted-foreground leading-relaxed">
                      {t("formSlipEmpty")}
                    </p>
                  ) : (
                    <dl className="space-y-2.5 py-4">
                      {lines.map((line) => (
                        <div
                          key={line.label}
                          className="slide-in-from-top-1 animate-in duration-300 fade-in"
                        >
                          <dt className="text-[10px] text-muted-foreground uppercase tracking-wider">
                            {line.label}
                          </dt>
                          <dd className="line-clamp-2 leading-snug break-words">
                            {line.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  )}
                  {price && (
                    <div className="slide-in-from-top-1 pt-3 border-t border-dashed border-foreground/20 animate-in duration-300 fade-in">
                      <p className="text-[10px] text-muted-foreground uppercase tracking-wider">
                        {t("formSlipPrice")}
                      </p>
                      <p className="mt-1 font-bold text-primary text-lg">
                        {price}
                      </p>
                      <p className="mt-2 text-[10px] text-muted-foreground leading-relaxed">
                        {t("formSlipNote")}
                      </p>
                    </div>
                  )}
                </aside>
              </div>
            </TabsContent>

            {/* Tab Booking */}
            <TabsContent value="booking">
              {eventTypeId ? (
                <BookingWidget eventTypeId={eventTypeId} />
              ) : (
                <div className="bg-card p-8 border rounded-2xl text-center">
                  <Calendar className="mx-auto mb-4 w-12 h-12 text-muted-foreground/50" />
                  <p className="text-muted-foreground">
                    {t("bookingNotConfigured")}
                  </p>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </section>
  );
}
