<script setup lang="ts">
const emit = defineEmits([
    'add',
    'close',
    'update:photo',
    'update:weightJeweller',
    'update:description'
]);
const props = withDefaults(defineProps<{
    item: any,
    weightJeweller?: number,
    description?: string,
}>(),{
    weightJeweller: 0
});
const inputWeightJeweller: any = ref(null);
const weightSpare = computed(() => {
    return ((props.item?.weightInit - props.weightJeweller) || 0);
});

const onKeyDown = () =>{
    if (props.weightJeweller > 0 && weightSpare.value >= 0){
        emit('add')
    }
}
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
            v-text="item.jewelryCode"
            class="text-body-2"
        ></v-card-title>
        <v-divider></v-divider>
        <v-card-text class="pa-4">
            <v-row dense>
                <v-col>
                    <v-text-field
                        variant="outlined"
                        :label="$t('weightInit')"
                        readonly
                        :model-value="(item.weightInit).toFixed(0)"
                    ></v-text-field>
                </v-col>
                <v-col>
                    <v-text-field
                        variant="outlined"
                        class="text-error font-weight-bold"
                        :label="$t('weightSpare')"
                        :model-value="weightSpare"
                        readonly
                    ></v-text-field>
                </v-col>
            </v-row>
            <v-text-field
                variant="outlined"
                density="default"
                :label="$t('weightJeweller')"
                hide-spin-buttons
                ref="inputWeightJeweller"
                type="number"
                reverse
                :model-value="(weightJeweller).toFixed(0)"
                :error-messages="weightSpare < 0 ? `${$t('cannotBiggerThan')} ${item?.initWeight}`: ''"
                @update:model-value="$emit('update:weightJeweller', $event)"
                @focusin="$event.target.select()"
                @keydown.enter="onKeyDown"
            ></v-text-field>
            <br>
            <v-textarea
                :label="$t('note')"
                variant="outlined"
                rows="2"
                hide-details
                :model-value="description"
                @update:model-value="$emit('update:description', $event)"
            >

            </v-textarea>
        </v-card-text>
        <v-divider></v-divider>
        <v-card-actions>
            <v-btn
                variant="text"
                :text="$t('cancel')"
                color="error"
                @click="$emit('close')"
            >
            </v-btn>
            <v-spacer></v-spacer>
            <v-btn
                variant="flat"
                color="indigo"
                :text="$t('addToList')"
                :disabled="weightSpare < 0 || weightJeweller <= 0"
                @click.once="$emit('add')"
            ></v-btn>
        </v-card-actions>
    </v-card>
</template>

<style scoped>

</style>