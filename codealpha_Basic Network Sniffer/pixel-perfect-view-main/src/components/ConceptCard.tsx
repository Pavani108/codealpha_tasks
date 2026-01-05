import { ReactNode } from "react";

interface ConceptCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  children?: ReactNode;
  delay?: number;
}

const ConceptCard = ({ icon, title, description, children, delay = 0 }: ConceptCardProps) => {
  return (
    <div 
      className="group relative p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-300 hover:glow-sm"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary/20 transition-colors">
          {icon}
        </div>
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-foreground mb-2">{title}</h3>
          <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
          {children}
        </div>
      </div>
    </div>
  );
};

export default ConceptCard;
