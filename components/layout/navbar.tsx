"use client";

import { useState, useEffect, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import NextLink from "next/link";
import { usePathname as useRawPathname } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { GoogleG } from "@/components/google-rating";
import { googleProfileUrl, googleRating } from "@/lib/google-reviews";
import { ModeToggle } from "@/components/mode-toggle";
import { LanguageToggle } from "@/components/language-toggle";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Menu,
  X,
  User,
  FolderGit2,
  Mail,
  HandCoins,
  Search,
  BookOpen,
  Star,
} from "lucide-react";
import { useActiveSection } from "@/hooks/use-active-section";
import { cn } from "@/lib/utils";

const emptySubscribe = () => () => {};

type MobileMenuProps = React.ComponentProps<"div"> & {
  open: boolean;
};

function MobileMenu({ open, children, className, ...props }: MobileMenuProps) {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  if (!open || !mounted) {
    return null;
  }

  return createPortal(
    <div
      className={cn(
        "bg-background/95 backdrop-blur-lg supports-[backdrop-filter]:bg-background/50",
        "fixed top-16 right-0 bottom-0 left-0 z-40 flex flex-col overflow-hidden border-t md:hidden",
      )}
      id="mobile-menu"
    >
      <div
        className={cn(
          "data-[slot=open]:animate-in data-[slot=open]:fade-in-0 data-[slot=open]:zoom-in-95 ease-out",
          "size-full p-4",
          className,
        )}
        data-slot={open ? "open" : "closed"}
        {...props}
      >
        {children}
      </div>
    </div>,
    document.body,
  );
}

export function Navbar() {
  const t = useTranslations("nav");
  const tHero = useTranslations("hero");
  const locale = useLocale();
  const activeSection = useActiveSection();
  const pathname = usePathname();
  const rawPathname = useRawPathname();
  const [isOpen, setIsOpen] = useState(false);

  const isHome = pathname === "/"
  const sectionPrefix = isHome ? "" : "/"
  const isBlog = rawPathname?.startsWith("/blog") ?? false
  const rating = googleRating.value.toLocaleString(locale === "en" ? "en-US" : "fr-FR", {
    minimumFractionDigits: 1,
  })

  const navItems = [
    { name: t("services"), href: `${sectionPrefix}#services`, icon: HandCoins, isSection: true, external: false },
    { name: t("seo"), href: `${sectionPrefix}#seo`, icon: Search, isSection: true, external: false },
    { name: t("blog"), href: "/blog", icon: BookOpen, isSection: false, external: true },
    { name: t("projects"), href: "/realisations", icon: FolderGit2, isSection: false, external: false },
    { name: t("about"), href: `${sectionPrefix}#about`, icon: User, isSection: true, external: false },
    { name: t("contact"), href: `${sectionPrefix}#contact`, icon: Mail, isSection: true, external: false },
  ];

  const isActive = (href: string, isSection: boolean) => {
    if (!isHome) {
      return !isSection && (pathname?.startsWith(href) || rawPathname?.startsWith(href))
    }
    if (!isSection) return false
    return `#${activeSection}` === href.replace("/", "")
  };

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  // Lock body scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <nav className="container flex h-16 items-center justify-between gap-4">
        {/* Logo / Home link — desktop only (mobile shows burger in this slot) */}
        <Link
          href="/"
          className="hidden md:flex items-center gap-2 font-bold tracking-tight hover:text-primary transition-colors shrink-0"
          aria-label="Retour à l'accueil"
        >
          <Image
            src="/icon.png"
            alt=""
            width={32}
            height={32}
            className="rounded-lg"
            priority
          />
          <span>Xavier Adda</span>
        </Link>

        {/* Mobile Menu Button (left slot on mobile) */}
        <Button
          aria-controls="mobile-menu"
          aria-expanded={isOpen}
          aria-label="Toggle menu"
          className="md:hidden"
          onClick={() => setIsOpen(!isOpen)}
          size="icon"
          variant="outline"
        >
          {isOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </Button>

        {/* Desktop Navigation */}
        <div className="hidden md:flex flex-1 justify-center">
          <div className="flex items-center space-x-4 lg:space-x-6 text-sm font-medium">
            {navItems.map((item) => {
              const className = `transition-all duration-200 hover:text-primary hover:scale-105 relative pb-1 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:bg-primary after:transition-all ${
                isActive(item.href, item.isSection)
                  ? "text-primary after:w-full"
                  : "text-foreground/60 after:w-0 hover:after:w-full"
              }`
              return item.external ? (
                <NextLink key={item.href} href={item.href} className={className}>
                  {item.name}
                </NextLink>
              ) : (
                <Link key={item.href} href={item.href} className={className}>
                  {item.name}
                </Link>
              )
            })}
          </div>
        </div>

        {/* Right side: note Google + CTA + Toggles */}
        <div className="flex items-center gap-2">
          <a
            href={googleProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t("googleRating", { rating, count: googleRating.count })}
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border bg-card/60 px-2.5 text-sm font-semibold transition-colors hover:border-primary/50"
          >
            <GoogleG className="size-4" />
            <span className="tabular-nums">{rating}</span>
            <Star className="size-3.5 fill-amber-400 text-amber-400" aria-hidden />
            <span className="hidden lg:inline font-normal text-muted-foreground tabular-nums">
              ({googleRating.count})
            </span>
          </a>

          {/* CTA Desktop */}
          <Link
            href={`${sectionPrefix}#contact`}
            className="hidden lg:inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-500/10 border border-green-500/20 text-sm font-medium text-green-600 dark:text-green-400 hover:bg-green-500/20 transition-colors"
          >
            <span className="inline-grid *:[grid-area:1/1]">
              <span className="status status-success animate-ping"></span>
              <span className="status status-success"></span>
            </span>
            {tHero("available")}
          </Link>

          <div className="flex items-center gap-1">
            <LanguageToggle />
            <ModeToggle />
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <MobileMenu className="flex flex-col justify-between" open={isOpen}>
        <div className="grid gap-y-2">
          {!isHome && (
            <Link
              href="/"
              onClick={handleLinkClick}
              className={cn(
                buttonVariants({ variant: "ghost" }),
                "justify-start h-12 text-base border border-primary/30 bg-primary/5 text-primary font-semibold",
              )}
            >
              Accueil
            </Link>
          )}
          {navItems.map((item) => {
            const Icon = item.icon;
            const className = cn(
              buttonVariants({ variant: "ghost" }),
              "justify-start gap-3 h-12 text-base",
              isActive(item.href, item.isSection)
                ? "bg-primary/10 text-primary font-semibold"
                : "text-foreground/70",
            )
            return item.external ? (
              <NextLink key={item.href} href={item.href} onClick={handleLinkClick} className={className}>
                <Icon className="size-5" />
                {item.name}
              </NextLink>
            ) : (
              <Link key={item.href} href={item.href} onClick={handleLinkClick} className={className}>
                <Icon className="size-5" />
                {item.name}
              </Link>
            );
          })}
        </div>

        {/* CTA Mobile */}
        <div className="mt-auto pt-4">
          <Link
            href={`${sectionPrefix}#contact`}
            onClick={handleLinkClick}
            className="flex w-full items-center justify-center gap-2 px-4 py-3 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors"
          >
            <span className="inline-grid *:[grid-area:1/1]">
              <span className="status status-success animate-ping"></span>
              <span className="status status-success"></span>
            </span>
            {tHero("available")}
          </Link>
        </div>
      </MobileMenu>
    </header>
  );
}
