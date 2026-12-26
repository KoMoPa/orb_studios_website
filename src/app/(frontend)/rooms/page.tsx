import type { Metadata } from 'next/types'
import React from 'react'
import { notFound } from 'next/navigation'
import { getCachedPayloadInstance } from '@/utilities/getGlobals'
import { RoomsArchive } from '@/components/RoomsArchive'
import { RoomCard } from '@/components/RoomCard'

export const dynamic = 'force-static'
export const revalidate = 600

export default async function Page() {
  notFound();
  const payload = await getCachedPayloadInstance()

  const rooms = await payload.find({
    collection: 'rooms',
    depth: 1,
    limit: 100,
    sort: 'order',
    overrideAccess: false,
    select: {
      title: true,
      slug: true,
      heroImage: true,
      heroTitle: true,
      infoBox: true,
    },
  })

  return (
    <div className="pt-24 pb-24">
      <div className="container mb-16">
        <div className="prose prose-invert max-w-none">
          <h1>Rooms</h1>
        </div>
      </div>

      <RoomsArchive rooms={rooms.docs} />

      <div className="container mt-6">
        <div className="flex flex-wrap justify-center gap-6">
          <div className="w-full md:w-1/2 lg:w-1/3">
            <RoomCard
              className="h-full"
              href="/activities"
              doc={{
                title: 'Explore Activities',
                slug: 'activities',
                heroImage: null,
                heroTitle: 'Explore Activities',
                infoBox: { area: 'See all the ways you can use ORB Studios' },
              }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export function generateMetadata(): Metadata {
  return {
    title: `Rooms`,
  }
}
