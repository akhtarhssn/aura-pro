import React from "react";

const NavItem = ({
  icon,
  label,
  active,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  onClick: () => void;
}) => {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-5 px-5 py-4 rounded-2xl transition-all duration-300 group relative ${active ? "bg-[#c8a96e] text-black shadow-xl shadow-[#c8a96e]/10" : "text-white/30 hover:text-white hover:bg-white/4"}`}
    >
      <span
        className={
          active
            ? "text-black"
            : "text-[#c8a96e]/40 group-hover:text-[#c8a96e] transition-colors"
        }
      >
        {icon}
      </span>
      <span className="text-[11px] font-bold tracking-[0.15em] uppercase">
        {label}
      </span>
      {active && (
        <div className="absolute left-0.5 top-1/2 -translate-y-1/2 w-1 h-5 rounded-r-full bg-[#c8a96e]" />
      )}
    </button>
  );
};

export default NavItem;
