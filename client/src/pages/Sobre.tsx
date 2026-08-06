import { VerMais } from "@/components/VerMais";
import { motion } from "framer-motion";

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

export default function Sobre() {
  return (
    <div className="py-20 md:py-32">
      <div className="container max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left content */}
          <motion.div
            className="lg:col-span-7 space-y-8"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0}
          >
            <p className="font-body text-sm uppercase tracking-[0.2em] text-terracotta font-medium">
              Sobre Mim
            </p>

            <h1 className="font-display font-bold text-4xl md:text-6xl lg:text-7xl leading-[0.95] tracking-tight text-foreground">
              Desenvolvedor
              <br />
              Full Stack
            </h1>

            <div className="space-y-5">
              <p className="font-body text-lg text-muted-foreground leading-relaxed">
                Sou o João Igor, formado em <strong className="text-foreground font-medium">Banco de Dados</strong> e especializado em{" "}
                <strong className="text-foreground font-medium">Desenvolvimento Frontend</strong>. 
                Combino conhecimento em dados com a criação de interfaces modernas e funcionais.
              </p>
              <p className="font-body text-lg text-muted-foreground leading-relaxed">
                Trabalhei em projetos reais como o <strong className="text-foreground font-medium">C-Turismo</strong> e o{" "}
                <strong className="text-foreground font-medium">Aprendiz SENAC</strong>, 
                desenvolvendo aplicações com TypeScript e tecnologias web. Também participo de projetos 
                colaborativos, sempre buscando entregar soluções que fazem a diferença.
              </p>
              <p className="font-body text-lg text-muted-foreground leading-relaxed">
                Minha paixão é transformar dados em experiências visuais que funcionam — 
                desde a estrutura do banco até a interface que o usuário vê.
              </p>
            </div>

            {/* Formação */}
            <div className="border-t border-border/50 pt-8 mt-8">
              <h3 className="font-display font-semibold text-xl text-foreground mb-4">
                Formação
              </h3>
              <div className="space-y-4">
                <div className="flex gap-4 items-start">
                  <span className="w-2 h-2 rounded-full bg-terracotta mt-2 shrink-0" />
                  <div>
                    <h4 className="font-body font-semibold text-foreground">
                      Banco de Dados
                    </h4>
                    <p className="font-body text-sm text-muted-foreground">
                      Formação técnica em modelagem, otimização e gerenciamento de dados
                    </p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <span className="w-2 h-2 rounded-full bg-terracotta mt-2 shrink-0" />
                  <div>
                    <h4 className="font-body font-semibold text-foreground">
                      Desenvolvimento Frontend
                    </h4>
                    <p className="font-body text-sm text-muted-foreground">
                      Especialização em criação de interfaces web com React, TypeScript e CSS
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Cursos */}
            <div className="border-t border-border/50 pt-8">
              <h3 className="font-display font-semibold text-xl text-foreground mb-4">
                Cursos
              </h3>
              <div className="space-y-4">
                <div className="flex gap-4 items-start">
                  <span className="w-2 h-2 rounded-full bg-terracotta mt-2 shrink-0" />
                  <div>
                    <h4 className="font-body font-semibold text-foreground">
                      Word e Excel Básico
                    </h4>
                    <p className="font-body text-sm text-muted-foreground">
                      Domínio em ferramentas de produtividade e planilhas eletrônicas
                    </p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <span className="w-2 h-2 rounded-full bg-terracotta mt-2 shrink-0" />
                  <div>
                    <h4 className="font-body font-semibold text-foreground">
                      Rede de Computadores
                    </h4>
                    <p className="font-body text-sm text-muted-foreground">
                      Conhecimento em infraestrutura, protocolos e configuração de redes
                    </p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <span className="w-2 h-2 rounded-full bg-terracotta mt-2 shrink-0" />
                  <div>
                    <h4 className="font-body font-semibold text-foreground">
                      Assistente Administrativo
                    </h4>
                    <p className="font-body text-sm text-muted-foreground">
                      Gestão de processos, rotinas administrativas e organização empresarial
                    </p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <span className="w-2 h-2 rounded-full bg-terracotta mt-2 shrink-0" />
                  <div>
                    <h4 className="font-body font-semibold text-foreground">
                      Análise e Desenvolvimento de Sistemas
                    </h4>
                    <p className="font-body text-sm text-muted-foreground">
                      Formação superior em desenvolvimento de software e sistemas
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <VerMais href="/projetos" label="Ver Projetos" />
            </div>
          </motion.div>

          {/* Right: highlights */}
          <motion.div
            className="lg:col-span-5 space-y-8"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={2}
          >
            <div className="space-y-6">
              {[
                {
                  title: "Dados + Frontend",
                  desc: "Formação em Banco de Dados combinada com domínio em desenvolvimento de interfaces modernas.",
                },
                {
                  title: "Projetos Reais",
                  desc: "Experiência em projetos como C-Turismo e Aprendiz SENAC, trabalhando com TypeScript e tecnologias web.",
                },
                {
                  title: "Colaboração",
                  desc: "Ativo em projetos colaborativos no GitHub, sempre aberto a novas oportunidades e desafios.",
                },
              ].map((item, idx) => (
                <div key={idx} className="flex gap-4 items-start">
                  <span className="w-2 h-2 rounded-full bg-terracotta mt-2 shrink-0" />
                  <div>
                    <h3 className="font-display font-semibold text-xl text-foreground mb-1">
                      {item.title}
                    </h3>
                    <p className="font-body text-base text-muted-foreground">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Divider line */}
            <div className="border-t border-border/50 pt-8">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className="font-display font-bold text-3xl text-terracotta">
                    +3
                  </p>
                  <p className="font-body text-sm text-muted-foreground mt-1">
                    Projetos
                  </p>
                </div>
                <div>
                  <p className="font-display font-bold text-3xl text-terracotta">
                    +5
                  </p>
                  <p className="font-body text-sm text-muted-foreground mt-1">
                    Tecnologias
                  </p>
                </div>
                <div>
                  <p className="font-display font-bold text-3xl text-terracotta">
                    2x
                  </p>
                  <p className="font-body text-sm text-muted-foreground mt-1">
                    Formação
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
