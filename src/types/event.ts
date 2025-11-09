export interface Event {
  id: string
  title: string
  desc: string
  addr: string
  lat: number
  lng: number
  time: string
  fbUrl: string
  imgUrl: string
  pCount: number
}

export interface FilterState {
  timeRange: 'today' | 'tomorrow' | 'weekend' | 'week' | 'month' | 'custom'
  customStart?: Date
  customEnd?: Date
  radius: number // in km
}

export interface UserLocation {
  lat: number
  lng: number
  accuracy?: number
}
