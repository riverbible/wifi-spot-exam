import React, { useEffect, useRef } from 'react'
import useKakaoLoader from '../hooks/useKakaoLoader'
import { useFavoritesContext } from '../contexts/FavoritesContext'

export const getDirectionUrl = (spot) =>
  `https://map.kakao.com/link/to/${encodeURIComponent(spot.name)},${spot.lat},${spot.lng}`

const makeInfoHtml = (spot, fav) => `
  <div style="padding: 10px 12px; width: 220px; white-space: normal; word-break: keep-all; line-height: 1.4;">
    <div style="font-weight: 600; font-size: 13px; color: #0f172a;">
      <span style="color: ${fav ? '#f43f5e' : '#94a3b8'};">${fav ? '❤' : '♡'}</span>
      ${spot.name}
    </div>
    <div style="font-size: 11px; color: #64748b; margin-top: 4px;">
      ${spot.address || '-'}
    </div>
    <div style="font-size: 11px; color: #64748b; margin-top: 2px;">
      ${spot.phone || '-'}
    </div>
    <a href=${getDirectionUrl(spot)} target="_blank" rel="noreferror" class="mt-2 inline-block rounded bg-yellow-300 px-2 py-0.5 text-xs font-semibold text-slate-900">
      길찾기
    </a>
  </div>
`

const MapView = ({ selectedSpot, spots = [] }) => {
  const { isFavorite } = useFavoritesContext()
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
    if (!ready || !mapInstanceRef.current || !window.kakao?.maps?.LatLng) return

    const map = mapInstanceRef.current

    markersRef.current.forEach((m) => m.setMap(null))
    markersRef.current = []

    spots.forEach((spot) => {
      if (!spot.lat || !spot.lng) return
      const position = new window.kakao.maps.LatLng(Number(spot.lat), Number(spot.lng))
      const marker = new window.kakao.maps.Marker({ position, map })

      marker.spot = spot
      markersRef.current.push(marker)
      window.kakao.maps.event.addListener(marker, 'click', () => {
        if (infoRef.current) {
          infoRef.current.setContent(makeInfoHtml(spot, isFavorite(spot)))
          infoRef.current.open(map, marker)
        }
      })
    })
  }, [ready, spots, isFavorite])

  useEffect(() => {
    if (!ready || !selectedSpot || !window.kakao?.maps || !mapInstanceRef.current) return

    const map = mapInstanceRef.current
    const { lat, lng } = selectedSpot

    if (!lat || !lng) return

    const position = new window.kakao.maps.LatLng(Number(lat), Number(lng))
    map.setCenter(position)
    map.setLevel(3)

    const marker = markersRef.current.find(
      (m) => m.spot?.id === selectedSpot.id || m.spot?.name === selectedSpot.name
    )

    if (marker && infoRef.current) {
      infoRef.current.setContent(makeInfoHtml(selectedSpot, isFavorite(selectedSpot)))
      infoRef.current.open(map, marker)
    }
  }, [ready, selectedSpot, isFavorite])

  return (
    <div className='relative h-full w-full'>
      <div ref={mapRef} className='h-full w-full' />
      {!ready && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-slate-50 p-6 text-center">
          <div className="text-sm font-semibold text-slate-700">
            {error ? '지도를 불러오지 못했어요' : '지도를 불러오는 중....'}
          </div>
          {error && (
            <p className="max-w-xs text-xs leading-relaxed text-slate-500">
              {error.message} <br />
              .env 키 이름과 카카오 개발자 콘솔 도메인 localhost:5173
              카카오 맵 사용설정을 확인해 보세요
            </p>
          )}
        </div>
      )}
    </div>
  )
}

export default MapView