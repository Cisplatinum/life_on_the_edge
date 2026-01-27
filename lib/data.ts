import { Character, GameEvent, Item, Job } from './types';

export const CHARACTERS: Character[] = [
    {
        id: 'immigrant',
        name: '马特奥',
        title: '无证移民',
        description: '没有身份，没有保障。你生活在阴影中，时刻担心被驱逐出境。',
        initialStats: {
            cash: 100,
            credit: 300,
            sanity: 40,
            health: 60,
            stamina: 90
        },
        perks: ['黑工: 可以无需ID检查工作', '生存专家: 饥饿消耗健康的速度降低20%'],
        startItems: []
    },
    {
        id: 'clerk',
        name: '罗伯特',
        title: '失业职员',
        description: '刚刚离婚并被解雇。零积蓄。离流落街头只差一个糟糕的星期。',
        initialStats: {
            cash: 500,
            credit: 500,
            sanity: 50,
            health: 80,
            stamina: 60
        },
        perks: ['官僚: 谈判成功率 +10%', '前世: 初始拥有“廉价西装”'],
        startItems: ['suit']
    },
    {
        id: 'veteran',
        name: '约翰',
        title: 'PTSD 退伍军人',
        description: '被过去缠绕。身体强壮，但精神世界如同雷区。',
        initialStats: {
            cash: 200,
            credit: 400,
            sanity: 20,
            health: 90,
            stamina: 80
        },
        perks: ['战斗训练: 生命上限 +20', '闪回: 随机理智下降'],
        startItems: ['medals']
    }
];

export const SHOP_ITEMS: Item[] = [
    {
        id: 'bread',
        name: '陈旧面包',
        price: 10,
        description: '+10 体力',
        effect: { stamina: 10 },
        resaleValue: 0
    },
    {
        id: 'medkit',
        name: '基础急救包',
        price: 50,
        description: '+30 健康',
        effect: { health: 30 },
        resaleValue: 10
    },
    {
        id: 'alcohol',
        name: '廉价伏特加',
        price: 20,
        description: '+20 理智, -10 健康',
        effect: { sanity: 20, health: -10 },
        resaleValue: 5
    },
    {
        id: 'tent',
        name: '露营帐篷',
        price: 150,
        description: '移动的家。防止露宿街头导致的健康流失。',
        resaleValue: 50
    },
    {
        id: 'bike',
        name: '二手自行车',
        price: 100,
        description: '解锁外卖工作。',
        resaleValue: 30
    },
    {
        id: 'suit',
        name: '廉价西装',
        price: 200,
        description: '办公室面试必需品。',
        resaleValue: 50
    },
    {
        id: 'apartment',
        name: '公寓租约',
        price: 2000,
        description: '固定住址。普通结局必需。',
        resaleValue: 0
    },
    {
        id: 'van',
        name: '二手货车',
        price: 1500,
        description: '移动房车。解锁游牧结局。',
        resaleValue: 500
    }
];

export const JOBS: Job[] = [
    {
        id: 'dish_washer',
        title: '洗碗工',
        description: '潮湿厨房里的繁重工作。仅限现金。',
        salary: 1200,
        staminaCost: 40,
        requirements: {
            health: 40
        },
        risk: 10
    },
    {
        id: 'uber_eats',
        title: '外卖配送',
        description: '零工经济。灵活但累人。',
        salary: 1600,
        staminaCost: 30,
        requirements: {
            items: ['bike']
        },
        risk: 5
    },
    {
        id: 'construction',
        title: '临时工',
        description: '建筑工地的重体力活。',
        salary: 2000,
        staminaCost: 60,
        requirements: {
            health: 70
        },
        risk: 20
    },
    {
        id: 'office_temp',
        title: '办公室临时工',
        description: '数据录入和归档。扼杀灵魂但安全。',
        salary: 2400,
        staminaCost: 20,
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
        title: '随机检查',
        description: '警察正在地铁站检查身份证。',
        choices: [
            {
                id: 'run',
                text: '逃跑',
                effect: (stats) => ({ sanity: -10, health: -5 }),
                description: '有受伤和压力的风险'
            },
            {
                id: 'show_id',
                text: '出示ID',
                effect: (stats) => stats.credit < 400 ? { cash: -50, sanity: -20 } : { sanity: -5 },
                description: '如果信用低，会被罚款。'
            }
        ]
    },
    {
        id: 'sickness',
        type: 'health',
        title: '流感季节',
        description: '你醒来时发着高烧。',
        choices: [
            {
                id: 'doctor',
                text: '去诊所 ($100)',
                effect: (stats) => ({ cash: -100, health: +10 }),
                description: '-$100, 恢复健康'
            },
            {
                id: 'sleep',
                text: '睡一觉',
                effect: (stats) => ({ health: -15, sanity: -5 }),
                description: '健康 -15'
            }
        ]
    },
    {
        id: 'bad_news',
        type: 'sanity',
        title: '坏消息',
        description: '你看到新闻报道经济进一步崩溃。',
        choices: [
            {
                id: 'panic',
                text: '恐慌',
                effect: (stats) => ({ sanity: -15 }),
                description: '理智 -15'
            },
            {
                id: 'ignore',
                text: '忽略它',
                effect: (stats) => ({ sanity: -5 }),
                description: '理智 -5'
            }
        ]
    },
         {
             id: 'found_money',
             type: 'cash',
             title: '幸运日',
             description: '你在地上发现了一个钱包。',
             choices: [
                 {
                     id: 'keep',
                     text: '据为己有',
                     effect: (stats) => ({ cash: +200, credit: -10 }),
                     description: '+$200, 信用 -10'
                 },
                 {
                     id: 'return',
                     text: '归还钱包',
                     effect: (stats) => ({ credit: +20, sanity: +10 }),
                     description: '信用 +20, 理智 +10'
                 }
             ]
         },
         // Character Specific Events
         {
             id: 'immigration_raid',
             requiredCharacter: 'immigrant',
             type: 'sanity',
             title: '移民局突袭',
             description: '移民局官员正在突袭你的工作场所。',
             choices: [
                 {
                     id: 'hide',
                     text: '躲在冷库',
                     effect: (stats) => ({ health: -10, sanity: -20 }),
                     description: '健康 -10, 理智 -20'
                 },
                 {
                     id: 'run_back',
                     text: '从后门逃跑',
                     effect: (stats) => ({ health: -5, sanity: -10 }), // lower risk?
                     description: '健康 -5, 理智 -10'
                 }
             ]
         },
         {
             id: 'alimony_demand',
             requiredCharacter: 'clerk',
             type: 'cash',
             title: '法律传票',
             description: '你的前妻要求支付拖欠的赡养费。',
             choices: [
                 {
                     id: 'pay',
                     text: '支付 ($300)',
                     effect: (stats) => ({ cash: -300, sanity: +5 }),
                     description: '-$300'
                 },
                 {
                     id: 'ignore',
                     text: '忽略它',
                     effect: (stats) => ({ credit: -30, sanity: -10 }),
                     description: '信用 -30, 压力上升'
                 }
             ]
         },
         {
             id: 'flashback_episode',
             requiredCharacter: 'veteran',
             type: 'sanity',
             title: '烟花',
             description: '附近的孩子们在放烟花。听起来像迫击炮火。',
             choices: [
                 {
                     id: 'medicate',
                     text: '服药 ($50)',
                     effect: (stats) => ({ cash: -50, sanity: +10 }),
                     description: '-$50, 理智 +10'
                 },
                 {
                     id: 'suffer',
                     text: '忍受',
                     effect: (stats) => ({ sanity: -30 }),
                     description: '理智 -30'
                 }
             ]
         }
     ];
     
     export const RANDOM_EVENTS = EVENTS; // For now, all events can be random if not week-bound