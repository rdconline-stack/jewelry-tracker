export default function (date?: string) {
    if (!date) return null;
    return useDateFormat(date, 'YYYY-MM-DD').value;
}