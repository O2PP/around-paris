'use client'

import { useState } from 'react'
import { FilterState } from '@/types/event'

interface FilterPanelProps {
  filters: FilterState
  onFilterChange: (filters: FilterState) => void
  onClose: () => void
}

export default function FilterPanel({ filters, onFilterChange, onClose }: FilterPanelProps) {
  const [localFilters, setLocalFilters] = useState(filters)

  const timeRanges = [
    { value: 'today', label: "Aujourd'hui" },
    { value: 'tomorrow', label: 'Demain' },
    { value: 'weekend', label: 'Ce weekend' },
    { value: 'week', label: 'Cette semaine' },
    { value: 'month', label: 'Ce mois' },
  ]

  const radiusOptions = [1, 2, 5, 10, 20]

  const handleApply = () => {
    onFilterChange(localFilters)
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center sm:justify-center">
      <div className="bg-dark-card w-full sm:max-w-md sm:rounded-xl rounded-t-2xl max-h-[80vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-dark-card border-b border-dark-border p-4 flex items-center justify-between">
          <h2 className="text-xl font-bold">Filtres</h2>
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
        <div className="p-4 space-y-6">
          {/* Time Range */}
          <div>
            <h3 className="font-semibold mb-3">Période</h3>
            <div className="grid grid-cols-2 gap-2">
              {timeRanges.map((range) => (
                <button
                  key={range.value}
                  onClick={() => setLocalFilters({ ...localFilters, timeRange: range.value as any })}
                  className={`py-3 px-4 rounded-lg font-medium transition-colors ${
                    localFilters.timeRange === range.value
                      ? 'bg-primary text-white'
                      : 'bg-dark-border text-gray-400 hover:bg-dark hover:text-white'
                  }`}
                >
                  {range.label}
                </button>
              ))}
            </div>
          </div>

          {/* Radius */}
          <div>
            <h3 className="font-semibold mb-3">Rayon de recherche</h3>
            <div className="space-y-3">
              <input
                type="range"
                min="1"
                max="20"
                step="1"
                value={localFilters.radius}
                onChange={(e) => setLocalFilters({ ...localFilters, radius: parseInt(e.target.value) })}
                className="w-full h-2 bg-dark-border rounded-lg appearance-none cursor-pointer accent-primary"
              />
              <div className="flex justify-between text-sm text-gray-400">
                {radiusOptions.map((r) => (
                  <span key={r} className={localFilters.radius === r ? 'text-primary font-semibold' : ''}>
                    {r}km
                  </span>
                ))}
              </div>
              <div className="text-center">
                <span className="text-2xl font-bold text-primary">{localFilters.radius} km</span>
              </div>
            </div>
          </div>

          {/* Reset */}
          <button
            onClick={() => setLocalFilters({ timeRange: 'today', radius: 1 })}
            className="w-full py-3 px-4 rounded-lg bg-dark-border hover:bg-dark text-gray-400 hover:text-white font-medium transition-colors"
          >
            Réinitialiser
          </button>
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-dark-card border-t border-dark-border p-4">
          <button
            onClick={handleApply}
            className="w-full btn-primary py-3"
          >
            Appliquer les filtres
          </button>
        </div>
      </div>
    </div>
  )
}
