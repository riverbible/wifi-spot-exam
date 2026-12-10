import React, { useEffect } from 'react'
import { useFavoritesContext } from '../contexts/FavoritesContext'
import { Link } from 'react-router-dom'

const FavoritesPage = () => {
  const { favorites, remove } = useFavoritesContext()

  useEffect(() => {
    document.title = '즐겨찾기 | Parking Spot'
  }, [])

  return (
    <div className='mx-auto max-w-4xl px-4 py-6 lg:py-8'>
      {/* 상단 타이틀 영역 */}
      <div>
        <h1 className='text-2xl font-bold tracking-tight text-slate-900'>
          Favorites
        </h1>
        <p className='mt-1 text-sm text-slate-500'>
          총 {favorites.length}개의 즐겨찾기
        </p>
      </div>

      {/* 즐겨찾기가 비어있을 때 */}
      {favorites.length === 0 ? (
        <div className='mt-6 flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center shadow-sm'>
          <div className='text-3xl'>🅿️</div>
          <p className='mt-3 text-sm font-semibold text-slate-700'>
            아직 즐겨찾기한 주차장이 없어요
          </p>
          <p className='mt-1 text-xs text-slate-400'>
            지도 화면에서 주차장 옆 하트(♡)를 눌러 저장해 보세요.
          </p>
          <Link
            to='/map'
            className='mt-4 rounded-xl bg-slate-100 px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-200'
          >
            지도에서 보기 →
          </Link>
        </div>
      ) : (
        /* 2열 카드 그리드 */
        <ul className='mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2'>
          {favorites.map((f, i) => (
            <li
              key={f.id || i}
              className='flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition hover:border-slate-300'
            >
              {/* 상단: 정보 + 하트 제거 버튼 */}
              <div className='flex items-start justify-between gap-3'>
                <div className='min-w-0 flex-1'>
                  <div className='truncate text-base font-bold text-slate-900'>
                    {f.name}
                  </div>
                  <p className='mt-1.5 truncate text-xs text-slate-500'>
                    {f.address || '주소 정보 없음'}
                  </p>
                  <p className='mt-1 text-xs text-slate-500'>
                    {f.phone || '-'}
                  </p>
                </div>

                <button
                  type='button'
                  onClick={() => remove(f)}
                  aria-label='즐겨찾기 제거'
                  title='즐겨찾기 제거'
                  className='shrink-0 cursor-pointer text-xl leading-none transition hover:scale-110 active:scale-95'
                >
                  ❤️
                </button>
              </div>

              {/* 하단: 전체 너비 지도에서 보기 버튼 */}
              <Link
                to='/map'
                state={{ selectedSpot: f }}
                className='mt-4 block w-full rounded-xl bg-slate-100 py-2.5 text-center text-xs font-semibold text-slate-700 transition hover:bg-slate-200'
              >
                지도에서 보기 →
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default FavoritesPage