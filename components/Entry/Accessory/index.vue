<script setup lang="ts">
interface Props {
    item: any;
}

const props = defineProps<Props>();
const colors = ref({
    addMaterial: 'red-lighten-2',
    remainMaterial: 'green-lighten-1 ',
    addStone: 'red-accent-2',
    remainStone: 'indigo-accent-3'
});
provide('colors', colors);
provide('item', props.item);
const emit = defineEmits(['close']);
const selectSection = ref<'Material' | 'Stone'>('Material');
const onChangeSection = (selected: 'Material' | 'Stone') => {
    selectSection.value = selected;
}
</script>

<template>
    <v-card width="850">
        <v-card-title class="text-body-2 font-weight-bold">
            {{ $t('add') + ' ' + $t('return') + ' ' + $t('entry') }}(

            <b>{{ item.entryNumber }}</b>
            <LabelCategory
                :id="item.categoryId"
                size="small"
            />
            )
        </v-card-title>
        <v-divider></v-divider>
        <v-card-text class="pa-0">
            <v-btn-group
                variant="outlined"
                divided
                class="ma-2"
            >
                <v-btn
                    :class="selectSection === 'Material' ? 'font-weight-bold text-indigo ': ''"
                    value="Material"
                    append-icon="mdi-weather-hail"
                    :text="$t('material')"
                    @click="onChangeSection('Material')"
                ></v-btn>
                <v-btn
                    :class="selectSection === 'Stone' ? 'font-weight-bold text-indigo ': ''"
                    append-icon="mdi-diamond-stone"
                    :text="$t('stone')"
                    @click="onChangeSection('Stone')"
                ></v-btn>
            </v-btn-group>
            <v-sheet>
                <EntryAccessoryAsMaterialNote
                    v-if="selectSection === 'Material'"
                />
                <EntryAccessoryAsStoneNote
                    v-if="selectSection === 'Stone'"
                />
            </v-sheet>
        </v-card-text>
        <v-divider></v-divider>
        <v-card-actions>
            <v-btn
                variant="tonal"
                text="close"
                color="error"
                @click="emit('close')"
            ></v-btn>
            <v-spacer></v-spacer>
        </v-card-actions>
    </v-card>
</template>

<style scoped>

</style>
