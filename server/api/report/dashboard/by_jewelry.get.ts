const details = {
    jewelry: 22103,
    debris: 3405,
    loss: 200,
}
export default defineEventHandler(async (event) => {
    return {
        errorCode: "200",
        message: "successful_completion",
        data: details
    };
})