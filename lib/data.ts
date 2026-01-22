import { Character, GameEvent } from './types';

export const CHARACTERS: Character[] = [
    {
        id: 'middle_manager',
        name: 'David',
        title: 'Middle Manager',
        description: 'High cash flow, but massive debts. One layoff away from disaster.',
        initialStats: {
            cash: 2000,
            credit: 750,
            sanity: 60
        },
        perks: ['Corporate Insurance: Medical bills cost 50% less']
    },
    {
        id: 'single_mom',
        name: 'Sarah',
        title: 'Single Mother',
        description: 'Living paycheck to paycheck. Time is the enemy.',
        initialStats: {
            cash: 400,
            credit: 620,
            sanity: 80
        },
        perks: ['Mother\'s Intuition: 10% chance to avoid a bad outcome']
    },
    {
        id: 'grad_student',
        name: 'Alex',
        title: 'Fresh Graduate',
        description: 'Zero assets, massive student loans. Highly educated but vulnerable.',
        initialStats: {
            cash: 150,
            credit: 580,
            sanity: 60
        },
        perks: ['Side Hustle: Earns extra $50 every week']
    }
];

export const EVENTS: GameEvent[] = [
    {
        id: 'car_breakdown',
        week: 1,
        title: 'The Commute',
        description: 'Your car starts making a terrifying grinding noise on the highway. It\'s the transmission.',
        choices: [
            {
                id: 'fix_it',
                text: 'Fix it properly ($400)',
                effect: (stats) => ({ cash: -400, sanity: +5 }),
                description: '-$400, Relieved'
            },
            {
                id: 'patch_it',
                text: 'Cheap quick fix ($100)',
                effect: (stats) => ({ cash: -100, sanity: -10 }),
                description: '-$100, Stress +10'
            },
            {
                id: 'ignore_it',
                text: 'Turn up the radio (Free)',
                effect: (stats) => ({ sanity: -20 }),
                description: '$0, High Stress, Risk of breakdown'
            }
        ]
    },
    {
        id: 'medical_bill',
        week: 2,
        title: 'Unexpected Mail',
        description: 'A "final notice" from a hospital visit two years ago. They claim you owe $600.',
        choices: [
            {
                id: 'pay_full',
                text: 'Pay it ($600)',
                effect: (stats) => ({ cash: -600, credit: +10 }),
                description: '-$600, Credit +10'
            },
            {
                id: 'payment_plan',
                text: 'Negotiate plan',
                effect: (stats) => ({ cash: -100, credit: -5, sanity: -5 }),
                description: '-$100/mo, Credit -5'
            },
            {
                id: 'ignore_medical',
                text: 'Throw it in trash',
                effect: (stats) => ({ credit: -50, sanity: +5 }),
                description: 'Credit -50, Brief relief'
            }
        ]
    }
];

// Fallback/Random events for later weeks
export const RANDOM_EVENTS: GameEvent[] = [
    {
        id: 'groceries',
        week: -1,
        title: 'Grocery Run',
        description: 'Inflation hits hard. The usual basket costs 30% more.',
        choices: [
            {
                id: 'organic',
                text: 'Buy healthy food ($150)',
                effect: (stats) => ({ cash: -150, sanity: +5 }),
                description: '-$150, Health maintained'
            },
            {
                id: 'ramen',
                text: 'Instant Ramen diet ($30)',
                effect: (stats) => ({ cash: -30, sanity: -5 }),
                description: '-$30, Feeling sluggish'
            }
        ]
    }
];
