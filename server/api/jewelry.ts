export default defineEventHandler(async (event) => {
    const params = await getQuery(event)
    const jeweleries =
        [
            {
                id: 1,
                code: 'RDR-6165E2X-NR-002',
                grade: 'B2',
                size: '15',
                type: 'FIXING',
                orderInvoice: 'ORD24157',
                materialCode: 'K',
                netLevel: 30,
                weightInit: 560,
                weightUpdate: 0,
                weightSpare: 0,
                weightJeweller: 560,
                avatarUrl: 'https://uge6gadyak.execute-api.ap-southeast-1.amazonaws.com/c2/img/?path=testjw1703755463110.PNG&width=&height=&quot;',
                status: 'pending',
                createdAt: '2023-12-31T15:58:06.326899+07:00',
                createdBy: 1,
                notes: [
                    {
                        photoUrl: '',
                        description: '',
                    }
                ]
            },
            {
                id: 2,
                code: 'RDR5443-NR-002',
                grade: 'B2',
                size: '12',
                type: 'ASSEMBLY',
                orderInvoice: 'ORD24157',
                materialCode: 'K',
                netLevel: 30,
                weightInit: 570,
                weightUpdate: 0,
                weightSpare: 0,
                weightJeweller: 570,
                avatarUrl: 'https://uge6gadyak.execute-api.ap-southeast-1.amazonaws.com/c2/img/?path=testjw1704862128870.PNG&width=&height=&quot;',
                status: 'pending',
                createdAt: '2023-10-04T15:58:06.326899+07:00',
                createdBy: 2,
                notes: [
                    {
                        photoUrl: '',
                        description: '',
                    }
                ]
            },
            {
                id: 3,
                code: 'RDE-5950E2X-VT-001',
                grade: 'B3',
                size: '0',
                type: 'FIXING',
                orderInvoice: 'ORD24085',
                materialCode: 'S',
                netLevel: 100,
                weightInit: 1120,
                weightUpdate: 0,
                weightSpare: 0,
                weightJeweller: 1120,
                avatarUrl: 'https://uge6gadyak.execute-api.ap-southeast-1.amazonaws.com/c1/img/?path=testjw1702374496923.PNG&width=&height=&quot;',
                status: 'done',
                createdAt: '2023-10-04T15:58:06.326899+07:00',
                createdBy: 3,
                notes: [
                    {
                        photoUrl: '',
                        description: '',
                    }
                ]
            },
        ]
    if (params.idJewelries) {
        // @ts-ignore
        return jeweleries.filter(obj => params.idJewelries.toString().includes(obj.id));
    }
    return jeweleries;
})
