<script setup lang="ts">
interface Props {
    entry: any;
    complement: any;
    parentItem: any;
}
const props = defineProps<Props>();
const emit = defineEmits(['updated', 'close']);
const submitData = ref({
    photoUrls: null,
    description: null,
    loading: false,
    succeeded: false
})
const submitMergeToEntry = async () => {
    submitData.value.loading = true;
    const res = await useEntry().upsertComplement({
        entryId: <number>props.entry.id,
        jewelryId: <number>props.parentItem.jewelryId,
        childJewelryCode: props.complement.code,
        photoUrls: submitData.value.photoUrls,
        description: submitData.value.description
    });
    submitData.value.loading = false;
    if(res) {
        submitData.value.succeeded = true;
        emit('updated');
    }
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
                    <UtilImage
                        :src="(complement || {}).avatarUrl"
                        :size="96"
                    />
                    <div class="text-subtitle-1">{{(complement || {}).code}}</div>
                    <div class="text-subtitle-1">{{$t('weight')}}: {{(complement || {}).initWeight}}</div>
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
                <v-sheet>
                    <UtilImage
                        :src="(parentItem || {}).avatarUrl"
                        :size="96"
                    />
                    <div class="text-subtitle-1">{{(parentItem || {}).jewelryCode}}</div>
                    <div class="text-subtitle-1">{{$t('weight')}}: {{(parentItem || {}).weightInit}} -> {{(parentItem || {}).weightInit + (complement || {}).initWeight}}</div>
                </v-sheet>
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
        <div class="pa-5 d-flex justify-space-between">
            <v-sheet class="d-flex flex-column align-center" width="250">
                <UtilViewUpload @uploaded="submitData.photoUrls = $event"/>
                <span>{{$t('photo')}}</span>
            </v-sheet>
            <v-sheet min-width="300">
                <v-textarea v-model="submitData.description" :label="$t('description')"></v-textarea>
            </v-sheet>
        </div>
        <v-card-actions>
            <v-btn
                :text="$t('close')"
                @click="emit('close')"
            />
            <v-spacer></v-spacer>
            <v-btn
                :loading="submitData.loading"
                variant="flat"
                :text="$t('submit')"
                @click="submitMergeToEntry"
                v-if="!submitData.succeeded"
            ></v-btn>
            <v-btn v-else variant="text">{{$t('success')}}</v-btn>
        </v-card-actions>
    </v-card>
</template>

<style scoped>

</style>