<script setup lang="ts">

import {useDateFormat} from "@vueuse/core";

const prop = defineProps<{
    item: any;
}>();
const emit = defineEmits(['close']);
const loading = ref(false);
const details = ref<any[]>([]);
const materialNotes = ref<any[]>([]);
const stoneNotes = ref<any[]>([]);
const variant = ref<string>('detail');
const fetchEntry = async () => {
    loading.value = true;
    details.value = await useEntry().detail({
        entryId: prop.item.id
    });
    loading.value = false;
}
const fetchMaterialNotes = async () => {
    materialNotes.value = await useEntry().materialNotes({
        entryId: prop.item.id
    });
}
const fetchStoneNotes = async () => {
    stoneNotes.value = await useEntry().stoneNotes({
        entryId: prop.item.id
    });
}
const print = () => {
    printElement('paper')
}
onMounted(async () => {
    await fetchEntry();
    if(prop.item?.isClosed) {
        fetchStoneNotes();
        fetchMaterialNotes();
    }
})
</script>

<template>
    <v-card width="750">
        <v-sheet class="pa-2 ma-2 border-dashed" rounded border>
            <div id="paper">
                <div class="text-caption">
                    <div class="d-flex flex-row justify-space-between text-caption">
                        <div class="d-flex flex-column  align-content-start ">
                            <div><span>Nº៖</span> <b>{{ item.entryNumber }}</b></div>
                            <div>{{ useDateFormat(item.createdAt, 'DD/MM/YYYY hh:mm a').value }}</div>
                            <div>{{ useDateFormat(new Date(), 'DD/MM/YYYY hh:mm a').value }} (PRINTED)</div>
                            <div>
								<span>បង្កើតដោយ៖</span> <b>{{ item.createdByProfile.firstname }} {{ item.createdByProfile.lastname }}</b>
							</div>
                        </div>
                        <v-sheet width="150" class="d-flex flex-column justify-start align-end">
                            <div class="flex-row w-100 d-flex justify-space-between">
                                <div>កញ្ចប់៖</div>
                                <div>{{ item.weightInit }}</div>
                            </div>
                            <div class="flex-row w-100 d-flex justify-space-between">
                                <div>នៅជាង៖</div>
                                <div class="font-weight-bold">{{ item.weightJeweller }}</div>
                            </div>
                            <div class="flex-row w-100 d-flex justify-space-between">
                                <div>នៅសល់៖</div>
                                <div class="font-weight-bold">{{ item.weightSpare }}</div>
                            </div>
                            <div class="flex-row w-100 d-flex justify-space-between">
                                <div>ជាង៖</div>
                                <div class="d-flex flex-column align-end">
                                    <div
                                        v-for="jewellerId in item.jewellerIds"
                                        :key="jewellerId"
                                    >
                                        <LogicStaff :id="jewellerId" #="{fullName}">
                                            {{ fullName }}
                                        </LogicStaff>
                                    </div>
                                </div>
                            </div>
                        </v-sheet>
                    </div>
                    <h3 class="text-capitalize text-center">
                        <LogicEntryCategory :id="item?.categoryId" #="{title}">
                            {{ title }}
                        </LogicEntryCategory>
                    </h3>
                    <div class="mt-2">
                        <table class="w-100">
                            <tr>
                                <th>Nº</th>
                                <th>រូបភាព (x{{details.length}})</th>
                                <th>ពត៏មានគ្រឿង</th>
                                <th>ទម្ងន់ផ្តល់អោយជាង</th>
                                <th>ទទួលបាន</th>
                            </tr>
                            <tr
                                v-for="(item, index) in details"
                                :key="index"
                            >
                                <td width="20" class="text-center pa-1">{{ index + 1 }}</td>
                                <td class="text-center" width="130">
                                    <v-img
                                        v-if="item.avatarUrl"
                                        :width="120"
                                        :height="90"
                                        :src="useImageUrl(item.avatarUrl, 300, 0)"
                                    />
                                    <v-sheet height="90" v-else>

                                    </v-sheet>
                                </td>
                                <td width="330">
                                    <div class="d-flex flex-row justify-center">

                                        <div class="flex-fill d-flex flex-column align-start justify-start">
                                            <div>
                                                <span>ប្រភេទ៖</span>
                                                <b>{{ item.isManufacturing ? 'ផលិត' : 'ជួសជុល' }}</b>
                                                <b
                                                    v-if="item.deadline"
                                                    :class="[
                                                        useUtil().calculateDuration(new Date(), new Date(item.deadline)).days <= 0 ?
                                                        'text-decoration-underline':''
                                                        ]"
                                                >-{{$t('deadline')}}: {{useDateFormat(new Date(item.deadline), 'DD/MM/YYYY').value}}</b>
                                            </div>
                                            <div>
                                                <span>អតិថិជន៖</span>
                                                <LogicCustomer :id="item?.customerId" #="{group, customerName}">
                                                    <b>{{ group }}-{{ customerName }}</b>
                                                </LogicCustomer>
                                            </div>
                                            <div><span>កូដ៖</span> <b>{{ item.jewelryCode }}</b></div>
                                            <div>
                                                <span>ទឹក៖</span> <b>{{ item.materialCode }}-{{ item.netLevel }}% </b>
                                                <span v-if="item.grade || item.size"> ,កម្រិត៖ </span><b
                                                v-if="item.grade">{{ item.grade }}</b><b
                                                v-if="item.size">-{{ item.size }}</b>
                                            </div>
                                            <div >
                                                <span >ទម្ងន់៖ <b class="text-body-1">{{ item.weightInit }}</b>&nbsp;&nbsp;&nbsp;&nbsp;</span>
<!--                                                <span >សល់៖ </span><b class="text-body-1">{{ item.weightSpare }}</b>-->
                                            </div>
<!--                                            <div v-if="variant === 'detail'">-->
<!--                                                <span class="text-caption">{{ item.notes[0]?.description }}</span>-->
<!--                                            </div>-->
                                        </div>
                                    </div>

                                </td>
                                <td height="10" width="200">
                                    <div class="d-flex flex-column h-100 ga-1 align-start justify-start">
                                        <div>ជាង៖ <b class="text-body-1">{{ item.weightJeweller }}</b>
                                            ,<span>សល់៖ {{ item.weightSpare }}</span>
                                        </div>
                                        <template v-if="variant === 'detail'">
                                            <div>1)............(....../......)</div>
                                            <div>2)............(....../......)</div>
                                            <div>3)............(....../......)</div>
                                        </template>
                                    </div>
                                </td>
                                <td width="80" class="text-body-1" align="center">{{item.isFinished ? item.weightUpdate : ''}}</td>
                            </tr>
                        </table>
                    </div>
                    <div class="d-print-block d-none" id="break_page" v-if="variant === 'detail'">
                        <h4 class="pt-1">កត់ត្រាបញ្ជី</h4>
                        <div class=" d-flex flex-row ga-1">
                            <div class="w-100">
                                <div class="text-center">បន្ថែម</div>
                                <table class="w-100">
                                    <tr>
                                        <th>Nº</th>
                                        <th>ទម្ងន់</th>
                                        <th>បរិយាយ</th>
                                        <th>កាលបរិច្ឆេទ</th>
                                    </tr>
                                    <tr>
                                        <td width="20" height="25" class="text-center">1</td>
                                        <td width="80"></td>
                                        <td width="85"></td>
                                        <td class="text-center">/</td>
                                    </tr>
                                    <tr>
                                        <td width="20" height="25" class="text-center">2</td>
                                        <td></td>
                                        <td></td>
                                        <td class="text-center">/</td>
                                    </tr>
                                    <tr>
                                        <td width="20" height="25" class="text-center">3</td>
                                        <td></td>
                                        <td></td>
                                        <td class="text-center">/</td>
                                    </tr>
                                    <tr>
                                        <td width="20" height="25" class="text-center">4</td>
                                        <td></td>
                                        <td></td>
                                        <td class="text-center">/</td>
                                    </tr>
                                </table>
                            </div>
                            <div class="w-100">
                                <div class="text-center">ទទួល</div>
                                <table class="w-100">
                                    <tr>
                                        <th>Nº</th>
                                        <th>ទម្ងន់</th>
                                        <th>បរិយាយ</th>
                                        <th>កាលបរិច្ឆេទ</th>
                                    </tr>
                                    <tr>
                                        <td width="20" height="25" class="text-center">1</td>
                                        <td width="80"></td>
                                        <td width="85"></td>
                                        <td class="text-center">/</td>
                                    </tr>
                                    <tr>
                                        <td width="20" height="25" class="text-center">2</td>
                                        <td></td>
                                        <td></td>
                                        <td class="text-center">/</td>
                                    </tr>
                                    <tr>
                                        <td width="20" height="25" class="text-center">3</td>
                                        <td></td>
                                        <td></td>
                                        <td class="text-center">/</td>
                                    </tr>
                                    <tr>
                                        <td width="20" height="25" class="text-center">4</td>
                                        <td></td>
                                        <td></td>
                                        <td class="text-center">/</td>
                                    </tr>
                                </table>
                            </div>

                        </div>
                    </div>

                    <div class="d-print-block " id="break_page" v-if="item?.isClosed">
                        <h4 class="pt-1">ត្បូង៖</h4>
                        <div>
                            <table class="w-100">
                                <tr>
                                    <th>{{$t('stone')}}</th>
                                    <th>{{$t('note')}}</th>
                                    <th>{{$t('length')}}</th>
                                    <th>{{$t('weight')}}</th>
                                    <th>{{$t('quantity')}}</th>
                                    <th>{{$t('date')}}</th>
                                    <th class="text-error">{{$t('type')}}</th>
                                </tr>
                                <tr v-for="st in stoneNotes">
                                    <td height="25" align="center" class="text-body-2">
                                        <LogicStoneType :id="st.stoneTypeId" #="{typeName}">
                                            {{ typeName }}
                                        </LogicStoneType>
                                        {{st.shapeName}}
                                    </td>
                                    <td align="center" class="text-body-2">
                                        {{st.stoneStatus}} {{st.note}}
                                    </td>
                                    <td align="center" class="text-body-2" width="80">
                                        {{st.length}} x {{st.width}}
                                    </td>
                                    <td align="center" class="text-body-2">
                                        {{st.weight.toFixed(2)}}
                                    </td>
                                    <td align="center" class="text-body-2">
                                        {{st.quantity}}
                                    </td>
                                    <td align="center" class="text-body-2">
                                        {{useDateFormat(st.updatedAt, 'DD/MM/YY hh:mm a').value}}
                                    </td>
                                    <td align="center" class="text-body-2" width="80">
                                        {{st.isRemaining ? $t('remain') : $t('give')}}
                                    </td>
                                </tr>
                            </table>
                        </div>
                    </div>
                    <div class="d-print-block " id="break_page" v-if="item?.isClosed">
                        <h4 class="pt-1">វត្ថុធាតុដើម៖</h4>
                        <div>
                            <table class="w-100">
                                <tr>
                                    <th>{{$t('material')}}</th>
                                    <th>{{$t('note')}}</th>
                                    <th>{{$t('weight')}}</th>
                                    <th>{{$t('date')}}</th>
                                    <th class="text-error">{{$t('type')}}</th>
                                </tr>
                                <tr v-for="mt in materialNotes">
                                    <td height="25" align="center" class="text-body-2">
                                        <LogicMaterialCategory :id="mt.categoryId" #="{title}" >
                                            {{title}}
                                        </LogicMaterialCategory>
                                        {{mt.materialCode}} - {{mt.netLevel}}
                                    </td>
                                    <td align="center" class="text-body-2">
                                        {{mt.note}}
                                    </td>
                                    <td align="center" class="text-body-2">
                                        {{mt.weight.toFixed(2)}}
                                    </td>
                                    <td align="center" class="text-body-2">
                                        {{useDateFormat(mt.updatedAt, 'DD/MM/YY hh:mm a').value}}
                                    </td>
                                    <td align="center" class="text-body-2" width="80">
                                        {{mt.isRemaining ? $t('remain') : $t('give')}}
                                    </td>
                                </tr>
                            </table>
                        </div>
                    </div>

                    <div class="d-print-block " id="break_page">
                        <h4 class="pt-1">សរុប៖</h4>
                        <div>
                            <table class="w-100">
                                <tr>
                                    <th>គ្រឿង + គ្រឿងថែម</th>
                                    <th>ទម្ងន់យកថែម</th>
                                    <th>នៅសល់</th>
                                    <th>គ្រឿងទទួលពីជាង</th>
                                    <th>ទទួលដុំ ឬ កំទេច</th>
                                    <th class="text-error">បាត់</th>
                                </tr>
                                <tr>
                                    <td height="25" align="center" class="text-body-2">{{prop.item?.isClosed ? prop.item?.weightJeweller : ''}}</td>
                                    <td align="center" class="text-body-2">{{prop.item?.isClosed ? prop.item?.weightAdded.toFixed(2) : ''}}</td>
                                    <td align="center" class="text-body-2" width="80">{{prop.item?.isClosed ? prop.item?.weightSpare.toFixed(2) : ''}}</td>
                                    <td align="center" class="text-body-2">{{prop.item?.isClosed ? prop.item?.weightUpdate.toFixed(2) : ''}}</td>
                                    <td align="center" class="text-body-2">{{prop.item?.isClosed ? prop.item?.weightRemaining.toFixed(2) : ''}}</td>
                                    <td align="center" class="text-body-2" width="80">{{prop.item?.isClosed ? prop.item?.weightLoss.toFixed(2) : ''}}</td>
                                </tr>
                            </table>
                        </div>
                    </div>

                </div>
            </div>
        </v-sheet>
        <v-card-actions>
            <v-btn
                :text="$t('close')"
                @click="emit('close', null)"
            ></v-btn>
            <v-spacer></v-spacer>
            <v-sheet width="200">
                <v-radio-group
                    inline
                    v-model="variant"
                    hide-details
                >
                    <v-radio value="detail" :label="$t('detail')"></v-radio>
                    <v-radio value="short" :label="$t('short')"></v-radio>
                </v-radio-group>
            </v-sheet>
            <v-btn
                :disabled="loading"
                elevation="5"
                variant="elevated"
                append-icon="mdi-printer"
                color="primary"
                :text="$t('print')"
                :loading="loading"
                @click.prevent="print"
            ></v-btn>
        </v-card-actions>
    </v-card>
</template>

<style scoped>
table, th, td {
    border: 1px solid grey;
    border-collapse: collapse;
    @media print {
        font-size: 10px;

    }
}

th, td {
    padding-left: 3px;
    padding-top: 3px;
    padding-bottom: 3px;


}

tr {
    @media print {
        page-break-inside: avoid;
    }
}

#break_page {
    @media print {
        page-break-inside: avoid;
    }
}

</style>