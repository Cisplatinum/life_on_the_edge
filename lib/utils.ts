import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export function formatGameDate(month: number, day?: number) {
    const startYear = 2024;
    const startMonth = 11; // November

    const totalMonths = (startMonth - 1) + (month - 1);
    const year = startYear + Math.floor(totalMonths / 12);
    const monthIndex = (totalMonths % 12) + 1;

    if (day) {
        return `${year}年${monthIndex}月${day}日`;
    }
    return `${year}年${monthIndex}月`;
}
