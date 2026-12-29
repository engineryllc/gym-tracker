import { useEffect, useRef, useState } from 'react'
import { TALKTOFIT_DATA_URL } from '../utils/talktofit'

export default function TalkToFitAnimation({ exercise, sex = 'male', compact = false }) {
  const animationId = exercise?.talktofit_id
  const canvasRef = useRef(null)
  const playerRef = useRef(null)
  const [playing, setPlaying] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!canvasRef.current || !animationId) return undefined

    let active = true
    let player

    async function loadAnimation() {
      try {
        const { ExercisePlayer } = await import('../vendor/talktofit/index.ts')
        if (!active || !canvasRef.current) return

        player = new ExercisePlayer(canvasRef.current, {
          data: TALKTOFIT_DATA_URL,
          accent: 0xe8ff47,
          background: 0xf4f6f8,
        })
        playerRef.current = player
        await player.load(animationId, sex)
        if (active) {
          setPlaying(player.playing)
          setError('')
        }
      } catch {
        if (active) setError('Animation could not be loaded. Check your connection.')
      }
    }

    loadAnimation()
    return () => {
      active = false
      player?.dispose()
      if (playerRef.current === player) playerRef.current = null
    }
  }, [animationId, sex])

  function togglePlayback() {
    const player = playerRef.current
    if (!player) return
    if (player.playing) player.pause()
    else player.play()
    setPlaying(player.playing)
  }

  return (
    <div className={`talktofit-animation ${compact ? 'compact' : ''}`}>
      {animationId ? (
        <>
          <canvas ref={canvasRef} aria-label={`${exercise.name} 3D exercise animation`} />
          <button
            type="button"
            className="talktofit-play-toggle"
            onClick={togglePlayback}
            disabled={!!error}
            aria-label={playing ? 'Pause animation' : 'Play animation'}
          >
            {playing ? 'Ⅱ' : '▶'}
          </button>
          {error && <div className="talktofit-error" role="status">{error}</div>}
        </>
      ) : (
        <img
          src={exercise.media_url}
          alt={exercise.name}
          className="talktofit-animation-image"
        />
      )}
    </div>
  )
}
