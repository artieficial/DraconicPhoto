import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';

import Banner from '@body/banner';
import Gallery from '@/components/gallery/gallery';
import { findAlbum, formatAlbumDate } from '@data/albums';

const AlbumPage = () => {
    const { id } = useParams();
    const album = findAlbum(id);
    const headerImages = useMemo(() => (album ? [album.header ?? album.cover] : []), [album]);

    if (!album) {
        return (
            <div className="vh-100 d-flex flex-column align-items-center justify-content-center text-light">
                <h1 className="mb-3">Album not found</h1>
                <Link to="/" className="link-light">Back to all albums</Link>
            </div>
        );
    }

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
