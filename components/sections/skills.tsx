"use client"

import { useTranslations } from 'next-intl'
import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { Code2, Server, Layout, Database, Cloud, Wrench } from "lucide-react"
import Image from "next/image"

type Skill = {
    name: string
    icon: string
    colorClass?: string
}

type SkillCategory = {
    key: string
    icon: React.ElementType
    skills: Skill[]
}

const skillCategories: SkillCategory[] = [
    {
        key: "backend",
        icon: Server,
        skills: [
            { name: "PHP 8", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-plain.svg" },
            { name: "Symfony", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/symfony/symfony-original.svg" },
            { name: "Laravel", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/laravel/laravel-original.svg" },
            { name: "API REST", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/fastapi/fastapi-original.svg" },
        ]
    },
    {
        key: "frontend",
        icon: Layout,
        skills: [
            { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
            { name: "Next.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" },
            { name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
            { name: "TailwindCSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" },
        ]
    },
    {
        key: "languages",
        icon: Code2,
        skills: [
            { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
            { name: "HTML5", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
            { name: "CSS3", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
            { name: "SASS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sass/sass-original.svg" },
        ]
    },
    {
        key: "databases",
        icon: Database,
        skills: [
            { name: "PostgreSQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" },
            { name: "MySQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
            { name: "Redis", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg" },
        ]
    },
    {
        key: "devops",
        icon: Cloud,
        skills: [
            { name: "Docker", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" },
            { name: "Kubernetes", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg" },
            { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
            { name: "GitLab CI", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/gitlab/gitlab-original.svg" },
        ]
    },
    {
        key: "cmsTools",
        icon: Wrench,
        skills: [
            { name: "WordPress", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/wordpress/wordpress-plain.svg" },
            { name: "Shopify", icon: "https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/shopify.svg", colorClass: "shopify-green" },
            { name: "Jira", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jira/jira-original.svg" },
            { name: "Figma", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" },
        ]
    },
]

export function Skills() {
    const t = useTranslations('skills')
    const { elementRef, isVisible } = useScrollAnimation()

    return (
        <section id="skills" className="py-12 md:py-24 lg:py-32 container" ref={elementRef}>
            <div className="mx-auto max-w-6xl">
                {/* En-tête */}
                <div className="mb-16 text-center">
                    <h2 className={`text-3xl font-bold leading-[1.1] sm:text-4xl md:text-5xl scroll-animate ${isVisible ? 'scroll-animate-visible' : ''}`}>
                        {t('title')}
                    </h2>
                    <p className={`mt-4 text-lg text-foreground dark:text-muted-foreground scroll-animate ${isVisible ? 'scroll-animate-visible' : ''}`} style={{ transitionDelay: '0.1s' }}>
                        {t('subtitle')}
                    </p>
                </div>

                {/* Grille de compétences */}
                <div className="gap-6 grid md:grid-cols-2 lg:grid-cols-3">
                    {skillCategories.map((category, categoryIndex) => {
                        const IconComponent = category.icon
                        return (
                            <div
                                key={category.key}
                                className={`group relative rounded-xl bg-card p-6 card-raised scroll-animate-scale ${isVisible ? 'scroll-animate-scale-visible' : ''}`}
                                style={{ transitionDelay: `${0.1 + categoryIndex * 0.1}s` }}
                            >
                                {/* En-tête de catégorie */}
                                <div className="flex items-center gap-2.5 mb-5">
                                    <IconComponent className="w-5 h-5 shrink-0 text-primary" strokeWidth={1.75} aria-hidden />
                                    <h3 className="font-semibold text-lg">{t(category.key)}</h3>
                                </div>

                                {/* Grille de skills */}
                                <div className="gap-3 grid grid-cols-2">
                                    {category.skills.map((skill) => (
                                        <div
                                            key={skill.name}
                                            className="flex items-center gap-3 bg-muted/50 p-3 rounded-lg"
                                        >
                                            <div className="relative w-8 h-8 shrink-0">
                                                <Image
                                                    src={skill.icon}
                                                    alt={skill.name}
                                                    fill
                                                    className={`object-contain ${skill.colorClass || ''}`}
                                                />
                                            </div>
                                            <span className="font-medium text-sm truncate">{skill.name}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
