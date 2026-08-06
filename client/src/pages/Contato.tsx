import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Linkedin, Github } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay: i * 0.1,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "joaoigorsantos@yahoo.com",
    href: "mailto:joaoigorsantos@yahoo.com",
  },
  {
    icon: Phone,
    label: "Telefone",
    value: "(79) 99948-9205",
    href: "tel:+5579999489205",
  },
  {
    icon: MapPin,
    label: "Localização",
    value: "Brasil",
    href: "#",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/joaoigor",
    href: "https://linkedin.com/in/joaoigor",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "github.com/joaoigor",
    href: "https://github.com/joaoigor",
  },
];

export default function Contato() {
  return (
    <div className="py-20 md:py-32">
      <div className="container max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left */}
          <motion.div
            className="lg:col-span-5 space-y-8"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0}
          >
            <p className="font-body text-sm uppercase tracking-[0.2em] text-terracotta font-medium">
              Contato
            </p>
            <h1 className="font-display font-bold text-4xl md:text-6xl lg:text-7xl leading-[0.95] tracking-tight text-foreground">
              Vamos
              <br />
              conversar
            </h1>
            <p className="font-body text-lg text-muted-foreground leading-relaxed max-w-md">
              Estou sempre aberto a novas oportunidades e projetos. Entre em
              contato e vamos criar algo incrível juntos.
            </p>
          </motion.div>

          {/* Right: Contact links */}
          <motion.div
            className="lg:col-span-7 space-y-0"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={1}
          >
            <div className="divide-y divide-border/50">
              {contactInfo.map((item, idx) => (
                <a
                  key={idx}
                  href={item.href}
                  className="flex items-center gap-5 py-6 group hover:pl-2 transition-all duration-300"
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                >
                  <div className="w-12 h-12 rounded-full bg-foreground/5 flex items-center justify-center group-hover:bg-terracotta/10 transition-colors duration-300 shrink-0">
                    <item.icon size={20} className="text-muted-foreground group-hover:text-terracotta transition-colors" />
                  </div>
                  <div>
                    <p className="font-body text-sm text-muted-foreground">
                      {item.label}
                    </p>
                    <p className="font-display font-medium text-lg text-foreground group-hover:text-terracotta transition-colors">
                      {item.value}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
