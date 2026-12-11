import { useEffect, useRef, useState } from 'react'
import { Volume2, VolumeX } from 'lucide-react'
import musicSrc from '../assets/Simpleng Tulad Mo - Daniel Padilla.mp4'
import musicIndicatorGif from '../assets/music.gif'
import styles from './BackgroundMusic.module.css'

let activeVideo: HTMLVideoElement | null = null

function setMutedAndNotify(video: HTMLVideoElement, value: boolean) {
  video.muted = value
  video.dispatchEvent(new Event('volumechange'))
}

export function unmuteBackgroundMusic() {
  if (!activeVideo) return
  setMutedAndNotify(activeVideo, false)
  activeVideo.play()?.catch(() => {})
}

export function BackgroundMusic() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [muted, setMuted] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    activeVideo = video

    function syncMuted() {
      setMuted(video!.muted)
    }
    video.addEventListener('volumechange', syncMuted)

    function startPlaying() {
      video!.play()?.catch(() => {
        setMutedAndNotify(video!, true)
        video!.play()?.catch(() => {})
      })
    }

    if (document.readyState === 'complete') {
      startPlaying()
    } else {
      window.addEventListener('load', startPlaying)
    }

    return () => {
      video.removeEventListener('volumechange', syncMuted)
      window.removeEventListener('load', startPlaying)
      activeVideo = null
    }
  }, [])

  function toggleMute(event: React.MouseEvent) {
    event.stopPropagation()
    const video = videoRef.current
    if (!video) return
    setMutedAndNotify(video, !video.muted)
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
      <div className={styles.controls}>
        {!muted && <img className={styles.indicator} src={musicIndicatorGif} alt="Music is playing" />}
        <button
          type="button"
          className={styles.toggle}
          onClick={toggleMute}
          aria-label={muted ? 'Unmute music' : 'Mute music'}
        >
          {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
        </button>
      </div>
    </>
  )
}
