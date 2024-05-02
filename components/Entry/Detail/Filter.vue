<script setup lang="ts">
const filter = ref<any>({
    status: null,
    categoryId: null,
    jewellerIds: [],
    materialCode: null,
    netLevel: null,
    search: null,
})
const statues = ref<any[]>([
    {key: 'inProgress', title: $t('inProgress')},
    {key: 'finished', title: $t('finished')},
    {key: 'froze', title: $t('froze')},
]);
const types = await useEntryCategory().list();
const loading = ref(false);
const emit = defineEmits(['filter']);
const getMaterialEvent = (event: any) => {
    if (event) {
        filter.value.materialCode = event.materialCode.value;
        filter.value.netLevel = event.net.value;
        console.log('event', event);
        console.log('Filter', filter.value);
    }
}
</script>

<template>
    <div class="pa-3 d-flex ga-2">
        <v-sheet width="200">
            <v-select
                variant="outlined"
                density="comfortable"
                :label="$t('status')"
                :items="statues"
                item-value="key"
                v-model="filter.status"
                clearable
                hide-details
            ></v-select>
        </v-sheet>
        <v-sheet width="200">
            <v-select
                variant="outlined"
                density="comfortable"
                hide-details
                :label="$t('entryType')"
                :items="types"
                item-value="id"
                v-model="filter.categoryId"
                clearable
            ></v-select>
        </v-sheet>
        <v-sheet width="250">
            <UtilPickStaff
                variant="multi"
                :label="$t('jeweller')"
                @selected="arg => {
                        filter.jewellerIds = arg;
                    }"
                @clear="() => {
                        filter.jewellerIds = null;
                    }"
            />
        </v-sheet>
        <v-sheet width="250">
            <UtilMaterialAndNetLevel
                :show-weight="false"
                :label="$t('materialAndNetPick')"
                @filter="getMaterialEvent"
            />
        </v-sheet>
        <v-sheet width="250">
            <v-text-field
                variant="outlined"
                density="comfortable"
                :label="$t('search')"
                placeholder="Anything"
                hide-details
                clearable
                v-model="filter.search"
                @keyup.enter="emit('filter')"
            ></v-text-field>
        </v-sheet>
        <v-sheet class="px-2">
            <v-btn
                icon="mdi-magnify"
                :loading="loading"
                @click="emit('filter', filter)"
            ></v-btn>
        </v-sheet>
    </div>
</template>

<style scoped>

</style>