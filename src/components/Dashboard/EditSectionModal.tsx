"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Textarea } from "@/components/ui/textarea";

interface Props {
  open: boolean;
  setOpen: (value: boolean) => void;
  section: string | null;
}

const inputClass =
  "bg-white/5 border-white/10 text-white placeholder:text-white/30";

const labelClass =
  "text-[10px] uppercase tracking-[0.25em] text-white/40 mb-2 block";

const sectionTitle = "text-xs uppercase tracking-[0.25em] text-[#c8a96e] mb-4";

const EditSectionModal = ({ open, setOpen, section }: Props) => {
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="bg-[#0A0A0C] border border-white/10 sm:max-w-3xl text-white p-0 overflow-hidden">
        <ScrollArea className="max-h-[90vh]">
          <div className="p-8">
            <DialogHeader className="mb-10">
              <DialogTitle className="uppercase tracking-[0.3em] text-sm">
                Edit {section} Section
              </DialogTitle>
            </DialogHeader>

            {/* ========================================================= */}
            {/* HERO SECTION */}
            {/* ========================================================= */}

            {section === "hero" && (
              <div className="space-y-8">
                <div>
                  <h3 className={sectionTitle}>Hero Content</h3>

                  <div className="grid grid-cols-1 gap-6">
                    <div>
                      <label className={labelClass}>Badge</label>

                      <Input
                        placeholder="Next-Generation Audio · 2024"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>Headline</label>

                      <Input
                        placeholder="sound <br> redefined"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>Subtitle</label>

                      <Textarea
                        placeholder="Engineered for audiophiles..."
                        className={`${inputClass} min-h-35`}
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ========================================================= */}
            {/* FEATURES SECTION */}
            {/* ========================================================= */}

            {section === "features" && (
              <div className="space-y-12">
                {/* SECTION INFO */}
                <div>
                  <h3 className={sectionTitle}>Section Content</h3>

                  <div className="grid grid-cols-1 gap-6">
                    <div>
                      <label className={labelClass}>Badge</label>

                      <Input
                        placeholder="Technical Excellence"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>Headline</label>

                      <Input
                        placeholder="Where every detail <br> matters."
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>Subtitle</label>

                      <Textarea
                        placeholder="A fusion of aerospace engineering..."
                        className={`${inputClass} min-h-30`}
                      />
                    </div>
                  </div>
                </div>

                {/* FEATURE ITEMS */}
                {[1, 2, 3, 4].map((item) => (
                  <div
                    key={item}
                    className="border border-white/10 rounded-3xl p-6 bg-white/2"
                  >
                    <div className="flex items-center justify-between mb-8">
                      <h3 className={sectionTitle}>
                        Feature Card {item.toString().padStart(2, "0")}
                      </h3>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      <div className="space-y-6">
                        <div>
                          <label className={labelClass}>Badge</label>

                          <Input
                            placeholder="The Heart of Aura"
                            className={inputClass}
                          />
                        </div>

                        <div>
                          <label className={labelClass}>Heading</label>

                          <Input
                            placeholder="Acoustic Integrity"
                            className={inputClass}
                          />
                        </div>

                        <div>
                          <label className={labelClass}>Details</label>

                          <Textarea
                            placeholder="Feature details..."
                            className={`${inputClass} min-h-35`}
                          />
                        </div>
                      </div>

                      <div className="space-y-6">
                        <div>
                          <label className={labelClass} htmlFor="feature_image">
                            Feature Image
                          </label>

                          <div className="border border-dashed border-white/15 rounded-2xl p-8 bg-white/2">
                            <input type="file" id="feature_image" />
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className={labelClass}>Stat</label>

                            <Input placeholder="40kHz" className={inputClass} />
                          </div>

                          <div>
                            <label className={labelClass}>Stat Label</label>

                            <Input
                              placeholder="Frequency Range"
                              className={inputClass}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* ========================================================= */}
            {/* DESIGN SECTION */}
            {/* ========================================================= */}

            {section === "design" && (
              <div className="space-y-10">
                <div>
                  <h3 className={sectionTitle}>Design Section</h3>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div className="space-y-6">
                      <div>
                        <label className={labelClass}>Badge</label>

                        <Input
                          placeholder="Masterful Craftsmanship"
                          className={inputClass}
                        />
                      </div>

                      <div>
                        <label className={labelClass}>Heading</label>

                        <Input
                          placeholder="Form follows Function"
                          className={inputClass}
                        />
                      </div>

                      <div>
                        <label className={labelClass}>Details</label>

                        <Textarea
                          placeholder="We stripped away the unnecessary..."
                          className={`${inputClass} min-h-40`}
                        />
                      </div>
                    </div>

                    <div>
                      <label className={labelClass} htmlFor="headphone_image">
                        Headphone Image
                      </label>

                      <div className="border border-dashed border-white/15 rounded-2xl p-10 bg-white/2">
                        <input type="file" id="headphone_image" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* MATERIALS */}
                <div className="space-y-6">
                  <h3 className={sectionTitle}>Materials</h3>

                  {[1, 2, 3].map((material) => (
                    <div
                      key={material}
                      className="grid grid-cols-1 md:grid-cols-3 gap-4 border border-white/10 rounded-2xl p-5"
                    >
                      <Input placeholder="Title" className={inputClass} />

                      <Input placeholder="Icon" className={inputClass} />

                      <Input placeholder="Description" className={inputClass} />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ========================================================= */}
            {/* SPECIFICATIONS SECTION */}
            {/* ========================================================= */}

            {section === "specs" && (
              <div className="space-y-10">
                <div className="space-y-6">
                  <h3 className={sectionTitle}>Technical Specifications</h3>

                  <Input
                    placeholder="technical specifications"
                    className={inputClass}
                  />

                  <Input placeholder="built to spec" className={inputClass} />

                  <Textarea
                    placeholder="Every figure is a deliberate engineering choice..."
                    className={`${inputClass} min-h-30`}
                  />

                  <Input
                    type="number"
                    placeholder="Battery Life Number"
                    className={inputClass}
                  />
                </div>

                {/* SPECS LIST */}
                <div className="space-y-4">
                  {Array.from({ length: 10 }).map((_, i) => (
                    <div
                      key={i}
                      className="grid grid-cols-1 md:grid-cols-3 gap-4 border border-white/10 rounded-2xl p-5"
                    >
                      <Input placeholder="Label" className={inputClass} />

                      <Input placeholder="Value" className={inputClass} />

                      <Input placeholder="Unit" className={inputClass} />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ========================================================= */}
            {/* APP SECTION */}
            {/* ========================================================= */}

            {section === "app" && (
              <div className="space-y-10">
                <div className="space-y-6">
                  <h3 className={sectionTitle}>Aura Command</h3>

                  <Input placeholder="aura command" className={inputClass} />

                  <Input
                    placeholder="Total Control. In Your Hands."
                    className={inputClass}
                  />
                </div>

                <div className="space-y-4">
                  {[1, 2, 3].map((feature) => (
                    <div
                      key={feature}
                      className="border border-white/10 rounded-2xl p-5 space-y-4"
                    >
                      <Input
                        placeholder="Feature Title"
                        className={inputClass}
                      />

                      <Textarea
                        placeholder="Feature Description"
                        className={`${inputClass} min-h-[100px]`}
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ========================================================= */}
            {/* CTA SECTION */}
            {/* ========================================================= */}

            {section === "cta" && (
              <div className="space-y-8">
                <div>
                  <h3 className={sectionTitle}>CTA Content</h3>

                  <div className="space-y-6">
                    <Input
                      placeholder="Limited Edition · 2024"
                      className={inputClass}
                    />

                    <Input
                      placeholder="Own the Silence."
                      className={inputClass}
                    />

                    <Textarea
                      placeholder="Limited first-run edition..."
                      className={`${inputClass} min-h-40`}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* ========================================================= */}
            {/* SAVE BUTTON */}
            {/* ========================================================= */}

            <div className="flex justify-end pt-10 mt-10 border-t border-white/10">
              <button className="px-8 py-4 rounded-2xl bg-[#c8a96e] text-black text-xs uppercase tracking-[0.25em] font-bold hover:bg-amber-300 transition">
                Save Changes
              </button>
            </div>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
};

export default EditSectionModal;
