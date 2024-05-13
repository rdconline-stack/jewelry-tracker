
enum BloodType {
    A,
    B,
    AB,
}
type Person = {
    name: string;
    age: number;
    height: number;
    weight: number;
    dob: string;
    bloodType: BloodType,
    gender: 'Male' | 'Female' | 'Other',
    nationality: string;
}
interface Employee extends Person {
    id: string;
    role: 'Teacher' | 'Admin';
    description?: string;
}

export const employees: Employee[] = [
    {
        id: 'T0001',
        role: 'Teacher',
        name: 'Chhorn Sarun',
        height: 169,
        bloodType: BloodType.A,
        age: 28,
        weight: 80,
        dob: '08/06/1995',
        gender: 'Male',
        nationality: 'Khmer'
    },
    {
        id: 'T0002',
        role: 'Admin',
        bloodType: BloodType.AB,
        name: 'លឹម ឈុនលី',
        height: 169,
        age: 28,
        weight: 80,
        dob: '08/06/1995',
        gender: 'Male',
        nationality: 'Khmer'
    },
];
