import { useState, type KeyboardEvent } from 'react'
import { ChevronLeftLarge, ChevronRightLarge } from '@coolicons/react'
import Icon from './Icon'
import './Hero.css'

import slides from '../data/carouselContent.json'

export default function Hero() {
    const [activeIndex, setActiveIndex] = useState(0)
    const activeSlide = slides[activeIndex]

    function showPreviousSlide() {
        setActiveIndex((index) => (index - 1 + slides.length) % slides.length)
    }

    function showNextSlide() {
        setActiveIndex((index) => (index + 1) % slides.length)
    }

    function handleCarouselKeyDown(event: KeyboardEvent<HTMLElement>) {
        if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return

        if (event.key === 'ArrowLeft') {
            event.preventDefault()
            showPreviousSlide()
        } else if (event.key === 'ArrowRight') {
            event.preventDefault()
            showNextSlide()
        }
    }

    return (
        <section
            className="hero-carousel"
            aria-label="Featured"
            aria-roledescription="carousel"
            aria-keyshortcuts="ArrowLeft ArrowRight"
            tabIndex={0}
            onKeyDown={handleCarouselKeyDown}
        >
            <div className={`hero-slide hero-slide--${activeIndex}`}>
                <img
                    key={activeSlide.image}
                    className="hero-slide__image"
                    src={activeSlide.image}
                    alt={activeSlide.imageAlt}
                    fetchPriority="high"
                />

                {'content' in activeSlide && activeSlide.content && (
                    <img
                        key={activeSlide.content}
                        className="hero-slide__content"
                        src={activeSlide.content}
                        alt=""
                        fetchPriority="high"
                    />
                )}

                <div className="hero-slide__controls">
                    <button
                        className="hero-slide__arrow left"
                        type="button"
                        onClick={showPreviousSlide}
                        aria-label="Previous slide"
                    >
                        <Icon icon={ChevronLeftLarge} size={20} aria-hidden="true" />
                    </button>
                    <div className="hero-slide__dots" aria-label="Choose a slide">
                        {slides.map((slide, index) => (
                            <button
                                key={slide.image}
                                className={`hero-slide__dot${index === activeIndex ? ' is-active' : ''}`}
                                type="button"
                                onClick={() => setActiveIndex(index)}
                                aria-label={`Go to slide ${index + 1}`}
                                aria-current={index === activeIndex ? 'true' : undefined}
                            />
                        ))}
                    </div>
                    <button
                        className="hero-slide__arrow right"
                        type="button"
                        onClick={showNextSlide}
                        aria-label="Next slide"
                    >
                        <Icon icon={ChevronRightLarge} size={20} aria-hidden="true" />
                    </button>
                </div>
            </div>
        </section>
    )
}