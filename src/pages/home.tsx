import Banner from '@body/banner';
import AlbumList from '@/components/albums/albumList';
import Contact from '@/components/contact/contact';
import { albums, featuredImages } from '@data/albums';

const Home = () => (
    <>
        <Banner images={featuredImages} />
        <AlbumList albums={albums} tabSide="right" />
        <Contact />
    </>
);

export default Home;
