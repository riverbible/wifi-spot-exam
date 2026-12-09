import React, { useEffect, useRef } from 'react'
import useKakaoLoader from '../hooks/useKakaoLoader'

const MapView = ({ selectedSpot, spots = [] }) => {
  const mapRef = useRef(null)
  const mapInstanceRef = useRef(null)
  const markersRef = useRef([])
  const infoRef = useRef(null)
  const { ready, error } = useKakaoLoader()

  useEffect(() => {
    if (!ready || !mapRef.current || mapInstanceRef.current) return
    if (!window.kakao?.maps?.LatLng) return

    const { kakao } = window

    mapInstanceRef.current = new kakao.maps.Map(mapRef.current, {
      center: new kakao.maps.LatLng(37.537679, 126.850354),
      level: 7,
    })

    infoRef.current = new kakao.maps.InfoWindow({
      zIndex: 10,
      removable: true,
    })
  }, [ready])

  useEffect(() => {
    if (!ready || !mapRef.current || mapInstanceRef.current) return

    const map = mapInstanceRef.current

    markersRef.current.forEach((m) => m.setMap(null))
    markersRef.current = []

    spots.forEach((spot) => {
      if (!spot.lat || !spot.lng) return;
      const position = new window.kakao.maps.LatLng(Number(spot.lat), Number(spot.lng))
      const marker = new window.kakao.maps.Marker({ position, map })

      marker.spot = spot
      markersRef.current.push(marker)
      window.kakao.maps.event.addListener(marker, 'click', () => {
        if (infoRef.current) {
          infoRef.current.setContent(
            `<div class="p-2 min-w-[160px]">
              <div class="font-semibold text-sm">${spot.name}</div>
              <div class="text-xs text-slate-500 mt-1">${spot.address || '-'}</div>
              <div class="text-xs text-slate-500">${spot.phone || '-'}</div>
            </div>
            `
          )
          infoRef.current.open(map, marker)
        }
      })
    })
  }, [])

  useEffect(() => {
    if (!ready || !selectedSpot || !window.kakao?.maps || !mapInstanceRef.current) return

    const map = mapInstanceRef.current
    const { lat, lng } = selectedSpot

    if (!lat || !lng) return

    const position = new window.kakao.maps.LatLng(Number(lat), Number(lng))
    map.setCenter(position)
    map.setLevel(3)

    const marker = markersRef.current.find(
      (m) => m.spot?.name == selectedSpot.name
    )

    if (marker && infoRef.current) {
      infoRef.current.setContent(
        `
          <div class="p-2 min-w-[160px]">
            <div class="font-semibold text-sm">${selectedSpot.name}</div>
            <div class="text-xs text-slate-500 mt-1">${selectedSpot.address || '-'}</div>
            <div class="text-xs text-slate-500">${selectedSpot.phone || '-'}</div>
          </div>
        `
      )
    }
  }, [ready, selectedSpot])

  return (
    <div className='relative h-full w-full'>
      <div ref={mapRef} className='h-full w-full' />
    </div>
  )
}

export default MapView
