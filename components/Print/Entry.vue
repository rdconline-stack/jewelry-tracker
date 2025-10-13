<script
	setup
	lang="ts"
>


import {JewelryRecordDialog} from "#components";

const prop = withDefaults(defineProps<{
	item: any;
	keyId?: string
	printOnly?: boolean;
	showClose?: boolean;
	child?: any
}>(), {
	keyId: 'id',
	printOnly: false,
	showClose: false
});
const emit = defineEmits<{
	(e: 'close', res: any | null): void;
	(e: 'loading', loading: boolean): void;
}>();
const loading = ref(false)
const details = ref([]);
const info = ref<any>();
const materials = ref<any[]>([]);
const stones = ref<any[]>([]);

const entryId = computed(() => prop.item[prop.keyId]);
const profile = useState<any>('authProfile', () => {
	return {}
});
const variant = ref<string>('detail');
const print = () => {
	printElement('paper')
};


const stonesByJewelryId = (id: number) => {
	if (stones.value && stones.value.length > 0) {
		return stones.value.filter((st: any) => st.jewelryId == id);
	}
	return []
}

const stoneComputed = computed(() => (stones.value || []).filter(e => e.jewelryId === null) || []);

const previewState = computed(() => {
	return info.value?.status === 'closable' || info.value?.status === 'closed'
})
const findParent = (parentCode: number) => {
	if (prop.child) {

		return prop.child.parentCode == parentCode
	}
	return false

}
const dialog = ref(false);
const component = shallowRef()

const bind = shallowRef({
	prop: {},
	event: {}
});

const fetchData = async () => {
	loading.value = true
	const {
		detail,
		materials: materialsResponse,
		stones: stonesResponse,
		items
	} = await useEntry().fetchAllInfoById(entryId.value);
	if (detail) info.value = detail;
	if (items) details.value = items;
	if (materialsResponse) materials.value = materialsResponse;
	if (stonesResponse) stones.value = stonesResponse;
	loading.value = false

}
const materialTransactionList = (isRemain: boolean) => {
	if (!materials.value) return [];
	return Array.from(materials.value)
		.filter(material => material.isRemaining === isRemain)
}

const recordJw = (itemRef: any) => {
	component.value = JewelryRecordDialog;
	bind.value = {
		prop: {
			item: itemRef,
			keyId: 'jewelryId'
		}, event: {
			close: () => {
				dialog.value = false
			}
		}
	}
	if (itemRef) dialog.value = true
}

const jewellerIdsComputed = computed(() => {
	if (!info.value?.jewellerIds) return [];
	return [...new Set(info.value?.jewellerIds)]
})

onBeforeMount(() => {
	useMaterial().listCategory();
	useStone().listShape()
	useStone().list()
});
onMounted(() => {
	fetchData()
})

</script>

<template>
	<v-card
		min-width="750"
		elevation="0"
	>
		<div
			class="text-center py-15"
			v-if="loading"
		>
			<UtilLoading/>
		</div>
		<v-sheet
			v-else
			class="pa-2 ma-2 border-dashed"
			rounded
			border
		>
			<div id="paper">
				<LogicEntryCategory
					:id="info?.categoryId"
					#="{title, entry: entryState}"
				>
					<!--<editor-fold desc="Fixed Position">-->
					<div
						class="d-none d-print-block text-medium-emphasis"
						style="position: fixed; bottom: 0; left: 0;  font-size: 11px"
					>
						<v-icon
							size="small"
							icon="$printer"
						/>
						:{{ useDateFormat(new Date(), 'DD/MM/YY hh:mm A') }}
					</div>
					<div
						class="text-center d-none d-print-block text-medium-emphasis"
						style="position: fixed; bottom: 0; right: 0; font-size: 11px"
						v-if="profile"
					>
						{{ profile?.fullName }}
					</div>
					<!--</editor-fold>-->
					<div class="text-caption">
						<!--<editor-fold desc="Header">-->
						<div class="d-flex flex-row justify-space-between text-caption">
							<div class="d-flex flex-column  align-content-start ">
								<div>
									<span>Nº៖</span>
									<b>{{ info?.entryNumber }}</b>
									<b v-if="info?.status != 'in_progress'"> ({{ $t(info?.status) }})</b>
								</div>
								<div>{{ useDateFormat(info?.createdAt, 'DD/MM/YYYY hh:mm a').value }}</div>
								<div>
									<span>បង្កើតដោយ៖</span> <b>{{ info?.createdByProfile?.fullName }}</b>
								</div>
								<div class="d-flex flex-row align-center ga-2">
									<span v-if="info?.castRemark ||info?.castEntryNumber">
										ពុម្ភ៖ {{ info?.castEntryNumber }}
									</span>
									<div
										class="bg-primary rounded-xl px-3"
										v-if="info?.castRemark "
									>{{ info?.castRemark }}
									</div>
								</div>
								<div v-if="info?.castDate">ថ្ងៃចាក់៖ <b>{{
										useDateFormat(info?.castDate, 'DD/MM/YY')
									}}</b></div>

							</div>
							<v-sheet
								:width="child ? 200 : 150"
								class="d-flex flex-column justify-start align-end"
							>
								<div class="flex-row w-100 d-flex justify-space-between">
									<div>កញ្ចប់៖</div>
									<div>{{ formatNum(info?.weightInit) }}
										<template
											v-if="child"
										>
											<span>+</span>
											<v-badge
												dot
												color="primary"
											>
												<v-chip
													size="small"
													class="font-weight-bold"
													color="accent"
												>
													{{ formatNum(child.initWeight) }}
												</v-chip>
											</v-badge>
											= <b class="text-body-2">{{
												formatNum(info?.weightInit + child.initWeight)
											}}</b></template>
									</div>
								</div>
								<div class="flex-row w-100 d-flex justify-space-between">
									<div>នៅជាង៖</div>
									<div class="font-weight-bold">{{ formatNum(info?.weightJeweller) }}</div>
								</div>
								<div class="flex-row w-100 d-flex justify-space-between">
									<div>នៅសល់៖</div>
									<div class="font-weight-bold">{{ formatNum(info?.weightSpare) }}</div>
								</div>
								<div class="flex-row w-100 d-flex justify-space-between">
									<div>ជាង៖</div>
									<div class="d-flex flex-column align-end">
										<div
											v-for="jewellerId in jewellerIdsComputed"
										>
											<LogicStaff
												:id="jewellerId"
												#="{fullName}"
											>
												{{ fullName }}
											</LogicStaff>
										</div>
									</div>
								</div>
							</v-sheet>
						</div>
						<!--</editor-fold>-->

						<div class="d-flex justify-center">
							<v-badge
								floating
								icon="mdi-recycle-variant"
								color="accent"
								:model-value="entryState.isRecyclable"
							>
								<h3 class="text-capitalize text-center">
									{{ title }}
								</h3>
							</v-badge>
						</div>
						<!--<editor-fold desc="Detail">-->
						<div class="mt-2">
							<table class="w-100">
								<thead>
								<tr>
									<th>Nº</th>
									<th>រូបភាព (x{{ details.length }})</th>
									<th>ពត៏មានគ្រឿង</th>
									<th>ទម្ងន់ផ្តល់អោយជាង</th>
									<th>ទទួល
										<v-icon
											size="small"
											icon="mdi-arrow-bottom-left-thin-circle-outline"
										/>
									</th>
								</tr>
								</thead>
								<tbody>
								<template
									v-for="(item, index) in (<any[]>details || [])"
								>
									<tr
										@click="recordJw(item)"
										class="cursor-pointer"
										:class="item.isBroken && !printOnly  ? 'bg-red-lighten-5': findParent(item.jewelryCode) ? 'bg-accent-light': ''"
									>
										<td
											:rowspan="!printOnly ? item.stones.length + 1 : 1"
											width="20"
											class="text-center pa-1"
										>{{ index + 1 }}
										</td>
										<td
											class="text-center"
											width="125"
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

											</v-sheet>
										</td>
										<td width="320">
											<div class="d-flex flex-row justify-center">

												<div class="flex-fill d-flex flex-column align-start justify-start">
													<div>
														<span>ប្រភេទ៖</span>
														<b>{{ item?.isManufacturing ? 'ផលិត' : 'ជួសជុល' }}</b>
														<b
															v-if="item.deadline"
															:class="[
				                                                       useUtil().calculateDuration(new Date(), new Date(item.deadline)).days <= 0 ?
				                                                        'text-decoration-underline':''
				                                                        ]"
														>-{{ $t('deadline') }}: {{
																useDateFormat(new Date(item.deadline), 'DD/MM/YYYY').value
															}}</b>
													</div>

													<div>
														<span>អតិថិជន៖</span>
														<LogicCustomer
															:id="item?.customerId"
															#="{group, customerName}"
														>
															<b>{{ group }}-{{ customerName }}</b>
														</LogicCustomer>
													</div>
													<div><span>កូដ៖</span> <b class="text-primary">{{
															item.jewelryCode
														}}</b></div>
													<div>
														<span>ទឹក៖</span> <b>{{ item.materialCode }}-{{
															item.netLevel
														}}% </b>
														<span v-if="item.grade || item.size"> ,កម្រិត៖ </span><b
														v-if="item.grade"
													>{{ item.grade }}</b><b
														v-if="item.size"
													>-{{ item.size }}</b>
													</div>
													<div class="d-flex flex-row align-center ga-1">
													<span>
														ទម្ងន់៖ <b class="text-body-2">{{
															formatNum(item.weightInit)
														}}</b>&nbsp;&nbsp;&nbsp;
													</span>
														<template
															v-if="findParent(item.jewelryCode)"
														>
															<span>+</span>
															<v-badge
																dot
																color="primary"
															>
																<v-chip
																	size="small"
																	class="font-weight-bold"
																	color="accent"
																>
																	{{ formatNum(child.initWeight) }}
																</v-chip>
															</v-badge>
															= <b class="text-body-2">{{
																formatNum(item.weightInit + child.initWeight)
															}}</b></template>
													</div>
												</div>
											</div>

										</td>
										<td
											height="10"
											width="205"
										>
											<div class="d-flex flex-column h-100  align-start justify-start">
												<LogicJewelryCategory
													:id="item.jewelryCategoryId"
													#="{description}"
												>
													<div>ម៉ូត៖ <b class="text-primary">{{ description }}</b></div>
												</LogicJewelryCategory>
												<div>ជាង៖ <b class="text-caption font-weight-bold">{{
														item.weightJeweller
													}}</b>
													,<span>សល់៖ {{ item.weightSpare }}</span>
												</div>
												<div
													v-if="printOnly"
													class="d-flex flex-row ga-1 align-center"
												>គ្រឿងខ្វះ៖
												</div>
												<div
													v-if="!printOnly && item.weightComplement"
													class="d-flex flex-row ga-1 align-center"
												>គ្រឿងខ្វះ៖
													<v-chip
														color="indigo"
														size="x-small"
														class="font-weight-bold"

													>+{{ item.weightComplement }}
													</v-chip>
												</div>
												<div v-if="sumArray(item.stones, 'weight')> 0 && !printOnly">
													ត្បូងបន្ថែម៖ +
													{{
														formatNum(sumArray(item.stones.filter((item: any) => !item.isRemaining), 'weight'), 'standard', 1)
													}}
												</div>
												<div
													v-if="!printOnly && item.jewellerIds && item.jewellerIds.length > 0"
												>
													<LogicStaff
														v-for="(jw) in item.jewellerIds "
														:id="jw"
														#default="{fullName}"
													>
														<v-chip
															size="x-small"
															class="ma-1 font-weight-bold"
														>{{ fullName || 'Unknown' }}
														</v-chip>
													</LogicStaff>
												</div>
												<template v-if="variant === 'detail' && printOnly">
													<div>1)..........(....../......)</div>
													<div>2)..........(....../......)</div>
												</template>
											</div>
										</td>
										<td
											width="90"
											align="center"
										>

											<template v-if="!printOnly">
												<div
													class="text-capitalize"
													:class="item.isFinished ? 'text-body-1 font-weight-bold' : 'text-error'"
												>{{
														item.isFinished ? item.weightUpdate : useTimeAgo(item.updatedAt).value
													}}
												</div>
												<div class="text-body-1 text-error">{{
														item.isBroken ? $t('broken') : ''
													}}
												</div>
												<div
													v-if="!item.isBroken && item.isFinished"
												>
													<v-badge
														inline
														floating
														color="transparent"
													>
														<template #badge>
														<span
															class="text-caption"
															v-if="
																(item.weightInit + sumArray(item.stones.filter((st: any)=> !st.isRemaining), 'weight'))
																 - (item.weightUpdate  + sumArray(item.stones.filter((st: any)=> st.isRemaining), 'weight'))
																  < 0
															"
														>(លើស)</span>
															<span
																class="font-weight-regular text-caption"
																v-if="(item.weightInit + sumArray(item.stones.filter((st: any)=> !st.isRemaining), 'weight'))
																 - (item.weightUpdate  + sumArray(item.stones.filter((st: any)=> st.isRemaining), 'weight'))
																  > 0"
															>(បាត់)</span>
														</template>
														<template #default>
															<div class="text-error">
																{{
																	formatNum(Math.abs((item.weightInit + sumArray(item.stones.filter((st: any) => !st.isRemaining), 'weight'))
																		- (item.weightUpdate + sumArray(item.stones.filter((st: any) => st.isRemaining), 'weight'))))
																}}
															</div>
														</template>
													</v-badge>
												</div>
											</template>
										</td>
									</tr>
									<!--<editor-fold desc="Stone Detail">-->
									<template v-if="!printOnly && stones.length >0">
										<tr
											v-for="(st, i) in stonesByJewelryId(item.jewelryId)"
											:key="i"
										>
											<td
												:colspan="5"
												class="text-caption align-center pa-0"
											>
												<div
													class="d-flex flex-row ga-2 align-center pa-1"
													:class="st.isRemaining ? 'bg-indigo-lighten-5':''"
												>
													<v-sheet
														width="12"
														class="bg-transparent"
													>{{ i + 1 }}.
													</v-sheet>
													<LogicStoneByShapeName
														:shape-name="st.shapeName"
														#default="{
														shape
													}"
													>
														<UtilImage
															v-if="shape.avatarUrl"
															:border="false"
															:width="20"
															:height="20"
															:src="shape.avatarUrl"
														/>

														<LogicStoneByStoneTypeId
															:id="st.stoneTypeId"
															#default="{stone}"
														>
															<v-sheet
																v-if="stone.name "
																min-width="55"
																class="bg-transparent"
															>{{ stone.name }}
															</v-sheet>
														</LogicStoneByStoneTypeId>
														<v-sheet
															min-width="90"
															class="bg-transparent"
														>
															<b>{{ st.length }}</b>mm
															<span
																v-if="!shape.isWidthEqual"
															>
															x {{ st.width }}
														</span>
														</v-sheet>
													</LogicStoneByShapeName>
													<v-spacer/>
													<v-icon
														size="small"
														icon="mdi-weight-gram"
													/>
													<v-sheet
														class="bg-transparent"
														width="50"
													>: {{ formatNum(st.weight, 'standard', 1) }} ct
													</v-sheet>
													<!--												-->
													<v-sheet
														width="35"
														class="text-end bg-transparent"
													>x <b>{{ st.quantity }}</b></v-sheet>
													<v-spacer/>
													<v-sheet
														min-width="135"
														class="text-end bg-transparent text-caption"
													>{{ useDateFormat(st.updatedAt, 'DD/MM/YY hh:mm A').value }}
													</v-sheet>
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
													</v-sheet>
													<v-spacer/>
													<v-sheet
														width="120"
														class="bg-transparent text-caption"
													>
														<div v-if="st.note">{{ st.note }}</div>
													</v-sheet>
													<v-sheet
														width="50"
														class="text-caption text-end bg-transparent"
													>

														<b :class="{'text-purple':st.stoneStatus=== 'customer'}">{{
																$t(st.stoneStatus)
															}}</b>
													</v-sheet>
												</div>
											</td>
										</tr>
									</template>
									<!--</editor-fold>-->
								</template>
								</tbody>
							</table>
						</div>
						<!--</editor-fold>-->
						<!--<editor-fold desc="Print section">-->
						<div
							class="d-print-block"
							id="break_page"
							v-if="printOnly && entryState.isRecyclable"
						>
							<h4 class="pt-1">កត់ត្រាបញ្ជី</h4>
							<div class=" d-flex flex-row ga-1">
								<div class="w-100">
									<div class="text-center">បន្ថែម</div>
									<table class="w-100">
										<thead>
										<tr>
											<th>Nº</th>
											<th>ទម្ងន់</th>
											<th>បរិយាយ</th>
											<th>កាលបរិច្ឆេទ</th>
										</tr>
										</thead>
										<tbody>
										<tr>
											<td
												width="20"
												height="25"
												class="text-center"
											>1
											</td>
											<td width="80"></td>
											<td width="85"></td>
											<td class="text-center">/</td>
										</tr>
										<tr>
											<td
												width="20"
												height="25"
												class="text-center"
											>2
											</td>
											<td></td>
											<td></td>
											<td class="text-center">/</td>
										</tr>
										<tr>
											<td
												width="20"
												height="25"
												class="text-center"
											>3
											</td>
											<td></td>
											<td></td>
											<td class="text-center">/</td>
										</tr>
										<tr>
											<td
												width="20"
												height="25"
												class="text-center"
											>4
											</td>
											<td></td>
											<td></td>
											<td class="text-center">/</td>
										</tr>
										</tbody>
									</table>
								</div>
								<div class="w-100">
									<div class="text-center">ទទួល</div>
									<table class="w-100">
										<thead>
										<tr>
											<th>Nº</th>
											<th>ទម្ងន់</th>
											<th>បរិយាយ</th>
											<th>កាលបរិច្ឆេទ</th>
										</tr>
										</thead>
										<tbody>
										<tr>
											<td
												width="20"
												height="25"
												class="text-center"
											>1
											</td>
											<td width="80"></td>
											<td width="85"></td>
											<td class="text-center">/</td>
										</tr>
										<tr>
											<td
												width="20"
												height="25"
												class="text-center"
											>2
											</td>
											<td></td>
											<td></td>
											<td class="text-center">/</td>
										</tr>
										<tr>
											<td
												width="20"
												height="25"
												class="text-center"
											>3
											</td>
											<td></td>
											<td></td>
											<td class="text-center">/</td>
										</tr>
										<tr>
											<td
												width="20"
												height="25"
												class="text-center"
											>4
											</td>
											<td></td>
											<td></td>
											<td class="text-center">/</td>
										</tr>
										</tbody>
									</table>
								</div>
							</div>
						</div>
						<!--</editor-fold>-->

						<!--<editor-fold desc="Stone">-->
						<div
							class="d-print-block "
							id="break_page"
							v-if="previewState && !printOnly && stoneComputed.length > 0"
						>
							<h4 class="py-1">ត្បូងមិនបានកំណត់លើគ្រឿង៖</h4>

							<div>
								<table class="w-100">
									<thead>
									<tr>
										<th>ល.រ</th>
										<th>ប្រភេទ និងរូបរាង</th>
										<th>{{ $t('length') }}(mm)</th>
										<th>{{ $t('weight') }}</th>
										<th>{{ $t('quantity') }}</th>
										<th>{{ $t('date') }}</th>
										<th>{{ $t('type') }}</th>
										<th>{{ $t('note') }}</th>
										<th>{{ $t('resource') }}</th>
									</tr>
									</thead>
									<tbody>
									<tr v-for="(st, i) in (<any[]>stoneComputed || [])">
										<td class="text-center">{{ i + 1 }}</td>
										<LogicStoneByShapeName
											:shape-name="st.shapeName"
											#default="{
														shape
													}"
										>
											<UtilImage
												v-if="shape.avatarUrl"
												:border="false"
												:width="20"
												:height="20"
												:src="shape.avatarUrl"
											/>

											<LogicStoneByStoneTypeId
												:id="st.stoneTypeId"
												#default="{stone}"
											>
												<v-sheet
													v-if="stone.name "
													min-width="55"
													class="bg-transparent"
												>{{ stone.name }}
												</v-sheet>
											</LogicStoneByStoneTypeId>
											<v-sheet
												min-width="90"
												class="bg-transparent"
											>
												<b>{{ st.length }}</b>mm
												<span
													v-if="!shape.isWidthEqual"
												>
															x {{ st.width }}
														</span>
											</v-sheet>
										</LogicStoneByShapeName>
										<td
											align="center"
											class="text-body-2"
										>
											{{ formatNum(st.weight, 'standard', 2) }}
										</td>
										<td
											class="text-body-2 text-end pr-2"
										>
											x <b>{{ st.quantity }}</b>
										</td>
										<td
											width="135"
											class="text-caption text-end pr-2"
										>
											{{ useDateFormat(st.updatedAt, 'DD/MM/YY hh:mm A').value }}
										</td>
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
										</td>
										<td
											width="80"
											align="center"
											class="text-caption"
										>
											{{ st.note }}
										</td>
										<td
											class="text-center font-weight-bold"
											:class="{'text-purple':st.stoneStatus=== 'customer'}"
										>
											{{ $t(st.stoneStatus) }}
										</td>
									</tr>
									</tbody>
								</table>
							</div>
						</div>
						<!--</editor-fold>-->
						<!--<editor-fold desc="Material">-->
						<div
							class="d-print-block"
							id="break_page"
							v-if="!printOnly"
						>
							<div class="d-flex flex-row align-start ga-1 justify-space-between">
								<div>
									<div class="text-center my-2">បន្ថែម</div>
									<table>
										<thead>
										<tr>
											<th width="140">{{ $t('material') }} / ប្រភព</th>
											<th width="120">{{ $t('note') }}</th>
											<th class="px-2">{{ $t('weight') }}</th>
											<th width="80">{{ $t('date') }}</th>
										</tr>
										</thead>
										<tbody>
										<template v-if="materialTransactionList(false).length >0">
											<tr
												v-for="mt in materialTransactionList(false)"
											>
												<td>
													<div class="d-flex flex-column">
														<div class="d-flex flex-row ga-1">
															<LogicMaterialCategory
																:id="mt.categoryId"
																#="{material}"
															>
																<span class="text-caption">{{ material.title }}</span>
															</LogicMaterialCategory>
															<v-chip
																size="x-small"
																class="font-weight-bold"
																v-if="mt.isRemainingAudit"
															>
																<span>{{ $t('debris') }}</span>
																<v-icon icon="mdi-recycle"/>
															</v-chip>
														</div>
														<div class="d-flex flex-row ga-1">
														<span
															class="text-caption text-orange-accent-4
"
														>{{
																item.updatedByProfile?.fullName
															}}</span>
															<div class="text-caption font-weight-bold">
																({{ mt?.materialCode }}-{{ mt?.netLevel }}%)
															</div>
														</div>
													</div>
												</td>
												<td
												>
													{{ mt?.note }}
												</td>
												<td
													align="center"
													class="px-2"
												>
													{{ formatNumber(mt.weight, 'standard') }}
												</td>
												<td
													align="center"
													class="px-1"

												>
													{{ useDateFormat(mt?.updatedAt, 'DD/MM/YY hh:mm a').value }}
												</td>

											</tr>
										</template>
										<template v-else>
											<tr>
												<td
													height="47"
													colspan="4"
													align="center"
												>
													មិនមានបន្ថែមវត្ថុធាតុ
												</td>
											</tr>
										</template>
										</tbody>
									</table>
								</div>
								<div>
									<div class="text-center my-2">ទទួល</div>
									<table>
										<thead>
										<tr>
											<th width="130">{{ $t('material') }}</th>
											<th width="130">{{ $t('note') }}</th>
											<th class="px-2">{{ $t('weight') }}</th>
											<th width="80">{{ $t('date') }}</th>
										</tr>
										</thead>
										<tbody>
										<template v-if="materialTransactionList(true).length >0">
											<tr v-for="mt in materialTransactionList(true)">
												<td
													height="25"
												>
													<div class="d-flex flex-column">
														<div class="d-flex flex-row ga-1">
															<LogicMaterialCategory
																:id="mt.categoryId"
																#="{material}"
															>
																<span class="text-caption">{{ material.title }}</span>
															</LogicMaterialCategory>
															<v-chip
																size="x-small"
																class="font-weight-bold"
																v-if="mt.isRemainingAudit"
															>
																<span>{{ $t('debris') }}</span>
																<v-icon icon="mdi-recycle"/>
															</v-chip>
														</div>
														<div class="text-caption font-weight-bold">
															{{ mt.materialCode }} -
															{{ mt.netLevel }}%
														</div>
													</div>
												</td>
												<td
												>
													{{ mt.note }}
												</td>
												<td
													align="center"
													class="px-2"
												>
													{{ formatNum(mt.weight) }}
												</td>
												<td
													align="center"
												>
													{{ useDateFormat(mt.updatedAt, 'DD/MM/YY hh:mm a').value }}
												</td>

											</tr>
										</template>
										<template v-else>
											<tr>
												<td
													height="47"
													colspan="4"
													align="center"
												>
													មិនមានគ្រឿងទទួលត្រលប់
												</td>
											</tr>
										</template>
										</tbody>
									</table>
								</div>
							</div>
						</div>
						<!--</editor-fold>-->
						<!--<editor-fold desc="Footer">-->
						<div
							class="d-print-block "
							id="break_page"
						>
							<h4 class="pt-1">សរុប៖</h4>
							<div>
								<table class="w-100">
									<thead>
									<tr>
										<th>គ្រឿង+ គ្រឿងថែម</th>
										<th>ទម្ងន់យកថែម</th>
										<th>នៅសល់</th>
										<th>គ្រឿងទទួលពីជាង</th>
										<th>ទទួលដុំ ឬ កំទេច</th>
										<th class="text-error">សរុបបាត់</th>
									</tr>
									</thead>
									<tbody>
									<tr v-if="!printOnly">
										<td
											height="25"
											align="center"
											class="text-body-2"
										>{{ formatNum(info?.weightInit) }}
											<template
												v-if="child"
											>
												<span>+</span>
												<v-badge
													dot
													color="primary"
												>
													<v-chip
														size="small"
														class="font-weight-bold"
														color="accent"
													>
														{{ formatNum(child.initWeight) }}
													</v-chip>
												</v-badge>
												= <b class="text-body-2">{{
													formatNum(info?.weightInit + child.initWeight)
												}}</b></template>
										</td>
										<td
											align="center"
											class="text-body-2"
										>{{
												formatNum(Number(info?.weightAddedMaterial + info?.weightAddedStone))
											}}
										</td>
										<td
											align="center"
											class="text-body-2"
											width="80"
										>
											{{ formatNum(info?.weightSpare) }}
										</td>
										<td
											align="center"
											class="text-body-2"
										>
											{{
												formatNum(info?.weightUpdate)
											}}
										</td>
										<td
											align="center"
											class="text-body-2"
										>
											{{
												formatNum(info?.weightRemainingStone + info?.weightRemainingMaterial)
											}}
										</td>
										<td
											align="center"
											class="text-body-2"
											width="80"
										>
										<span
											class="text-caption mr-2"
											v-if="info?.weightLoss < 0"
										>លើស</span>
											<b class="text-error">{{
													formatNum(Math.abs(info?.weightLoss))
												}}</b>
										</td>
									</tr>
									<tr v-if="printOnly">
										<td height="25"></td>
										<td></td>
										<td width="80"></td>
										<td></td>
										<td></td>
										<td width="80"></td>
									</tr>
									</tbody>
								</table>
							</div>
						</div>
						<!--</editor-fold>-->

					</div>
				</LogicEntryCategory>
			</div>
		</v-sheet>

		<v-card-actions v-if="showClose || printOnly">
			<UtilBtnClose
				v-if="showClose"
				@close="emit('close', null)"
			/>
			<v-spacer></v-spacer>
			<template v-if="printOnly">
				<v-sheet
					width="200"

				>
					<v-radio-group
						inline
						v-model="variant"
						hide-details
					>
						<v-radio
							value="detail"
							:label="$t('detail')"
						></v-radio>
						<v-radio
							value="short"
							:label="$t('short')"
						></v-radio>
					</v-radio-group>
				</v-sheet>
				<v-btn
					elevation="5"
					variant="elevated"
					append-icon="mdi-printer"
					color="primary"
					:text="$t('print')"
					@click.prevent="print"
				></v-btn>
			</template>
		</v-card-actions>
	</v-card>
	<v-dialog
		v-model="dialog"
		width="auto"
	>
		<component
			:is="component"
			v-bind="bind.prop"
			v-on="bind.event"
		/>
	</v-dialog>

</template>

<style scoped>
table, th, td {
	border: 1px solid grey;
	border-collapse: collapse;
	@media print {
		font-size: 10px;

	}
}

thead {
	@media print {
		page-break-inside: unset;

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