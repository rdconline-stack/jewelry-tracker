export default defineEventHandler(async (event) => {
    const params = await getQuery(event);
    const records = [
        {
            id: 1,
            entryNumber: '20240001',
            remark: '',
            categoryId: 1,
            jewellerId: 3,
            reference: '',
            materialCode: null,
            netLevel: null,
            notes: null,
            weightInit: 2500,
            weightSpare: 0,
            weightJeweller: 2500,
            weightAdded: 0,
            weightRemaining: 0,
            weightUpdate: 0,
            isClosed: false,
            isDeleted: false,
            parentId: 1,
            createdAt: '2023-10-04T15:58:06.326899+07:00',
            createdBy: 1,
            isMaterialStrict: false,
            totalProgress: 7,
            totalCount: 10,
            isClosable: false,
            photoUrls: [
                'https://i.pinimg.com/564x/a3/6f/82/a36f8243f770142bb8a8268d60a7d557.jpg',
                'https://i.pinimg.com/564x/11/31/e2/1131e22d62a6d61ff6fa95fb96c92c7f.jpg',
                'https://i.pinimg.com/736x/0d/eb/2b/0deb2b1d3e7941d6ac25646c8be947b7.jpg'
            ],
            detail: [1, 2]
        },
        {
            id: 2,
            entryNumber: '20240002',
            remark: '',
            categoryId: 2,
            jewellerId: 2,
            reference: '',
            materialCode: 'K',
            netLevel: 70,
            notes: null,
            weightInit: 1780,
            weightSpare: 0,
            weightJeweller: 2500,
            weightAdded: 0,
            weightRemaining: 0,
            weightUpdate: 0,
            isClosed: false,
            isDeleted: false,
            parentId: 1,
            createdAt: '2023-10-04T15:58:06.326899+07:00',
            createdBy: 4,
            isMaterialStrict: true,
            totalProgress: 3,
            totalCount: 10,
            isClosable: false,
            photoUrls: [
                'https://i.pinimg.com/564x/a3/6f/82/a36f8243f770142bb8a8268d60a7d557.jpg',
                'https://i.pinimg.com/564x/11/31/e2/1131e22d62a6d61ff6fa95fb96c92c7f.jpg',
                'https://i.pinimg.com/736x/0d/eb/2b/0deb2b1d3e7941d6ac25646c8be947b7.jpg'
            ],
            detail: [1, 2]
        },
        {
            id: 3,
            entryNumber: '20240003',
            remark: '',
            categoryId: 3,
            jewellerId: 2,
            reference: '',
            materialCode: 'K',
            netLevel: 70,
            notes: null,
            weightInit: 1780,
            weightSpare: 0,
            weightJeweller: 2500,
            weightAdded: 0,
            weightRemaining: 0,
            weightUpdate: 0,
            isClosed: false,
            isDeleted: false,
            parentId: 1,
            createdAt: '2023-10-04T15:58:06.326899+07:00',
            createdBy: 4,
            isMaterialStrict: true,
            totalProgress: 10,
            totalCount: 10,
            isClosable: true,
            photoUrls: [
                'https://i.pinimg.com/564x/a3/6f/82/a36f8243f770142bb8a8268d60a7d557.jpg',
                'https://i.pinimg.com/564x/11/31/e2/1131e22d62a6d61ff6fa95fb96c92c7f.jpg',
                'https://i.pinimg.com/736x/0d/eb/2b/0deb2b1d3e7941d6ac25646c8be947b7.jpg'
            ],
            detail: [1, 2]
        },
    ]
    if (params.search) {
        // @ts-ignore
        return records.filter(rc => rc.id.toLowerCase().includes(params.search.toString().toLowerCase()));
    }
    return records;
})
