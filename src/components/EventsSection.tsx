import { useRef, useState, useEffect, useCallback } from 'react'
import { CircleHelp, ChevronLeftLarge, ChevronRightLarge } from '@coolicons/react'
import Icon from './Icon'
import EventCard from './EventCard'
import { useLanguage } from '../controllers/LangController'
import Tooltip from './InfoIcon'
import InfoIcon from './InfoIcon'

interface EventItem {
    id?: string | number
    cover: string
    title: string
    date: string
    guest: string
    location: string
    isWide?: boolean
}

export default function EventsSection({ eventData }: { eventData: EventItem[] }) {
    const { t } = useLanguage()
    const trackRef = useRef<HTMLDivElement>(null)
    const [canScrollLeft, setCanScrollLeft] = useState(false)
    const [canScrollRight, setCanScrollRight] = useState(false)

    const updateScrollState = useCallback(() => {
        const el = trackRef.current
        if (!el) return

        const maxScrollLeft = el.scrollWidth - el.clientWidth
        setCanScrollLeft(el.scrollLeft > 1)
        setCanScrollRight(el.scrollLeft < maxScrollLeft - 1)
    }, [])

    useEffect(() => {
        const el = trackRef.current
        if (!el) return

        updateScrollState()

        const observer = new ResizeObserver(updateScrollState)
        observer.observe(el)
        Array.from(el.children).forEach((child) => observer.observe(child))

        return () => observer.disconnect()
    }, [eventData, updateScrollState])

    const scrollByStep = (direction: -1 | 1) => {
        const el = trackRef.current
        if (!el) return

        const step = Math.max(el.clientWidth * 0.8, 240)
        el.scrollBy({ left: direction * step, behavior: 'smooth' })
    }

    return (
        <section id="events">
            <div className="row header">
                <h2>{t.sections.events}</h2>
                <InfoIcon message={t.info.events}/>

            </div>

            <div
                ref={trackRef}
                onScroll={updateScrollState}
                className="row carousel-track"
            >
                {eventData.map((event, index) => (
                    <EventCard
                        key={event.id ?? index}
                        cover={event.cover}
                        title={event.title}
                        date={event.date}
                        guest={event.guest}
                        location={event.location}
                        isWide={event.isWide}
                    />
                ))}
            </div>

            {(canScrollLeft || canScrollRight) && (
                <div className="controls">
                    <button
                        type="button"
                        className="arrow"
                        onClick={() => scrollByStep(-1)}
                        disabled={!canScrollLeft}
                        aria-label={t.sections.previousEvents}
                    >
                        <Icon icon={ChevronLeftLarge} />
                    </button>
                    <button
                        type="button"
                        className="arrow"
                        onClick={() => scrollByStep(1)}
                        disabled={!canScrollRight}
                        aria-label={t.sections.nextEvents}
                    >
                        <Icon icon={ChevronRightLarge} />
                    </button>
                </div>
            )}
        </section>
    )
}