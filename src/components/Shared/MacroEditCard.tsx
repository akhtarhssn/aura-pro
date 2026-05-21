import { Trash2 } from "lucide-react";
import { Button } from "../ui/button";
import Image from "next/image";

export function MacroEditCard({
  title,
  stat,
  img,
}: {
  index: number;
  title: string;
  stat: string;
  img: string;
}) {
  return (
    <div className="p-6 rounded-3xl bg-white/2 border border-white/5 flex items-center gap-8 group hover:border-[#c8a96e]/20 transition-all">
      <div className="w-40 aspect-square rounded-2xl overflow-hidden relative border border-white/10">
        <Image src={img} alt={title} fill className="object-cover" />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <button className="text-[9px] font-bold uppercase tracking-widest text-white underline underline-offset-4">
            Change Asset
          </button>
        </div>
      </div>
      <div className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div className="space-y-2">
          <label
            className="text-[9px] font-bold uppercase tracking-widest text-white/20"
            htmlFor="title"
          >
            Display Title
          </label>
          <input
            id="title"
            name="title"
            type="text"
            defaultValue={title}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs focus:border-[#c8a96e]/40 outline-none transition-all"
          />
        </div>
        <div className="space-y-2">
          <label
            className="text-[9px] font-bold uppercase tracking-widest text-white/20"
            htmlFor="stat"
          >
            Technical Stat
          </label>
          <input
            id="stat"
            name="stat"
            type="text"
            defaultValue={stat}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs focus:border-[#c8a96e]/40 outline-none transition-all"
          />
        </div>
        <div className="flex items-end gap-3">
          <Button className="flex-1 py-3 rounded-xl bg-white/5 border border-white/5 text-[10px] font-bold uppercase tracking-widest hover:bg-white/10">
            Preview
          </Button>
          <Button className="p-3 rounded-xl bg-red-500/10 text-red-500 border border-red-500/20 hover:bg-red-500 hover:text-white transition-all">
            <Trash2 size={16} />
          </Button>
        </div>
      </div>
    </div>
  );
}
