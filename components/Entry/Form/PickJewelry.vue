<script setup lang="ts">
const emit = defineEmits([
    'add',
    'cancel',
    'update:photoUrl',
    'update:weightJeweller',
    'update:note'
]);
const props = withDefaults(defineProps<{
	title?: string,
	item: any,
	weightJeweller: number | string,
	isPhotoRequired?: boolean,
	photoUrl: string,
	note: string
}>(), {
	title: ''
});
const inputWeightJeweller: any = ref(null);
const weightSpare = computed(() => {
    return ((props.item?.weightInit - props.weightJeweller) || 0);
});
onMounted(() => {
    setTimeout(() => {
        if (inputWeightJeweller.value) {
            inputWeightJeweller.value.focus();
        }
    }, 100);
})
</script>
<template>
    <v-card width="350">
        <v-card-title
            class="text-body-2"
        >
	        <span>{{title}}</span>
	        &nbsp;
	        <b>{{item.jewelryCode}}</b> ?
        </v-card-title>
        <v-divider></v-divider>
        <v-card-text class="pa-4">
            <div class="pb-4 d-flex flex-column align-center">
                <UtilViewUpload
                    :init-view="photoUrl ? useImageUrl(photoUrl, 200, 0): null"
                    :crop="false"
                    @uploaded="$emit('update:photoUrl', $event)"
                />
<!--                <b v-if="isPhotoRequired" class="text-caption font-weight-bold text-deep-orange">{{$t('photoRequired')}}</b>-->
            </div>
            <v-row dense>
                <v-col>
                    <v-text-field
                        variant="outlined"
                        density="compact"
                        :label="$t('weightInit')"
                        readonly
                        :model-value="item.weightInit"
                    ></v-text-field>
                </v-col>
                <v-col>
                    <v-text-field
                        variant="outlined"
                        density="compact"
                        class="text-error font-weight-bold"
                        :label="$t('weightSpare')"
                        :model-value="weightSpare"
                        readonly
                    ></v-text-field>
                </v-col>
            </v-row>
            <v-text-field
                variant="outlined"
                density="compact"
                :label="$t('weightJeweller')"
                hide-spin-buttons
                ref="inputWeightJeweller"
                type="number"
                :model-value="weightJeweller"
                @update:model-value="$emit('update:weightJeweller', $event)"
                :error-messages="weightSpare < 0 ? `${$t('cannotBeGreaterThan')} ${item?.weightInit}`: ''"
                @focusin="$event.target.select()"
                @keydown.enter="emit('add')"
            ></v-text-field>
            <v-textarea
                :label="$t('note')"
                variant="outlined"
                density="compact"
                rows="2"
                hide-details
                :model-value="note"
                @update:model-value="$emit('update:note', $event)"
            >

            </v-textarea>
        </v-card-text>
        <v-divider></v-divider>
        <v-card-actions>
            <v-btn
                variant="text"
                :text="$t('cancel')"
                color="error"
                @click="$emit('cancel')"
            >
            </v-btn>
            <v-spacer></v-spacer>
            <v-btn
                variant="elevated"
                :text="$t('addToList')"
                color="indigo"
                :disabled="weightSpare < 0"
                @click.once="$emit('add')"
            ></v-btn>
        </v-card-actions>
    </v-card>
</template>

<style scoped>

</style>