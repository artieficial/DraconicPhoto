import { RefObject, useCallback, useEffect, useMemo, useRef, useState } from 'react';

import { Photo, photoSize } from '@data/albums';
import { balanceColumns } from './balanceColumns';
import GalleryTile from './galleryTile';
import Lightbox from './lightbox';

const MAX_COLUMNS = 3;

const columnsForWidth = (width: number) => Math.min(MAX_COLUMNS, width < 576 ? 1 : width < 992 ? 2 : 3);

const useColumnCount = () => {
    const [count, setCount] = useState(() => columnsForWidth(window.innerWidth));
    useEffect(() => {
        const onResize = () => setCount(columnsForWidth(window.innerWidth));
        window.addEventListener('resize', onResize);
        return () => window.removeEventListener('resize', onResize);
    }, []);
    return count;
};

/**
 * The gallery's gap between tiles as a fraction of a column's width, kept up to date as the
 * gallery resizes. Balancing needs it: gaps add up differently in columns of different lengths.
 */
const useGapRatio = (gallery: RefObject<HTMLElement | null>, columnCount: number) => {
    const [ratio, setRatio] = useState(0.05);
    useEffect(() => {
        const element = gallery.current;
        if (!element) return;
        const measure = () => {
            const style = getComputedStyle(element);
            const gap = parseFloat(style.columnGap) || 0;
            const inner = element.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
            const columnWidth = (inner - gap * (columnCount - 1)) / columnCount;
            if (columnWidth > 0) setRatio(Math.round((gap / columnWidth) * 1000) / 1000);
        };
        const observer = new ResizeObserver(measure);
        observer.observe(element);
        return () => observer.disconnect();
    }, [gallery, columnCount]);
    return ratio;
};

/** Splits photos into columns that end at (nearly) the same height; see balanceColumns. */
const distribute = (photos: Photo[], columnCount: number, gapRatio: number) => {
    const unsized: string[] = [];
    const heights = photos.map(photo => {
        const size = photoSize(photo);
        if (!size) unsized.push(photo.src);
        return size ? size.height / size.width : 2 / 3;
    });
    if (unsized.length) {
        // Usually a dev server started before these photos were added: restart it.
        console.warn(`Gallery: no size known for ${unsized.length} photo(s), so columns may not balance. ` +
            'Photos must be under assets/images, or have width and height set.', unsized);
    }
    return balanceColumns(heights, columnCount, gapRatio).map(column =>
        column.map(index => ({ photo: photos[index], index })),
    );
};

interface GalleryProps {
    photos: Photo[];
}

const Gallery = ({ photos }: GalleryProps) => {
    const galleryRef = useRef<HTMLElement>(null);
    const columnCount = useColumnCount();
    const gapRatio = useGapRatio(galleryRef, columnCount);
    const columns = useMemo(() => distribute(photos, columnCount, gapRatio), [photos, columnCount, gapRatio]);
    const [lightbox, setLightbox] = useState<{ index: number; image: HTMLImageElement } | null>(null);
    const closeLightbox = useCallback(() => setLightbox(null), []);

    return (
        <section ref={galleryRef} className="gallery container-xxl py-5">
            {columns.map((column, columnIndex) => (
                <div key={columnIndex} className="gallery-column">
                    {column.map(({ photo, index }) => (
                        <GalleryTile
                            key={index}
                            photo={photo}
                            inLightbox={lightbox?.index === index}
                            onOpen={image => !lightbox && setLightbox({ index, image })}
                        />
                    ))}
                </div>
            ))}
            {lightbox && <Lightbox source={lightbox.image} onClosed={closeLightbox} />}
        </section>
    );
};

export default Gallery;
