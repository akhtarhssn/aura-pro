"use client";

import EditSectionModal from "@/components/Dashboard/EditSectionModal";
import { NodeCard } from "@/components/Shared/NodeCard";
import { useState } from "react";

const LandingPages = () => {
  const [open, setOpen] = useState(false);

  const [selectedSection, setSelectedSection] = useState<string | null>(null);

  return (
    <>
      <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* HERO */}
          <NodeCard
            title="Hero Section"
            status="Live"
            lastEdit="2h ago"
            type="Pinned Hero"
            onEdit={() => {
              setSelectedSection("hero");
              setOpen(true);
            }}
          />

          {/* FEATURES */}
          <NodeCard
            title="Feature Section"
            status="Live"
            lastEdit="5h ago"
            type="Feature Grid"
            onEdit={() => {
              setSelectedSection("features");
              setOpen(true);
            }}
          />

          {/* FEATURE ITEMS */}
          <NodeCard
            title="Feature Cards"
            status="Live"
            lastEdit="3h ago"
            type="Card Collection"
            onEdit={() => {
              setSelectedSection("feature-items");
              setOpen(true);
            }}
          />

          {/* DESIGN */}
          <NodeCard
            title="Design Section"
            status="Draft"
            lastEdit="1d ago"
            type="Narrative"
            onEdit={() => {
              setSelectedSection("design");
              setOpen(true);
            }}
          />

          {/* MATERIALS */}
          <NodeCard
            title="Materials Stack"
            status="Live"
            lastEdit="6h ago"
            type="Material Grid"
            onEdit={() => {
              setSelectedSection("materials");
              setOpen(true);
            }}
          />

          {/* SPECIFICATIONS */}
          <NodeCard
            title="Technical Specs"
            status="Live"
            lastEdit="10m ago"
            type="Specifications"
            onEdit={() => {
              setSelectedSection("specs");
              setOpen(true);
            }}
          />

          {/* APP */}
          <NodeCard
            title="Aura Command"
            status="Live"
            lastEdit="30m ago"
            type="App Experience"
            onEdit={() => {
              setSelectedSection("app");
              setOpen(true);
            }}
          />

          {/* APP FEATURES */}
          <NodeCard
            title="App Features"
            status="Live"
            lastEdit="20m ago"
            type="Feature List"
            onEdit={() => {
              setSelectedSection("app-features");
              setOpen(true);
            }}
          />

          {/* CTA */}
          <NodeCard
            title="CTA Section"
            status="Live"
            lastEdit="1h ago"
            type="Conversion Block"
            onEdit={() => {
              setSelectedSection("cta");
              setOpen(true);
            }}
          />
        </div>
      </div>

      {/* MODAL */}
      <EditSectionModal
        open={open}
        setOpen={setOpen}
        section={selectedSection}
      />
    </>
  );
};

export default LandingPages;
