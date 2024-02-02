
export default defineEventHandler(async (event) => {
    const params = await getQuery(event);
    const records =  [
        {
            id: 'SERV0001',
            createdBy: 1,
            createdAt: '2023-10-04T15:58:06.326899+07:00',
            receivedBy: 2,
            type: 'assembly',
            isMaterialStrict: true,
            isLossTracking: false,
            isInitWeightRequiredInDetail: false,
            photos: [
                'https://i.pinimg.com/564x/a3/6f/82/a36f8243f770142bb8a8268d60a7d557.jpg',
                'https://i.pinimg.com/564x/11/31/e2/1131e22d62a6d61ff6fa95fb96c92c7f.jpg',
                'https://i.pinimg.com/736x/0d/eb/2b/0deb2b1d3e7941d6ac25646c8be947b7.jpg'
            ],
            detail: [1,2]
        },
        {
            id: 'SERV0002',
            createdBy: 2,
            type: 'stone',
            createdAt: '2023-10-04T15:58:06.326899+07:00',
            receivedBy: 3,
            photos: [
                'https://i.pinimg.com/564x/d4/69/58/d469585314b52e06f193590049b35d21.jpg',
                'https://i.pinimg.com/564x/5e/ec/95/5eec953eab2e7617a9da9a424599ac7a.jpg',
                'https://cdn.vuetifyjs.com/images/cards/sunshine.jpg'
            ],
            detail: [1]
        },

        {
            id: 'SERV0003',
            createdBy: 2,
            createdAt: '2023-10-04T15:58:06.326899+07:00',
            receivedBy: 3,
            type: 'assembly',
            photos: [
                'https://i.pinimg.com/564x/5e/ec/95/5eec953eab2e7617a9da9a424599ac7a.jpg',
                'https://cdn.vuetifyjs.com/images/cards/hotel.jpg',
                'https://cdn.vuetifyjs.com/images/cards/sunshine.jpg'
            ],
            detail: [3]
        },


    ]
    if(params.search) {
        // @ts-ignore
        return records.filter(rc => rc.id.toLowerCase().includes(params.search.toString().toLowerCase()));
    }
    return records;
})
