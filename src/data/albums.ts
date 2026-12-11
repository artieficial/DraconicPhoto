import imageSizes from './imageSizes';

/**
 * Site content. Add your photos to assets/images and reference them here.
 *
 * Paths are relative to the site root (e.g. "assets/images/albums/foo/01.jpg").
 */

import { AnthroconCypressPeople, CommunicationsHillPeople, Person, PetalsAndScalesPeople, UnionSquarePeople } from '@data/people';

export interface Photo {
    src: string;
    alt?: string;
    /**
     * Pixel size of the image. Not needed for images under assets/images: their size is read
     * from the file at build time. Set these only to override that, or for images hosted elsewhere.
     */
    width?: number;
    height?: number;
    /** People in the photo, shown as links when the tile is flipped. */
    people?: Person[];
    /** Optional caption shown on the back of the tile. */
    description?: string;
}

export interface Album {
    /** Used in the URL: #/album/<id>. Keep it unique and URL-safe. */
    id: string;
    name: string;
    /** Image used for the album tile on the home page. */
    cover: string;
    /**
     * Which part of the cover shows in the wide (3:1) home page tile, from 0 (top edge)
     * to 100 (bottom edge). Defaults to 50, the middle.
     */
    coverOffset?: number;
    /** Full-screen header image on the album page. Defaults to the cover. */
    header?: string;
    /** 1–12 */
    month: number;
    year: number;
    photos: Photo[];
}

/**
 * Images for the home page header. One image shows a still header; two or more
 * turn it into a carousel that advances every 15 seconds.
 */
export const featuredImages: string[] = [
    'assets/images/banner.jpg',
];

// Sample content: replace with your own albums.
const sample = 'assets/images/banner.jpg';
const samplePhotos = (count: number): Photo[] =>
    Array.from({ length: count }, (_, i) => ({
        src: sample,
        alt: `Sample photo ${i + 1}`,
        people: i % 2 === 0
            ? [
                { name: 'Example Person', link: 'https://instagram.com/' },
                { name: 'Another Person', link: 'https://bsky.app/' },
            ]
            : undefined,
    }));

const createAlbum = (folder: string, prefix: string, count: number, people: Person[][]): Photo[] =>
    Array.from({ length: count }, (_, i) => ({
        src: `assets/images/albums/${folder}/${prefix}${i + 1}.jpg`,
        alt: `Photo ${i + 1}`,
        people: people[i],
    }));

export const albums: Album[] = [
    {
        id: 'union-square-album',
        name: 'Union Square',
        cover: 'assets/images/albums/union-square/union-square-11.jpg',
        coverOffset: 20,
        month: 12,
        year: 2026,
        photos: createAlbum('union-square', 'union-square-', 28, UnionSquarePeople),
    },
    {
        id: 'communications-hill-album',
        name: 'Communications Hill',
        cover: 'assets/images/albums/communications-hill/communications-hill-23.jpg',
        coverOffset: 10,
        month: 9,
        year: 2026,
        photos: createAlbum('communications-hill', 'communications-hill-', 28, CommunicationsHillPeople),
    },
    {
        id: 'dolores-park-album',
        name: 'Dolores Park',
        cover: 'assets/images/albums/dolores-park/dolores-park-4.jpg',
        coverOffset: 10,
        month: 8,
        year: 2026,
        photos: createAlbum('dolores-park', 'dolores-park-', 16, [[]]),
    },
    {
        id: 'anthrocon-cypress-album',
        name: 'Anthrocon Photoshoot',
        cover: 'assets/images/albums/anthrocon-cypress/anthrocon-cypress-6.jpg',
        month: 7,
        year: 2026,
        photos: createAlbum('anthrocon-cypress', 'anthrocon-cypress-', 11, AnthroconCypressPeople),
    },
    {
        id: 'petals-and-scales-album',
        name: 'Petals and Scales',
        cover: 'assets/images/albums/petals-and-scales/petals-and-scales-14.jpg',
        coverOffset: -10,
        month: 1,
        year: 2026,
        photos: createAlbum('petals-and-scales', 'petals-and-scales-', 19, PetalsAndScalesPeople),
    }
];

/**
 * A photo's pixel size: the width and height given in its entry if both are set, otherwise
 * the size read from the image file at build time. Undefined only for images that aren't
 * under assets/images (for example ones hosted elsewhere).
 */
export const photoSize = (photo: Photo): { width: number; height: number } | undefined => {
    if (photo.width && photo.height) return { width: photo.width, height: photo.height };
    const size = imageSizes[photo.src.replace(/^\.?\//, '')];
    return size && { width: size[0], height: size[1] };
};

export const findAlbum = (id: string | undefined) => albums.find(album => album.id === id);

export const formatAlbumDate = (album: Pick<Album, 'month' | 'year'>) =>
    new Date(album.year, album.month - 1).toLocaleString('en-US', { month: 'long', year: 'numeric' });
