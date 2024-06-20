<script setup lang="ts">
const sizeCharts = useState('sizeChart');
const stoneShapes = useState('stoneShape');
const stoneTypes = useState('stoneTypes');
const typeMap = useState('stoneMap');

useAsyncData('stoneSize', () => {
    return useStone().listSizeChart();
});
useAsyncData('stoneShape', async () => {
    return await useStone().listShape();
});
useAsyncData('stoneType', async () => {
    return await useStone().list();
});
const editDialog = ref(false);
const editingData = ref({
    typeId: null,
    shapeName: 'round',
    width: null,
    length: null,
    weightCt: null
});
const onUpsert = (item: any) => {
    editingData.value = {...item};
    editDialog.value = true;
}
const loading = ref(false);
const onSave = async (body: any = {}) => {
    loading.value = true;
    const res = await useStone().upsertSizeChart(
        {
            typeId: editingData.value.typeId,
            shapeName: editingData.value.shapeName,
            width: editingData.value.width,
            length: editingData.value.length,
            weightCt: editingData.value.weightCt
        }
    );
    loading.value = false;
    if (res) {
        useStone().listSizeChart(true);
        editDialog.value = false;
    }
}
const filterByTypeId = computed(() => {
    if(editingData.value.typeId) {
        return (sizeCharts.value || []).filter((sc: any) => sc.typeId === editingData.value.typeId);
    }
    return (sizeCharts.value || []);
})
const headers = [
    {
        title: $t('stoneType'),
        key: 'typeId',
        value: (item: any) => {return typeMap?.value[item.typeId]?.name},
    },
    { title: $t('shapeName'), key: 'shapeName' },
    { title: `${$t('length')} (mm)`, key: 'length' },
    { title: `${$t('width')} (mm)`, key: 'width' },
    { title: `${$t('weight')} (ct)`, key: 'weightCt' },
    { title: `${$t('weight')} (l)`, key: 'weightL' },
    { title: `${$t('weight')} (g)`, key: 'weightG' },
    { title: `${$t('action')}`, key: 'action' }
];
</script>
<template>
    <v-card flat>
        <v-card-title class="d-flex align-center pe-2">
            <v-sheet width="200">
                <v-select
                    prepend-icon="mdi-diamond"
                    :items="<any[]>(stoneTypes || [])"
                    item-title="name"
                    item-value="id"
                    :label="$t('stoneType')"
                    v-model="editingData.typeId"
                    density="comfortable"
                    hide-details
                ></v-select>
            </v-sheet>
            <v-spacer></v-spacer>
            <v-sheet>
                <v-tabs
                    v-model="editingData.shapeName"
                    align-tabs="center"
                    stacked
                >
                    <v-tab :value="shape.shapeName"  v-for="shape in <any[]>(stoneShapes || [])">
                        <UtilImage :size="64" :src="shape.avatarUrl"/>
                        <h6>{{shape.shapeName}}</h6>
                    </v-tab>
                </v-tabs>
            </v-sheet>
        </v-card-title>
    <v-data-table
        :headers="headers"
        :items="<any[]>filterByTypeId"
        :search="editingData.shapeName"
    ></v-data-table>
    </v-card>
    <v-fab
            class="me-4"
            icon="mdi-plus"
            location="top bottom"
            absolute
            offset
            :disabled="!editingData.typeId || !editingData.shapeName"
            @click="() => onUpsert({})"
    ></v-fab>
    <v-dialog v-model="editDialog" width="400">
        <v-card>
            <v-card-title>{{ $t('entryCategory') }}</v-card-title>
            <v-form class="px-5 align-center">
                <v-text-field :label="$t('title')" v-model="editingData.title"></v-text-field>
                <v-text-field :label="$t('description')" v-model="editingData.description"></v-text-field>
                <v-sheet class="d-flex justify-center">
                </v-sheet>
            </v-form>
            <v-card-actions>
                <v-btn color="secondary" @click="editDialog = false">{{ $t('cancel') }}</v-btn>
                <v-spacer></v-spacer>
                <v-btn
                        color="warning"
                        variant="tonal"
                        prepend-icon="mdi-delete"
                        class="text-caption"
                        :loading="loading"
                        v-if="editingData.id"
                >
                    {{ $t('delete') }}
                    <v-menu activator="parent">
                        <v-list>
                            <v-list-item
                                    @click="onSave({isDeleted: true})"
                            >
                                <v-list-item-title>{{ $t('confirm') }}?</v-list-item-title>
                            </v-list-item>
                        </v-list>
                    </v-menu>
                </v-btn>
                <v-btn variant="flat" prepend-icon="mdi-floppy" @click="onSave" :loading="loading">{{ $t('save') }}
                </v-btn>
            </v-card-actions>
        </v-card>
    </v-dialog>
</template>
