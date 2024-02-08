interface MaterialReturn {
    id: number;
    materialCategoryId: number;
    weightReturn: number;
    materialCode: string;
    netLevel: number;
    photoUrl: string;
    note: string;
}

export default defineEventHandler((event) => {
    const items: MaterialReturn[] = [
        {
            id: 0,
            materialCategoryId: 0,
            materialCode: 'k',
            netLevel: 70,
            weightReturn: 250,
            photoUrl: 'https://i.pinimg.com/564x/e5/35/e7/e535e737dae301c922b86249e77d49d1.jpg',
            note: ''
        }
    ];
    return items;
})