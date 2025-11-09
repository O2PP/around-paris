'use client'

import { useState, useEffect } from 'react'
import dynamic from 'next/dynamic'
import { Event, FilterState, UserLocation } from '@/types/event'
import { filterEventsByRadius, filterEventsByTime, getFavorites } from '@/lib/utils'
import eventsData from '@/data/events.json'

// Dynamic import for Map to avoid SSR issues with Mapbox
const Map = dynamic(() => import('@/components/Map'), { ssr: false })
const FilterPanel = dynamic(() => import('@/components/FilterPanel'), { ssr: false })
const FavoritesPanel = dynamic(() => import('@/components/FavoritesPanel'), { ssr: false })

export default function Home() {
  const [allEvents] = useState<Event[]>(eventsData as Event[])
  const [filteredEvents, setFilteredEvents] = useState<Event[]>([])
  const [userLocation, setUserLocation] = useState<UserLocation | null>(null)
  const [filters, setFilters] = useState<FilterState>({
    timeRange: 'month',  // Changed from 'today' to 'month'
    radius: 10,          // Changed from 1 to 10 km
  })
  const [showFilters, setShowFilters] = useState(false)
  const [showFavorites, setShowFavorites] = useState(false)
  const [favoriteEvents, setFavoriteEvents] = useState<Event[]>([])
  const [eventCount, setEventCount] = useState(0)

  // Update filtered events when filters or location change
  useEffect(() => {
    let events = allEvents

    // Filter by time
    events = filterEventsByTime(events, filters.timeRange, filters.customStart, filters.customEnd)

    // Filter by radius if user location is available
    if (userLocation) {
      events = filterEventsByRadius(events, userLocation, filters.radius)
    }

    setFilteredEvents(events)
    setEventCount(events.length)
  }, [allEvents, filters, userLocation])

  // Update favorites
  useEffect(() => {
    const favoriteIds = getFavorites()
    const favorites = allEvents.filter((event) => favoriteIds.includes(event.id))
    setFavoriteEvents(favorites)
  }, [allEvents, showFavorites])

  const handleLocationChange = (lat: number, lng: number) => {
    setUserLocation({ lat, lng })
  }

  return (
    <main className="relative w-screen h-screen overflow-hidden">
      {/* Map */}
      <div className="absolute inset-0">
        <Map
          events={filteredEvents}
          userLocation={userLocation}
          onLocationChange={handleLocationChange}
          radius={filters.radius}
        />
      </div>

      {/* Header */}
      <div className="absolute top-0 left-0 right-0 p-4 pointer-events-none">
        <div className="bg-dark-card/90 backdrop-blur-lg rounded-2xl shadow-xl p-4 pointer-events-auto">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-purple-500 bg-clip-text text-transparent">
                arOund
              </h1>
              <p className="text-sm text-gray-400">
                {eventCount} événement{eventCount > 1 ? 's' : ''} à proximité
              </p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setShowFavorites(true)}
                className="relative p-3 rounded-xl bg-dark-border hover:bg-dark transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
                {favoriteEvents.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                    {favoriteEvents.length}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Controls */}
      <div className="absolute bottom-0 left-0 right-0 p-4 pointer-events-none">
        <div className="flex justify-center gap-3 pointer-events-auto">
          <button
            onClick={() => setShowFilters(true)}
            className="flex items-center gap-2 bg-dark-card/90 backdrop-blur-lg hover:bg-primary transition-colors px-6 py-3 rounded-full shadow-xl font-medium"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
            </svg>
            Filtres
          </button>
        </div>
      </div>

      {/* Panels */}
      {showFilters && (
        <FilterPanel
          filters={filters}
          onFilterChange={setFilters}
          onClose={() => setShowFilters(false)}
        />
      )}

      {showFavorites && (
        <FavoritesPanel
          favorites={favoriteEvents}
          onClose={() => setShowFavorites(false)}
          onRemove={() => {
            // Trigger re-render
            const favoriteIds = getFavorites()
            const favorites = allEvents.filter((event) => favoriteIds.includes(event.id))
            setFavoriteEvents(favorites)
          }}
        />
      )}

      {/* Loading overlay */}
      {!userLocation && (
        <div className="absolute inset-0 bg-dark/80 backdrop-blur-sm flex items-center justify-center pointer-events-none">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-lg font-medium">Localisation en cours...</p>
            <p className="text-sm text-gray-400 mt-2">Autorise l'accès à ta position</p>
          </div>
        </div>
      )}
    </main>
  )
}
