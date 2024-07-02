import {CastDetail} from "~/types/cast";

const details: CastDetail[] = [
    {
        index: 1,
        id: 1,
        castId: 15,
        code: "RDR6480-CEO-003",
        designCode: "RDR6480-CEO-003",
        avatarUrl: "testjw1715745089452.jpg",
        customerId: 108,
        designAvatarUrl: "testjw1715745089452.jpg",
        grade: "12A",
        materialCode: 'K',
        netLevel: 70,
        orderNumber: "ORD242577",
        parentCode: null,
        size: "12",
        createdAt: "",
        createdBy: 124,
        updatedAt: null,
        updatedBy: null
    },
    {
        index: 2,
        id: 3,
        castId: 15,
        code: "RDR6490-CEO-003",
        designCode: "RDR648)",
        avatarUrl: "testjw1715745089452.jpg",
        customerId: 60,
        designAvatarUrl: "testjw1715745089452.jpg",
        grade: "12A",
        materialCode: 'K',
        netLevel: 70,
        orderNumber: "ORD242577",
        parentCode: null,
        size: "12",
        createdAt: "Wed Jun 26 2024 14:07:19 GMT+0700 (Indochina Time)",
        createdBy: 124,
        updatedAt: null,
        updatedBy: null

    },
    {
        index: 1,
        id: 1,
        castId: 24,
        code: "RDR6480-CEO-003",
        designCode: "RDR6480-CEO-003",
        avatarUrl: "testjw1715745089452.jpg",
        customerId: 108,
        designAvatarUrl: "testjw1715745089452.jpg",
        grade: "12A",
        materialCode: 'K',
        netLevel: 70,
        orderNumber: "ORD242577",
        parentCode: null,
        size: "12",
        createdAt: "",
        createdBy: 124,
        updatedAt: null,
        updatedBy: null
    },
    {
        index: 2,
        id: 3,
        castId: 24,
        code: "RDR6490-CEO-003",
        designCode: "RDR648)",
        avatarUrl: "testjw1715745089452.jpg",
        customerId: 60,
        designAvatarUrl: "testjw1715745089452.jpg",
        grade: "12A",
        materialCode: 'K',
        netLevel: 70,
        orderNumber: "ORD242577",
        parentCode: null,
        size: "12",
        createdAt: "Wed Jun 26 2024 14:07:19 GMT+0700 (Indochina Time)",
        createdBy: 124,
        updatedAt: null,
        updatedBy: null

    },
    {
        index: 1,
        id: 1,
        castId: 45,
        code: "RDR6480-CEO-003",
        designCode: "RDR6480-CEO-003",
        avatarUrl: "testjw1715745089452.jpg",
        customerId: 108,
        designAvatarUrl: "testjw1715745089452.jpg",
        grade: "12A",
        materialCode: 'K',
        netLevel: 70,
        orderNumber: "ORD242577",
        parentCode: null,
        size: "12",
        createdAt: "",
        createdBy: 124,
        updatedAt: null,
        updatedBy: null
    },
    {
        index: 2,
        id: 3,
        castId: 45,
        code: "RDR6490-CEO-003",
        designCode: "RDR648)",
        avatarUrl: "testjw1715745089452.jpg",
        customerId: 60,
        designAvatarUrl: "testjw1715745089452.jpg",
        grade: "12A",
        materialCode: 'K',
        netLevel: 70,
        orderNumber: "ORD242577",
        parentCode: null,
        size: "12",
        createdAt: "Wed Jun 26 2024 14:07:19 GMT+0700 (Indochina Time)",
        createdBy: 124,
        updatedAt: null,
        updatedBy: null

    }
]

export default defineEventHandler(async (event) => {
    return {
        "errorCode": "200",
        "message": "successful_completion",
        "data": details
    }

})