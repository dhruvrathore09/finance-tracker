import { Wallet } from "lucide-react";

const Logo = ({ size = "md", showText = true }) => {
  const dims = size === "sm" ? "w-8 h-8" : size === "lg" ? "w-14 h-14" : "w-10 h-10";
  const textSize = size === "sm" ? "text-lg" : size === "lg" ? "text-3xl" : "text-xl";
  const iconSize = size === "sm" ? 16 : size === "lg" ? 26 : 20;

  return (
    <div className="flex items-center gap-2">
      <div
        className={`${dims} rounded-xl bg-brand-gradient flex items-center justify-center shadow-md shadow-primary-500/20 shrink-0`}
      >
        <Wallet size={iconSize} className="text-white" strokeWidth={2.4} />
      </div>
      {showText && (
        <span className={`font-heading font-bold ${textSize} text-ink-900 tracking-tight`}>
          Penny<span className="text-primary-600">Wise</span>
        </span>
      )}
    </div>
  );
};

export default Logo;