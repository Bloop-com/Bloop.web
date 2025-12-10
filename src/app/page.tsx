"use client";

import { useState } from "react";
import { Button, Icon, IconButton, FAB, SegmentedButton } from "@/components/ui";
import { ThemeToggle } from "@/components/theme-toggle";

export default function Home() {
  const [view, setView] = useState("list");
  const [filters, setFilters] = useState<string[]>(["new"]);

  return (
    <div className="p-6 rounded-s m-6 flex flex-col gap-8">
      {/* Theme Controls */}
      <div className="flex justify-between items-center">
        <h1 className="text-display-small font-bold">Material Design 3 Components</h1>
        <ThemeToggle />
      </div>

      <div>
        <h2 className="text-xl mb-4 font-bold">M3 Buttons</h2>
        <div className="flex flex-wrap gap-4 items-center">
          <Button variant="filled">Filled</Button>
          <Button variant="elevated">Elevated</Button>
          <Button variant="tonal">Tonal</Button>
          <Button variant="outlined">Outlined</Button>
          <Button variant="text">Text</Button>
          <Button variant="filled" disabled>Disabled</Button>
        </div>
        <div className="mt-4 flex flex-wrap gap-4 items-center">
          <Button variant="filled"><Icon name="add" /> Icon</Button>
          <Button variant="text">Icon End <Icon name="arrow_forward" /></Button>
        </div>
      </div>

      <div>
        <h2 className="text-xl mb-4 font-bold">M3 Expressive Icon Buttons</h2>
        <div className="flex flex-col gap-6">
          {/* Sizes */}
          <div className="flex items-center gap-4">
            <span className="w-24 font-medium">Sizes:</span>
            <IconButton variant="filled" size="xs" aria-label="Home (Extra Small)"><Icon name="home" /></IconButton>
            <IconButton variant="filled" size="s" aria-label="Home (Small)"><Icon name="home" /></IconButton>
            <IconButton variant="filled" size="m" aria-label="Home (Medium)"><Icon name="home" /></IconButton>
            <IconButton variant="filled" size="l" aria-label="Home (Large)"><Icon name="home" /></IconButton>
            <IconButton variant="filled" size="xl" aria-label="Home (Extra Large)"><Icon name="home" /></IconButton>
          </div>

          {/* Shapes */}
          <div className="flex items-center gap-4">
            <span className="w-24 font-medium">Shapes:</span>
            <IconButton variant="tonal" size="m" shape="round" aria-label="Circle shape (Round)"><Icon name="circle" /></IconButton>
            <IconButton variant="tonal" size="m" shape="square" aria-label="Square shape"><Icon name="square" /></IconButton>
          </div>

          {/* Widths */}
          <div className="flex items-center gap-4">
            <span className="w-24 font-medium">Widths:</span>
            <IconButton variant="outlined" size="m" buttonWidth="narrow" aria-label="Collapse (Narrow)"><Icon name="expand_less" /></IconButton>
            <IconButton variant="outlined" size="m" buttonWidth="standard" aria-label="Collapse (Standard)"><Icon name="expand_less" /></IconButton>
            <IconButton variant="outlined" size="m" buttonWidth="wide" aria-label="Expand (Wide)"><Icon name="expand_more" /></IconButton>
          </div>

          {/* Toggle */}
          <div className="flex items-center gap-4">
            <span className="w-24 font-medium">Toggle:</span>
            <IconButton variant="standard" size="m" selected={true} aria-label="Favorite (Selected)"><Icon name="check_circle" fill={1} /></IconButton>
            <IconButton variant="standard" size="m" selected={false} aria-label="Favorite (Not Selected)"><Icon name="check_circle" /></IconButton>
            <IconButton variant="outlined" size="m" shape="square" selected={true} aria-label="Mark as done (Checked)"><Icon name="check_box" /></IconButton>
            <IconButton variant="outlined" size="m" shape="square" selected={false} aria-label="Mark as done (Unchecked)"><Icon name="check_box_outline_blank" /></IconButton>
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-xl mb-4 font-bold">FAB (Floating Action Button)</h2>
        <div className="flex flex-col gap-6">
          {/* Sizes */}
          <div className="flex items-center gap-4">
            <span className="w-24 font-medium">Sizes:</span>
            <FAB size="small" aria-label="Add (Small)"><Icon name="add" /></FAB>
            <FAB size="medium" aria-label="Add (Medium)"><Icon name="add" /></FAB>
            <FAB size="large" aria-label="Add (Large)"><Icon name="add" /></FAB>
          </div>

          {/* Extended */}
          <div className="flex items-center gap-4 flex-wrap">
            <span className="w-24 font-medium">Extended:</span>
            <FAB variant="extended" size="small" aria-label="Create new (Small)">
              <Icon name="add" />
              Create
            </FAB>
            <FAB variant="extended" size="medium" aria-label="Create new (Medium)">
              <Icon name="add" />
              Create New
            </FAB>
            <FAB variant="extended" size="large" aria-label="Create new (Large)">
              <Icon name="add" />
              Create New Item
            </FAB>
          </div>

          {/* Colors */}
          <div className="flex items-center gap-4 flex-wrap">
            <span className="w-24 font-medium">Colors:</span>
            <FAB color="primary" aria-label="Primary"><Icon name="edit" /></FAB>
            <FAB color="secondary" aria-label="Secondary"><Icon name="edit" /></FAB>
            <FAB color="tertiary" aria-label="Tertiary"><Icon name="edit" /></FAB>
            <FAB color="surface" aria-label="Surface"><Icon name="edit" /></FAB>
          </div>

          {/* Lowered */}
          <div className="flex items-center gap-4">
            <span className="w-24 font-medium">Elevation:</span>
            <FAB aria-label="Normal elevation"><Icon name="add" /></FAB>
            <FAB lowered aria-label="Lowered elevation"><Icon name="add" /></FAB>
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-xl mb-4 font-bold">Segmented Button</h2>
        <div className="flex flex-col gap-6">
          {/* Single select */}
          <div className="flex items-center gap-4">
            <span className="w-24 font-medium">Single:</span>
            <SegmentedButton value={view} onValueChange={(v) => setView(v as string)}>
              <SegmentedButton.Item value="list" aria-label="List view">
                <Icon name="view_list" />
              </SegmentedButton.Item>
              <SegmentedButton.Item value="grid" aria-label="Grid view">
                <Icon name="grid_view" />
              </SegmentedButton.Item>
              <SegmentedButton.Item value="module" aria-label="Module view">
                <Icon name="view_module" />
              </SegmentedButton.Item>
            </SegmentedButton>
          </div>

          {/* Multi select */}
          <div className="flex items-center gap-4">
            <span className="w-24 font-medium">Multiple:</span>
            <SegmentedButton type="multiple" value={filters} onValueChange={(v) => setFilters(v as string[])}>
              <SegmentedButton.Item value="new">New</SegmentedButton.Item>
              <SegmentedButton.Item value="sale">Sale</SegmentedButton.Item>
              <SegmentedButton.Item value="featured">Featured</SegmentedButton.Item>
            </SegmentedButton>
          </div>

          {/* With icons and labels */}
          <div className="flex items-center gap-4">
            <span className="w-24 font-medium">Icon+Label:</span>
            <SegmentedButton value={view} onValueChange={(v) => setView(v as string)}>
              <SegmentedButton.Item value="list">
                <Icon name="view_list" />
                List
              </SegmentedButton.Item>
              <SegmentedButton.Item value="grid">
                <Icon name="grid_view" />
                Grid
              </SegmentedButton.Item>
            </SegmentedButton>
          </div>
        </div>
      </div>

    </div>
  );
}
