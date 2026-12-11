import { useEffect, useState } from 'react';

import { HeaderImage } from '@data/albums';

const CAROUSEL_INTERVAL_MS = 15_000;

interface BannerProps {
    /** One image shows a still header; two or more cross-fade every 15 seconds. */
    images: HeaderImage[];
}

const Banner = ({ images }: BannerProps) => {
    const [active, setActive] = useState(0);

    useEffect(() => {
        setActive(0);
        if (images.length < 2) return;
        const timer = window.setInterval(
            () => setActive(index => (index + 1) % images.length),
            CAROUSEL_INTERVAL_MS,
        );
        return () => window.clearInterval(timer);
    }, [images]);

    return (
        <div className="banner-wrapper vh-100 w-100 overflow-hidden z-0 position-relative">
            {images.map((image, index) => {
                const { src, offset } = typeof image === 'string' ? { src: image, offset: undefined } : image;
                return <img
                    key={`${src}-${index}`}
                    className={`banner banner-slide ${index === active ? 'active' : ''}`}
                    src={src}
                    // Horizontal position when the screen is too narrow for the whole image.
                    style={{ objectPosition: `${offset ?? 50}% 50%` }}
                    alt=""
                    aria-hidden={index !== active}
                />;
            })}
        </div>
    );
};

export default Banner;
