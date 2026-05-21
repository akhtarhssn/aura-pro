import { ExternalLink } from "lucide-react";

const QuickCard = ({
  title,
  desc,
  onClick,
}: {
  title: string;
  desc: string;
  onClick: () => void;
}) => {
  return (
    <div
      onClick={onClick}
      className="p-8 rounded-3xl bg-white/2 border border-white/5 hover:border-[#c8a96e]/20 hover:bg-[#c8a96e]/2 transition-all cursor-pointer group"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-bold uppercase tracking-widest">{title}</h3>
        <ExternalLink
          size={14}
          className="text-white/10 group-hover:text-[#c8a96e] transition-all"
        />
      </div>
      <p className="text-xs text-white/30 leading-relaxed">{desc}</p>
    </div>
  );
};

export default QuickCard;
