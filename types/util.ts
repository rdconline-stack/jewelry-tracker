import {useSum} from "@vueuse/math";

export function calculateDuration(startDate: Date, endDate: Date) {
    const millisecondsPerSecond = 1000;
    const secondsPerMinute = 60;
    const minutesPerHour = 60;
    const hoursPerDay = 24;

    // Calculate the difference in milliseconds
    const differenceInMilliseconds = endDate.getTime() - startDate.getTime();

    // Convert the difference to days, hours, minutes, and seconds
    let remainingSeconds = differenceInMilliseconds / millisecondsPerSecond;
    const days = Math.floor(remainingSeconds / (hoursPerDay * minutesPerHour * secondsPerMinute));
    remainingSeconds -= days * hoursPerDay * minutesPerHour * secondsPerMinute;
    const hours = Math.floor(remainingSeconds / (minutesPerHour * secondsPerMinute));
    remainingSeconds -= hours * minutesPerHour * secondsPerMinute;
    const minutes = Math.floor(remainingSeconds / secondsPerMinute);
    const seconds = Math.floor(remainingSeconds - minutes * secondsPerMinute);
    const displayDate = ref<string>('');
    if (days > 0) {
        displayDate.value = `${days} ${$t('day')} ${hours} ${$t('hour')}`;
    } else if (hours > 0) {
        displayDate.value = `${hours} ${$t('hour')} ${minutes} ${$t('min')}`;
    } else if (minutes > 0) {
        displayDate.value = `${minutes} ${$t('min')}`;
    } else if (seconds > 0) {
        displayDate.value = 'Now';
    }
    return {days, hours, minutes, seconds, displayDate};
}

export const calculateDayFromNow = (value: number) => {
    let start = new Date();
    start.setDate(start.getDate() + value);
    return start.toString();
}
export const calculatePercent = (value: number, total: number, toFixed?: number) => {
    const display = ref<string>('');
    const calculate = ref<number>(0);
    display.value = `${(value / total * 100).toFixed(toFixed)}%`
    calculate.value = value / total * 100;
    return {
        display,
        calculate,
    }
};
export const getTotalProgress = (finished: number, total: number) => (finished / total) * 100;
export const colorWarn = (percent: number) => {
    if (percent < 0) {
        return 'indigo';
    } else if (percent < 1.5) {
        return 'success';
    } else if (percent < 3) {
        return 'primary';
    } else if (percent < 5) {
        return 'warning';
    } else {
        return 'red'
    }
}
export const total = (values: any) => {
    return useSum(values).value as number;
}

type Enumerate<N extends number, Acc extends number[] = []> = Acc['length'] extends N
    ? Acc[number]
    : Enumerate<N, [...Acc, Acc['length']]>
export type IntRange<F extends number, T extends number> = Exclude<Enumerate<T>, Enumerate<F>>


export const netLevels: number[] = [30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100];
export const categoryIcon: any[] = [
    {value: 'RDR', icon: 'mdi-ring'},
    {value: 'RDRM', icon: 'mdi-ring'},
    {value: 'RDBA', icon: 'mdi-tire'},
    {value: 'RDB', icon: 'mdi-tire'},
    {value: 'RDN', icon: 'mdi-necklace'},
    {value: 'RDWC', icon: 'mdi-watch'},
    {value: 'RDP', icon: 'mdi-peanut'},
    {value: 'RDE', icon: 'mdi-baseball-diamond-outline'},
    {value: 'RDK', icon: ''},
    {value: 'RDBT', icon: ''},
    {value: 'RDA', icon: 'mdi-crown'},
    {value: 'ET', icon: 'mdi-ethereum'},
]