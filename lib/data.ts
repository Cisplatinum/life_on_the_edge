import { Character, GameEvent, Item, Job } from './types';

export const CHARACTERS: Character[] = [
    {
        id: 'immigrant',
        name: 'Mateo',
        title: 'Undocumented Immigrant',
        description: 'No status, no safety net. You live in the shadows. Constant fear of deportation.',
        initialStats: {
            cash: 100,
            credit: 300,
            sanity: 40,
            health: 60
        },
        perks: ['Shadow Worker: Can work jobs without ID check', 'Survivalist: Hunger drains health 20% slower'],
        startItems: []
    },
    {
        id: 'clerk',
        name: 'Robert',
        title: 'Laid-off Clerk',
        description: 'Recently divorced and fired. Zero savings. One bad week away from homelessness.',
        initialStats: {
            cash: 500,
            credit: 500,
            sanity: 50,
            health: 80
        },
        perks: ['Bureaucrat: +10% success in negotiations', 'Former Life: Starts with "Suit"'],
        startItems: ['suit']
    },
    {
        id: 'veteran',
        name: 'John',
        title: 'PTSD Veteran',
        description: 'Haunted by the past. High physical resilience, but your mind is a minefield.',
        initialStats: {
            cash: 200,
            credit: 400,
            sanity: 20,
            health: 90
        },
        perks: ['Combat Training: +20 Health max', 'Flashbacks: Random Sanity drops'],
        startItems: ['medals']
    }
];

export const SHOP_ITEMS: Item[] = [
    {
        id: 'bread',
        name: 'Stale Bread',
        price: 10,
        description: '+10 Health',
        effect: { health: 10 },
        resaleValue: 0
    },
    {
        id: 'medkit',
        name: 'Basic Medkit',
        price: 50,
        description: '+30 Health',
        effect: { health: 30 },
        resaleValue: 10
    },
    {
        id: 'alcohol',
        name: 'Cheap Vodka',
        price: 20,
        description: '+20 Sanity, -10 Health',
        effect: { sanity: 20, health: -10 },
        resaleValue: 5
    },
    {
        id: 'tent',
        name: 'Camping Tent',
        price: 150,
        description: 'A portable home. Prevents health loss from sleeping on streets.',
        resaleValue: 50
    },
    {
        id: 'bike',
        name: 'Used Bicycle',
        price: 100,
        description: 'Unlocks delivery jobs.',
        resaleValue: 30
    },
    {
        id: 'suit',
        name: 'Cheap Suit',
        price: 200,
        description: 'Required for office interviews.',
        resaleValue: 50
    },
    {
        id: 'apartment',
        name: 'Apartment Lease',
        price: 2000,
        description: 'A fixed address. Required for Normal Ending.',
        resaleValue: 0
    },
    {
        id: 'van',
        name: 'Used Van',
        price: 1500,
        description: 'Mobile home. Unlocks Nomad Ending.',
        resaleValue: 500
    }
];

export const JOBS: Job[] = [
    {
        id: 'dish_washer',
        title: 'Dishwasher',
        description: 'Backbreaking work in a humid kitchen. Cash only.',
        salary: 300,
        requirements: {
            health: 40
        },
        risk: 10
    },
    {
        id: 'uber_eats',
        title: 'Food Delivery',
        description: 'Gig economy work. Flexible but tiring.',
        salary: 400,
        requirements: {
            items: ['bike']
        },
        risk: 5
    },
    {
        id: 'construction',
        title: 'Day Laborer',
        description: 'Heavy lifting at construction sites.',
        salary: 500,
        requirements: {
            health: 70
        },
        risk: 20
    },
    {
        id: 'office_temp',
        title: 'Office Temp',
        description: 'Data entry and filing. Soul crushing but safe.',
        salary: 600,
        requirements: {
            credit: 600,
            items: ['suit'],
            sanity: 60
        },
        risk: 0
    }
];

export const EVENTS: GameEvent[] = [
    {
        id: 'police_check',
        type: 'credit',
        title: 'Random Check',
        description: 'Police are checking IDs at the subway station.',
        choices: [
            {
                id: 'run',
                text: 'Run away',
                effect: (stats) => ({ sanity: -10, health: -5 }),
                description: 'Risk injury and stress'
            },
            {
                id: 'show_id',
                text: 'Show ID',
                effect: (stats) => stats.credit < 400 ? { cash: -50, sanity: -20 } : { sanity: -5 },
                description: 'If low credit, get fined.'
            }
        ]
    },
    {
        id: 'sickness',
        type: 'health',
        title: 'Flu Season',
        description: 'You wake up with a burning fever.',
        choices: [
            {
                id: 'doctor',
                text: 'Go to clinic ($100)',
                effect: (stats) => ({ cash: -100, health: +10 }),
                description: '-$100, Recover'
            },
            {
                id: 'sleep',
                text: 'Sleep it off',
                effect: (stats) => ({ health: -15, sanity: -5 }),
                description: 'Health -15'
            }
        ]
    },
    {
        id: 'bad_news',
        type: 'sanity',
        title: 'Bad News',
        description: 'You see a news report about the economy crashing further.',
        choices: [
            {
                id: 'panic',
                text: 'Panic',
                effect: (stats) => ({ sanity: -15 }),
                description: 'Sanity -15'
            },
            {
                id: 'ignore',
                text: 'Ignore it',
                effect: (stats) => ({ sanity: -5 }),
                description: 'Sanity -5'
            }
        ]
    },
         {
             id: 'found_money',
             type: 'cash',
             title: 'Lucky Day',
             description: 'You find a wallet on the ground.',
             choices: [
                 {
                     id: 'keep',
                     text: 'Keep it',
                     effect: (stats) => ({ cash: +200, credit: -10 }),
                     description: '+$200, Credit -10'
                 },
                 {
                     id: 'return',
                     text: 'Return it',
                     effect: (stats) => ({ credit: +20, sanity: +10 }),
                     description: 'Credit +20, Sanity +10'
                 }
             ]
         },
         // Character Specific Events
         {
             id: 'immigration_raid',
             requiredCharacter: 'immigrant',
             type: 'sanity',
             title: 'ICE Raid',
             description: 'Immigration officers are raiding your workplace.',
             choices: [
                 {
                     id: 'hide',
                     text: 'Hide in freezer',
                     effect: (stats) => ({ health: -10, sanity: -20 }),
                     description: 'Health -10, Sanity -20'
                 },
                 {
                     id: 'run_back',
                     text: 'Run out back',
                     effect: (stats) => ({ health: -5, sanity: -10 }), // lower risk?
                     description: 'Health -5, Sanity -10'
                 }
             ]
         },
         {
             id: 'alimony_demand',
             requiredCharacter: 'clerk',
             type: 'cash',
             title: 'Legal Demand',
             description: 'Your ex-spouse is demanding missed alimony payments.',
             choices: [
                 {
                     id: 'pay',
                     text: 'Pay up ($300)',
                     effect: (stats) => ({ cash: -300, sanity: +5 }),
                     description: '-$300'
                 },
                 {
                     id: 'ignore',
                     text: 'Ignore it',
                     effect: (stats) => ({ credit: -30, sanity: -10 }),
                     description: 'Credit -30, Stress'
                 }
             ]
         },
         {
             id: 'flashback_episode',
             requiredCharacter: 'veteran',
             type: 'sanity',
             title: 'Fireworks',
             description: 'Kids are setting off fireworks nearby. It sounds like mortar fire.',
             choices: [
                 {
                     id: 'medicate',
                     text: 'Take meds ($50)',
                     effect: (stats) => ({ cash: -50, sanity: +10 }),
                     description: '-$50, Sanity +10'
                 },
                 {
                     id: 'suffer',
                     text: 'Ride it out',
                     effect: (stats) => ({ sanity: -30 }),
                     description: 'Sanity -30'
                 }
             ]
         }
     ];
     
     export const RANDOM_EVENTS = EVENTS; // For now, all events can be random if not week-bound
     