import { TALKTOFIT_VIEWER_URL } from '../utils/talktofit'

export default function TalkToFitAnimation({ exercise, sex = 'male', compact = false }) {
  const animationId = exercise?.talktofit_id
  const viewerUrl = animationId
    ? `${TALKTOFIT_VIEWER_URL}#${encodeURIComponent(animationId)}/${sex}`
    : null

  return (
    <div className={`talktofit-animation ${compact ? 'compact' : ''}`}>
      {viewerUrl ? (
        <iframe
          key={`${animationId}-${sex}`}
          src={viewerUrl}
          title={`${exercise.name} 3D exercise animation`}
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
        />
      ) : (
        <img
          src={exercise.media_url}
          alt={exercise.name}
          className="talktofit-animation-image"
        />
      )}
      {viewerUrl && (
        <a href={viewerUrl} target="_blank" rel="noreferrer" className="talktofit-animation-link">
          TalktoFit · open player ↗
        </a>
      )}
    </div>
  )
}
