export default defineEventHandler((event) => {
    return [
        {
            id: 1,
            title: 'ដាំ',
            color: 'orange',
            icon: 'mdi-diamond',
            isMaterialStrict: false,
            isLossTracking: true,
            isInitWeightRequiredInDetail: true,
        },
        {
            id: 2,
            title: 'តម្លើងគ្រឿង',
            color: 'indigo',
            icon: 'mdi-string-lights',
            isMaterialStrict: false,
            isLossTracking: false,
            isInitWeightRequiredInDetail: true,

        },
        {
            id: 3,
            title: 'សេវាកម្ម',
            color: 'success',
            icon: 'mdi-account-switch-outline',
            isMaterialStrict: false,
            isLossTracking: false,
            isInitWeightRequiredInDetail: true,

        }
    ]
})