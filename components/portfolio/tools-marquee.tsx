"use client"

import { useState } from "react"
import { Pause, Play } from "lucide-react"
import { tools } from "@/lib/content"

export function ToolsMarquee() {
  const [paused, setPaused] = useState(false)

  return (
    <section aria-labelledby="tools-title" className="border-y border-border bg-card py-8">
      <div className="wrap mb-5 flex items-center justify-center gap-2">
        <h2 id="tools-title" className="font-display text-xl font-bold">
          Tools &amp; Technologies
        </h2>
        <button
          type="button"
          onClick={() => setPaused(!paused)}
          aria-label={paused ? "Play the tools slider" : "Pause the tools slider"}
          className="icon-btn border-0 motion-reduce:hidden"
        >
          {paused ? <Play size={16} /> : <Pause size={16} />}
        </button>
      </div>
      <div className="marquee" data-paused={paused}>
        {[false, true].map((copy) => (
          <ul key={String(copy)} aria-hidden={copy || undefined} className={copy ? "copy" : undefined}>
            {tools.map((tool) => (
              <li key={tool.name} className="flex items-center gap-3 whitespace-nowrap font-semibold text-muted-foreground">
                <span className="grid size-11 place-items-center rounded-xl border border-border bg-white">
                  {tool.icon ? (
                    <img src={`/tools/${tool.icon}.svg`} alt="" width={28} height={28} />
                  ) : (
                    <span className="size-2.5 rounded-full bg-[#1f5c43]" />
                  )}
                </span>
                {tool.name}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  )
}
