"use client"

import { useEffect, useState } from "react"

// Uses the visitor's own clock, so it follows their time zone.
export function Greeting() {
  const [text, setText] = useState("Welcome")

  useEffect(() => {
    const update = () => {
      const h = new Date().getHours()
      setText(h >= 5 && h < 12 ? "Good morning" : h >= 12 && h < 17 ? "Good afternoon" : "Good evening")
    }
    update()
    const timer = setInterval(update, 60_000)
    return () => clearInterval(timer)
  }, [])

  return <>{text}</>
}
