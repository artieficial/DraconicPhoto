export interface Person {
    /** Name shown on the back of the photo tile. */
    name: string;
    /** Link to their social media. */
    link: string;
}

export interface People {
    ahcer: Person;
    archer: Person;
    arx: Person;
    auz: Person;
    bendo: Person;
    bingsu: Person;
    cam: Person;
    caol: Person;
    cypress: Person;
    dekks: Person;
    dragony: Person;
    driud: Person;
    duul: Person;
    hiro: Person;
    jei: Person;
    kepler: Person;
    kilte: Person;
    maka: Person;
    mallow: Person;
    mei: Person;
    miki: Person;
    milo: Person;
    naomi: Person;
    pip: Person;
    rakkarn: Person;
    raleigh: Person;
    reiken: Person;
    rishin: Person;
    sora: Person;
    sorrel: Person;
    starburst: Person;
    vee: Person;
    vergil: Person;
    zarafa: Person;
}

const PeopleData: People = {
    ahcer: {
        name: 'Ahcer',
        link: 'https://www.furtrack.com/index/ahcer',
    },
    archer: {
        name: 'Archer',
        link: 'https://www.furtrack.com/index/archer_(red_panda)',
    },
    arx: {
        name: 'Arx',
        link: 'https://www.furtrack.com/index/arx',
    },
    auz: {
        name: 'Auz',
        link: 'https://www.furtrack.com/index/auzbuzzard',
    },
    bendo: {
        name: 'Bendo',
        link: 'https://www.furtrack.com/index/bendo',
    },
    bingsu: {
        name: 'Bingsu',
        link: 'https://www.furtrack.com/index/bingsu',
    },
    cam: {
        name: 'Cam',
        link: 'https://www.furtrack.com/index/cam_(dog)',
    },
    caol: {
        name: 'Caol',
        link: 'https://www.furtrack.com/index/caol',
    },
    cypress: {
        name: 'Cypress',
        link: 'https://www.furtrack.com/index/cypress_(tiger)',
    },
    dekks: {
        name: 'Dekks',
        link: 'https://www.furtrack.com/index/dekks_(orange_tabby)',
    },
    dragony: {
        name: 'Dragony',
        link: 'https://www.furtrack.com/index/dragony',
    },
    driud: {
        name: 'Driud',
        link: 'https://www.furtrack.com/index/driud',
    },
    duul: {
        name: 'Duul',
        link: 'https://www.furtrack.com/index/duuligan',
    },
    hiro: {
        name: 'Hiro',
        link: 'https://www.furtrack.com/index/hiro_(chimera)',
    },
    kepler: {
        name: 'Kepler',
        link: 'https://www.furtrack.com/index/kepler_(fox)',
    },
    jei: {
        name: 'Jei',
        link: 'https://www.furtrack.com/index/jei',
    },
    kilte: {
        name: 'Kilte',
        link: 'https://www.furtrack.com/index/kilte',
    },
    maka: {
        name: 'Maka',
        link: 'https://www.furtrack.com/index/maka_(manokit)',
    },
    mallow: {
        name: 'Mallow',
        link: 'https://www.furtrack.com/index/dutchmallowdragon',
    },
    mei: {
        name: 'Mei',
        link: 'https://www.furtrack.com/index/meiwoof',
    },
    miki: {
        name: 'Miki',
        link: 'https://www.furtrack.com/index/miki',
    },
    milo: {
        name: 'Milo',
        link: 'https://www.furtrack.com/index/milo_proponyl',
    },
    naomi: {
        name: 'Naomi',
        link: 'https://www.furtrack.com/index/naomi_bun',
    },
    pip: {
        name: 'Pip',
        link: 'https://www.furtrack.com/index/pip_malamute',
    },
    raleigh: {
        name: 'Raleigh',
        link: 'https://www.furtrack.com/index/raleigh_(dog)',
    },
    rakkarn: {
        name: 'Rakkarn',
        link: 'https://www.furtrack.com/index/rakkarn',
    },
    reiken: {
        name: 'Reiken',
        link: 'https://www.furtrack.com/index/reiken',
    },
    rishin: {
        name: 'Rishin',
        link: 'https://www.furtrack.com/index/rishin',
    },
    sora: {
        name: 'Sora',
        link: 'https://www.furtrack.com/index/sora_(feline)',
    },
    sorrel: {
        name: 'Sorrel',
        link: 'https://www.furtrack.com/index/sorrel_(cat)',
    },
    starburst: {
        name: 'Starburst',
        link: 'https://www.furtrack.com/index/starburst_(shark)',
    },
    vee: {
        name: 'Vee',
        link: 'https://www.furtrack.com/index/vee_(cow)',
    },
    vergil: {
        name: 'Vergil',
        link: 'https://www.furtrack.com/index/vergil_(sergal)',
    },
    zarafa: {
        name: 'Zarafa',
        link: 'https://www.furtrack.com/index/zarafa',
    },
};

const IndividualPhotoshoot = (count: number, person: Person): Person[][] =>
    Array.from({ length: count }, () => [person]);

export const UnionSquarePeople: Person[][] = [
    [PeopleData.arx, PeopleData.dragony, PeopleData.milo, PeopleData.naomi, PeopleData.vee],
    [PeopleData.sora],
    [PeopleData.sora],
    [PeopleData.milo],
    [PeopleData.milo],
    [PeopleData.milo],
    [PeopleData.sora],
    [PeopleData.sora],
    [PeopleData.milo],
    [PeopleData.sora],
    [PeopleData.milo],
    [PeopleData.milo, PeopleData.sora],
    [PeopleData.milo],
    [PeopleData.sora],
    [PeopleData.sora],
    [PeopleData.milo],
    [PeopleData.sorrel],
    [PeopleData.rakkarn],
    [PeopleData.naomi],
    [PeopleData.bendo],
    [PeopleData.naomi],
    [PeopleData.driud],
    [PeopleData.bendo],
    [PeopleData.arx, PeopleData.dragony, PeopleData.milo, PeopleData.sora],
    [PeopleData.rakkarn],
    [PeopleData.dragony],
    [PeopleData.arx, PeopleData.bendo, PeopleData.dragony, PeopleData.driud, PeopleData.milo, PeopleData.naomi, PeopleData.rakkarn, PeopleData.vee],
    [PeopleData.naomi],
]

export const CommunicationsHillPeople: Person[][] = [
    [PeopleData.naomi],
    [PeopleData.cypress, PeopleData.naomi],
    [PeopleData.naomi],
    [PeopleData.naomi],
    [PeopleData.sora],
    [PeopleData.reiken],
    [PeopleData.reiken],
    [PeopleData.ahcer, PeopleData.dekks],
    [PeopleData.raleigh],
    [PeopleData.sora, PeopleData.vee],
    [PeopleData.starburst],
    [PeopleData.auz, PeopleData.ahcer, PeopleData.caol, PeopleData.cypress, PeopleData.dekks, PeopleData.mallow, PeopleData.naomi, PeopleData.raleigh, PeopleData.reiken, PeopleData.sora, PeopleData.starburst, PeopleData.vee],
    [PeopleData.caol],
    [PeopleData.auz, PeopleData.ahcer, PeopleData.caol, PeopleData.cypress, PeopleData.dekks, PeopleData.mallow, PeopleData.naomi, PeopleData.raleigh, PeopleData.reiken, PeopleData.sora, PeopleData.starburst, PeopleData.vee],
    [PeopleData.naomi],
    [PeopleData.raleigh],
    [PeopleData.auz],
    [PeopleData.cypress],
    [PeopleData.cypress],
    [PeopleData.auz],
    [PeopleData.auz],
    [PeopleData.reiken],
    [PeopleData.caol],
    [PeopleData.naomi],
    [PeopleData.naomi],
    [PeopleData.naomi],
    [PeopleData.caol, PeopleData.naomi],
    [PeopleData.auz, PeopleData.ahcer, PeopleData.caol, PeopleData.cypress, PeopleData.dekks, PeopleData.mallow, PeopleData.naomi, PeopleData.raleigh, PeopleData.reiken, PeopleData.sora, PeopleData.starburst, PeopleData.vee],
]

export const DoloresParkPeople: Person[][] = [
    [PeopleData.vergil],
    [PeopleData.archer],
    [PeopleData.archer, PeopleData.vergil],
    [PeopleData.archer],
    [PeopleData.archer, PeopleData.bingsu, PeopleData.cypress, PeopleData.vergil],
    [PeopleData.milo],
    [PeopleData.miki],
    [PeopleData.cypress],
    [PeopleData.bendo],
    [PeopleData.miki],
    [PeopleData.kilte, PeopleData.miki, PeopleData.milo, PeopleData.vergil],
    [PeopleData.milo],
    [PeopleData.archer],
    [PeopleData.auz, PeopleData.milo, PeopleData.vee],
    [PeopleData.vergil],
    [PeopleData.auz, PeopleData.vee]
]

export const AnthroconCypressPeople: Person[][] = IndividualPhotoshoot(11, PeopleData.cypress);

export const PetalsAndScalesPeople: Person[][] = [
    [PeopleData.maka],
    [PeopleData.jei, PeopleData.mei],
    [PeopleData.auz],
    [PeopleData.pip],
    [PeopleData.vee],
    [PeopleData.rishin],
    [PeopleData.rakkarn],
    [PeopleData.rishin, PeopleData.zarafa],
    [PeopleData.duul],
    [PeopleData.zarafa],
    [PeopleData.kepler],
    [PeopleData.kepler],
    [PeopleData.cam],
    [PeopleData.cam],
    [PeopleData.hiro],
    [PeopleData.duul],
    [PeopleData.zarafa],
    [PeopleData.duul],
    [PeopleData.kepler],
]

