<script setup lang="ts">
import {useSum} from "@vueuse/math";
import type {Ref} from "vue";
defineProps(['minusHeight']);
defineEmits(['edit']);
const headers = ref<any[]>([
    {align: 'start', key: 'index', sortable: false},
    {align: 'start', key: 'code', sortable: false},
    {align: 'center', key: 'photo', sortable: false, width: 120},
    {align: 'center', key: 'weight', sortable: false},
    {align: 'center', key: 'note', sortable: false},
    {align: 'end', key: 'action', sortable: false},

])
const entryDetails = inject<any>('entryDetails')
const entryFormData = inject<any>('entryFormData')

const onRemove = (i: number) => {
    entryDetails.value.splice(i, 1)
}

const totalSum = computed(() => {
    if (entryDetails.value && entryDetails.value.length) {
        const sumWeight: Ref<number> = useSum(entryDetails.value.map((j: any) => parseFloat(j.weightInit)));
        return sumWeight;
    }
    return 0;
});
const totalWeightSpare = computed(() => {
    if (entryDetails.value && entryDetails.value.length) {
        const sumWeight: Ref<number> = useSum(entryDetails.value.map((j: any) => parseFloat(j.weightSpare)));
        return sumWeight;
    }
    return 0;
});
const totalWeightJeweller = computed(() => {
    if (entryDetails.value && entryDetails.value.length) {
        const sumWeight: Ref<number> = useSum(entryDetails.value.map((j: any) => parseFloat(j.weightJeweller)));
        return sumWeight;
    }
    return 0;
});

</script>

<template>
    <div>
        <v-data-table-virtual
                no-filter
				class="fill-height"

				:headers="headers"
                :height="$vuetify.display.height - (minusHeight || 180)"
                :items="<any[]>entryDetails || []"
        >
			<template #headers></template>
            <template #top>
                <div class="pa-3 bg-indigo-lighten-4 d-flex flex-row justify-space-between align-center">
                    <v-badge
                            :content="entryDetails?.length"
                            color="primary"
                    >
                        <v-icon size="30">mdi-text-box-outline</v-icon>
                    </v-badge>
                    <MaterialChip
                            v-if="entryDetails?.length && entryFormData.materialCode"
                            class="ml-5"
                            :material-code="entryFormData.materialCode"
                            :net-level="entryFormData.netLevel"
                    />
                    <v-spacer></v-spacer>
                    <div>{{ $t('weightTotal') }}៖
                        <v-chip label class="font-weight-bold">{{ totalSum }}</v-chip>
                    </div>
                    <div>{{ $t('weightJeweller') }}៖
                        <v-chip label class="font-weight-bold">{{ totalWeightJeweller }}</v-chip>
                    </div>
                    <div>{{ $t('weightSpare') }}៖
                        <v-chip label class="font-weight-bold">{{ totalWeightSpare }}</v-chip>
                    </div>
                </div>
                <v-divider></v-divider>
            </template>
            <template #item.index="{index}">
                {{ index + 1 }}.
            </template>
            <template #item.code="{item}">
                <v-sheet width="180">
                    <strong>{{ item.jewelryCode }}</strong>
                    <br>
                    <LogicCustomer :id="item.customerId" v-slot="{group, customerName}">
                        <span>{{group }} - {{ customerName }}</span>
                    </LogicCustomer>
                </v-sheet>
                <UtilMaterialView
                    size="small"
                    :code="item.materialCode"
                    :level="item.netLevel"
                    />

            </template>
            <template #item.photo="{item}">
                <div class="d-flex flex-row justify-center">
                    <UtilPhotos
                            :height="70"
                            :width="100"
                            :src="item.samplePhotos"
                            :cover="true"
                    />
                </div>
            </template>
            <template #item.weight="{item}">
                <v-sheet width="90" >
                    <div class="d-flex justify-space-between">ដើម៖ <span class="text-indigo font-weight-bold">{{ item.weightInit }}</span></div>
                    <div class="d-flex justify-space-between">ឲ្យជាង៖ <b>{{ item.weightJeweller }}</b></div>
                    <div class="d-flex justify-space-between">*សល់៖ <b class="text-error">{{ item.weightSpare }}</b></div>
                </v-sheet>
            </template>
            <template #item.note="{item}">
                <div class="d-flex align-center">
                    <UtilNoteView
                            :note="item.note?.description"
                            :width="120"
                    />
                </div>
            </template>
            <template #item.action="{item, index}">
                <slot name="action" :item="item">
                    <v-btn
                            icon="mdi-close-circle-outline"
                            variant="text"
                            density="comfortable"
                            color="error"
                            @click="onRemove(index)"
                    >
                    </v-btn>
                    <v-btn
                            icon="mdi-pencil-outline"
                            variant="text"
                            density="comfortable"
                            color="primary"
                            @click="$emit('edit', index)"
                    >
                    </v-btn>
                </slot>
            </template>
            <template #no-data>
                <UtilEmpty
                    :opacity="70"
                    image="/into.png"
                    :title="`${$t('notSelectYet')}!`"
                />
            </template>
            <template #bottom>
                <v-divider></v-divider>
                <slot name="bottom"></slot>
            </template>
        </v-data-table-virtual>
    </div>
</template>

<style scoped>

</style>