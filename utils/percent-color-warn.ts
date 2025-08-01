export default (value: number, total: number) => {
    const percentCount = percent(value, total);
    if (percentCount > 0 && percentCount <= 5) {
        return '#33691E'
    }
    if (percentCount > 5 && percentCount <= 10) {
        return '#7CB342'
    }
    if (percentCount > 10 && percentCount <= 15) {
        return '#AED581'
    }
    if (percentCount > 15 && percentCount <= 25) {
        return '#FFCCBC'
    }
    if (percentCount > 25 && percentCount <= 40) {
        return '#FF8A65'
    }
    if (percentCount > 40 && percentCount <= 70) {
        return '#F4511E'
    }
    if (percentCount > 70) {
        return '#F44336'
    } else {
        return '#90A4AE'
    }

}