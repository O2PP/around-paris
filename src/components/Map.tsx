'use client'

import { useEffect, useRef, useState } from 'react'
import mapboxgl from 'mapbox-gl'
import 'mapbox-gl/dist/mapbox-gl.css'
import { Event } from '@/types/event'
import { formatEventDate, shareEvent, openDirections, addFavorite, removeFavorite, isFavorite } from '@/lib/utils'

interface MapProps {
  events: Event[]
  userLocation: { lat: number; lng: number } | null
  onLocationChange: (lat: number, lng: number) => void
  radius: number
}

export default function Map({ events, userLocation, onLocationChange, radius }: MapProps) {
  const mapContainer = useRef<HTMLDivElement>(null)
  const map = useRef<mapboxgl.Map | null>(null)
  const markers = useRef<mapboxgl.Marker[]>([])
  const currentPopup = useRef<mapboxgl.Popup | null>(null)

  // Initialize map
  useEffect(() => {
    if (!mapContainer.current || map.current) return

    mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN || ''

    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/dark-v11',
      center: [2.3522, 48.8566], // Paris
      zoom: 12,
      pitch: 0,
      bearing: 0,
      attributionControl: false,
    })

    // Add navigation controls
    map.current.addControl(
      new mapboxgl.NavigationControl({
        showCompass: false,
      }),
      'top-right'
    )

    // Add geolocate control
    const geolocate = new mapboxgl.GeolocateControl({
      positionOptions: {
        enableHighAccuracy: true,
      },
      trackUserLocation: true,
      showUserHeading: true,
    })

    map.current.addControl(geolocate, 'top-right')

    // Listen for geolocation
    geolocate.on('geolocate', (e: any) => {
      onLocationChange(e.coords.latitude, e.coords.longitude)
    })

    // Trigger geolocation on load
    map.current.on('load', () => {
      geolocate.trigger()
    })

    return () => {
      map.current?.remove()
    }
  }, [])

  // Create popup HTML
  const createPopupHTML = (event: Event): string => {
    const isFav = isFavorite(event.id)
    
    return `
      <div class="w-full">
        <!-- Image -->
        <div 
          class="relative h-48 w-full cursor-pointer overflow-hidden rounded-t-xl"
          onclick="window.open('${event.fbUrl}', '_blank')"
        >
          <img
            src="${event.imgUrl}"
            alt="${event.title.replace(/"/g, '&quot;')}"
            class="w-full h-full object-cover hover:scale-105 transition-transform"
            onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22320%22 height=%22192%22%3E%3Crect fill=%22%231a1a1a%22 width=%22320%22 height=%22192%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 text-anchor=%22middle%22 dy=%22.3em%22 fill=%22%23666%22%3EImage non disponible%3C/text%3E%3C/svg%3E'"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        </div>

        <!-- Content -->
        <div class="p-4 space-y-3">
          <!-- Title -->
          <h3 class="font-bold text-lg leading-tight line-clamp-2 text-white">
            ${event.title}
          </h3>

          <!-- Date & Time -->
          <div class="flex items-center gap-2 text-sm text-gray-400">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span>${formatEventDate(event.time)}</span>
          </div>

          <!-- Location -->
          <div class="flex items-start gap-2 text-sm text-gray-400">
            <svg class="w-4 h-4 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span class="line-clamp-2">${event.addr}</span>
          </div>

          ${event.pCount > 0 ? `
          <!-- Participants -->
          <div class="flex items-center gap-2 text-sm text-gray-400">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <span>${event.pCount} intéressé${event.pCount > 1 ? 's' : ''}</span>
          </div>
          ` : ''}

          <!-- Actions -->
          <div class="flex gap-2 pt-2">
            <button
              onclick="toggleFavorite('${event.id}')"
              id="fav-${event.id}"
              class="flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-gray-800 hover:bg-gray-700 text-sm font-medium transition-colors"
            >
              <svg class="w-5 h-5 ${isFav ? 'fill-red-500 text-red-500' : ''}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
              <span id="fav-text-${event.id}">${isFav ? 'Retiré' : 'Favori'}</span>
            </button>

            <button
              onclick="openDirections(${event.lat}, ${event.lng}, '${event.addr.replace(/'/g, "\\'")}')"
              class="flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-sm font-medium transition-colors"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
              </svg>
              Itinéraire
            </button>

            <button
              onclick="shareEvent('${event.id}')"
              class="flex items-center justify-center p-2 rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    `
  }

  // Update markers when events change
  useEffect(() => {
    if (!map.current) return

    // Clear existing markers
    markers.current.forEach((marker) => marker.remove())
    markers.current = []

    // Add new markers
    events.forEach((event) => {
      // Create custom marker element
      const el = document.createElement('div')
      el.className = 'marker'
      el.innerHTML = `
        <div class="relative cursor-pointer group">
          <div class="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
            <span class="text-white text-xl font-bold">!</span>
          </div>
          <div class="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-indigo-600 rounded-full opacity-50"></div>
        </div>
      `

      const marker = new mapboxgl.Marker(el)
        .setLngLat([event.lng, event.lat])
        .addTo(map.current!)

      // Click handler
      el.addEventListener('click', (e) => {
        e.stopPropagation()
        
        // Close existing popup
        if (currentPopup.current) {
          currentPopup.current.remove()
        }

        // Create new popup
        const popup = new mapboxgl.Popup({
          closeButton: true,
          closeOnClick: true,
          maxWidth: '320px',
          offset: 25,
        })
          .setLngLat([event.lng, event.lat])
          .setHTML(createPopupHTML(event))
          .addTo(map.current!)

        currentPopup.current = popup

        popup.on('close', () => {
          currentPopup.current = null
        })
      })

      markers.current.push(marker)
    })
  }, [events])

  return (
    <>
      <div ref={mapContainer} className="w-full h-full" />
      
      {/* Global functions for popup buttons */}
      <script dangerouslySetInnerHTML={{
        __html: `
          window.toggleFavorite = function(eventId) {
            const isFav = localStorage.getItem('around_favorites')?.includes(eventId) || false;
            const favorites = JSON.parse(localStorage.getItem('around_favorites') || '[]');
            
            if (isFav) {
              const updated = favorites.filter(id => id !== eventId);
              localStorage.setItem('around_favorites', JSON.stringify(updated));
              document.getElementById('fav-' + eventId).querySelector('svg').classList.remove('fill-red-500', 'text-red-500');
              document.getElementById('fav-text-' + eventId).textContent = 'Favori';
            } else {
              favorites.push(eventId);
              localStorage.setItem('around_favorites', JSON.stringify(favorites));
              document.getElementById('fav-' + eventId).querySelector('svg').classList.add('fill-red-500', 'text-red-500');
              document.getElementById('fav-text-' + eventId).textContent = 'Retiré';
            }
          };
          
          window.openDirections = function(lat, lng, address) {
            const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
            if (isIOS) {
              window.open('maps://maps.apple.com/?daddr=' + lat + ',' + lng);
            } else {
              window.open('https://www.google.com/maps/dir/?api=1&destination=' + lat + ',' + lng);
            }
          };
          
          window.shareEvent = function(eventId) {
            const event = ${JSON.stringify(events)}.find(e => e.id === eventId);
            if (!event) return;
            
            const shareData = {
              title: event.title,
              text: event.title + ' - ' + event.time,
              url: event.fbUrl
            };
            
            if (navigator.share) {
              navigator.share(shareData).catch(err => console.log('Share cancelled'));
            } else {
              navigator.clipboard.writeText(event.fbUrl);
              alert('Lien copié !');
            }
          };
        `
      }} />
    </>
  )
}
