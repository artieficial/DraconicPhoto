import { useEffect } from 'react';

import Banner from '@body/banner';
import AlbumList from '@/components/albums/albumList';
import Contact from '@/components/contact/contact';
import { albums, featuredImages } from '@data/albums';

const Home = () => {
    // Built pages already have this title; this keeps it right when moving between pages.
    useEffect(() => { document.title = 'Draconic Photo'; }, []);

    return <>
        <Banner images={featuredImages} />
        <AlbumList albums={albums} tabSide="right" />
        <Contact />
    </>;
};

export default Home;
