const detail = {
    index: 1,
    id: 23,
    typeId: 1,
    categoryId: 3,
    title: 'គ្រឿង Italy',
    color: null,
    code: 'RAFG0219',
    avatarUrl: 'https://i.pinimg.com/564x/06/cd/4e/06cd4ec497601a6d7168eb057442043f.jpg',
    photoUrls: null,
    createdByProfile: null,
    updatedByProfile: null,
    createdAt: '',
    createdBy: 1,
    updatedAt: '',
    updatedBy: null,
    description: 'សម្រាប់ដើរផ្សារ',
    quantity: 24,
    weight: 4590,
    materialCode: 'k',
    netLevel: 70,
}
export default defineEventHandler(async (event) => {
    setResponseHeader(event, 'x-app-version', useRuntimeConfig().public.appVersion);
    return {
        "errorCode": "200",
        "message": "successful_completion",
        "data": detail
    }
})