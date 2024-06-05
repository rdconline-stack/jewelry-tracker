<script setup lang="ts">
import {netLevels} from "~/types/util";

const emit = defineEmits(['close']);
const form = ref<boolean>();
const submitData = ref<Jewelry>({
    categoryId: null,
    photoUrls: null,
    materialCode: null,
    netLevel: null,
    weightInit: null,
    customerId: null,
    note: null
});
const dialogCustomer = ref(false);
const levels = netLevels;
const loading = ref(false);
const categoryList = ref<any[]>([]);
const materialList = ref<any[]>([]);
const customerDetail = ref<string>('');
const onSubmit = async () => {
    loading.value = true
    const response = await useJewelry().add(submitData.value);
    if (response) {
        emit('close', submitData);
        loading.value = false
    }
}

const selectCustomer = (event: any) => {
    if(event){
        customerDetail.value = `${event.group}-${event.name}`;
        submitData.value.customerId = event.id;
    }
    dialogCustomer.value = false;
  
}
const clearCustomerSelected = () => {
  customerDetail.value = '';
  submitData.value.customerId = null
}
onMounted(async () => {
    materialList.value = (await useMaterial().list()).value
    categoryList.value = (await useJewelry().categories()).value;
})

</script>

<template>
    <v-card width="800">
        <v-form
            v-model="form"
            @submit.prevent="onSubmit"
        >
            <v-card-title class="d-flex align-center ga-3 text-body-2 font-weight-bold text-indigo">
                <v-icon>mdi-tag-plus-outline</v-icon>
                <span>{{ $t('addJewelryFixType') }}</span>
            </v-card-title>
            <v-divider></v-divider>
            <v-card-text class="pa-1 d-flex flex-row justify-center">
                <v-sheet width="250" class="text-center d-flex flex-column align-center ga-3 justify-center">
                    <h4>{{ $t('jewelry') + $t('photo') }}</h4>
                    <UtilViewUpload
                        :width="200"
                        :height="200"
                        :crop="true"
                        @uploaded="args => {
                             submitData.photoUrls = args
                        }"
                    />
                </v-sheet>
                <div class="flex-fill d-flex flex-column ga-3 pa-3">
                    <div class="d-flex flex-row align-center ga-2">
                        <v-sheet width="250">
                            <v-select
                                :label="$t('type') + $t('jewelry')"
                                variant="outlined"
                                prepend-inner-icon="mdi-shape-outline"
                                :rules="[
                                    v=> !!v || $t('needToFill')
                                ]"
                                v-model="submitData.categoryId"
                                :items="categoryList || []"
                                item-value="id"
                                clearable
                            ></v-select>
                        </v-sheet>
                        <v-text-field
                            readonly
                            class="flex-fill"
                            :label="$t('pick') + $t('customer')"
                            variant="outlined"
                            v-model="customerDetail"
                            clearable
                            @click:clear="clearCustomerSelected"
                        >
                            <template #append>
                                <v-btn
                                    color="success"
                                    variant="tonal"
                                    icon="mdi-account-question"
                                    @click="dialogCustomer = true">
                                </v-btn>
                            </template>
                        </v-text-field>
                    </div>
                    <div class="d-flex flex-row align-center ga-2">
                        <v-sheet
                            width="250"
                        >
                            <v-select
                                :label="$t('material')"
                                variant="outlined"
                                prepend-inner-icon="mdi-gold"
                                class="text-uppercase font-weight-bold"
                                item-value="code"
                                :rules="[
                                    v=> !!v || $t('needToFill')
                                ]"
                                clearable
                                :items="materialList"
                                @click:clear="submitData.netLevel = null"
                                v-model="submitData.materialCode"
                            ></v-select>
                        </v-sheet>
                        <v-sheet width="150">
                            <v-select
                                :label="$t('percent')"
                                variant="outlined"
                                hide-spin-buttons
                                :rules="[
                                    v=> !!v || $t('needToFill')
                                ]"
                                v-model="submitData.netLevel"
                                :items="levels"
                            >
                                <template #append-inner>
                                    <span>%</span>
                                </template>
                            </v-select>
                        </v-sheet>
                        <v-text-field
                            variant="outlined"
                            type="number"
                            :label="$t('weight')+$t('jewelry')"
                            class="font-weight-bold"
                            :rules="[
                                    v=> !!v || $t('needToFill'),
                                    v => v > 0 || $t('needBiggerThan') + '0'
                                ]"
                            reverse
                            hide-spin-buttons
                            v-model="submitData.weightInit"
                            @focusin="$event.target.select()"
                        ></v-text-field>
                    </div>
                    <v-textarea
                        rows="2"
                        :label="$t('remark')"
                        variant="outlined"
                        hide-details
                        v-model="submitData.note"
                    ></v-textarea>
                </div>
            </v-card-text>
            <v-divider></v-divider>
            <v-card-actions>
                <v-btn
                    variant="text"
                    :text="$t('close')"
                    @click="emit('close')"
                ></v-btn>
                <v-spacer></v-spacer>
                <v-btn
                    variant="elevated"
                    elevation="5"
                    color="success"
                    :text="$t('submit')"
                    append-icon="mdi-arrow-down"
                    :disabled="!(form&&submitData.customerId)"
                    :loading="loading"
                    type="submit"
                ></v-btn>
            </v-card-actions>
        </v-form>
        <div>
            <v-dialog
                width="auto"
                persistent
                no-click-animation
                v-model="dialogCustomer"
            >
                <UtilSelectCustomer
                    :title="$t('pick')+$t('customer')"
                    @close="selectCustomer"
                />
            </v-dialog>
        </div>
    </v-card>

</template>

<style scoped>

</style>