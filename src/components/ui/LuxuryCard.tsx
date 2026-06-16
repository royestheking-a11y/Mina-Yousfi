import { cn } from "@/lib/utils";

interface LuxuryCardProps {
  className?: string;
  children: React.ReactNode;
  onClick?: () => void;
}

export function LuxuryCard({ className, children, onClick }: LuxuryCardProps) {
  return (
    <div
      onClick={onClick}
      className={cn(
        "glass-card p-6 md:p-8 rounded-2xl relative overflow-hidden group transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 cursor-pointer border border-gold/20",
        className
      )}
    >
      <div className="absolute inset-0 bg-linear-to-br from-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
