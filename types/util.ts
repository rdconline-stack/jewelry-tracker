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

    return {days, hours, minutes, seconds};
}

type Enumerate<N extends number, Acc extends number[] = []> = Acc['length'] extends N
    ? Acc[number]
    : Enumerate<N, [...Acc, Acc['length']]>

export type IntRange<F extends number, T extends number> = Exclude<Enumerate<T>, Enumerate<F>>

export const netLevels: number[] = [30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100];