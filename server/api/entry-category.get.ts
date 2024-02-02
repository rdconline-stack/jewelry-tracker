export default defineEventHandler((event) => {
    return [
        {
            id: 1,
            title: 'ដាំ',
            color: 'teal',
            icon: 'mdi-stone',
            isMaterialStrict: false,
            isLossTracking: true,
            isInitWeightRequiredInDetail: true,
        }
    ]
})