import { VerMais } from "@/components/VerMais";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

/*
 * Projetos — Editorial Minimalista
 * Projetos reais do João Igor com links para o GitHub
 */

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay: i * 0.12,
      ease: "easeOut" as const,
    },
  }),
};

const projects = [
  {
    title: "C-Turismo",
    desc: "Plataforma de turismo desenvolvida com TypeScript, facilitando a busca e organização de viagens com interface moderna e funcional.",
    tags: ["TypeScript", "React", "Web"],
    year: "2024",
    github: "https://github.com/joaoigormatos/C-turismo",
  },
  {
    title: "Aprendiz SENAC",
    desc: "Projeto desenvolvido no programa Aprendiz SENAC, focado em desenvolvimento web com TypeScript e práticas profissionais de programação.",
    tags: ["TypeScript", "Frontend", "Design"],
    year: "2024",
    github: "https://github.com/joaoigormatos/aprendiz-senac",
  },
  {
    title: "Thi-isLove",
    desc: "Projeto colaborativo de aplicação web com foco em experiência do usuário, interatividade e design responsivo. Desenvolvido em parceria com colegas.",
    tags: ["JavaScript", "CSS", "Web"],
    year: "2025",
    github: "https://github.com/joaoigormatos",
  },
];

export default function Projetos() {
  return (
    <div className="py-20 md:py-32">
      <div className="container max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0}
        >
          <div className="space-y-4">
            <p className="font-body text-sm uppercase tracking-[0.2em] text-terracotta font-medium">
              Projetos
            </p>
            <h1 className="font-display font-bold text-4xl md:text-6xl lg:text-7xl leading-[0.95] tracking-tight text-foreground">
              Trabalhos
              <br />
              selecionados
            </h1>
          </div>
          <VerMais href="/habilidades" label="Ver Habilidades" />
        </motion.div>

        {/* Project list — editorial style with dividers */}
        <div className="divide-y divide-border/50">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              variants={fadeUp}
              custom={idx + 1}
              initial="hidden"
              animate="visible"
              className="group py-10 md:py-12 first:pt-0"
            >
              <div className="grid grid-cols-12 gap-4 items-start">
                {/* Year */}
                <div className="col-span-12 md:col-span-1">
                  <span className="font-body text-sm text-muted-foreground">
                    {project.year}
                  </span>
                </div>

                {/* Content */}
                <div className="col-span-12 md:col-span-8 space-y-3">
                  <h3 className="font-display font-semibold text-2xl md:text-3xl text-foreground group-hover:text-terracotta transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="font-body text-base text-muted-foreground leading-relaxed max-w-lg">
                    {project.desc}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 rounded-full text-xs font-medium bg-foreground/5 text-muted-foreground border border-border/30"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* GitHub Link */}
                <div className="col-span-12 md:col-span-3 flex md:justify-end">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full border border-border/50 flex items-center justify-center group-hover:border-terracotta group-hover:bg-terracotta/10 transition-all duration-300"
                  >
                    <ArrowUpRight size={18} className="text-muted-foreground group-hover:text-terracotta transition-colors" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center pt-12">
          <VerMais href="/contato" label="Entrar em Contato" />
        </div>
      </div>
    </div>
  );
}
