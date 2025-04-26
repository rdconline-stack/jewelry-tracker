export default function (percent: number) {
    if (percent > 70) {
        return 'error';
    }
    if (percent > 50) {
        return 'orange-darken-4';
    }
    if (percent > 20) {
        return 'orange';
    }
    if (percent > 10) {
        return 'blue'
    }
    if (percent > 0) {
        return 'success';
    }
    return 'grey';
}