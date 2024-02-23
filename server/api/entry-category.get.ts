export default defineEventHandler((event) => {
    const categories: any = [{
        id: 1,
        title: "តម្លើងគ្រឿង",
        color: "orange",
        icon: "mdi-robot-industrial",
        sortOrder: 0,
        isMaterialStrict: true,
        parent_id: null,
        subs: []
    }, {
        id: 2,
        title: "ប៉ូលា សំអាត",
        color: "amber",
        icon: "mdi-creation",
        sortOrder: 0,
        isMaterialStrict: false,
        parent_id: null,
        subs: [{
            id: 4,
            title: "សៃណៃ ក្រឡុក",
            color: "brown",
            icon: "mdi-assistant",
            sortOrder: 0,
            isMaterialStrict: false
        }, {
            id: 5,
            title: "ខាត់",
            color: "brown",
            icon: "mdi-assistant",
            sortOrder: 0,
            isMaterialStrict: false
        }, {
            id: 6,
            title: "ឆក់ ប៉ូលា",
            color: "brown",
            icon: "mdi-assistant",
            sortOrder: 0,
            isMaterialStrict: false
        }]
    }, {
        id: 3,
        title: "ដាំត្បូង",
        color: "cyan",
        icon: "mdi-diamond-stone",
        sortOrder: 0,
        isMaterialStrict: false,
        parent_id: null,
        subs: []
    }, {
        id: 7,
        title: "ដាំ",
        color: "brown",
        icon: "mdi-assistant",
        sortOrder: 0,
        isMaterialStrict: false,
        parent_id: null,
        subs: []
    }, {
        id: 8,
        title: "ប៉ូលាសំរេច",
        color: "brown",
        icon: "mdi-assistant",
        sortOrder: 0,
        isMaterialStrict: false,
        parent_id: null,
        subs: []
    }]
    return categories;
})