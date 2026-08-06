import { VerMais } from "@/components/VerMais";
import { motion } from "framer-motion";

/*
 * Habilidades — Editorial Minimalista
 * Linguagens reais do João Igor: TypeScript, JavaScript, HTML, CSS,
 * React, Banco de Dados (PostgreSQL, MySQL), e outras
 */

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay: i * 0.1,
      ease: "easeOut" as const,
    },
  }),
};

const skills = [
  {
    title: "Frontend",
    items: ["React", "TypeScript", "HTML5", "CSS3", "Tailwind CSS", "Next.js"],
  },
  {
    title: "Linguagens",
    items: ["JavaScript", "TypeScript", "Python", "Java", "Kotlin"],
  },
  {
    title: "Banco de Dados",
    items: ["PostgreSQL", "MySQL", "MongoDB", "Firebase"],
  },
  {
    title: "Ferramentas",
    items: ["Git", "GitHub", "VS Code", "Figma", "Node.js"],
  },
  {
    title: "Backend",
    items: ["Express", "REST APIs", "Spring Boot"],
  },
  {
    title: "Outros",
    items: ["Responsivo", "Acessibilidade", "SEO", "Clean Code"],
  },
];

export default function Habilidades() {
  return (
    <div className="py-20 md:py-32">
      <div className="container max-w-7xl mx-auto">
        <div className="space-y-16">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div className="space-y-4">
              <p className="font-body text-sm uppercase tracking-[0.2em] text-terracotta font-medium">
                Habilidades
              </p>
              <h1 className="font-display font-bold text-4xl md:text-6xl lg:text-7xl leading-[0.95] tracking-tight text-foreground">
                O que eu
                <br />
                domino
              </h1>
            </div>
            <VerMais href="/contato" label="Entrar em Contato" />
          </div>

          {/* Skills — editorial grid with dividers */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border-t border-border/50">
            {skills.map((skill, idx) => (
              <motion.div
                key={idx}
                variants={fadeUp}
                custom={idx}
                initial="hidden"
                animate="visible"
                className="py-10 md:py-12 px-0 border-b border-border/50 md:border-r md:even:border-r-0 md:even:border-l md:odd:pr-8 md:even:pl-8 group"
              >
                <h3 className="font-display font-semibold text-xl md:text-2xl text-foreground mb-5 group-hover:text-terracotta transition-colors duration-300">
                  {skill.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {skill.items.map((item, i) => (
                    <span
                      key={i}
                      className="px-3 py-1.5 text-sm font-body text-muted-foreground bg-foreground/5 border border-border/30 rounded-full"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
