import React, { useEffect } from 'react'

const AboutPage = () => {
  useEffect(() => {
    document.title = '이용안내 | Parking Spot'
  }, [])

  return (
    <div className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
      <h1 className="text-xl font-bold text-slate-900">About</h1>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">
        Parking Spot은 주변 공영·민영 주차장의 위치와 운영 정보를 지도에서 한눈에 찾을 수 있는 서비스입니다.
      </p>
      <ul className="mt-6 grid gap-3 text-sm sm:grid-cols-3">
        <li className="rounded-xl bg-slate-50 p-4">
          <b className="block text-blue-600">검색</b>
          주차장명·도로명 주소로 찾기
        </li>
        <li className="rounded-xl bg-slate-50 p-4">
          <b className="block text-blue-600">지도</b>
          카카오맵 마커와 상세 정보 확인
        </li>
        <li className="rounded-xl bg-slate-50 p-4">
          <b className="block text-blue-600">즐겨찾기</b>
          자주 이용하는 주차장 저장
        </li>
      </ul>
    </div>
  )
}

export default AboutPage