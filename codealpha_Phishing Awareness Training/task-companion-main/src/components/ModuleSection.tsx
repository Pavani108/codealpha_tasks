import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ModuleSectionProps {
  id: string;
  title: string;
  subtitle: string;
  icon: ReactNode;
  children: ReactNode;
  variant?: "default" | "highlighted";
}

const ModuleSection = ({ id, title, subtitle, icon, children, variant = "default" }: ModuleSectionProps) => {
  return (
    <section
      id={id}
      className={cn(
        "py-20 px-4",
        variant === "highlighted" && "bg-secondary/50"
      )}
    >
      <div className="container mx-auto max-w-6xl">
        <div className="flex items-center gap-4 mb-4">
          <div className="p-3 rounded-xl bg-primary/10 text-primary">
            {icon}
          </div>
          <h2 className="section-title">{title}</h2>
        </div>
        <p className="section-subtitle mb-12">{subtitle}</p>
        {children}
      </div>
    </section>
  );
};

export default ModuleSection;
