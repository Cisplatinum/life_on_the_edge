import { GameEvent, Playbook } from './types';

export const randomEvents: GameEvent[] = [
    {
        id: 'random_flat_tire',
        title: '爆胎',
        description: '你的车在路上突然爆胎了，这可是你赖以生存的工具。',
        type: 'cash',
        condition: (stats, inventory) => inventory.includes('van') || inventory.includes('bike'),
        choices: [
            {
                id: 'fix_tire',
                text: '修理 ($150)',
                effect: (stats) => ({ cash: -150 }),
                description: '-$150'
            },
            {
                id: 'ignore_tire',
                text: '勉强开着',
                effect: (stats) => ({ sanity: -10, health: -5 }),
                description: '压力 +10, 健康 -5'
            }
        ]
    },
    {
        id: 'random_sick',
        title: '突发感冒',
        description: '最近天气变化无常，你感觉头重脚轻。',
        type: 'health',
        choices: [
            {
                id: 'buy_meds',
                text: '买药 ($50)',
                effect: (stats) => ({ cash: -50, health: 5 }),
                description: '-$50, 健康 +5'
            },
            {
                id: 'sleep_it_off',
                text: '硬扛',
                effect: (stats) => ({ health: -10, stamina: -10 }),
                description: '健康 -10, 体力 -10'
            }
        ]
    }
];

export const characterPlaybooks: Record<string, Playbook> = {
    'immigrant': {
        characterId: 'immigrant',
        events: {
            1: [
                {
                    id: 'immigrant_m1_e1',
                    title: '新的开始',
                    day: 2,
                    description: '你刚来到这个城市，口袋里只有一点钱。你需要先找个地方落脚。',
                    type: 'sanity',
                    choices: [
                        {
                            id: 'rent_cheap',
                            text: '租廉价地下室 ($400)',
                            effect: (stats) => ({ cash: -400, sanity: 5 }),
                            description: '-$400, 理智 +5'
                        },
                        {
                            id: 'sleep_street',
                            text: '睡公园长椅',
                            effect: (stats) => ({ health: -10, sanity: -20 }),
                            description: '健康 -10, 理智 -20'
                        }
                    ]
                },
                {
                    id: 'immigrant_m1_e2',
                    title: '黑工机会',
                    day: 15,
                    description: '老乡给你介绍了一个餐馆洗碗的工作，不需要身份，但很累。',
                    type: 'stamina',
                    choices: [
                        {
                            id: 'take_job',
                            text: '接受工作',
                            effect: (stats) => ({ cash: 800, stamina: -30 }),
                            description: '月薪 $800, 体力消耗大'
                        },
                        {
                            id: 'reject_job',
                            text: '拒绝',
                            effect: (stats) => ({ sanity: -5 }),
                            description: '继续找机会'
                        }
                    ]
                },
                {
                    id: 'immigrant_m1_e3',
                    title: '移民局突击',
                    day: 28,
                    description: '听说最近移民局在附近街区查得很严。',
                    type: 'sanity',
                    choices: [
                        {
                            id: 'hide_home',
                            text: '躲在家里不出门',
                            effect: (stats) => ({ sanity: -10, income: -100 }), // Note: income effect needs handling if generic
                            description: '安全但压抑'
                        },
                        {
                            id: 'risk_it',
                            text: '照常出门',
                            effect: (stats) => ({ sanity: 10 }),
                            description: '赌一把运气'
                        }
                    ]
                }
            ]
        }
    },
    // Placeholders for other characters
    'clerk': {
        characterId: 'clerk',
        events: {
            1: [
                {
                    id: 'clerk_m1_e1',
                    title: '失业第一天',
                    description: '被解雇后的第一个早晨。你需要决定下一步。',
                    choices: [{ id: 'search', text: '找工作', effect: () => ({ sanity: -5 }) }]
                },
                { id: 'clerk_m1_e2', title: '账单', description: '生活成本...', choices: [{ id: 'pay', text: '支付', effect: () => ({ cash: -100 }) }] },
                { id: 'clerk_m1_e3', title: '前妻的电话', description: '她在催促...', choices: [{ id: 'answer', text: '接听', effect: () => ({ sanity: -10 }) }] }
            ]
        }
    },
    'veteran': {
        characterId: 'veteran',
        events: {
            1: [
                {
                    id: 'veteran_m1_e1',
                    title: '噩梦惊醒',
                    description: '又是一个不眠之夜。',
                    choices: [{ id: 'meds', text: '吃药', effect: () => ({ sanity: 5, cash: -20 }) }]
                },
                { id: 'veteran_m1_e2', title: '退伍军人服务处', description: '也许他们能帮忙。', choices: [{ id: 'visit', text: '拜访', effect: () => ({ sanity: 5 }) }] },
                { id: 'veteran_m1_e3', title: '噪音', description: '街上的施工声听起来像战场。', choices: [{ id: 'hide', text: '躲避', effect: () => ({ sanity: -5 }) }] }
            ]
        }
    }
};
