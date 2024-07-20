const details = {
    jewelry: [
        {
            staff: 'ថៃ',
            factor: 5049,
        },
        {
            staff: 'ថៃ',
            factor: 5049,
        },
    ]
}
export default defineEventHandler(async (event)  => {
    return {
        errorCode: "200",
        message: "successful_completion",
        data: details
    };
})