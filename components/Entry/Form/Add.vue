<script setup lang="ts">
import {netLevels} from "~/types/util";

const prop = defineProps(['categoryId'])

// const categoryMap = await useEntryCategory().map();
// const materials = await useMaterial().list();
// const levels: any[] = netLevels;
// const submit = ref<any>({
//     photos: [],
//     details: [],
//     materialCode: null,
//     netLevel: null,
//     categoryId: null,
//     jewellerIds: null,
// });
// const availableRef = ref();
// provide('submitEntry', submit);
//
// const pickDialog = ref(false);
// const sliceIndex = ref(-1);
// const inputWeightJeweller: any = ref(null);
// const validateSubmit = computed(() => {
//     if (submit.value.sendTo === null || submit.value.details.length === 0) {
//         return true;
//     }
//     if (!submit.value.jewellerIds || submit.value.jewellerIds.length === 0) {
//         return true;
//     }
// })
// const loading = ref(false);
// const pickingItem = ref<any>({
//     infoItem: {},
//     id: null,
//     weightInit: null,
//     weightSpare: 0,
//     weightJeweller: null,
//     note: {
//         description: null
//     }
// });
const mapCountEntry = ref<any>({})
// const closeDialog = () => {
//     submit.value.details = [];
//     submit.value.photos = [];
//     submit.value.sendTo = null;
// }
// const onAdd = () => {
//     if (sliceIndex.value >= 0) {
//         submit.value.details.splice(sliceIndex.value, 1, {...pickingItem.value})
//     } else {
//         if (submit.value.details.length === 0 && categoryMap.value[prop.categoryId].isMaterialStrict) {
//             submit.value.materialCode = submit.value.materialCode || pickingItem.value.materialCode;
//             submit.value.netLevel = submit.value.netLevel || pickingItem.value.netLevel;
//         }
//         submit.value.details.push({...pickingItem.value});
//     }
// }
// const isPicked = (event: any) => {
//     return submit.value.details.some((element: any) => {
//         return element.jewelryId === event.id;
//     })
// };
// const onPick = (item: any, slice: number = -1) => {
//     sliceIndex.value = slice;
//     pickingItem.value = {...item};
//     pickingItem.value.jewelryId = item.jewelryId || item.id;
//     pickingItem.value.jewelryCode = item.jewelryCode || item.code;
//     pickingItem.value.weightInit = item.weightInit;
//     pickingItem.value.weightSpare = item.weightSpare || 0;
//     pickingItem.value.weightJeweller = (item.weightJeweller || item.weightInit);
//     pickingItem.value.note = {...(item.note || {})};
//     pickDialog.value = true;
//     setTimeout(() => {
//         if (inputWeightJeweller.value) {
//             inputWeightJeweller.value.focus();
//         }
//     }, 100);
// }
// const packed = (item: any) => {
//     let valid = true;
//     if (categoryMap.value[prop.categoryId]?.isMaterialStrict) {
//         valid = (
//             (
//                 (!submit.value.materialCode || (submit.value.materialCode === item.materialCode)) &&
//                 (!submit.value.netLevel || (
//                     (item.netLevel >= submit.value.netLevel - categoryMap.value[prop.categoryId].strictTolerant) &&
//                     (item.netLevel <= submit.value.netLevel + categoryMap.value[prop.categoryId].strictTolerant)
//                 ))
//             )
//         );
//     }
//     return valid && !isPicked(item);
// }
const getCountEntryByJewellerId = async () => {
    const data = await useEntry().countByJewellerId();
    if (data) {
        data.forEach(b => {
            mapCountEntry.value[b?.jewellerId] = b.count;
        })
    }

}
// const onSubmit = async () => {
//     loading.value = true;
//     const submitData = {
//         categoryId: prop.categoryId,
//         jewellerIds: submit.value.jewellerIds,
//         photoUrls: submit.value.photos.map((ph: any) => ph.uploadedUrl).join(';'),
//         materialCode: submit.value.materialCode,
//         netLevel: submit.value.netLevel,
//         details: submit.value.details.map((dt: any) => {
//             return {
//                 jewelryId: dt.jewelryId,
//                 weightInit: dt.weightInit,
//                 weightJeweller: dt.weightJeweller,
//                 weightSpare: dt.weightSpare,
//                 note: dt.note
//             }
//         })
//     }
//     const res = await useEntry().add(submitData);
//     loading.value = false
//     // if (res) {
//     //     emits('close', res);
//     // }
// }
onMounted(async () => {
    await getCountEntryByJewellerId();
})
</script>

<template>
    <v-card>
<!--        <v-toolbar-->
<!--            density="compact"-->
<!--            elevation="2"-->
<!--            :color="categoryMap[prop.categoryId].color"-->
<!--        >-->
<!--            <v-btn-->
<!--                icon="mdi-arrow-left"-->
<!--                dark-->
<!--                to="/entry"-->
<!--            >-->
<!--            </v-btn>-->
<!--            <v-toolbar-title class="text-body-1 font-weight-bold">-->
<!--                {{ `${$t('addEntry')} ${categoryMap[prop.categoryId].title}` }}-->
<!--                <v-icon>{{ categoryMap[prop.categoryId].icon }}</v-icon>-->
<!--            </v-toolbar-title>-->
<!--            <v-spacer></v-spacer>-->
<!--            <v-toolbar-items>-->
<!--                <template v-if="categoryMap[prop.categoryId].isMaterialStrict">-->
<!--                    <v-sheet width="150" class="bg-transparent">-->
<!--                        <v-select-->
<!--                            :items="materials"-->
<!--                            :label="$t('material')"-->
<!--                            item-value="code"-->
<!--                            item-title="name"-->
<!--                            v-model="submit.materialCode"-->
<!--                            density="comfortable"-->
<!--                            hide-details-->
<!--                            @update:modelValue="args => {-->
<!--                                    availableRef.modifyFilter({materialCode: args})-->
<!--                                }"-->
<!--                        />-->
<!--                    </v-sheet>-->
<!--                    <v-sheet width="200" class="bg-transparent">-->
<!--                        <v-select-->
<!--                            :items="levels"-->
<!--                            :label="$t('netLevel')"-->
<!--                            v-model="submit.netLevel"-->
<!--                            density="comfortable"-->
<!--                            hide-details-->
<!--                        >-->
<!--                            <template #append-inner>-->
<!--                                %-->
<!--                            </template>-->
<!--                            <template #append>-->
<!--                                +/-{{ categoryMap[prop.categoryId].strictTolerant }}%-->
<!--                            </template>-->
<!--                        </v-select>-->
<!--                    </v-sheet>-->
<!--                    <v-list-item-->
<!--                        :title="$t('materialStrict')"-->
<!--                    ></v-list-item>-->
<!--                </template>-->
<!--            </v-toolbar-items>-->
<!--        </v-toolbar>-->
<!--        <div class="d-flex flex-row">-->
<!--            <div class="flex-fill px-1">-->
<!--                <JewelryTableAvailable-->
<!--                    ref="availableRef"-->
<!--                >-->
<!--                    <template #action="{item}">-->
<!--                        <v-btn-->
<!--                            variant="flat"-->
<!--                            :text="$t('choose')"-->
<!--                            color="indigo"-->
<!--                            append-icon="mdi-text-box-plus-outline"-->
<!--                            :disabled="!packed(item)"-->
<!--                            @click="onPick(item)"-->
<!--                        ></v-btn>-->
<!--                    </template>-->
<!--                </JewelryTableAvailable>-->
<!--            </div>-->
<!--            <v-sheet width="800" border class="ma-2" elevation="5">-->
<!--                <JewelryTablePicked-->
<!--                    @edit="onPick(submit.details[$event], $event)"-->
<!--                >-->
<!--                    <template #bottom>-->
<!--                        <v-divider></v-divider>-->
<!--                        <div class="d-flex flex-row align-center pa-3">-->
<!--                            <v-sheet width="300">-->
<!--                                <UtilPickStaff-->
<!--                                    variant="multi"-->
<!--                                    :label="$t('jewellerPicked')"-->
<!--                                    @selected="arg=> {-->
<!--                                            submit.jewellerIds = arg;-->
<!--                                        }"-->
<!--                                    @clear="submit.jewellerIds = null"-->
<!--                                >-->
<!--                                    <template #info="{item}">-->
<!--                                        <div v-if="mapCountEntry[item.id]>0">-->
<!--                                            <v-icon>mdi-note-alert</v-icon>-->
<!--                                            <span class="font-weight-bold"> x {{ mapCountEntry[item.id] }}</span>-->
<!--                                        </div>-->
<!--                                    -->
<!--                                    </template>-->
<!--                                </UtilPickStaff>-->
<!--                            </v-sheet>-->
<!--                            <v-divider vertical class="mx-5"></v-divider>-->
<!--                            <v-sheet>-->
<!--                                <UtilUploadMulti-->
<!--                                    @selected="args => {-->
<!--                                            submit.photos = args;-->
<!--                                        }"-->
<!--                                />-->
<!--                            </v-sheet>-->
<!--                            <v-divider vertical class="mx-5"></v-divider>-->
<!--                            <v-sheet class="flex-fill">-->
<!--                                <v-btn-->
<!--                                    block-->
<!--                                    color="indigo"-->
<!--                                    :disabled="validateSubmit"-->
<!--                                    :loading="loading"-->
<!--                                    @click="onSubmit"-->
<!--                                >{{ $t('submit') }}-->
<!--                                </v-btn>-->
<!--                            </v-sheet>-->
<!--                        </div>-->
<!--                    </template>-->
<!--                </JewelryTablePicked>-->
<!--            </v-sheet>-->
<!--        </div>-->
<!--        <v-dialog-->
<!--            persistent-->
<!--            width="auto"-->
<!--            v-model="pickDialog"-->
<!--        >-->
<!--            <template v-slot:default="{isActive}">-->
<!--                <v-card width="350">-->
<!--                    <v-card-title-->
<!--                        v-text="pickingItem.jewelryCode"-->
<!--                        class="text-body-2"-->
<!--                    ></v-card-title>-->
<!--                    <v-divider></v-divider>-->
<!--                    <v-card-text class="pa-4">-->
<!--                        <v-row dense>-->
<!--                            <v-col>-->
<!--                                <v-text-field-->
<!--                                    variant="outlined"-->
<!--                                    density="compact"-->
<!--                                    :label="$t('weightInit')"-->
<!--                                    readonly-->
<!--                                    :model-value="pickingItem.weightInit"-->
<!--                                ></v-text-field>-->
<!--                            </v-col>-->
<!--                            <v-col>-->
<!--                                <v-text-field-->
<!--                                    variant="outlined"-->
<!--                                    density="compact"-->
<!--                                    :label="$t('weightSpare')"-->
<!--                                    class="text-error font-weight-bold"-->
<!--                                    :model-value="pickingItem.weightSpare || 0"-->
<!--                                    readonly-->
<!--                                ></v-text-field>-->
<!--                            </v-col>-->
<!--                        </v-row>-->
<!--                        <v-text-field-->
<!--                            variant="outlined"-->
<!--                            density="compact"-->
<!--                            :label="$t('weightJeweller')"-->
<!--                            hide-spin-buttons-->
<!--                            ref="inputWeightJeweller"-->
<!--                            type="number"-->
<!--                            v-model.number="pickingItem.weightJeweller"-->
<!--                            @update:model-value="pickingItem.weightSpare = pickingItem.weightInit - pickingItem.weightJeweller"-->
<!--                            @focusin="$event.target.select()"-->
<!--                        ></v-text-field>-->
<!--                        <v-textarea-->
<!--                            :label="$t('note')"-->
<!--                            variant="outlined"-->
<!--                            density="compact"-->
<!--                            rows="2"-->
<!--                            hide-details-->
<!--                            v-model="pickingItem.note.description"-->
<!--                        >-->
<!--                        -->
<!--                        </v-textarea>-->
<!--                    </v-card-text>-->
<!--                    <v-divider></v-divider>-->
<!--                    <v-card-actions>-->
<!--                        <v-btn-->
<!--                            variant="text"-->
<!--                            :text="$t('cancel')"-->
<!--                            color="error"-->
<!--                            @click="isActive.value = false;"-->
<!--                        >-->
<!--                        </v-btn>-->
<!--                        <v-spacer></v-spacer>-->
<!--                        <v-btn-->
<!--                            variant="elevated"-->
<!--                            :text="$t('addToList')"-->
<!--                            color="indigo"-->
<!--                            :disabled="pickingItem.weightJeweller <= 0 || pickingItem.weightJeweller > pickingItem.weightInit"-->
<!--                            @click.once="() => {-->
<!--                                    isActive.value = false;-->
<!--                                    onAdd();-->
<!--                                  }"-->
<!--                        ></v-btn>-->
<!--                    </v-card-actions>-->
<!--                </v-card>-->
<!--            </template>-->
<!--        -->
<!--        </v-dialog>-->
    </v-card>
</template>

<style scoped>

</style>