
export interface JewelryItem {
    name: string;
    description: string;
    price: string;
    material: string;
    stones: string;
    icon: string;
}

export interface CollectionData {
    title: string;
    subtitle: string;
    heroImage?: string;
    items: JewelryItem[];
}

export const jewelryData: Record<string, CollectionData> = {
    'joyeria': {
        title: 'Joyería Fina',
        subtitle: 'Collection Générale',
        items: [
            {
                name: 'Set Constellation',
                description: 'Ensemble exclusif comprenant collier, boucles d\'oreilles et bague ornés de diamants blancs sertis dans de l\'or blanc 18 carats. Un design qui capture l\'élégance stellaire et la perfection intemporelle.',
                price: '$125,000 MXN',
                material: 'Or blanc 18k',
                stones: 'Diamants blancs',
                icon: '◇'
            },
            {
                name: 'Broche Imperial',
                description: 'Broche vintage orné de saphirs et diamants en or jaune. Pièce de collection inspirée de la joaillerie Art Déco, symbole d\'élégance et de raffinement.',
                price: '$95,000 MXN',
                material: 'Or jaune 18k',
                stones: 'Saphirs et diamants',
                icon: '◊'
            },
            {
                name: 'Gargantilla Renaissance',
                description: 'Collier ras-du-cou élaboré avec des perles de culture et des détails en or rose. L\'élégance classique réinventée avec une touche contemporaine.',
                price: '$78,000 MXN',
                material: 'Or rose 18k',
                stones: 'Perles de culture',
                icon: '◈'
            }
        ]
    },
    'anillos': {
        title: 'Bagues',
        subtitle: 'Symboles d\'Éternité',
        heroImage: '/images/anillos-hero.jpeg',
        items: [
            {
                name: 'Bague Lumière',
                description: 'Bague de fiançailles avec saphir bleu central entouré de diamants en or blanc. Un symbole d\'amour éternel qui capture la lumière et l\'élégance.',
                price: '$145,000 MXN',
                material: 'Or blanc 18k',
                stones: 'Saphir bleu et diamants',
                icon: '○'
            },
            {
                name: 'Alliance Éternité',
                description: 'Alliance ornée de diamants sertis sur tout le pourtour. La perfection dans chaque détail pour célébrer un amour sans fin.',
                price: '$89,000 MXN',
                material: 'Platine',
                stones: 'Diamants',
                icon: '◇'
            },
            {
                name: 'Solitaire Royal',
                description: 'Bague solitaire avec diamant taille brillant serti sur six griffes. Un classique intemporel qui incarne l\'élégance pure.',
                price: '$175,000 MXN',
                material: 'Platine',
                stones: 'Diamant 1.5ct',
                icon: '◊'
            },
            {
                name: 'Trilogie Romance',
                description: 'Bague trilogie représentant passé, présent et futur avec trois diamants parfaits. L\'histoire d\'amour éternelle en trois actes.',
                price: '$112,000 MXN',
                material: 'Or blanc 18k',
                stones: 'Trois diamants',
                icon: '◈'
            }
        ]
    },
    'collares': {
        title: 'Colliers',
        subtitle: 'Élégance au Cou',
        heroImage: '/images/collares-hero.jpeg',
        items: [
            {
                name: 'Collier Étoile',
                description: 'Collier avec pendentif en forme d\'étoile serti de diamants sur une chaîne délicate en or blanc. Brille de sa propre lumière.',
                price: '$98,000 MXN',
                material: 'Or blanc 18k',
                stones: 'Diamants blancs',
                icon: '✦'
            },
            {
                name: 'Rivière Luxe',
                description: 'Collier rivière avec diamants gradués qui s\'écoulent en parfaite harmonie. Le luxe incomparable dans sa forme la plus pure.',
                price: '$385,000 MXN',
                material: 'Platine',
                stones: 'Diamants gradués',
                icon: '◇'
            },
            {
                name: 'Perle Baroque',
                description: 'Collier de perles baroques avec fermoir en or rose et diamants. La sophistication naturelle sublimée par l\'art joaillier.',
                price: '$125,000 MXN',
                material: 'Or rose 18k',
                stones: 'Perles baroques',
                icon: '○'
            },
            {
                name: 'Pendentif Mystique',
                description: 'Pendentif avec émeraude centrale entourée d\'un halo de diamants. Mystère et élégance en parfaite harmonie.',
                price: '$165,000 MXN',
                material: 'Or jaune 18k',
                stones: 'Émeraude et diamants',
                icon: '◊'
            }
        ]
    },
    'pulseras': {
        title: 'Bracelets',
        subtitle: 'Délicatesse au Poignet',
        heroImage: '/images/pulseras-hero.jpeg',
        items: [
            {
                name: 'Bracelet Céleste',
                description: 'Bracelet tennis avec diamants en ligne parfaite. L\'élégance qui ne se démode jamais, symbole de raffinement absolu.',
                price: '$215,000 MXN',
                material: 'Platine',
                stones: 'Diamants',
                icon: '◇'
            },
            {
                name: 'Bracelet Serpenti',
                description: 'Bracelet inspiré de la forme du serpent avec écailles en or et yeux d\'émeraude. Symbole de sagesse et de transformation.',
                price: '$156,000 MXN',
                material: 'Or jaune 18k',
                stones: 'Émeraudes',
                icon: '◈'
            },
            {
                name: 'Chaîne Délicate',
                description: 'Bracelet chaîne fine avec charm en diamant. Le minimalisme sophistiqué à son apogée.',
                price: '$65,000 MXN',
                material: 'Or blanc 18k',
                stones: 'Diamant',
                icon: '○'
            },
            {
                name: 'Jonc Héritage',
                description: 'Bracelet rigide avec gravures artisanales et saphirs incrustés. Un héritage familial qui traverse les générations.',
                price: '$189,000 MXN',
                material: 'Or rose 18k',
                stones: 'Saphirs',
                icon: '◊'
            }
        ]
    },
    'aretes': {
        title: 'Boucles d\'Oreilles',
        subtitle: 'Cadre Parfait du Visage',
        items: [
            {
                name: 'Boucles Aurore',
                description: 'Boucles d\'oreilles avec perles australiennes et détails en or rose. La luminosité naturelle sublimée par l\'excellence.',
                price: '$92,000 MXN',
                material: 'Or rose 18k',
                stones: 'Perles australiennes',
                icon: '○'
            },
            {
                name: 'Puces Brillance',
                description: 'Boucles d\'oreilles solitaires avec diamants taille brillant en serti martini. Le classique parfait pour toutes les occasions.',
                price: '$135,000 MXN',
                material: 'Platine',
                stones: 'Diamants 1ct chacun',
                icon: '◇'
            },
            {
                name: 'Pendantes Opulence',
                description: 'Boucles d\'oreilles longues type chandelier avec cascade de diamants. Le drame et l\'élégance dans leur expression ultime.',
                price: '$245,000 MXN',
                material: 'Or blanc 18k',
                stones: 'Diamants',
                icon: '◊'
            },
            {
                name: 'Créoles Moderne',
                description: 'Créoles contemporaines avec pavage de diamants. La polyvalence sophistiquée pour la femme moderne.',
                price: '$118,000 MXN',
                material: 'Or jaune 18k',
                stones: 'Diamants pavés',
                icon: '◈'
            }
        ]
    },
    'edicion-limitada': {
        title: 'Édition Limitée',
        subtitle: 'Pièces Uniques de Collection',
        items: [
            {
                name: 'Diadème Impérial',
                description: 'Diadème unique avec diamants et saphirs dans un design Art Nouveau. Seulement 3 pièces dans le monde. Chef-d\'œuvre de haute joaillerie.',
                price: '$1,850,000 MXN',
                material: 'Platine',
                stones: 'Diamants et saphirs',
                icon: '◊'
            },
            {
                name: 'Broche Phoenix',
                description: 'Broche sculpturale représentant un phénix avec rubis, diamants et émail. Une pièce de musée qui symbolise la renaissance et l\'éternité.',
                price: '$975,000 MXN',
                material: 'Or jaune 18k',
                stones: 'Rubis et diamants',
                icon: '◇'
            },
            {
                name: 'Parure Maharaja',
                description: 'Ensemble complet inspiré de la royauté indienne avec émeraudes colombiennes. L\'exclusivité absolue pour les connaisseurs.',
                price: '$2,350,000 MXN',
                material: 'Or 24k et platine',
                stones: 'Émeraudes colombiennes',
                icon: '◈'
            }
        ]
    }
};
