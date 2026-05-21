const UserRow = ({
  name,
  email,
  tag,
}: {
  name: string;
  email: string;
  tag: string;
}) => {
  return (
    <div className="flex items-center justify-between group cursor-pointer">
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-full bg-white/3 border border-white/5 flex items-center justify-center text-[10px] font-bold text-white/20 group-hover:border-[#c8a96e]/20 transition-all uppercase">
          {name.charAt(0)}
        </div>
        <div>
          <p className="text-xs font-bold group-hover:text-[#c8a96e] transition-colors">
            {name}
          </p>
          <p className="text-[10px] text-white/20">{email}</p>
        </div>
      </div>
      <span
        className={`text-[8px] font-bold px-2 py-1 rounded border uppercase tracking-widest ${tag === "VIP" ? "border-[#c8a96e]/30 text-[#c8a96e]" : "border-white/10 text-white/20"}`}
      >
        {tag}
      </span>
    </div>
  );
};

export default UserRow;
