<script setup lang="ts">

interface Props {

}

const props = defineProps<Props>();
const filter = ref({
    status: null,
    type: null,
    jewellerIds: [],
    search: null,
})
const statues = ref<any[]>([
    'InProgress',
    'Finished',
    'Frozen'
]);
const types = await useEntryCategory().list();
const loading = ref(false);
const emit = defineEmits(['filter']);
</script>

<template>
    <div class="pa-3 d-flex">
        <v-sheet width="200">
            <v-select
                    variant="outlined"
                    label="Status"
                    density="comfortable"
                    clearable
                    hide-details
                    :items="statues"
                    v-model="filter.status"
            ></v-select>
        </v-sheet>
        <v-sheet width="200" class="pl-2">
            <v-select
                    variant="outlined"
                    label="ប្រភេទ"
                    density="comfortable"
                    hide-details
                    :items="types"
                    item-value="id"
                    v-model="filter.type"
                    clearable
            ></v-select>
        </v-sheet>
        <v-sheet width="300" class="px-2">
            <UtilPickStaff
                    variant="multi"
                    filter-role="OFC"
                    :label="$t('jeweller')"
                    @selected="arg => {
                        filter.jewellerIds = arg;
                    }"
                    @clear="arg => {
                        filter.jewellerIds = null;
                    }"
            />
        </v-sheet>
        <v-sheet width="250">
            <v-text-field
                    variant="outlined"
                    density="comfortable"
                    label="Search"
                    placeholder="Anything"
                    hide-details
                    clearable
                    v-model="filter.search"
            ></v-text-field>
        </v-sheet>
        <v-sheet class="px-2">
            <v-btn
                    icon="mdi-magnify"
                    :loading="loading"
                    @click="()=>{
            emit('filter', filter);
          }"
            ></v-btn>
        </v-sheet>
    </div>
</template>

<style scoped>

</style>