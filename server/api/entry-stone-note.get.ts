export default defineEventHandler((event)=> {
    const items = [
        {
            entryId: 1,
            stoneTypeId: 1,
            weight: 20,
            length: 1.5,
            note: '',
            photoUrl: 'https://i.pinimg.com/564x/da/bc/ee/dabceea57718a4d9256e9d4257402d1e.jpg',
            createdAt: '2024-02-03T15:58:06.326899+07:00',
            createdBy: 1,
            updatedAt: '2024-02-03T15:58:06.326899+07:00',
            updatedBy: 1,
            isDeleted: false,
            isRemaining: false,
        },
        {
            entryId: 1,
            stoneTypeId: 1,
            weight: 25,
            length: 1.2,
            note: '',
            photoUrl: 'https://i.pinimg.com/564x/85/a1/a4/85a1a4c121fb9296b8c9c8fff35e5388.jpg',
            createdAt: '2024-02-03T15:58:06.326899+07:00',
            createdBy: 1,
            updatedAt: '2024-02-03T15:58:06.326899+07:00',
            updatedBy: 1,
            isDeleted: false,
            isRemaining: true,
        }
    ]
    return items;
})