import { useEffect, useRef, useState } from 'react'
import { Volume2, VolumeX } from 'lucide-react'
import styles from './BackgroundMusic.module.css'

const VIDEO_ID = 'XRLXkFvIoM0'
const PLAYER_ELEMENT_ID = 'background-music-player'
const PLAYING_STATE = 1

interface YTPlayer {
  playVideo: () => void
  mute: () => void
  unMute: () => void
  getPlayerState: () => number
}

interface YTPlayerOptions {
  videoId: string
  playerVars?: Record<string, number | string>
  events?: {
    onReady?: (event: { target: YTPlayer }) => void
  }
}

declare global {
  interface Window {
    onYouTubeIframeAPIReady?: () => void
    YT?: {
      Player: new (elementId: string, options: YTPlayerOptions) => YTPlayer
    }
  }
}

export function BackgroundMusic() {
  const playerRef = useRef<YTPlayer | null>(null)
  const playerCreatedRef = useRef(false)
  const [muted, setMuted] = useState(false)

  useEffect(() => {
    if (playerCreatedRef.current) return
    playerCreatedRef.current = true

    function createPlayer() {
      playerRef.current = new window.YT!.Player(PLAYER_ELEMENT_ID, {
        videoId: VIDEO_ID,
        playerVars: {
          autoplay: 1,
          mute: 0,
          loop: 1,
          playlist: VIDEO_ID,
          controls: 0,
          disablekb: 1,
        },
        events: {
          onReady: (event) => {
            event.target.playVideo()
            // Browsers that block unmuted autoplay leave playback paused;
            // fall back to a muted autoplay so something always starts.
            setTimeout(() => {
              if (event.target.getPlayerState() !== PLAYING_STATE) {
                event.target.mute()
                event.target.playVideo()
                setMuted(true)
              }
            }, 600)
          },
        },
      })
    }

    if (window.YT?.Player) {
      createPlayer()
    } else {
      const existing = document.querySelector('script[src="https://www.youtube.com/iframe_api"]')
      if (!existing) {
        const tag = document.createElement('script')
        tag.src = 'https://www.youtube.com/iframe_api'
        document.body.appendChild(tag)
      }
      window.onYouTubeIframeAPIReady = createPlayer
    }

    function unlockOnFirstInteraction() {
      playerRef.current?.unMute()
      playerRef.current?.playVideo()
      setMuted(false)
      window.removeEventListener('pointerdown', unlockOnFirstInteraction)
      window.removeEventListener('keydown', unlockOnFirstInteraction)
    }

    window.addEventListener('pointerdown', unlockOnFirstInteraction)
    window.addEventListener('keydown', unlockOnFirstInteraction)

    return () => {
      window.removeEventListener('pointerdown', unlockOnFirstInteraction)
      window.removeEventListener('keydown', unlockOnFirstInteraction)
    }
  }, [])

  function toggleMute(event: React.MouseEvent) {
    event.stopPropagation()
    if (muted) {
      playerRef.current?.unMute()
      playerRef.current?.playVideo()
      setMuted(false)
    } else {
      playerRef.current?.mute()
      setMuted(true)
    }
  }

  return (
    <>
      <div id={PLAYER_ELEMENT_ID} className={styles.hidden} />
      <button
        type="button"
        className={styles.toggle}
        onClick={toggleMute}
        aria-label={muted ? 'Unmute music' : 'Mute music'}
      >
        {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
      </button>
    </>
  )
}
