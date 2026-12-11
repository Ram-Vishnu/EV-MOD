import { useState } from 'react';
import Image from 'next/image';
import Carousel from '../Carousel';
import { appSlides } from '../../lib/data';

export default function AppSlider() {
  const [activeSlide, setActiveSlide] = useState(0);

  return (
    <section id="app-slider" className="app-slider">
      <div className="container">
        <h2 className="section-heading">Connected app experience</h2>

        <div className="app-slider__layout">
          <div className="app-slider__phone" aria-label="App screen preview">
            {appSlides.map((slide, idx) => (
              <Image
                key={slide.title}
                src={slide.image}
                alt={`${slide.title} mobile app screen`}
                width={360}
                height={720}
                sizes="(max-width: 768px) 70vw, 320px"
                className={`app-slider__screen ${
                  activeSlide === idx ? 'is-active' : ''
                }`}
              />
            ))}
          </div>

          <div className="app-slider__carousel-wrap">
            <Carousel
              items={appSlides}
              loop
              showArrows
              ariaLabel="Connected app features"
              onChange={(idx) => setActiveSlide(idx)}
              renderItem={(slide) => (
                <div className="app-slider__slide">
                  <span className="eyebrow">Connected Tech</span>
                  <h3 className="app-slider__title">{slide.title}</h3>
                  <p className="app-slider__desc">{slide.description}</p>
                </div>
              )}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
