<script setup lang="ts">
import {netLevels} from "~/types/util";

const emit = defineEmits(['close']);
const props = defineProps<{
    edit: Partial<Jewelry>
}>();
const form = ref<boolean>();
const submitData = ref<Partial<Jewelry>>({
    id: null,
    categoryId: null,
    avatarUrl: null,
    description: null,
    materialCode: null,
    netLevel: null,
    initWeight: null,
    customerId: null,
});
const dialogCustomer = ref(false);
const levels = netLevels;
const loading = ref(false);
const onSubmit = async () => {
    loading.value = true
    const response = await useJewelry().upsert(submitData.value);
    if (response) {
        emit('close', submitData);
    }
    loading.value = false
}
const selectCustomer = (event: any) => {
    if(event){
        submitData.value.customerId = event.id;
    }
    dialogCustomer.value = false;
  
}
const clearCustomerSelected = () => {
  submitData.value.customerId = null
}
onMounted(() => {
    if(props.edit && props.edit.id) {
        submitData.value = {
            ...submitData.value,
            ...props.edit
        }
    }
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
                        :init-view="useImageUrl(submitData.avatarUrl, 200, 200)"
                        watermarkText=" "
                        @uploaded="args => {
                             submitData.avatarUrl = args
                        }"
                    />
                </v-sheet>
                <div class="flex-fill d-flex flex-column ga-3 pa-3">
                    <div class="d-flex flex-row align-center ga-2">
                        <v-sheet width="250">
                            <LogicJewelryCategoryList
                                #="{categories}"
                            >
                                <v-select
                                    :label="$t('type') + $t('jewelry')"
                                    variant="outlined"
                                    prepend-inner-icon="mdi-shape-outline"
                                    :rules="[
                                        v => !!v || $t('needToFill')
                                    ]"
                                    v-model="submitData.categoryId"
                                    :items="<any[]>categories"
                                    item-value="id"
                                ></v-select>
                            </LogicJewelryCategoryList>
                        </v-sheet>
                        <LogicCustomer :id="submitData.customerId" #="{customerName}">
                            <v-text-field
                                readonly
                                class="flex-fill"
                                :label="$t('pick') + $t('customer')"
                                variant="outlined"
                                :model-value="customerName"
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
                        </LogicCustomer>
                    </div>
                    <div class="d-flex flex-row align-center ga-2">
                        <v-sheet
                            width="250"
                        >
                            <LogicMaterialList #="{materials}">
                                <v-select
                                    :label="$t('material')"
                                    variant="outlined"
                                    prepend-inner-icon="mdi-gold"
                                    class="text-uppercase font-weight-bold"
                                    item-value="code"
                                    :rules="[
                                        v => !!v || $t('needToFill')
                                    ]"
                                    :items="<any[]>materials"
                                    @click:clear="submitData.netLevel = null"
                                    v-model="submitData.materialCode"
                                ></v-select>
                            </LogicMaterialList>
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
                                    v => !!v || $t('needToFill'),
                                    v => v > 0 || $t('needBiggerThan') + '0'
                                ]"
                            reverse
                            hide-spin-buttons
                            v-model="submitData.initWeight"
                            @focusin="$event.target.select()"
                        ></v-text-field>
                    </div>
                    <v-textarea
                        rows="2"
                        :label="$t('remark')"
                        variant="outlined"
                        hide-details
                        v-model="submitData.description"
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