<script setup lang="ts">
import {netLevels} from "~/types/util";

const emit = defineEmits(['close']);
const submitData = ref<Jewelry>({
    categoryId: null,
    photoUrls: null,
    materialCode: null,
    netLevel: null,
    weightInit: null,
    customerId: null,
    note: null
});
const levels = netLevels;
const loading = ref(false);
const categoryList = await useJewelry().categories();
const materialList = await useMaterial().list();
const validateForm = computed(() => {
    if (submitData.value.netLevel === null
        || submitData.value.weightInit === null
        || submitData.value.customerId === null
        || submitData.value.photoUrls === null
        || submitData.value.weightInit <= 0
    ) {
        return true;
    }
});
const onClearCategory = () => {
    submitData.value.code = null;
}
const onSubmit = async () => {
    loading.value = true
    const response = await useJewelry().add(submitData.value);
    if (response) {
        emit('close', submitData);
        loading.value = false
    }
}
</script>

<template>
    <v-form ref="form">
        <v-card width="800">
            <v-card-title class="text-body-2 font-weight-bold text-indigo">
                <v-icon>mdi-tag-plus-outline</v-icon>
                <span>បង្កើតគ្រឿងជួសជុលថ្ងី</span>
            </v-card-title>
            <v-divider></v-divider>
            <v-card-text class="pa-1 d-flex flex-row justify-center">
                <v-sheet width="250" class="text-center d-flex flex-column align-center ga-3 justify-center">
                    <h4>រូបភាពគ្រឿង</h4>
                    <UtilViewUpload
                        width="200" height="200"
                        :crop="true"
                        @uploaded="args => {
                             submitData.photoUrls = args
                        }"
                    />
                </v-sheet>
                <div class="flex-fill pa-2">
                    <v-select
                        label="ប្រភេទគ្រឿង"
                        variant="outlined"
                        density="comfortable"
                        prepend-inner-icon="mdi-shape-outline"
                        v-model="submitData.categoryId"
                        @click:clear="onClearCategory"
                        clearable
                        :items="categoryList"
                        item-value="id"
                    ></v-select>
                    <div class="d-flex flex-row align-center ga-3">
                        <v-sheet
                            width="250"
                        >
                            <v-select
                                label="លោហះ"
                                variant="outlined"
                                density="comfortable"
                                prepend-inner-icon="mdi-gold"
                                class="text-uppercase font-weight-bold"
                                item-value="code"
                                clearable
                                :items="materialList"
                                @click:clear="submitData.netLevel = null"
                                v-model="submitData.materialCode"
                            ></v-select>
                        </v-sheet>
                        <v-sheet width="130">
                            <v-select
                                label="កម្រិត"
                                variant="outlined"
                                density="comfortable"
                                hide-spin-buttons
                                v-model="submitData.netLevel"
                                :disabled="!submitData.materialCode"
                                :items="levels"
                            >
                                <template #append-inner>
                                    <span>%</span>
                                </template>
                            </v-select>
                        </v-sheet>
                        <v-sheet>
                            <v-text-field
                                variant="outlined"
                                density="comfortable"
                                type="number"
                                label="ទម្ងន់គ្រឿង"
                                class="font-weight-bold"
                                :rules="[
                                   v => !!v || 'ត្រូវតែមាន',
                                   v => v > 0 || 'ត្រូវតែធំជាង 0'
                                ]"
                                reverse
                                hide-spin-buttons
                                v-model="submitData.weightInit"
                                @focusin="$event.target.select()"
                            ></v-text-field>
                        </v-sheet>
                    </div>
                    <div class="pt-2">
                        <UtilSelectCustomer
                            @selected="args => {
                                 submitData.customerId = args.value[0].id;
                            }"
                            @clear="submitData.customerId = null"
                        />
                    </div>
                    <div>
                        <v-textarea
                            rows="2"
                            label="ចំណាំ"
                            variant="outlined"
                            density="comfortable"
                            hide-details
                            v-model="submitData.note"
                        ></v-textarea>
                    </div>
                </div>
            </v-card-text>
            <v-divider></v-divider>
            <v-card-actions>
                <v-btn
                    variant="text"
                    text="close"
                    @click="emit('close')"
                ></v-btn>
                <v-spacer></v-spacer>
                <v-btn
                    variant="elevated"
                    elevation="5"
                    color="success"
                    text="រក្សាទុក"
                    append-icon="mdi-arrow-down"
                    :disabled="validateForm"
                    :loading="loading"
                    @click="onSubmit"
                ></v-btn>
            </v-card-actions>
        </v-card>
    </v-form>
</template>

<style scoped>

</style>