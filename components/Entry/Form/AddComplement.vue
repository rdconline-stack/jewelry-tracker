<script setup lang="ts">
interface Props {
    entry: any;
    complement: any;
    parentItem: any;
}
const props = defineProps<Props>();
const emit = defineEmits(['updated', 'close']);
const loading = ref(false);
const submitMergeToEntry = async () => {
    loading.value = true;
    setTimeout(() => {
        const res = useEntry().upsertComplement({});
        loading.value = false;
        emit('updated');
    }, 1200)
}
</script>

<template>
    <v-card
    >
        <v-card-title class="text-body-2">
            {{ $t('merge') }}?
            <LogicEntryCategory :id="entry?.categoryId" #="{icon,color,title}">
                <v-chip
                    label
                    variant="flat"
                    :text="title"
                    :color="color"
                    :prepend-icon="icon"
                />
            </LogicEntryCategory>
            <span>{{ complement.entryNumber }}</span>
        </v-card-title>
        <v-divider></v-divider>
        <div class="d-flex flex-row align-center px-5">
            <div>
                <v-sheet>
                    <UtilJewelryInformation
                        class="elevation-0"
                        :width="300"
                        :item="complement || {}"
                    />
                </v-sheet>
                <EntryWeight
                    :init="entry?.weightInit"
                    :complement="entry?.weightComplement || 0"
                    :spare="entry?.weightSpare"
                    :jeweller="entry?.weightJeweller"
                    :hide-balance="true"
                    :elevation="0"
                />
            </div>
            <div class="px-5">
                <div>{{ $t('merge') }}</div>
                <v-icon size="large">mdi-arrow-expand-right</v-icon>
            </div>
            <div>
                <UtilJewelryInformation
                    class="elevation-0"
                    :item="parentItem"
                    :width="300"
                ></UtilJewelryInformation>
                <EntryWeight
                    :init="entry?.weightInit + complement?.initWeight"
                    :complement="((entry?.weightComplement || 0) + complement?.initWeight)"
                    :spare="(entry?.weightSpare + complement?.initWeight)"
                    :jeweller="entry?.weightJeweller"
                    :hide-balance="true"
                    :elevation="0"
                />
            </div>
        </div>
        <v-divider></v-divider>
        <div>
            Need to add note and photos
        </div>
        <v-card-actions>
            <v-btn
                :text="$t('close')"
                @click="dialog = false"
            />
            <v-spacer></v-spacer>
            <v-btn
                :loading="loadingMerge"
                variant="flat"
                :text="$t('submit')"
                @click="submitMergeToEntry"
            ></v-btn>
        </v-card-actions>
    </v-card>
</template>

<style scoped>

</style>