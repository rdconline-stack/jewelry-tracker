<script setup lang="ts">
import type {Header} from "~/types/type";

type ItemDataType = {
    employeeId: number;
    createdAt: string;
    entryCategory: string,
    type: string;
    weightLoss: number,
    code: string;
    photoUrl: string;
    size: string;
    grade: string;
    weight: number;
    materialCode: string;
    netLevel: number;
}
const headers: Header[] = [
    {
        title: 'Nº',
        key: 'index',
        width: 30,
        sortable: false,
        align: 'center'
    },
    {
        title: 'បុគ្កលិក',
        key: 'staff',
        value: 'employeeId',
        sortable: true,
        align: 'start'
    },
    {
        title: 'ប្រភេទ',
        key: 'type',
        sortable: false,
        align: 'center'
    }, {
        title: 'ទម្ងន់បាត់បង់',
        key: 'weightLoss',
        sortable: false,
        align: 'center'
    },
    {
        title: 'ពត៏មានគ្រឿង💍',
        key: 'jewelry',
        align: 'start'
    },
    {
        title: 'កាលបរិច្ឆេទ',
        key: 'createdAt',
        sortable: true,
        align: 'end'
    },

];
const itemServer= ref<ItemDataType[]>([
    {
        employeeId: 9,
        createdAt: '2024-03-04T15:58:06.326899+07:00',
        entryCategory: 'ជួសជុល',
        type: 'ប៉ូលា',
        weightLoss: 23,
        code: 'rdm2522-tm',
        photoUrl: 'https://i.pinimg.com/736x/62/b9/ec/62b9ec2dabde66f4ad25b27ee2d008c6.jpg',
        grade: 'A2',
        size: '20',
        weight: 200,
        materialCode: 'k',
        netLevel: 70
    },
    {
        employeeId: 32,
        createdAt: '2024-03-04T15:58:06.326899+07:00',
        entryCategory: 'ជួសជុល',
        type: 'ប៉ូលា',
        weightLoss: 23,
        code: 'rdm2522-tm',
        photoUrl: 'https://i.pinimg.com/736x/62/b9/ec/62b9ec2dabde66f4ad25b27ee2d008c6.jpg',
        grade: 'A2',
        size: '20',
        weight: 200,
        materialCode: 'k',
        netLevel: 70
    },  {
        employeeId: 32,
        createdAt: '2024-03-04T15:58:06.326899+07:00',
        entryCategory: 'ជួសជុល',
        type: 'ប៉ូលា',
        weightLoss: 23,
        code: 'rdm2522-tm',
        photoUrl: 'https://i.pinimg.com/736x/62/b9/ec/62b9ec2dabde66f4ad25b27ee2d008c6.jpg',
        grade: 'A2',
        size: '20',
        weight: 200,
        materialCode: 'k',
        netLevel: 70
    },
]);
const staffMap = await useStaff().map();

</script>

<template>
    <v-sheet border>
        <v-data-table-server
            :headers="headers"
            :items="itemServer"
            :items-length="itemServer.length"
            :height="$vuetify.display.height- 160"
            fixed-header
            fixed-footer
        
        >
            <template #top>
                <div class="text-center py-4 font-weight-bold text-decoration-underline">
                    តារាងបុគ្កលិក
                </div>
                <v-divider></v-divider>
            </template>
            <template #footer.prepend>
                <v-divider></v-divider>
                <div class="px-2">
                    <v-btn
                        append-icon="mdi-printer"
                    >print</v-btn>
                </div>
            </template>
            <template #item.index="{index}">
                <strong>
                    {{ index + 1 }}.
                </strong>
            </template>
            <template #item.staff="{value}">
                <UtilUser
                    class="my-1"
                    :first-name="staffMap[value]?.name || $t('undefined')"
                    :last-name="`${staffMap[value]?.nickname ? '('+ staffMap[value].nickname + ')' : ''}`"
                    :avatar-url="staffMap[value]?.avatarUrl || ''"
                />
            </template>
            <template #item.weightLoss="{value}">
                <strong class="text-error">{{ value }}</strong>
            </template>
            <template #item.jewelry="{item}">
                <UtilJewelryInfo
                    v-bind="item"
                />
            </template>
            <template #item.createdAt="{value}">
                <div class="d-flex justify-end">
                    <UtilDateView
                        :date="value"
                        format="DD/MMM/YYYY hh:mm"
                    />
                </div>
            </template>
        
        </v-data-table-server>
    </v-sheet>
</template>

<style scoped>

</style>