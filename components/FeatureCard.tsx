import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface FeatureCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  className?: string;
  delay?: string;
}

const FeatureCard = ({ title, description, icon: Icon, className, delay }: FeatureCardProps) => {
  return (
    <div 
      className={cn(
        "glass-card p-6 flex flex-col items-start gap-4 h-full relative overflow-hidden group hover:-translate-y-2 transition-transform duration-300", 
        className,
        delay
      )}
    >
      <div className="absolute -right-6 -top-6 w-24 h-24 bg-primary/10 rounded-full group-hover:bg-primary/20 transition-colors blur-xl" />
      
      <div className="p-3 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300 shadow-sm">
        <Icon className="w-6 h-6" />
      </div>
      
      <h3 className="text-xl font-bold text-foreground/90">{title}</h3>
      <p className="text-muted-foreground leading-relaxed">{description}</p>
      
      <div className="mt-auto pt-4 flex items-center text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity -translate-x-2 group-hover:translate-x-0 duration-300">
        अधिक वाचा →
      </div>
    </div>
  );
};

export default FeatureCard;
