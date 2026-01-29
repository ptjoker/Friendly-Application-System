import { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface FeatureCardProps {
  title: string;
  description: string;
  icon: ReactNode;
  href: string;
  accentColor?: "primary" | "accent" | "success" | "warning";
}

const accentStyles = {
  primary: "gradient-hero",
  accent: "gradient-accent",
  success: "bg-success",
  warning: "bg-warning",
};

export function FeatureCard({ title, description, icon, href, accentColor = "primary" }: FeatureCardProps) {
  return (
    <Link
      to={href}
      className="group block p-6 bg-card rounded-2xl shadow-card hover:shadow-elevated transition-all duration-300 border border-border hover:border-primary/20 animate-scale-in"
    >
      <div className={cn("w-14 h-14 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110", accentStyles[accentColor])}>
        <div className="text-primary-foreground">{icon}</div>
      </div>
      <h3 className="font-display text-xl font-semibold text-foreground mb-2">
        {title}
      </h3>
      <p className="text-muted-foreground mb-4 leading-relaxed">
        {description}
      </p>
      <div className="flex items-center text-primary font-medium group-hover:gap-3 gap-2 transition-all duration-200">
        <span>Get started</span>
        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
      </div>
    </Link>
  );
}
