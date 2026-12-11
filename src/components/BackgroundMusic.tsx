import { useState } from 'react'
import { Volume2, VolumeX } from 'lucide-react'
import styles from './BackgroundMusic.module.css'

const VIDEO_ID = 'XRLXkFvIoM0'

export function BackgroundMusic() {
  const [muted, setMuted] = useState(true)

  const src = `https://www.youtube.com/embed/${VIDEO_ID}?autoplay=1&mute=${muted ? 1 : 0}&loop=1&playlist=${VIDEO_ID}&controls=0&disablekb=1&playsinline=1`

  function toggleMute(event: React.MouseEvent) {
    event.stopPropagation()
    setMuted((m) => !m)
  }

  return (
    <>
      <iframe
        className={styles.hidden}
        src={src}
        title="Background music"
        allow="autoplay; encrypted-media"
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
