import React, { useEffect, useMemo, useState } from 'react'
import { useLocation } from 'react-router-dom' // 1. useLocation 추가
import MapView from '../components/MapView'
import parkingLotData from '../assets/parkingLot.json'

const MapPage = () => {
  const { state } = useLocation() // 2. 라우터 state 꺼내기
  const [input, setInput] = useState('')
  const [q, setQ] = useState('')
  const [selectedSpot, setSelectedSpot] = useState(null)

  // 한글 키를 영어 변수명으로 변환하여 정리
  const parkingList = useMemo(() => {
    const rawRecords = parkingLotData.records || []

    return rawRecords.map((item, idx) => ({
      id: item.주차장관리번호 || idx,
      name: item.주차장명 || '이름 없음',
      address: item.소재지도로명주소 || item.소재지지번주소 || '',
      category: item.주차장구분 || '', // 공영 / 민영
      type: item.주차장유형 || '',     // 노외 / 노상
      feeType: item.요금정보 || '',    // 유료 / 무료
      capacity: item.주차구획수 || '',
      phone: item.전화번호 || '',
      lat: Number(item.위도),
      lng: Number(item.경도),
    }))
  }, [])

  // 다른 페이지(예: 즐겨찾기)에서 선택된 주차장을 넘겨받았을 때 처리
  useEffect(() => {
    if (state?.selectedSpot) {
      setSelectedSpot(state.selectedSpot) // 3. selectedSpot(...) -> setSelectedSpot(...) 수정
    }
  }, [state?.selectedSpot])

  // 검색 필터링
  const filtered = useMemo(() => {
    const keyword = q.trim().toLowerCase()
    if (!keyword) return parkingList.slice(0, 50)

    return parkingList
      .filter((item) =>
        `${item.name} ${item.address}`.toLowerCase().includes(keyword)
      )
      .slice(0, 50)
  }, [q, parkingList])

  // 4. return 추가 및 콤마(,)로 두 객체 비교하도록 수정
  const isSameSpot = (a, b) => {
    return (
      a?.name === b?.name &&
      a?.lat === b?.lat &&
      a?.lng === b?.lng
    )
  }

  const spotsToShow = useMemo(() => {
    if (!selectedSpot) return filtered

    if (filtered.some((f) => isSameSpot(f, selectedSpot))) {
      return filtered
    }
    return [selectedSpot, ...filtered]
  }, [filtered, selectedSpot])

  const onClickSearch = () => {
    setQ(input)
    setInput('')
  }

  return (
    <div className='grid gap-4 lg:h-[calc(100vh-2rem)] lg:grid-cols-[360px_minmax(0,1fr)]'>
      <section className='flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm'>
        <div className='border-b border-slate-100 px-5 py-3'>
          <h1 className='text-base font-bold'>Map</h1>
          <p className='text-xs text-slate-500'>마커나 목록을 누르면 위치를 보여줘요</p>
        </div>
        <div className='grid h-[45vh] place-items-center bg-slate-50 lg:h-auto lg:flex-1'>
          <MapView selectedSpot={selectedSpot} spots={spotsToShow} />
        </div>
      </section>

      <aside className='flex min-h-0 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:order-first'>
        <div className='px-5 pt-4'>
          <h2 className='text-base font-bold'>Parking Lot</h2>
          <p className='mt-1 text-xs text-slate-500'>
            전체 {parkingList.length.toLocaleString()}건 중{' '}
            <b className='text-blue-600'>
              {filtered.length}
            </b>
            건 표시
          </p>
        </div>

        <div className='flex gap-2 border-b border-slate-100 px-5 py-3'>
          <input
            type="text"
            value={input}
            onKeyDown={(e) => e.key === 'Enter' && onClickSearch()}
            onChange={(e) => {
              setInput(e.target.value)
              setQ(e.target.value)
            }}
            placeholder='주차장명이나 주소를 검색하세요'
            className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
          />
          <button
            className="shrink-0 rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
            onClick={onClickSearch}
          >
            검색
          </button>
        </div>

        <ul className="max-h-[60vh] flex-1 space-y-2 overflow-auto p-3 lg:max-h-none">
          {filtered.map((item, idx) => (
            <li
              onClick={() => setSelectedSpot(item)}
              key={item.id}
              className={`cursor-pointer rounded-xl border p-3 transition ${selectedSpot?.id === item.id
                  ? 'border-blue-500 bg-blue-50/60 ring-2 ring-blue-500/20'
                  : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                }`}
            >
              <div className='min-w-0'>
                <div className='truncate text-sm font-semibold'>
                  {item.name}
                </div>
                <div className='mt-0.5 truncate text-xs text-slate-500'>
                  {item.address}
                </div>
                <div className='mt-2 flex flex-wrap items-center gap-1.5 text-[11px]'>
                  {item.category && (
                    <span className='rounded-md bg-blue-50 px-1.5 py-0.5 font-medium text-blue-600'>
                      {item.category}
                    </span>
                  )}
                  {item.feeType && (
                    <span className='rounded-md bg-slate-100 px-1.5 py-0.5 text-slate-600'>
                      {item.feeType}
                    </span>
                  )}
                  {item.capacity && (
                    <span className='rounded-md bg-slate-100 px-1.5 py-0.5 text-slate-600'>
                      {item.capacity}면
                    </span>
                  )}
                  {item.phone && (
                    <span className='rounded-md bg-slate-100 px-1.5 py-0.5 text-slate-600'>
                      {item.phone}
                    </span>
                  )}
                </div>
              </div>
              <span className='text-xs text-slate-400'>0.{idx}km</span>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  )
}

export default MapPage