'use client'

import { ChevronLeft, ChevronRight } from 'lucide-react'
import Image from 'next/image'

import { usePhotoCarousel } from './usePhotoCarousel'

export function PropertyCardPhotos({ images, title, priority }: {
  images: string[]
  title: string
  priority: boolean
}) {
  const { index, visibleIndex, positions, markReady, step } = usePhotoCarousel(images.length)

  return (
    <>
      {positions.map((position) => (
        <Image
          key={position}
          src={images[position]}
          alt=""
          fill
          sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 33vw"
          preload={priority && position === 0}
          fetchPriority={position === index ? undefined : 'low'}
          className={position === visibleIndex ? undefined : 'photo-frame--buffered'}
          onLoad={() => markReady(position)}
        />
      ))}
      <div role="group" aria-label={'Fotografii pentru ' + title}>
        <button className="property-card__photo-nav property-card__photo-nav--prev" type="button" onClick={() => step(-1)} aria-label="Fotografia anterioară">
          <ChevronLeft size={24} />
        </button>
        <button className="property-card__photo-nav property-card__photo-nav--next" type="button" onClick={() => step(1)} aria-label="Fotografia următoare">
          <ChevronRight size={24} />
        </button>
      </div>
    </>
  )
}
