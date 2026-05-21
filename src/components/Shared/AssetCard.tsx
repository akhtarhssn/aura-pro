import Image from "next/image";
import { Button } from "../ui/button";
import { Download, Share2, Trash2 } from "lucide-react";

export function AssetCard({
  img,
  name,
  size,
  res,
}: {
  img: string;
  name: string;
  size: string;
  res: string;
}) {
  return (
    <div className="group space-y-3 cursor-pointer">
      <div className="aspect-square rounded-2xl bg-white/2 border border-white/5 overflow-hidden relative">
        <Image
          src={img}
          alt={name}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-3">
          <div className="flex gap-2">
            <Button className="p-2 rounded-lg bg-white/10 hover:bg-white hover:text-black">
              <Download size={14} />
            </Button>
            <Button className="p-2 rounded-lg bg-white/10 hover:bg-white hover:text-black">
              <Share2 size={14} />
            </Button>
            <Button className="p-2 rounded-lg bg-red-500/20 text-red-500 hover:bg-red-500 hover:text-white">
              <Trash2 size={14} />
            </Button>
          </div>
        </div>
      </div>
      <div>
        <p className="text-[10px] font-bold truncate group-hover:text-[#c8a96e] transition-colors">
          {name}
        </p>
        <p className="text-[9px] text-white/20 uppercase tracking-widest">
          {res} • {size}
        </p>
      </div>
    </div>
  );
}
