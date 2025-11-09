'use client'

import { Event } from '@/types/event'
import { formatEventDate, removeFavorite, openDirections, shareEvent } from '@/lib/utils'

interface FavoritesPanelProps {
  favorites: Event[]
  onClose: () => void
  onRemove: () => void
}

export default function FavoritesPanel({ favorites, onClose, onRemove }: FavoritesPanelProps) {
  const handleRemove = (eventId: string) => {
    removeFavorite(eventId)
    onRemove()
  }

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center sm:justify-center">
      <div className="bg-dark-card w-full sm:max-w-2xl sm:rounded-xl rounded-t-2xl max-h-[80vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-dark-card border-b border-dark-border p-4 flex items-center justify-between">
          <h2 className="text-xl font-bold">Mes favoris</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-dark-border rounded-lg transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="p-4">
          {favorites.length === 0 ? (
            <div className="text-center py-12">
              <svg className="w-16 h-16 mx-auto text-gray-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
              <p className="text-gray-400 text-lg">Aucun favori pour le moment</p>
              <p className="text-gray-600 text-sm mt-2">Ajoutez des événements à vos favoris pour les retrouver ici</p>
            </div>
          ) : (
            <div className="space-y-3">
              {favorites.map((event) => (
                <div key={event.id} className="card flex gap-3">
                  {/* Image */}
                  <div 
                    className="w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden cursor-pointer"
                    onClick={() => window.open(event.fbUrl, '_blank')}
                  >
                    <img
                      src={event.imgUrl}
                      alt={event.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform"
                    />
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-sm leading-tight line-clamp-2 mb-1">
                      {event.title}
                    </h3>
                    <p className="text-xs text-gray-400 mb-2">
                      {formatEventDate(event.time)}
                    </p>
                    <div className="flex gap-1">
                      <button
                        onClick={() => openDirections(event.lat, event.lng, event.addr)}
                        className="flex items-center gap-1 py-1 px-2 rounded bg-primary hover:bg-primary-dark text-xs font-medium transition-colors"
                      >
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                        </svg>
                        Itinéraire
                      </button>
                      <button
                        onClick={() => shareEvent(event)}
                        className="p-1 rounded bg-dark-border hover:bg-dark transition-colors"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                        </svg>
                      </button>
                      <button
                        onClick={() => handleRemove(event.id)}
                        className="p-1 rounded bg-dark-border hover:bg-red-500/20 text-red-500 transition-colors"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
