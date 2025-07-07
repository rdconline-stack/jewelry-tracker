export default function (startDate: Date, endDate: Date) {
    const startMs = startDate.getTime();
    const endMs = endDate.getTime();

    const differenceMs = endMs - startMs;

    const milliSecondsPerDay = 24 * 60 * 60 * 1000;
    return Math.round(differenceMs / milliSecondsPerDay);
}