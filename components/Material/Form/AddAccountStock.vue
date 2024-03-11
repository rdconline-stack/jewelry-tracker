<script setup lang="ts">
import type {Header} from "~/types/type";

const emits = defineEmits(['close']);
const submitData = ref<any>({
    id: null,
});
const filter = ref<any>({
    group: 'OFC',
    search: null,
})
const staffList = await useStaff().list();
const groupByCodeMap = await useStaff().groupMap();
const groupList = await useStaff().groupList();
const filteredStaffs = computed(() => {
    let filtered = staffList.value;
    if (filter.value.group) {
        filtered = filtered.filter(fi => fi.groupCode === filter.value.group);
    }
    if (filter.value.search) {
        filtered = filtered.filter(fi => (fi.name + (fi.nickname ?? '')).toLowerCase().includes(filter.value.search.toLocaleString().trim()))
    }
    return filtered;
});
const headers = ref<Header[]>([
    {
        title: 'រូបភាព',
        key: 'avatarUrl',
        sortable: false,
        width: 100,
        align: 'center'
    },
    {
        title: 'ឈ្មោះបុគ្គលិក',
        key: 'name',
        sortable: false,
        width: 270
    },
    {
        title: 'តួនាទី',
        key: 'groupCode',
        align: 'end',
        sortable: false
    },

]);
const validateSubmit= computed(()=>{
    return submitData.value.id == null;
})
const onSubmit =()=> {
    emits('close', submitData.value.id);
}
</script>

<template>
    <v-card>
        <v-card-title class="text-body-2 font-weight-bold text-indigo">
            បង្កើតអ្នកកាន់ស្តុក Accessories
        </v-card-title>
        <v-divider></v-divider>
        <v-card-text class="pa-3">
            <v-row dense>
                <v-col>
                    <v-select
                        variant="outlined"
                        label="តួនាទី"
                        density="compact"
                        item-title="description"
                        item-value="code"
                        clearable
                        :items="groupList"
                        v-model="filter.group"
                    ></v-select>
                </v-col>
                <v-col>
                    <v-text-field
                        label="Search"
                        variant="outlined"
                        density="compact"
                        hide-details
                        clearable
                        v-model="filter.search"
                    ></v-text-field>
                </v-col>
            </v-row>
            <v-divider></v-divider>
            <v-data-table-virtual
                select-strategy="single"
                show-select
                height="450"
                item-value="id"
                fixed-header
                :headers="headers"
                :items="filteredStaffs"
                @update:model-value="arg => {
                    submitData.id = arg[0]
                }"
            >
                <template #item.avatarUrl="{value}">
                    <v-avatar size="60" v-if="value">
                        <UtilImage
                            :src="value"
                            :size="60"
                        />
                    </v-avatar>
                </template>
                <template #item.groupCode="{value}">
                    <span>{{ groupByCodeMap[value].description }}</span>
                </template>
            </v-data-table-virtual>
        </v-card-text>
        <v-divider></v-divider>
        <v-card-actions>
            <v-btn
                variant="tonal"
                @click="emits('close')"
            >close
            </v-btn>
            <v-spacer></v-spacer>
            <v-btn
                variant="elevated"
                elevation="5"
                text="submit"
                color="indigo"
                :disabled="validateSubmit"
                @click="onSubmit"
            ></v-btn>
        </v-card-actions>
    </v-card>
</template>

<style scoped>

</style>