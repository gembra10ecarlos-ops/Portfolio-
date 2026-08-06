import { Link } from "wouter";
import { ArrowRight } from "lucide-react";

/*
 * Botão "Ver Mais" com seta animada
 * Estilo: Editorial Minimalista
 */

export function VerMais({
  href,
  label = "Ver Mais",
  className = "",
}: {
  href: string;
  label?: string;
  className?: string;
}) {
  return (
    <Link href={href} className={`btn-ver-mais ${className}`}>
      {label}
      <ArrowRight size={20} className="arrow-icon" />
    </Link>
  );
}
