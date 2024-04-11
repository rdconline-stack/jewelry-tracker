<script setup lang="ts">
interface Props {
    entry: any;
}

const props = defineProps<Props>();
const emit = defineEmits(['close']);
const entryCategoryMap = await useEntryCategory().map();
const staffMap = await useStaff().map();
const selectedStaff = ref<any>(null);
const jewellers = ref<any[]>();
const jewellerIdByEntryId = ref<Number[]>();
const loading = ref(false);
const loadingAdd = ref(false)
onMounted(async () => {
    await getJeweller();
})
const getJeweller = async () => {
    loading.value = true;
    const data = await useEntry().entryJewellers({entryId: props.entry.id});
    if (data) {
        jewellers.value = data;
        jewellerIdByEntryId.value = jewellers.value.map(value => value.jewellerId);
    }
    loading.value = false;
}
const getStaffEvent = (event: any) => {
    selectedStaff.value = event;
}
const upsertJeweller = async () => {
    loadingAdd.value = true;
    const res = await useEntry().upsertJeweller({
        jewellerId: selectedStaff.value,
        entryId: props.entry.id
    });
    if (res){
        await getJeweller();
        selectedStaff.value = null;
        loadingAdd.value = false
    }
}
const onRemove = async (id: Number) => {
    const res = await useEntry().upsertJeweller({
         entryId: props.entry.id,
         jewellerId: id,
         isDeleted: true,
     });
    if (res){
        await getJeweller();
    }
}
</script>

<template>
    <v-card width="400">
        <v-card-title
            class="text-body-2 font-weight-bold"
        >
            កំណត់ឈ្មោះជាង (
            {{ entry.entryNumber }}
            <v-chip
                size="small"
                class="font-weight-bold"
                :append-icon="entryCategoryMap[entry.categoryId].icon"
                :text="entryCategoryMap[entry.categoryId].title"
                :color="entryCategoryMap[entry.categoryId].color"
            ></v-chip>
            )
        </v-card-title>
        <v-divider></v-divider>
        <v-card-text class="pa-0">
            <div class="pa-2 ga-2 d-flex align-center">
                <UtilPickStaff
                    class="flex-fill"
                    variant="single"
                    label="បន្ថែមជាងជួសជុល"
                    :exclude-ids="jewellerIdByEntryId"
                    @selected="getStaffEvent"
                />
                <v-btn
                    variant="elevated"
                    elevation="5"
                    color="success"
                    :disabled="!selectedStaff"
                    :loading="loadingAdd"
                    @click="upsertJeweller"
                >{{ $t('add') }}
                </v-btn>
            </div>
            <v-list class="pa-0 overflow-y-auto" height="400">
                <v-overlay
                    :model-value="loading"
                    contained
                >
                    <v-skeleton-loader
                        width="400"
                        height="68"
                        type="list-item-two-line@1"
                    >
                    </v-skeleton-loader>
                </v-overlay>
                <template v-if="!jewellers || jewellers.length === 0">
                    <v-divider></v-divider>
                    <v-list-item class="d-flex align-center justify-center py-5">
                        <v-chip
                            label
                            color="error"
                            class="font-weight-bold"
                            :text="$t('noData')"
                            prepend-icon="mdi-account-off"
                        ></v-chip>
                    </v-list-item>
                </template>
                <v-divider></v-divider>
                <template v-for="jw in jewellers">
                    <v-list-item class="pa-4">
                        <template #prepend>
                            <v-avatar size="40">
                                <UtilImage :src="staffMap[jw.jewellerId]?.avatarUrl || ''" size="40"/>
                            </v-avatar>
                        </template>
                        <template #title>
                            {{ staffMap[jw?.jewellerId]?.name || $t('undefined') }}
                            {{
                                `${staffMap[jw?.jewellerId]?.nickname ? '(' + staffMap[jw?.jewellerId].nickname + ')' : ''}`
                            }}
                        </template>
                        <template #append>
                            <v-btn
                                append-icon="mdi-account-arrow-up"
                                variant="tonal"
                                color="error"
                                :text="$t('remove')"
                                @click="onRemove(jw.jewellerId)"
                            ></v-btn>
                        </template>
                    </v-list-item>
                    <v-divider></v-divider>
                </template>
            </v-list>
        </v-card-text>
        <v-divider></v-divider>
        <v-card-actions>
            <v-btn
                variant="text"
                :text="$t('close')"
                @click="emit('close')"
            ></v-btn>
            <v-spacer></v-spacer>
        
        </v-card-actions>
    </v-card>
</template>

<style scoped>

</style>