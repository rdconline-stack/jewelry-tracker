export default (countedDay: number): string => {
    if (countedDay > 9) {
        return '#E53935'
    }
    if (countedDay > 7) {
        return '#E57373'
    }
    if (countedDay > 5) {
        return '#FFB74D'
    }
    if (countedDay > 4) {
        return '#FFCC80'
    }
    if (countedDay > 3) {
        return '#FFE0B2'
    }
    if (countedDay > 2) {
        return '#D4E157'
    }
    if (countedDay > 1) {
        return '#A5D6A7'
    }
    if (countedDay > 0) {
        return '#43A047'
    }
    return '#BDBDBD'
}