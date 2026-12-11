import { Album } from '@data/albums';
import AlbumTile, { TabSide } from './albumTile';

interface AlbumListProps {
    albums: Album[];
    tabSide?: TabSide;
}

const AlbumList = ({ albums, tabSide = 'right' }: AlbumListProps) => (
    <section className="album-list container py-5">
        {albums.map(album => (
            <AlbumTile key={album.id} album={album} tabSide={tabSide} />
        ))}
    </section>
);

export default AlbumList;
