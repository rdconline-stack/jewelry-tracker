<script setup lang="ts">
interface Props {
    item: any
}

const submit = ref<any>({
    id: null,
    weightUpdate: 0,
    finishedPhotoUrl: null,
    note: null,
})
const props = defineProps<Props>();
const emit = defineEmits(['close']);
const loading = ref(false);
const categoryMapById = await useEntryCategory().map();
const onSubmit = () => {
    loading.value = true;
    console.log(submit.value)
    setInterval(() => {
        loading.value = false;
        emit('close');
    }, 700)
}
const minValue = 0;
const weightRules = [
    (value: number) => !!value || 'ត្រូវការបញ្ចូលទម្ងន់!⚠',
    (value: number) => value >= minValue || `ទម្ងន់មិនអាចតូចជាង ${minValue} ⚠`
];
const balanceWeight = computed(() => {
    return submit.value.weightUpdate - props.item.weightJeweller;
})
const colorBalance = (weight: number) => {
    if (weight < 0) {
        return 'text-error'
    } else if (weight >= 0) {
        return 'text-indigo'
    }
}
const validateButton = computed(() => {
    if (submit.value.weightUpdate < 0) {
        return true;
    }
})
onMounted(() => {
    submit.value.id = props.item.id;
})

</script>
<template>
    <v-card width="330">
        <v-card-title
                class="text-body-2"
                :class="`text-${categoryMapById[item.entryCategoryId]?.color}`">
            <span>ទទួលពីជាង</span>
            <span class="font-weight-bold text-black"> ( {{ item.entryNumber }} )</span>
            <v-chip
                    size="small"
                    :append-icon="categoryMapById[item.entryCategoryId]?.icon"
                    :text="categoryMapById[item.entryCategoryId]?.title"
            ></v-chip>
        </v-card-title>
        <v-divider></v-divider>
        <v-card-text class="pa-3">
            <v-text-field
                    label="ទម្ងន់ផ្តល់ឲ្យជាង"
                    variant="outlined"
                    density="compact"
                    class="font-weight-bold text-indigo"
                    readonly
                    hide-details
                    reverse
                    v-model="item.weightJeweller"
            ></v-text-field>
            <div class="d-flex align-center justify-center my-3">
                <UtilUploadSingleImage
                        :width="200"
                        :height="120"
                        @selected="args => {
              submit.finishedPhotoUrl = args
            }"
                />
            </div>
            <v-text-field
                    label="ទម្ងន់ទទួលត្រលប់"
                    density="compact"
                    reverse
                    variant="outlined"
                    type="number"
                    hide-spin-buttons
                    @focusin="$event.target.select()"
                    class="font-weight-bold"
                    :rules="weightRules"
                    v-model="submit.weightUpdate "
            >
                <template #prepend>
                    <span class="text-caption">Balance</span>:
                    <v-sheet
                            width="70"
                            :class="['text-font-weight-bold text-end', colorBalance(balanceWeight)]"
                    >{{ balanceWeight }}
                    </v-sheet>
                </template>
            </v-text-field>
            <v-textarea
                    variant="outlined"
                    density="compact"
                    label="ចំណាំ"
                    rows="3"
                    hide-details
                    v-model="submit.note"
            ></v-textarea>
        </v-card-text>
        <v-divider></v-divider>
        <v-card-actions>
            <v-btn
                    variant="text"
                    text="close"
                    color="error"
                    @click="()=>{
            emit('close')
          }"
            ></v-btn>
            <!--      //hey-->
            <v-spacer></v-spacer>
            <v-btn
                    variant="elevated"
                    color="indigo"
                    text="submit"
                    :disabled="validateButton"
                    :loading="loading"
                    @click="onSubmit"
            ></v-btn>
        </v-card-actions>
    </v-card>
</template>
<style scoped>

</style>