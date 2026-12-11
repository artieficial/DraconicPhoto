import { useEffect, useMemo } from 'react';
import { useParams } from 'react-router-dom';

import Banner from '@body/banner';
import Gallery from '@/components/gallery/gallery';
import { findAlbum, formatAlbumDate } from '@data/albums';
import NotFound from './notFound';

const AlbumPage = () => {
    const { id } = useParams();
    const album = findAlbum(id);
    const headerImages = useMemo(
        () => (album ? [{ src: album.header ?? album.cover, offset: album.headerOffset }] : []),
        [album],
    );

    // Built pages already have this title; this keeps it right when moving between pages.
    useEffect(() => {
        if (album) document.title = `${album.name} · Draconic Photo`;
    }, [album]);

    if (!album) return <NotFound />;

    return (
        <>
            <Banner images={headerImages} />
            <header className="album-heading container-xxl text-light text-center pt-5">
                <h1 className="display-4 fw-semibold mb-1">{album.name}</h1>
                <p className="fs-5 text-white-50 mb-0">{formatAlbumDate(album)}</p>
            </header>
            <Gallery photos={album.photos} />
        </>
    );
};

export default AlbumPage;
