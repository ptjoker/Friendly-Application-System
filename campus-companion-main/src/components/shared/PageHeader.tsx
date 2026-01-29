import { ReactNode } from "react";

interface PageHeaderProps {
  title: string;
  description?: string;
  icon?: ReactNode;
}

export function PageHeader({ title, description, icon }: PageHeaderProps) {
  return (
    <div className="mb-8 animate-slide-up">
      <div className="flex items-center gap-3 mb-2">
        {icon && (
          <div className="p-3 rounded-xl gradient-hero shadow-soft">
            {icon}
          </div>
        )}
        <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground">
          {title}
        </h1>
      </div>
      {description && (
        <p className="text-muted-foreground text-lg mt-2 max-w-2xl">
          {description}
        </p>
      )}
    </div>
  );
}
