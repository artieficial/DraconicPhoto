export interface Person {
    /** Name shown on the back of the photo tile. */
    name: string;
    /** Link to their social media. */
    link: string;
}

export interface People {
    ahcer: Person;
    arx: Person;
    auz: Person;
    bendo: Person;
    caol: Person;
    cypress: Person;
    dekks: Person;
    dragony: Person;
    driud: Person;
    mallow: Person;
    milo: Person;
    naomi: Person;
    rakkarn: Person;
    raleigh: Person;
    reiken: Person;
    sora: Person;
    sorrel: Person;
    starburst: Person;
    vee: Person;
}

const PeopleData: People = {
    ahcer: {
        name: 'Ahcer',
        link: 'https://www.furtrack.com/index/ahcer',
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
    mallow: {
        name: 'Mallow',
        link: 'https://www.furtrack.com/index/dutchmallowdragon',
    },
    milo: {
        name: 'Milo',
        link: 'https://www.furtrack.com/index/milo_proponyl',
    },
    naomi: {
        name: 'Naomi',
        link: 'https://www.furtrack.com/index/naomi_bun',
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
};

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

