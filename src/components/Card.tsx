import Phantom from "./icons/Phantom";

interface CardProps {
    children: React.ReactNode;
    className?: string;
    phantom?: boolean;
}

export default function Card({ children, className, phantom }: CardProps) {
  return (
    <div className={`relative bg-gradient-to-b from-[var(--card-from)] to-[var(--card-to)] border border-[var(--border)] rounded-xl md:rounded-3xl ${className}`}>
      {children}
      <div className="absolute -bottom-0 -right-0 w-14 h-14 bg-transparent flex items-center justify-center">
          {phantom && <Phantom size={24} color="#858585ff" />}
      </div>
    </div>
  );
}