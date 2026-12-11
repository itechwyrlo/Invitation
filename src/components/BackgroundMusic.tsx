import { useEffect, useRef, useState } from 'react'
import { Volume2, VolumeX } from 'lucide-react'
import musicSrc from '../assets/Simpleng Tulad Mo - Daniel Padilla.mp4'
import styles from './BackgroundMusic.module.css'

export function BackgroundMusic() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [muted, setMuted] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    function startPlaying() {
      video!.play()?.catch(() => {
        video!.muted = true
        setMuted(true)
        video!.play()?.catch(() => {})
      })
    }

    if (document.readyState === 'complete') {
      startPlaying()
    } else {
      window.addEventListener('load', startPlaying)
      return () => window.removeEventListener('load', startPlaying)
    }
  }, [])

  function toggleMute(event: React.MouseEvent) {
    event.stopPropagation()
    const video = videoRef.current
    if (!video) return
    video.muted = !video.muted
    setMuted(video.muted)
    video.play()?.catch(() => {})
  }

  return (
    <>
      <video
        ref={videoRef}
        data-testid="background-music"
        className={styles.hidden}
        src={musicSrc}
        autoPlay
        loop
        playsInline
      />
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
