"use client";

import { ThemeToggle } from "@/components/theme-toggle";

export default function Home() {
  return (
    <div className="min-h-screen p-6 flex flex-col gap-8">
      {/* Theme Controls */}
      <div className="flex justify-between items-center">
        <h1 className="text-display-small font-bold">
          Material Design 3 - Bloop.web
        </h1>
        <ThemeToggle />
      </div>

      {/* Welcome Message */}
      <div className="flex flex-col gap-4 max-w-2xl">
        <h2 className="text-headline-large">Ready for Clean Start 🎨</h2>
        <p className="text-body-large text-on-surface-variant">
          Theme system is fully integrated and ready. All UI components have been
          cleared for a fresh, professional restart.
        </p>

        {/* Theme Colors Preview */}
        <div className="mt-8">
          <h3 className="text-title-medium mb-4">M3 Color Tokens</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            <ColorSwatch name="Primary" bg="bg-primary" text="text-on-primary" />
            <ColorSwatch name="Secondary" bg="bg-secondary" text="text-on-secondary" />
            <ColorSwatch name="Tertiary" bg="bg-tertiary" text="text-on-tertiary" />
            <ColorSwatch name="Error" bg="bg-error" text="text-on-error" />
            <ColorSwatch name="Surface" bg="bg-surface" text="text-on-surface" />
            <ColorSwatch name="Surface Container" bg="bg-surface-container" text="text-on-surface" />
            <ColorSwatch name="Primary Container" bg="bg-primary-container" text="text-on-primary-container" />
            <ColorSwatch name="Secondary Container" bg="bg-secondary-container" text="text-on-secondary-container" />
          </div>
        </div>

        {/* Elevation Preview */}
        <div className="mt-8">
          <h3 className="text-title-medium mb-4">M3 Elevation System</h3>
          <div className="flex flex-wrap gap-6">
            <ElevationBox level="0" />
            <ElevationBox level="1" />
            <ElevationBox level="2" />
            <ElevationBox level="3" />
            <ElevationBox level="4" />
            <ElevationBox level="5" />
          </div>
        </div>

        {/* Typography Preview */}
        <div className="mt-8">
          <h3 className="text-title-medium mb-4">M3 Typography Scale</h3>
          <div className="flex flex-col gap-2">
            <p className="text-display-large">Display Large</p>
            <p className="text-display-medium">Display Medium</p>
            <p className="text-display-small">Display Small</p>
            <p className="text-headline-large">Headline Large</p>
            <p className="text-headline-medium">Headline Medium</p>
            <p className="text-headline-small">Headline Small</p>
            <p className="text-title-large">Title Large</p>
            <p className="text-title-medium">Title Medium</p>
            <p className="text-title-small">Title Small</p>
            <p className="text-body-large">Body Large</p>
            <p className="text-body-medium">Body Medium</p>
            <p className="text-body-small">Body Small</p>
            <p className="text-label-large">Label Large</p>
            <p className="text-label-medium">Label Medium</p>
            <p className="text-label-small">Label Small</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// Helper components for theme preview
function ColorSwatch({ name, bg, text }: { name: string; bg: string; text: string }) {
  return (
    <div className={`${bg} ${text} p-4 rounded-lg`}>
      <p className="text-label-small font-medium">{name}</p>
    </div>
  );
}

function ElevationBox({ level }: { level: string }) {
  const shadows: Record<string, string> = {
    "0": "shadow-none",
    "1": "shadow-e1",
    "2": "shadow-e2",
    "3": "shadow-e3",
    "4": "shadow-e4",
    "5": "shadow-e5",
  };

  return (
    <div className={`bg-surface-container p-6 rounded-lg ${shadows[level]}`}>
      <p className="text-label-medium">Level {level}</p>
    </div>
  );
}
