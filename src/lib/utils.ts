import { Event, UserLocation } from '@/types/event'

// Calculate distance between two coordinates (Haversine formula)
export function calculateDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371 // Earth's radius in km
  const dLat = toRad(lat2 - lat1)
  const dLon = toRad(lon2 - lon1)
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  return R * c
}

function toRad(degrees: number): number {
  return degrees * (Math.PI / 180)
}

// Filter events by radius
export function filterEventsByRadius(
  events: Event[],
  userLocation: UserLocation,
  radiusKm: number
): Event[] {
  return events.filter((event) => {
    const distance = calculateDistance(
      userLocation.lat,
      userLocation.lng,
      event.lat,
      event.lng
    )
    return distance <= radiusKm
  })
}

// Filter events by time range
export function filterEventsByTime(
  events: Event[],
  timeRange: string,
  customStart?: Date,
  customEnd?: Date
): Event[] {
  const now = new Date()
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  
  return events.filter((event) => {
    const eventDate = new Date(event.time)
    
    switch (timeRange) {
      case 'today':
        const tomorrow = new Date(today)
        tomorrow.setDate(tomorrow.getDate() + 1)
        return eventDate >= today && eventDate < tomorrow
      
      case 'tomorrow':
        const dayAfter = new Date(today)
        dayAfter.setDate(dayAfter.getDate() + 2)
        const tomorrowStart = new Date(today)
        tomorrowStart.setDate(tomorrowStart.getDate() + 1)
        return eventDate >= tomorrowStart && eventDate < dayAfter
      
      case 'weekend':
        const nextSaturday = new Date(today)
        const daysUntilSaturday = (6 - today.getDay() + 7) % 7
        nextSaturday.setDate(today.getDate() + daysUntilSaturday)
        const nextMonday = new Date(nextSaturday)
        nextMonday.setDate(nextSaturday.getDate() + 2)
        return eventDate >= nextSaturday && eventDate < nextMonday
      
      case 'week':
        const nextWeek = new Date(today)
        nextWeek.setDate(today.getDate() + 7)
        return eventDate >= today && eventDate < nextWeek
      
      case 'month':
        const nextMonth = new Date(today)
        nextMonth.setMonth(today.getMonth() + 1)
        return eventDate >= today && eventDate < nextMonth
      
      case 'custom':
        if (customStart && customEnd) {
          return eventDate >= customStart && eventDate <= customEnd
        }
        return true
      
      default:
        return true
    }
  })
}

// Format date for display
export function formatEventDate(dateString: string): string {
  const date = new Date(dateString)
  const options: Intl.DateTimeFormatOptions = {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit'
  }
  return date.toLocaleDateString('fr-FR', options)
}

// Local storage helpers for favorites
export function getFavorites(): string[] {
  if (typeof window === 'undefined') return []
  const favorites = localStorage.getItem('around_favorites')
  return favorites ? JSON.parse(favorites) : []
}

export function addFavorite(eventId: string): void {
  const favorites = getFavorites()
  if (!favorites.includes(eventId)) {
    favorites.push(eventId)
    localStorage.setItem('around_favorites', JSON.stringify(favorites))
  }
}

export function removeFavorite(eventId: string): void {
  const favorites = getFavorites()
  const updated = favorites.filter((id) => id !== eventId)
  localStorage.setItem('around_favorites', JSON.stringify(updated))
}

export function isFavorite(eventId: string): boolean {
  return getFavorites().includes(eventId)
}

// Share event
export async function shareEvent(event: Event): Promise<void> {
  const shareData = {
    title: event.title,
    text: `${event.title} - ${formatEventDate(event.time)}`,
    url: event.fbUrl
  }

  if (navigator.share) {
    try {
      await navigator.share(shareData)
    } catch (err) {
      console.error('Error sharing:', err)
    }
  } else {
    // Fallback: copy to clipboard
    await navigator.clipboard.writeText(event.fbUrl)
    alert('Lien copié !')
  }
}

// Open directions in maps app
export function openDirections(lat: number, lng: number, address: string): void {
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent)
  
  if (isIOS) {
    window.open(`maps://maps.apple.com/?daddr=${lat},${lng}`)
  } else {
    window.open(`https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`)
  }
}
