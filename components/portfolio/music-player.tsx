"use client"

import { useEffect, useRef, useState } from "react"
import { Music2, Pause, Play, Volume2, VolumeX } from "lucide-react"
import { profile } from "@/lib/content"

declare global {
  interface Window {
    YT?: {
      Player: new (
        element: HTMLElement,
        options: {
          videoId: string
          playerVars: Record<string, number | string>
          events: {
            onReady: (event: { target: YTPlayer }) => void
            onStateChange: (event: { data: number }) => void
          }
        },
      ) => YTPlayer
    }
    onYouTubeIframeAPIReady?: () => void
  }
}

type YTPlayer = {
  playVideo: () => void
  pauseVideo: () => void
  mute: () => void
  unMute: () => void
  isMuted: () => boolean
  destroy: () => void
}

export function MusicPlayer() {
  const playerElement = useRef<HTMLDivElement>(null)
  const player = useRef<YTPlayer | null>(null)
  const interacted = useRef(false)
  const [ready, setReady] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)

  useEffect(() => {
    const createPlayer = () => {
      if (!playerElement.current || player.current || !window.YT) return

      player.current = new window.YT.Player(playerElement.current, {
        videoId: profile.youtubeMusic,
        playerVars: {
          autoplay: 0,
          controls: 0,
          disablekb: 1,
          fs: 0,
          loop: 1,
          playlist: profile.youtubeMusic,
          modestbranding: 1,
          rel: 0,
        },
        events: {
          onReady: (event) => {
            setReady(true)
            if (interacted.current) {
              event.target.unMute()
              event.target.playVideo()
            }
          },
          onStateChange: (event) => {
            setPlaying(event.data === 1)
          },
        },
      })
    }

    const startOnFirstInteraction = () => {
      if (interacted.current) return
      interacted.current = true
      if (player.current) {
        player.current.unMute()
        player.current.playVideo()
      }
    }

    document.addEventListener("pointerdown", startOnFirstInteraction, { once: true })

    if (window.YT) {
      createPlayer()
    } else {
      const previousCallback = window.onYouTubeIframeAPIReady
      window.onYouTubeIframeAPIReady = () => {
        previousCallback?.()
        createPlayer()
      }

      if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
        const script = document.createElement("script")
        script.src = "https://www.youtube.com/iframe_api"
        document.head.appendChild(script)
      }
    }

    return () => {
      document.removeEventListener("pointerdown", startOnFirstInteraction)
      player.current?.destroy()
      player.current = null
    }
  }, [])

  const togglePlayback = () => {
    if (!player.current) return
    if (playing) {
      player.current.pauseVideo()
    } else {
      player.current.unMute()
      player.current.playVideo()
    }
  }

  const toggleMute = () => {
    if (!player.current) return
    if (player.current.isMuted()) {
      player.current.unMute()
      setMuted(false)
    } else {
      player.current.mute()
      setMuted(true)
    }
  }

  return (
    <>
      <div ref={playerElement} className="fixed -left-[10000px] top-0 h-[200px] w-[200px]" aria-hidden="true" />
      <div className="fixed bottom-4 right-4 z-[70] flex items-center gap-1 rounded-full border border-border bg-card/95 p-1.5 shadow-lg backdrop-blur">
        <button
          type="button"
          onClick={togglePlayback}
          disabled={!ready}
          aria-label={playing ? "Pause music" : "Play music"}
          className="icon-btn h-10 w-10 border-0"
        >
          {playing ? <Pause size={18} /> : <Play size={18} />}
        </button>
        <button
          type="button"
          onClick={toggleMute}
          disabled={!ready}
          aria-label={muted ? "Unmute music" : "Mute music"}
          className="icon-btn h-10 w-10 border-0"
        >
          {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
        </button>
        <Music2 size={16} className="mr-2 text-muted-foreground" aria-hidden="true" />
      </div>
    </>
  )
}
