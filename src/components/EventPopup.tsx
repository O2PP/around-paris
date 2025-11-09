'use client'

import { useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { Event } from '@/types/event'
import { formatEventDate, shareEvent, openDirections, addFavorite, removeFavorite, isFavorite } from '@/lib/utils'
import { useState } from 'react'

interface EventPopupProps {
  event: Event
  popupId: string
}

function PopupContent({ event }: { event: Event }) {
  const [favorite, setFavorite] = useState(isFavorite(event.id))

  const handleFavorite = () => {
    if (favorite) {
      removeFavorite(event.id)
    } else {
      addFavorite(event.id)
    }
    setFavorite(!favorite)
  }

  return (
    <div className="w-full">
      {/* Image */}
      <div 
        className="relative h-48 w-full cursor-pointer overflow-hidden rounded-t-xl"
        onClick={() => window.open(event.fbUrl, '_blank')}
      >
        <img
          src={event.imgUrl}
          alt={event.title}
          className="w-full h-full object-cover hover:scale-105 transition-transform"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        {/* Title */}
        <h3 className="font-bold text-lg leading-tight line-clamp-2">
          {event.title}
        </h3>

        {/* Date & Time */}
        <div className="flex items-center gap-2 text-sm text-gray-400">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <span>{formatEventDate(event.time)}</span>
        </div>

        {/* Location */}
        <div className="flex items-start gap-2 text-sm text-gray-400">
          <svg className="w-4 h-4 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <span className="line-clamp-2">{event.addr}</span>
        </div>

        {/* Participants */}
        {event.pCount > 0 && (
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <span>{event.pCount} intéressé{event.pCount > 1 ? 's' : ''}</span>
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-2 pt-2">
          <button
            onClick={handleFavorite}
            className="flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-dark-border hover:bg-dark text-sm font-medium transition-colors"
          >
            <svg className={`w-5 h-5 ${favorite ? 'fill-red-500 text-red-500' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
            {favorite ? 'Retiré' : 'Favori'}
          </button>

          <button
            onClick={() => openDirections(event.lat, event.lng, event.addr)}
            className="flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-primary hover:bg-primary-dark text-sm font-medium transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
            </svg>
            Itinéraire
          </button>

          <button
            onClick={() => shareEvent(event)}
            className="flex items-center justify-center p-2 rounded-lg bg-dark-border hover:bg-dark transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}

export default function EventPopup({ event, popupId }: EventPopupProps) {
  useEffect(() => {
    const container = document.getElementById(popupId)
    if (container) {
      const root = createRoot(container)
      root.render(<PopupContent event={event} />)

      return () => {
        root.unmount()
      }
    }
  }, [event, popupId])

  return null
}
