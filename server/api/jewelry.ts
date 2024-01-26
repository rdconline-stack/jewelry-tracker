export default defineEventHandler(async (event) => {
    const params = await getQuery(event)
    const jeweleries =
        [
            {
                id: 1,
                code: 'RDR-6165E2X-NR-002',
                grade: 'B2',
                size: '15',
                orderInvoice: 'ORD24157',
                materialCode: 'K',
                netLevel: 30,
                weightInit: 560,
                weightUpdate: 600,
                avatarUrl: 'https://uge6gadyak.execute-api.ap-southeast-1.amazonaws.com/c2/img/?path=testjw1703755463110.PNG&width=&height=&quot;'
            },
            {
                id: 2,
                code: 'RDR5443-NR-002',
                grade: 'B2',
                size: '12',
                orderInvoice: 'ORD24157',
                materialCode: 'K',
                netLevel: 30,
                weightInit: 570,
                weightUpdate: 600,
                avatarUrl: 'https://uge6gadyak.execute-api.ap-southeast-1.amazonaws.com/c2/img/?path=testjw1704862128870.PNG&width=&height=&quot;'
            },
            {
                id: 3,
                code: 'RDE-5950E2X-VT-001',
                grade: 'B3',
                size: '0',
                orderInvoice: 'ORD24085',
                materialCode: 'S',
                netLevel: 100,
                weightInit: 1120,
                weightUpdate: 1200,
                avatarUrl: 'https://uge6gadyak.execute-api.ap-southeast-1.amazonaws.com/c1/img/?path=testjw1702374496923.PNG&width=&height=&quot;'
            },
        ]
    if (params.idJewelries) {
        // @ts-ignore
        return jeweleries.filter(obj => params.idJewelries.toString().includes(obj.id));
    }
    return jeweleries;
})
