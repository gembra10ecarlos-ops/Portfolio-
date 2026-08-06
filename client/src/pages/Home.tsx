import { VerMais } from "@/components/VerMais";
import { motion } from "framer-motion";

/*
 * Página Inicial — Editorial Minimalista
 * Nome centralizado, foto ao lado, botão "Ver Mais"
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

export default function Home() {
  return (
    <div className="min-h-[calc(100vh-5rem)] flex items-center">
      <div className="container max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
          {/* Left: Name & CTA — centralizado */}
          <motion.div
            className="lg:col-span-7 space-y-6 lg:text-center flex flex-col items-center lg:items-center"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0}
          >
            <p className="font-body text-sm uppercase tracking-[0.2em] text-terracotta font-medium">
              Portfólio
            </p>

            <h1 className="font-display font-bold text-[clamp(3rem,8vw,7rem)] leading-[0.9] tracking-tight text-foreground text-center whitespace-nowrap">
              João Igor
            </h1>

            <p className="font-body text-lg md:text-xl text-muted-foreground max-w-md leading-relaxed text-center">
              Tecnologia, criatividade e resultados. Transformando ideias em
              experiências que funcionam.
            </p>

            <div className="flex items-center gap-8 pt-4">
              <VerMais href="/sobre" label="Ver Mais" />
              <VerMais href="/projetos" label="Projetos" />
            </div>
          </motion.div>

          {/* Right: Photo */}
          <motion.div
            className="lg:col-span-5 flex justify-center lg:justify-center"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={2}
          >
            <div className="relative">
              {/* Terracota decorative frame */}
              <div className="absolute -top-3 -right-3 w-48 h-48 border-2 border-terracotta/30 rounded-2xl" />
              <div className="absolute -bottom-3 -left-3 w-32 h-32 border-2 border-terracotta/20 rounded-2xl" />
              <img
                src="/foto-joao-igor.jpeg"
                alt="João Igor"
                className="relative w-64 h-80 md:w-80 md:h-[28rem] object-cover rounded-2xl shadow-xl"
                style={{ filter: "grayscale(60%) contrast(1.05)" }}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
