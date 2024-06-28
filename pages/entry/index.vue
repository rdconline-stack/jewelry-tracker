<script setup lang="ts">
import EntryTable from '~/components/Entry/Table.vue';
import EntryDetail from '~/components/Entry/Detail/index.vue';

const filter = ref<any>({
    isClosed: false,
    categoryId: null,
    jewellerIds: null,
    search: null,
    searchBy: 'multi',
    materialCode: null,
    netLevel: null,
    weight: null,
    onlyMe: true
});
const toggleSlide = ref(-1);
provide('entryFilter', filter);
const tableComponent = shallowRef<any>(EntryTable);
const tableRef = ref();
const events = shallowRef({});
const onSearch = () => {
    tableRef.value.fetchServerItems();
}
const tables = [
    {
        title: $t('entry'),
        value: EntryTable,
        events: {
            viewDetail: (entryNumber: string) => {
                tableComponent.value = EntryDetail;
                filter.value.search = entryNumber;
                setTimeout(() => {
                    onSearch();
                }, 500);
            }
        },
    },
    {
        title: $t('entryDetail'),
        value: EntryDetail,
        events: {
            viewEntry: (entryNumber: string) => {
                tableComponent.value = EntryTable;
                filter.value.search = entryNumber;
                setTimeout(() => {
                    onSearch();
                }, 500);
            }
        }
    }
];
const onChangeComponent = (i: number) => {
    events.value = tables[i].events;
}
onMounted(() => {
    onChangeComponent(0);
    useStaff().positionList();
    useStaff().list();
    useEntryCategory().list();
    useMaterial().list();
})
</script>

<template>
    <v-card class="d-flex justify-space-between align-center">
        <v-sheet
            max-width="1500"
            class="mx-auto d-flex justify-center"
        >
            <LogicEntryCategory v-slot="{categories}">
                <v-slide-group
                    show-arrows
                    mandatory
                    v-model="toggleSlide"
                    @update:model-value="args => {
                    if(args >= 0) {
                        filter.categoryId = categories[args].id;
                    }else{
                        filter.categoryId = null;
                    }
                }"
                >
                    <v-slide-group-item
                        v-slot="{ isSelected, toggle }"
                        selected-class="bg-success"
                    >
                        <v-btn
                            class="ma-2"
                            rounded
                            @click="toggle"
                            :value="-1"
                            :color="isSelected ? 'primary' : ''"
                        >
                            {{ $t('all') }}
                        </v-btn>
                    </v-slide-group-item>
                    <v-slide-group-item
                        v-for="ec in categories"
                        :key="`ec${ec.id}`"
                        v-slot="{ isSelected, toggle }"
                        selected-class="bg-success"
                    >
                        <v-btn
                            class="ma-2"
                            rounded
                            @click="toggle"
                            :value="ec.id"
                            :color="isSelected ? 'primary' : ''"
                        >
                            <v-icon :color="ec.color">{{ ec.icon }}</v-icon>
                            {{ ec.title }}
                        </v-btn>
                    </v-slide-group-item>
                </v-slide-group>
            </LogicEntryCategory>
        </v-sheet>
        <v-sheet class="bg-transparent px-2" max-width="300">
            <v-radio-group
                v-model="tableComponent"
                inline
                hide-details
                color="primary"
                @update:model-value="onSearch"
            >
                <v-radio
                    v-for="(rd, i) in tables"
                    :key="`rd${i}`"
                    :value="rd.value"
                    :label="rd.title"
                    @click="onChangeComponent(i)"
                />
            </v-radio-group>
        </v-sheet>
    </v-card>
    <v-toolbar
    >
        <EntryFilter @search="onSearch"/>
        <v-spacer></v-spacer>

        <v-menu>
            <template v-slot:activator="{props}">
                <v-btn
                    color="primary"
                    append-icon="mdi-note-plus-outline"
                    v-bind="props"
                    variant="flat"
                >
                    {{ $t('addEntry') }}
                </v-btn>
            </template>
            <template #default>
                <LogicEntryCategory v-slot="{categories}">
                    <v-list
                        class="pa-0"
                        density="default"
                    >
                        <v-list-item
                            v-for="type in categories"
                            :to="`/entry/add?categoryId=${type.id}`"
                            class="text-body-2 font-weight-bold border-b"
                        >
                            <template #prepend>
                                {{ type.title }}
                            </template>
                            <template #append>
                                <v-icon
                                    :color="type.color"
                                >{{ type.icon }}
                                </v-icon>
                            </template>
                        </v-list-item>
                        <v-list-item
                            class="text-body-2 font-weight-bold border-b"
                            to="/entry/add-fast"
                        >
                            <template #prepend>
                                {{ $t('fastEntry') }}
                            </template>
                            <template #append>
                                <v-icon
                                    color="pink"
                                >mdi-flash
                                </v-icon>
                            </template>
                        </v-list-item>
                    </v-list>
                </LogicEntryCategory>
            </template>
        </v-menu>
    </v-toolbar>
    <v-divider></v-divider>
    <KeepAlive>
        <component
            :is="tableComponent"
            v-on="events"
            ref="tableRef"
        />
    </KeepAlive>
</template>

<style scoped>
</style>