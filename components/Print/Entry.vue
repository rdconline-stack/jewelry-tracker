<script
	setup
	lang="ts"
>

import {useDateFormat} from "@vueuse/core";

const prop = withDefaults(defineProps<{
	item: any;
	hideFooter?: boolean;
}>(), {
	hideFooter: false,
});
const emit = defineEmits<{
	(e: 'close', res: any | null): void;
	(e: 'loading', loading: boolean): void;
}>();
const loading = ref({
	detail: false,
	stone: false,
	material: false
});
const details = ref<any[]>([]);
const detail = ref<any>();
const materialNotes = ref<any[]>([]);
const stoneNotes = ref<any[]>([]);
const stoneComputed = computed(() => stoneNotes.value.filter(e => e.jewelryId === null));
const shapeMap = useState<any>('shapeMap');
const variant = ref<string>('detail');
const previewState = computed(() => detail.value?.status === 'closable' || detail.value?.status === 'closed')
const fetchEntryDetails = async () => {
	loading.value.detail = true;
	details.value = await useEntry().detail({
		entryId: prop.item.id
	});
	loading.value.detail = false;
	emit('loading', checkLoading.value)
}
const fetchEntry = async () => {
	loading.value.detail = true;
	detail.value = await useEntry().findById({
		entryId: prop.item.id
	});
	loading.value.detail = false;
	emit('loading', checkLoading.value)
}
const fetchMaterialNotes = async () => {
	loading.value.material = true;
	materialNotes.value = await useEntry().materialNotes({
		entryId: prop.item.id
	});
	loading.value.material = false;
	emit('loading', checkLoading.value)
}
const fetchStoneNotes = async () => {
	loading.value.stone = true;
	stoneNotes.value = await useEntry().stoneNotes({
		entryId: prop.item.id
	});
	loading.value.stone = false;
	emit('loading', checkLoading.value)
}
const print = () => {
	printElement('paper')
};
const checkLoading = computed(() => !(loading.value.detail || loading.value.material || loading.value.stone))

onMounted(() => {
	fetchEntry();
	fetchEntryDetails();
	if (previewState.value) {
		fetchStoneNotes();
		fetchMaterialNotes();
	}
})
</script >

<template >
	<v-card
		min-width="750"
		elevation="0"
	>
		<v-sheet
			v-if="checkLoading"
			class="pa-2 ma-2 border-dashed"
			rounded
			border
		>
			<div id="paper">
				<div class="text-caption">
					<!--<editor-fold desc="Header">-->
					<div class="d-flex flex-row justify-space-between text-caption">
						<div class="d-flex flex-column  align-content-start ">
							<div >
								<span >Nº៖</span >
								<b >{{ detail?.entryNumber }}</b >
								<b v-if="detail?.status != 'in_progress'"> ({{ $t(detail?.status) }})</b >
							</div >
							<div >{{ useDateFormat(detail?.createdAt, 'DD/MM/YYYY hh:mm a').value }}</div >
							<div >{{ useDateFormat(new Date(), 'DD/MM/YYYY hh:mm a').value }} (PRINTED)</div >
							<div >
								<span >បង្កើតដោយ៖</span > <b >{{ detail?.createdByProfile?.firstname }} {{
									detail?.createdByProfile?.lastname
															  }}</b >
							</div >
						</div >
						<v-sheet
							width="150"
							class="d-flex flex-column justify-start align-end"
						>
							<div class="flex-row w-100 d-flex justify-space-between">
								<div >កញ្ចប់៖</div >
								<div >{{ formatNumber(detail?.weightInit) }}</div >
							</div >
							<div class="flex-row w-100 d-flex justify-space-between">
								<div >នៅជាង៖</div >
								<div class="font-weight-bold">{{ formatNumber(detail?.weightJeweller) }}</div >
							</div >
							<div class="flex-row w-100 d-flex justify-space-between">
								<div >នៅសល់៖</div >
								<div class="font-weight-bold">{{ formatNumber(detail?.weightSpare) }}</div >
							</div >
							<div class="flex-row w-100 d-flex justify-space-between">
								<div >ជាង៖</div >
								<div class="d-flex flex-column align-end">
									<div
										v-for="jewellerId in [...new Set(detail?.jewellerIds || [])]"
										:key="jewellerId"
									>
										<LogicStaff
											:id="jewellerId"
											#="{fullName}"
										>
											{{ fullName }}
										</LogicStaff >
									</div >
								</div >
							</div >
						</v-sheet >
					</div >
					<!--</editor-fold>-->
					
					<h3 class="text-capitalize text-center">
						<LogicEntryCategory
							:id="detail?.categoryId"
							#="{title}"
						>
							{{ title }}
						</LogicEntryCategory >
					</h3 >
					<!--<editor-fold desc="Detail">-->
					<div class="mt-2">
						<table class="w-100">
							<tr >
								<th >Nº</th >
								<th >រូបភាព (x{{ details.length }})</th >
								<th >ពត៏មានគ្រឿង</th >
								<th >ទម្ងន់ផ្តល់អោយជាង</th >
								<th >ទទួលបាន</th >
							</tr >
							<template
								v-for="(item, index) in details"
							>
								
								<tr >
									<td
										:rowspan="previewState ? item.stones.length + 1 : 1"
										width="20"
										class="text-center pa-1"
									>{{ index + 1 }}
									</td >
									<td
										class="text-center"
										width="130"
									>
										<v-img
											v-if="item.avatarUrl"
											:width="120"
											:height="90"
											:src="useImageUrl(item.avatarUrl, 300, 0)"
										/>
										<v-sheet
											height="90"
											v-else
										>
										
										</v-sheet >
									</td >
									<td width="330">
										<div class="d-flex flex-row justify-center">
											
											<div class="flex-fill d-flex flex-column align-start justify-start">
												<div >
													<span >ប្រភេទ៖</span >
													<b >{{ item.isManufacturing ? 'ផលិត' : 'ជួសជុល' }}</b >
													<b
														v-if="item.deadline"
														:class="[
		                                                        useUtil().calculateDuration(new Date(), new Date(item.deadline)).days <= 0 ?
		                                                        'text-decoration-underline':''
		                                                        ]"
													>-{{ $t('deadline') }}: {{
															useDateFormat(new Date(item.deadline), 'DD/MM/YYYY').value
													 }}</b >
												</div >
												<div >
													<span >អតិថិជន៖</span >
													<LogicCustomer
														:id="item?.customerId"
														#="{group, customerName}"
													>
														<b >{{ group }}-{{ customerName }}</b >
													</LogicCustomer >
												</div >
												<div ><span >កូដ៖</span > <b >{{ item.jewelryCode }}</b ></div >
												<div >
													<span >ទឹក៖</span > <b >{{ item.materialCode }}-{{
														item.netLevel
																			}}% </b >
													<span v-if="item.grade || item.size"> ,កម្រិត៖ </span ><b
													v-if="item.grade"
												>{{ item.grade }}</b ><b
													v-if="item.size"
												>-{{ item.size }}</b >
												</div >
												<div >
													<span >ទម្ងន់៖ <b class="text-body-1">{{ item.weightInit }}</b >&nbsp;&nbsp;&nbsp;&nbsp;</span >
													<!--                                                <span >សល់៖ </span><b class="text-body-1">{{ item.weightSpare }}</b>-->
												</div >
												<!--                                            <div v-if="variant === 'detail'">-->
												<!--                                                <span class="text-caption">{{ item.notes[0]?.description }}</span>-->
												<!--                                            </div>-->
											</div >
										</div >
									
									</td >
									<td
										height="10"
										width="200"
									>
										<div class="d-flex flex-column h-100 ga-1 align-start justify-start">
											<div >ជាង៖ <b class="text-body-1">{{ item.weightJeweller }}</b >
												  ,<span >សល់៖ {{ item.weightSpare }}</span >
											</div >
											<template v-if="variant === 'detail'">
												<div >1)............(....../......)</div >
												<div >2)............(....../......)</div >
												<div >3)............(....../......)</div >
											</template >
										</div >
									</td >
									<td
										width="80"
										
										align="center"
									>
										<div class="text-body-1">{{ item.isFinished ? item.weightUpdate : '' }}</div >
										<div class="text-body-1">{{ item.isBroken ? $t('broken') : '' }}</div >
										<template v-if="previewState">
											<div
												
												v-for="jw in (item.jewellerIds || [])"
											>
												<LogicStaff
													:id="jw"
													#default="{fullName}"
												><b >{{ fullName }}</b >
												</LogicStaff >
											</div >
										</template >
									</td >
								</tr >
								<!--<editor-fold desc="Stone Detail">-->
								<template v-if="previewState">
									<tr
										v-for="(st, i) in item.stones"
										:key="i"
									>
										<td
											colspan="5"
											class="text-body-2 align-center pa-0"
										>
											<div
												class="d-flex flex-row  ga-2 align-center pa-1"
												:class="st.isRemaining ? 'bg-indigo-lighten-5':''"
											>
												<v-sheet
													width="20"
													class="bg-transparent"
												>{{ i + 1 }}.
												</v-sheet >
												<UtilImage
													:border="false"
													:width="20"
													:height="20"
													:src="shapeMap[st.shapeName].avatarUrl"
												/>
												<LogicStoneType
													:id="st.stoneTypeId"
													#="{typeName}"
												>
													<v-sheet
														min-width="50"
														class="bg-transparent"
													>{{ typeName }}
													</v-sheet >
												</LogicStoneType >
												<v-sheet
													min-width="70"
													class="bg-transparent"
												>
													<b >{{ st.length }}</b >mm
													<span
														v-if="!shapeMap[st.shapeName].isWidthEqual"
													>
													x {{ st.width }}
												</span >
												</v-sheet >
												<v-spacer />
												<v-icon
													size="small"
													icon="mdi-weight-gram"
												/>
												<v-sheet
													class="bg-transparent"
													width="40"
												>:{{ formatNumber(st.weight) }}
												</v-sheet >
												
												<v-sheet
													width="40"
													class="text-end bg-transparent"
												>x <b >{{ st.quantity }}</b ></v-sheet >
												<v-spacer />
												<v-sheet
													min-width="135"
													class="text-end bg-transparent text-caption"
												>{{ useDateFormat(st.updatedAt, 'DD/MM/YY hh:mm A').value }}
												</v-sheet >
												<v-sheet
													width="60"
													class="bg-transparent"
												>
													<v-chip
														v-if="st.isRemaining"
														variant="text"
														size="small"
														:text="$t('return')"
													
													/>
													<v-chip
														color="indigo"
														append-icon="mdi-arrow-top-right-thick"
														v-else
														variant="text"
														size="small"
														:text="$t('give')"
													/>
												</v-sheet >
												<v-spacer />
												<v-sheet
													width="120"
													class="bg-transparent text-caption"
												>
													<div v-if="st.note">{{ st.note }}</div >
												</v-sheet >
												<v-sheet
													width="50"
													class="text-caption text-end bg-transparent"
												>
													
													<b :class="{'text-purple':st.stoneStatus=== 'customer'}">{{
															$t(st.stoneStatus)
																											 }}</b >
												</v-sheet >
											</div >
										</td >
									</tr >
								</template >
								<!--</editor-fold>-->
							</template >
						</table >
					</div >
					<!--</editor-fold>-->
					<!--<editor-fold desc="Print section">-->
					<div
						class="d-print-block d-none"
						id="break_page"
						v-if="!previewState"
					>
						
						<h4 class="pt-1">កត់ត្រាបញ្ជី</h4 >
						<div class=" d-flex flex-row ga-1">
							<div class="w-100">
								<div class="text-center">បន្ថែម</div >
								<table class="w-100">
									<tr >
										<th >Nº</th >
										<th >ទម្ងន់</th >
										<th >បរិយាយ</th >
										<th >កាលបរិច្ឆេទ</th >
									</tr >
									<tr >
										<td
											width="20"
											height="25"
											class="text-center"
										>1
										</td >
										<td width="80"></td >
										<td width="85"></td >
										<td class="text-center">/</td >
									</tr >
									<tr >
										<td
											width="20"
											height="25"
											class="text-center"
										>2
										</td >
										<td ></td >
										<td ></td >
										<td class="text-center">/</td >
									</tr >
									<tr >
										<td
											width="20"
											height="25"
											class="text-center"
										>3
										</td >
										<td ></td >
										<td ></td >
										<td class="text-center">/</td >
									</tr >
									<tr >
										<td
											width="20"
											height="25"
											class="text-center"
										>4
										</td >
										<td ></td >
										<td ></td >
										<td class="text-center">/</td >
									</tr >
								</table >
							</div >
							<div class="w-100">
								<div class="text-center">ទទួល</div >
								<table class="w-100">
									<tr >
										<th >Nº</th >
										<th >ទម្ងន់</th >
										<th >បរិយាយ</th >
										<th >កាលបរិច្ឆេទ</th >
									</tr >
									<tr >
										<td
											width="20"
											height="25"
											class="text-center"
										>1
										</td >
										<td width="80"></td >
										<td width="85"></td >
										<td class="text-center">/</td >
									</tr >
									<tr >
										<td
											width="20"
											height="25"
											class="text-center"
										>2
										</td >
										<td ></td >
										<td ></td >
										<td class="text-center">/</td >
									</tr >
									<tr >
										<td
											width="20"
											height="25"
											class="text-center"
										>3
										</td >
										<td ></td >
										<td ></td >
										<td class="text-center">/</td >
									</tr >
									<tr >
										<td
											width="20"
											height="25"
											class="text-center"
										>4
										</td >
										<td ></td >
										<td ></td >
										<td class="text-center">/</td >
									</tr >
								</table >
							</div >
						
						</div >
					</div >
					<!--</editor-fold>-->
					
					<!--<editor-fold desc="Stone">-->
					<div
						class="d-print-block "
						id="break_page"
						v-if="previewState && stoneComputed.length > 0"
					>
						<h4 class="py-1">ត្បូងមិនបានកំណត់លើគ្រឿង៖</h4 >
						
						<div >
							<table class="w-100">
								<tr >
									<th >ល.រ</th >
									<th >ប្រភេទ និងរូបរាង</th >
									<th >{{ $t('length') }}(mm)</th >
									<th >{{ $t('weight') }}</th >
									<th >{{ $t('quantity') }}</th >
									<th >{{ $t('date') }}</th >
									<th >{{ $t('type') }}</th >
									<th >{{ $t('note') }}</th >
									<th >{{ $t('resource') }}</th >
								</tr >
								<tr v-for="(st, i) in stoneComputed">
									<td class="text-center">{{ i + 1 }}</td >
									<td
										class="text-body-2 align-center"
									>
										<div class="d-flex flex-row align-center">
											<UtilImage
												:border="false"
												:width="20"
												:height="20"
												:src="shapeMap[st.shapeName].avatarUrl"
											/>
											<LogicStoneType
												:id="st.stoneTypeId"
												#="{typeName}"
											>
												<div >{{ typeName }}</div >
											</LogicStoneType >
										</div >
									</td >
									
									<td
										class="text-body-2"
										width="80"
									>
										<b >{{ st.length }}</b >mm
										<span
											v-if="!shapeMap[st.shapeName].isWidthEqual"
										>
											x {{ st.width }}
										</span >
									</td >
									<td
										align="center"
										class="text-body-2"
									>
										{{ formatNumber(st.weight) }}
									</td >
									<td
										class="text-body-2 text-end pr-2"
									>
										x <b >{{ st.quantity }}</b >
									</td >
									<td
										width="135"
										class="text-caption text-end pr-2"
									>
										{{ useDateFormat(st.updatedAt, 'DD/MM/YY hh:mm A').value }}
									</td >
									<td
										align="center"
										class="text-body-2"
									>
										<v-chip
											v-if="st.isRemaining"
											variant="text"
											size="small"
											:text="$t('return')"
										
										/>
										<v-chip
											color="indigo"
											append-icon="mdi-arrow-top-right-thick"
											v-else
											variant="text"
											size="small"
											:text="$t('give')"
										/>
									</td >
									<td
										width="80"
										align="center"
										class="text-caption"
									>
										{{ st.note }}
									</td >
									<td
										class="text-center font-weight-bold"
										:class="{'text-purple':st.stoneStatus=== 'customer'}"
									>
										{{ $t(st.stoneStatus) }}
									</td >
								</tr >
							</table >
						</div >
					</div >
					<!--</editor-fold>-->
					<!--<editor-fold desc="Material">-->
					<div
						class="d-print-block "
						id="break_page"
						v-if="previewState && materialNotes.length > 0"
					>
						<h4 class="pt-1">វត្ថុធាតុដើម៖</h4 >
						<div >
							<table class="w-100">
								<tr >
									<th >{{ $t('material') }}</th >
									<th >{{ $t('note') }}</th >
									<th >{{ $t('weight') }}</th >
									<th >{{ $t('date') }}</th >
									<th >{{ $t('type') }}</th >
								</tr >
								<tr v-for="mt in materialNotes">
									<td
										height="25"
										class="text-body-2"
									>
										<div class="d-flex flex-row px-1 ga-2">
											<LogicMaterialCategory
												:id="mt.categoryId"
												#="{title}"
											>
												<span >{{ title }}</span >
											</LogicMaterialCategory >
											<span >{{ mt.materialCode }} - {{ mt.netLevel }}%</span >
											<v-spacer />
											<v-chip
												size="x-small"
												v-if="mt.isRemainingAudit"
											>
												<span class="mr-1">{{ $t('debris') }}</span >
												<v-icon icon="mdi-recycle"/>
											</v-chip >
										</div >
									</td >
									<td
										align="center"
										class="text-body-2"
									>
										{{ mt.note }}
									</td >
									<td
										align="center"
										class="text-body-2"
									>
										{{ formatNumber(mt.weight, 'standard') }}
									</td >
									<td
										align="center"
										class="text-body-2"
									>
										{{ useDateFormat(mt.updatedAt, 'DD/MM/YY hh:mm a').value }}
									</td >
									<td
										align="center"
										class="text-body-2"
									>
										<v-chip
											v-if="mt.isRemaining"
											variant="text"
											size="small"
											:text="$t('return')"
										
										/>
										<v-chip
											v-else
											color="indigo"
											append-icon="mdi-arrow-top-right-thick"
											variant="text"
											size="small"
											:text="$t('give')"
										/>
									</td >
								</tr >
							</table >
						</div >
					</div >
					<!--</editor-fold>-->
					<!--<editor-fold desc="Footer">-->
					<div
						class="d-print-block "
						id="break_page"
					>
						<h4 class="pt-1">សរុប៖</h4 >
						<div >
							<table class="w-100">
								<tr >
									<th >គ្រឿង+ គ្រឿងថែម</th >
									<th >ទម្ងន់យកថែម</th >
									<th >នៅសល់</th >
									<th >គ្រឿងទទួលពីជាង</th >
									<th >ទទួលដុំ ឬ កំទេច</th >
									<th class="text-error">{{
											detail?.weightLoss > 0 ? 'បាត់' : detail?.weightLoss < 0 ? 'លើស' : ''
														   }}
									</th >
								</tr >
								<tr >
									<td
										height="25"
										align="center"
										class="text-body-2"
									>{{ previewState ? formatNumber(detail?.weightJeweller) : '' }}
									</td >
									<td
										align="center"
										class="text-body-2"
									>{{
											previewState ? formatNumber(detail?.weightAddedMaterial + detail?.weightAddedStone) : ''
									 }}
									</td >
									<td
										align="center"
										class="text-body-2"
										width="80"
									>{{ previewState ? formatNumber(detail?.weightSpare) : '' }}
									</td >
									<td
										align="center"
										class="text-body-2"
									>{{
											previewState ? formatNumber(detail?.weightUpdate) : ''
									 }}
									</td >
									<td
										align="center"
										class="text-body-2"
									>{{
											previewState ? formatNumber(detail?.weightRemainingStone + detail?.weightRemainingMaterial) : ''
									 }}
									</td >
									<td
										align="center"
										class="text-body-2"
										width="80"
									>{{
											previewState ? formatNumber(Math.abs(detail?.weightLoss)) : ''
									 }}
									</td >
								</tr >
							</table >
						</div >
					</div >
					<!--</editor-fold>-->
				
				</div >
			</div >
		</v-sheet >
		<div
			class="text-center"
			v-if="!checkLoading"
		>
			Loading
		</div >
		<v-card-actions v-if="!hideFooter">
			<UtilBtnClose
				@close="emit('close', null)"
			/>
			<v-spacer ></v-spacer >
			<v-sheet width="200">
				<v-radio-group
					inline
					v-model="variant"
					hide-details
				>
					<v-radio
						value="detail"
						:label="$t('detail')"
					></v-radio >
					<v-radio
						value="short"
						:label="$t('short')"
					></v-radio >
				</v-radio-group >
			</v-sheet >
			<v-btn
				:disabled="loading.detail || loading.stone || loading.material"
				elevation="5"
				variant="elevated"
				append-icon="mdi-printer"
				color="primary"
				:text="$t('print')"
				:loading="loading.detail || loading.stone || loading.material"
				@click.prevent="print"
			></v-btn >
		</v-card-actions >
	</v-card >
</template >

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

</style >