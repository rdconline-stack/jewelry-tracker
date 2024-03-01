<script setup lang="ts">

const shareFilter = useState<any>('entryFilter', () => {
});
const entryCategories = await useEntryCategory().list();
console.log(entryCategories)
const filter = ref({
    type: null,
    sendTo: null,
    search: null,
});
const loading = ref(false);
const onSearch = () => {
    loading.value = true;
    setInterval(() => {
        loading.value = false;
    }, 700)
    shareFilter.value = {
        ...shareFilter.value,
        ...filter.value
    };
}
</script>

<template>
    <client-only>
        <div class="d-flex flex-row pa-3 align-center">
            <v-sheet width="220" class="mr-2">
                <v-select
                        variant="outlined"
                        density="comfortable"
                        :label="$t('entryCategory')"
                        v-model="filter.type"
                        :items="entryCategories"
                        item-value="id"
                        hide-details
                        clearable
                >
                    <template #selection="{item}">
                        <v-icon :color="item.raw.color">{{item.raw.icon}}</v-icon>
                        <span>&nbsp;{{item.raw.title}}</span>
                    </template>
                    <template #item="{item, props}">
                        <v-list-item v-bind="props">
                            <template #prepend>
                                <v-icon :color="item.raw.color">{{item.raw.icon}}</v-icon>
                            </template>
                            <template #title>
                                {{item.raw.title}}
                            </template>
                        </v-list-item>
                    </template>
                </v-select>
            </v-sheet>
            <v-sheet width="250" class="mr-2">
                <UtilPickStaff
                        :label="$t('jeweller')"
                        @selected="arg => {
            filter.sendTo = arg;
          }"
                        @clear="arg => {
            filter.sendTo = null
          }"
                />
            </v-sheet>

            <v-sheet width="250">
                <v-text-field
                        variant="outlined"
                        density="comfortable"
                        hide-details
                        :label="$t('search')"
                        v-model.trim="filter.search"
                        @keydown="onSearch"
                >
                    <template #append>
                        <v-btn
                                variant="flat"
                                icon="mdi-magnify"
                                @click="onSearch"
                                :loading="loading"
                        ></v-btn>
                    </template>
                </v-text-field>
            </v-sheet>

        </div>
    </client-only>
</template>

<style scoped>

</style>