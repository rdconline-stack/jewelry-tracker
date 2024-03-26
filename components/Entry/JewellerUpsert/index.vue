<script setup lang="ts">
interface Props {
    entry: any;
}

const props = defineProps<Props>();
const emit = defineEmits(['close']);
const entryCategoryMap = await useEntryCategory().map();
const staffMap = await useStaff().map();
const selectedStaff = ref<any>(null);
const loading = ref(false);
const jeweller = ref<any[]>([]);
const getJeweller = () => {
    jeweller.value = props.entry.jewellerIds;
}
onMounted(()=> {
    getJeweller();
})
const onClearPickStaff = () => {
    selectedStaff.value = null;
}
const upsertJeweller = async () => {
    loading.value = true;
    const res = await useEntry().upsertJeweller({
        jewellerId: selectedStaff.value,
        entryId: props.entry.id
    });
    if (res){
        getJeweller();
    }
    onClearPickStaff()
    loading.value = false;
}
const onRemove = (item: any) => {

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
            <div class="pa-3 d-flex flex-row align-center">
                <UtilPickStaff
                    class="flex-fill"
                    variant="single"
                    label="បន្ថែមជាងជួសជុល"
                    @selected="selectedStaff = $event"
                    @clear="onClearPickStaff"
                />
                <v-btn
                    variant="elevated"
                    elevation="5"
                    color="success"
                    :disabled="!selectedStaff"
                    :loading="loading"
                    @click="upsertJeweller"
                >{{ $t('add') }}
                </v-btn>
            </div>
            <v-list class="pa-0 overflow-y-auto" height="400">
                <v-divider></v-divider>
                <template v-for="jw in jeweller">
                    <v-list-item class="pa-4">
                        <template #prepend>
                            <v-avatar size="40">
                                <UtilImage :src="staffMap[jw]?.avatarUrl || ''" size="40"/>
                            </v-avatar>
                        </template>
                        <template #title>
                            {{ staffMap[jw]?.name || $t('undefined') }}
                            {{ `${staffMap[jw]?.nickname ? '(' + staffMap[jw].nickname + ')' : ''}` }}
                        </template>
                        <template #append>
                            <v-btn
                                append-icon="mdi-close"
                                variant="tonal"
                                color="error"
                                :text="$t('remove')"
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