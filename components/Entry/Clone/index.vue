<script
	setup
	lang="ts"
>

const props = defineProps<{
	entry: any
}>()
const emit = defineEmits<{
	(e: 'close', res?: any): void
}>();

const entryId = computed(() => props.entry.id);

const loading = ref(false);

const detail = ref<any>();
const stones = ref<any[]>([]);
const materials = ref<any[]>([]);
const items = ref<any[]>([]);

const dialogType = ref<'accept' | 'submit'>();
const dialog = ref(false);

const selectedItem = ref();
const selectedEntryCategoryId = ref()

const headers: readonly any[] = [
	{
		title: $t('index'),
		key: 'index',
		sortable: false,
		width: 30
	},
	{
		title: $t('info'),
		key: 'info',
		align: 'center',
		sortable: false,
	},
	{
		title: $t('give') + $t('jeweller'),
		key: 'give',
		sortable: false,
		align: 'center',
	},
	{
		title: $t('imgScale'),
		key: 'imgScale',
		sortable: false,
		align: 'center',
	},
	{
		title: '',
		key: 'weightAccept',
		sortable: false,
		width: 200,
		value: (item: any) => (item.weightInit + item.weightStoneAdded) - item.weightUpdate,
	}
]

const select = (a: any, b: any) => {
	selectedItem.value = b.item;
	if (b.item.status == 'in_progress') {
		dialogType.value = 'accept';
		dialog.value = true
	}
}
const objJW = (obj: any) => {
	return {
		jewelryId: selectedItem.value.jewelryId,
		avatarUrl: selectedItem.value.avatarUrl,
		jewelryCode: selectedItem.value.jewelryCode,
		grade: selectedItem.value.grade,
		size: selectedItem.value.size,
		jewelryCategoryId: selectedItem.value.jewelryCategoryId,
		photoUrl: obj.photoUrl,
		note: null,
		weightInit: obj.weightUpdate,
		weightSpare: 0,
		weightJeweller: obj.weightUpdate,
	}
}
const onCloseDialog = (event: any) => {
	if (event) {
		emit('close', event)
	}
	dialog.value = false;
}
const fetchData = async () => {
	loading.value = true;
	try {
		const {
			detail: d,
			materials: m,
			stones: s,
			items: itemsServer
		} = await useEntry().fetchAllInfoById(entryId.value)
		if (d) detail.value = d;
		if (m) materials.value = m;
		if (s) stones.value = s;
		if (itemsServer) items.value = itemsServer
	} catch (e) {
		console.error(e);
	} finally {
		loading.value = false;
	}
};
const nextEntry = (id: number) => {
	selectedEntryCategoryId.value = id;
	if (id) {
		dialogType.value = 'submit';
		dialog.value = true;
	}

}
onMounted(() => {
	fetchData();
});
callOnce(async () => {
	await useStone().listShape(true);
	await useStone().list(true);
})

</script>

<template>
	<EntryCart #="{cartItems, add, remove, reset, validate, isManufacturing}">
		<v-card>
			<LogicEntryCategory
				:id="entry.categoryId"
				#="{categories, color, title , entry: obj}"
			>
				<v-toolbar
					density="compact"
					:color
				>
					<template #prepend>
						<v-btn
							@click="emit('close')"
							text="close"
							rounded
							variant="tonal"
							prepend-icon="mdi-close-circle"
							class="font-weight-bold"
						></v-btn>
						<div class="px-2">{{ $t('accept') + $t('jw') + title }}</div>
						<v-chip label>
							#{{ detail?.entryNumber }}
						</v-chip>
					</template>
				</v-toolbar>
				<div>
					<div
						class="d-flex flex-row justify-space-between ga-1 pa-1"
					>

						<v-sheet
							class="text-body-2 flex-fill"
						>
							<v-data-table-virtual
								density="compact"
								class="border text-body-2"
								fixed-header
								hover
								:height="$vuetify.display.height - 145"
								:items
								:loading
								:headers
								:show-expand="obj.stage==='SETTING'"
								@click:row="select"
							>
								<template #loading>
									<UtilLoading/>
								</template>
								<template #item.index="{index}">
									<b>{{ index + 1 }}.</b>
								</template>
								<template #item.info="{item}">
									<div class="d-flex justify-center">
										<UtilJewelryInformation
											:hide-weight="true"
											:show-category="true"
											:width="370"
											:item
										/>
									</div>
								</template>
								<template #item.give="{item}">
									<div class="d-flex flex-column align-start justify-center text-body-2 ga-1">
										<div>
											ទម្ងន់៖
											<b class=" font-weight-bold text-primary">{{ formatNum(item.weightInit)
												}}</b>
										</div>
										<div>
											<template v-if="item.weightInit != item.weightJeweller">
												ជាង៖ <b class="text-caption font-weight-bold">{{ item.weightJeweller
												}}</b>
											</template>
											<template v-if="item.weightSpare>0">
												,<span class="text-purple">សល់៖ {{ formatNum(item.weightSpare) }}</span>
											</template>
										</div>
										<div
											v-if=" item.weightComplement"
											class="d-flex flex-row ga-1 align-center"
										>គ្រឿងខ្វះ៖
											<v-chip
												color="indigo"
												size="x-small"
												class="font-weight-bold"

											>+{{ item.weightComplement }}
											</v-chip>
										</div>
										<div v-if="sumArray(item.stones, 'weight')> 0 ">
											ត្បូងបន្ថែម៖ + {{
												formatNum(sumArray(stones.filter((item: any) => !item.isRemaining), 'weight'), 'standard', 1)
											}}
										</div>
										<v-sheet
											v-if="item.jewellerIds && item.jewellerIds.length > 0"
											width="250"
											class="text-body-2 d-flex flex-row flex-wrap ga-1"
										>
											<LogicStaff
												v-for="(jw) in item.jewellerIds "
												:id="jw"
												#default="{fullName,avatarUrl}"
											>
												<v-chip
													v-if="fullName"
													:text="fullName"
													class="text-caption"
													label
													color="primary"
													variant="outlined"
													:append-avatar="useImageUrl(avatarUrl, 80, 80)"
												>
												</v-chip>
											</LogicStaff>
										</v-sheet>
									</div>
								</template>
								<template #item.imgScale="{item}">
									<v-sheet
										width="200"
										class="d-flex flex-row flex-wrap ga-1 pa-1"
									>
										<template v-if="item.photoUrls">
											<UtilImgWithHover
												v-for="(src, index) in item.photoUrls.split(';').filter(src=> src)"
												:key="index"
												:src
												:width="90"
												:height="70"
												init-size="180"
												location="bottom center"
											/>
										</template>
									</v-sheet>
								</template>
								<template #header.weightAccept="{column}">
									<div class="d-flex flex-row justify-end">
										<v-chip
											label
											variant="elevated"
											color="success"
											append-icon="mdi-arrow-left-bottom"
											:text="$t('weight') + $t('accept')"
										></v-chip>
									</div>
								</template>
								<template #item.weightAccept="{item, value}">
									<div
										class="d-flex flex-column align-end"
									>
										<template
											v-if="item.weightUpdate"

										>
											<v-chip
												color="success"
												class="font-weight-bold"
											>{{ item.weightUpdate }}
											</v-chip>
											<v-chip
												label
												size="small"
												variant="text"
												:color="value < 0 ? 'success' : value > 0 ?'accent': ''"
												:append-icon="value < 0 ? 'mdi-arrow-up-thick' : value > 0 ?'mdi-arrow-down-thick': ''"
											>{{ formattedWeight(value, true) }}
											</v-chip>
										</template>
										<template v-if="item.isBroken">
											<v-chip
												color="error"
												class="font-weight-bold"
												v-if="item.isBroken"
											>{{ item.weightUpdate }}
											</v-chip>
											<div class="text-error">{{ $t('broken') }}</div>
										</template>
									</div>
								</template>
								<template #expanded-row="{columns, item}">
									<tr
										v-for="(st, i) in item.stones"
										:key="i"
									>
										<td
											:colspan="columns.length"
											class="text-body-2"
										>
											<div
												class="d-flex flex-row justify-end ga-2 align-center pa-1"
												:class="st.isRemaining ? 'bg-indigo-lighten-5':''"
											>
												<v-sheet
													min-width="135"
													class="text-end bg-transparent text-caption"
												>{{ useDateFormat(st?.updatedAt, 'DD/MM/YY hh:mm A').value }}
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
												<v-sheet
													width="120"
													class="bg-transparent text-caption"
												>
													<div v-if="st.note">{{ st?.note }}</div>
												</v-sheet>
												<v-spacer/>
												<v-sheet
													class="bg-transparent"
												>{{ i + 1 }}.
												</v-sheet>
												<LogicStoneByShapeName
													:shape-name="st.shapeName"
													#default="{shape}"
												>
													<v-sheet
														border
														class="d-flex flex-row align-center pa-1 ga-1 rounded"
													>
														<v-avatar
															v-tooltip:top="shape.shapeName.toUpperCase()"
															:image="useImageUrl(shape.avatarUrl, 80, 80)"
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
													</v-sheet>
												</LogicStoneByShapeName>
												ស្តុកដាំ៖
												<v-sheet
													min-width="50"
													class="text-caption text-end bg-transparent"
												>
													<b
														:class="{'text-purple':st.stoneStatus=== 'customer'}"
													>{{ $t(st?.stoneStatus) }}</b>
												</v-sheet>
												<span class="px-3">|</span>
												<div>ចំនួន៖</div>
												<v-sheet
													width="60"
													class="text-end bg-transparent"
												><span class="text-primary">{{ st?.quantity }}p</span></v-sheet>
												<div>=</div>
												<v-sheet
													class="bg-transparent"
													min-width="50"
												> {{ formatNum(st.weightCt, 'standard', 2) }} ct
												</v-sheet>
												<div>≈</div>
												<v-sheet
													class="bg-transparent text-end  text-accent"
													width="50"
												> {{ formatNum(st.weight, 'standard', 1) }} L
												</v-sheet>
												<!--												-->

											</div>
										</td>
									</tr>
									<tr
									>
										<td
											:colspan="6"
											class="text-body-2 font-weight-bold"
										>
											<div
												class="d-flex flex-row justify-end ga-2 align-center pa-1"
											>
												<span class="px-3">សរុប៖</span>
												<div>ចំនួន៖</div>
												<v-sheet
													width="60"
													class="text-end bg-transparent"
												><b class="text-primary">{{ sumKeys(item.stones, ['quantity'])
													}}p</b></v-sheet>
												<div>=</div>
												<v-sheet
													class="bg-transparent"
													min-width="50"
												> {{ formatNum(sumKeys(item.stones, ['weightCt']), 'standard', 2) }}
													ct
												</v-sheet>
												<div>≈</div>
												<v-sheet
													class="bg-transparent text-end font-weight-bold text-accent"
													width="50"
												> {{ formatNum(sumKeys(item.stones, ['weight']), 'standard', 1) }} L
												</v-sheet>
												<!--												-->

											</div>
										</td>
									</tr>
								</template>

							</v-data-table-virtual>
							<!--							<div-->
							<!--								class="d-flex flex-row align-start ga-1 justify-space-between"-->
							<!--								v-if="obj.isRecyclable"-->
							<!--							>-->
							<!--								<div class="w-50">-->
							<!--									<div class="text-center my-2">បន្ថែម</div>-->
							<!--									<table class="w-100">-->
							<!--										<thead>-->
							<!--										<tr>-->
							<!--											<th width="140">{{ $t('material') }} / ប្រភព</th>-->
							<!--											<th width="180">{{ $t('note') }}</th>-->
							<!--											<th>{{ $t('weight') }}</th>-->
							<!--											<th width="100">{{ $t('date') }}</th>-->
							<!--										</tr>-->
							<!--										</thead>-->
							<!--										<tbody>-->
							<!--										<template v-if="Array.from(materials).filter(m=>!m.isRemaining).length >0">-->
							<!--											<tr-->
							<!--												v-for="mt in Array.from(materials).filter(m=>!m.isRemaining)"-->
							<!--											>-->
							<!--												<td>-->
							<!--													<div class="d-flex flex-column">-->
							<!--														<div class="d-flex flex-row ga-1">-->
							<!--															<LogicMaterialCategory-->
							<!--																:id="mt.categoryId"-->
							<!--																#="{material}"-->
							<!--															>-->
							<!--																<span class="text-caption">{{ material.title }}</span>-->
							<!--															</LogicMaterialCategory>-->
							<!--															<v-chip-->
							<!--																size="x-small"-->
							<!--																class="font-weight-bold"-->
							<!--																v-if="mt.isRemainingAudit"-->
							<!--															>-->
							<!--																<span>{{ $t('debris') }}</span>-->
							<!--																<v-icon icon="mdi-recycle"/>-->
							<!--															</v-chip>-->
							<!--														</div>-->
							<!--														<div class="d-flex flex-row ga-1">-->
							<!--														<span-->
							<!--															class="text-caption text-orange-accent-4-->
							<!--"-->
							<!--														>{{-->
							<!--																mt?.updatedByProfile?.fullName-->
							<!--															}}</span>-->
							<!--															<div class="text-caption font-weight-bold">-->
							<!--																({{ mt?.materialCode }}-{{ mt?.netLevel }}%)-->
							<!--															</div>-->
							<!--														</div>-->
							<!--													</div>-->
							<!--												</td>-->
							<!--												<td-->
							<!--												>-->
							<!--													{{ mt?.note }}-->
							<!--												</td>-->
							<!--												<td-->
							<!--													align="center"-->
							<!--												>-->
							<!--													{{ formatNumber(mt.weight, 'standard') }}-->
							<!--												</td>-->
							<!--												<td-->
							<!--													align="center"-->
							<!--													class="px-1"-->

							<!--												>-->
							<!--													{{ useDateFormat(mt?.updatedAt, 'DD/MM/YY hh:mm a').value }}-->
							<!--												</td>-->

							<!--											</tr>-->
							<!--										</template>-->
							<!--										<template v-else>-->
							<!--											<tr>-->
							<!--												<td-->
							<!--													height="47"-->
							<!--													colspan="4"-->
							<!--													align="center"-->
							<!--												>-->
							<!--													មិនមានបន្ថែមវត្ថុធាតុ-->
							<!--												</td>-->
							<!--											</tr>-->
							<!--										</template>-->
							<!--										</tbody>-->
							<!--									</table>-->
							<!--								</div>-->
							<!--								<div class="w-50">-->
							<!--									<div class="text-center my-2">ទទួល</div>-->
							<!--									<table class="w-100">-->
							<!--										<thead>-->
							<!--										<tr>-->
							<!--											<th width="140">{{ $t('material') }}</th>-->
							<!--											<th width="180">{{ $t('note') }}</th>-->
							<!--											<th>{{ $t('weight') }}</th>-->
							<!--											<th width="100">{{ $t('date') }}</th>-->
							<!--										</tr>-->
							<!--										</thead>-->
							<!--										<tbody>-->
							<!--										<template v-if="Array.from(materials).filter(m=>m.isRemaining).length >0">-->
							<!--											<tr v-for="mt in Array.from(materials).filter(m=>m.isRemaining)">-->
							<!--												<td-->
							<!--													height="25"-->
							<!--												>-->
							<!--													<div class="d-flex flex-column">-->
							<!--														<div class="d-flex flex-row ga-1">-->
							<!--															<LogicMaterialCategory-->
							<!--																:id="mt.categoryId"-->
							<!--																#="{material}"-->
							<!--															>-->
							<!--																<span class="text-caption">{{ material.title }}</span>-->
							<!--															</LogicMaterialCategory>-->
							<!--															<v-chip-->
							<!--																size="x-small"-->
							<!--																class="font-weight-bold"-->
							<!--																v-if="mt.isRemainingAudit"-->
							<!--															>-->
							<!--																<span>{{ $t('debris') }}</span>-->
							<!--																<v-icon icon="mdi-recycle"/>-->
							<!--															</v-chip>-->
							<!--														</div>-->
							<!--														<div class="text-caption font-weight-bold">-->
							<!--															{{ mt?.materialCode }} - -->
							<!--															{{ mt?.netLevel }}%-->
							<!--														</div>-->
							<!--													</div>-->
							<!--												</td>-->
							<!--												<td-->
							<!--												>-->
							<!--													{{ mt?.note }}-->
							<!--												</td>-->
							<!--												<td-->
							<!--													align="center"-->
							<!--													class="px-2"-->
							<!--												>-->
							<!--													{{ formatNum(mt.weight) }}-->
							<!--												</td>-->
							<!--												<td-->
							<!--													align="center"-->
							<!--												>-->
							<!--													{{ useDateFormat(mt?.updatedAt, 'DD/MM/YY hh:mm a').value }}-->
							<!--												</td>-->

							<!--											</tr>-->
							<!--										</template>-->
							<!--										<template v-else>-->
							<!--											<tr>-->
							<!--												<td-->
							<!--													height="47"-->
							<!--													colspan="4"-->
							<!--													align="center"-->
							<!--												>-->
							<!--													មិនមានគ្រឿងទទួលត្រលប់-->
							<!--												</td>-->
							<!--											</tr>-->
							<!--										</template>-->
							<!--										</tbody>-->
							<!--									</table>-->
							<!--								</div>-->
							<!--							</div>-->
							<div
							>
								<h4 class="pt-1">សរុប៖</h4>
								<div>
									<table class="w-100 rounded">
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
										<tr>
											<td
												height="25"
												align="center"
												class="text-body-2"
											>{{ formatNum(detail?.weightInit) }}
											</td>
											<td
												align="center"
												class="text-body-2"
											>{{
													formatNum(Number(detail?.weightAddedMaterial + detail?.weightAddedStone), 'standard', 0, true)
												}}
											</td>
											<td
												align="center"
												class="text-body-2"
											>
												{{ formatNum(detail?.weightSpare) }}
											</td>
											<td
												align="center"
												class="text-body-2"
											>
												{{
													formatNum(detail?.weightUpdate)
												}}
											</td>
											<td
												align="center"
												class="text-body-2 text-decoration-underline font-weight-bold text-primary"
											>
												{{
													formatNum(detail?.weightRemainingStone + detail?.weightRemainingMaterial)
												}}
											</td>
											<td
												align="center"
												class="text-body-2"
											>
												<b class="text-error">{{
														formattedWeight(detail?.weightLoss, true)
													}}</b>
											</td>
										</tr>
										</tbody>
									</table>
								</div>
							</div>
						</v-sheet>
						<!--<editor-fold desc="cart">-->
						<v-sheet
							border
							rounded
						>
							<div class="pa-2 text-center text-body-2 font-weight-bold">តារាងគ្រឿងជាងបន្ទាប់</div>
							<v-divider/>
							<v-list
								width="700"
								class="ma-0 pa-0"
								:height="$vuetify.display.height - 150"
							>
								<div
									class="text-center fill-height d-flex flex-column justify-center bg-white "
									v-if="cartItems.length == 0 "
								>
									<UtilEmptyList
										image="/into.png"
										:text="$t('emptyList') + '!'"
									/>
								</div>
								<template v-if="cartItems.length > 0">
									<v-list-item
										class="px-1 py-0 border-b"
										v-for="(item, index) in <any[]>cartItems"
										:key="item.jewelryId"
									>
										<div
											class="bg-white ga-2 d-flex flex-row justify-space-between align-center pl-2"
										>
											<v-sheet width="20"><b>{{ index + 1 }}.</b></v-sheet>
											<div>
												<UtilJewelryInformation
													elevation="0"
													show-category
													:width="340"
													:hide-weight="true"
													:item
												/>
											</div>
											<v-spacer/>
											<UtilImage
												v-if="item.photoUrl"
												:width="100"
												:height="80"
												:cover="false"
												:src="item.photoUrl"
												:dialog="true"
											/>
											<v-sheet
												width="150"
												class="d-flex flex-column text-caption"
											>
												<div class="d-flex flex-row align-center justify-space-between">
													<pre>{{ $t('weightInit') }}:</pre>
													<b>{{ formatNum(item.weightJeweller) }}</b>
												</div>
												<div class="d-flex flex-row align-center justify-space-between">
													<pre>{{ $t('weightSpare') }}:</pre>
													<b class="text-error">{{ formatNum(item.weightSpare) }}</b>
												</div>
												<div class="d-flex flex-row align-center justify-space-between">
													<pre>{{ $t('weight') }}:</pre>
													<v-chip
														variant="flat"
														size="small"
													>{{ formatNum(item.weightJeweller) }}
													</v-chip>
												</div>
											</v-sheet>
											<div>
												<v-btn
													disabled
													@click="remove(index)"
													variant="text"
													icon="mdi-close-octagon"
												/>
											</div>
										</div>
									</v-list-item>
								</template>
							</v-list>
							<v-divider class="mx-2"/>
							<div class="pa-2 d-flex flex-row justify-space-between align-center text-body-2">
								<h4>{{ $t('total') }}:</h4>
								<v-sheet
									width="35"
									class="bg-transparent"
								>
									<v-chip
										size="small"
										class="font-weight-bold"
									>{{ cartItems.length }}
									</v-chip>
								</v-sheet>

								<div>{{ $t('weightInit') }}:</div>
								<v-sheet
									class="font-weight-bold bg-transparent ml-1"
									width="50"
								>{{ sumKeys(cartItems, ['weightInit']) }}
								</v-sheet>
								<div>{{ $t('weightSpare') }}:</div>
								<v-sheet
									width="40"
									class="text-error font-weight-bold bg-transparent ml-1"
								>{{ sumKeys(cartItems, ['weightSpare']) }}
								</v-sheet>
								<div>{{ $t('weightJeweller') }}:</div>
								<v-chip
									size="small"
									variant="flat"
								>{{ sumKeys(cartItems, ['weightJeweller']) }}
								</v-chip>
								<v-spacer/>
								<v-menu location="top">
									<template #activator="{props}">
										<v-btn
											:disabled="!validate"
											width="200"
											variant="elevated"
											append-icon="mdi-send-circle"
											v-bind="props"
										>{{ $t('give') }}
										</v-btn>
									</template>
									<template #default>
										<v-list
											class="pa-0"
											density="default"
										>
											<template
												v-for="type in categories"
											>
												<v-hover #default="{props, isHovering}">
													<v-list-item
														class="text-body-2 border-b"
														v-bind="props"
														:class="isHovering? 'py-2':''"
														:value="type.id"
														@click="nextEntry(type.id)"
													>
														<template #prepend>
															<div class="d-flex flex-column align-start">
																<div
																	:class="isHovering ? 'font-weight-bold':''"
																>{{ type.title }}
																</div>
																<v-chip
																	color="accent"
																	v-if="type.isRecyclable"
																	size="small"
																	append-icon="$debris"
																	text="បញ្ជីកម្ទេច"
																/>
															</div>
														</template>
														<template #append>
															<v-icon
																:color="type.color"
															>{{ type.icon }}
															</v-icon>
														</template>
													</v-list-item>
												</v-hover>
											</template>
										</v-list>
									</template>
								</v-menu>
							</div>
						</v-sheet>

						<!--</editor-fold>-->
					</div>
				</div>
			</LogicEntryCategory>
		</v-card>
		<v-dialog
			v-model="dialog"
			persistent
			width="auto"
		>
			<EntryCloneAccept
				v-if="dialogType == 'accept'"
				:item="selectedItem"
				:category-id="entry.categoryId"
				@close="dialog=false"
				@returned="(e: any)=> {
					if(e){
						if(!e.isBroken){
							add({...objJW(e)})
						}
						fetchData()
					}
					dialog =false
				}"
			/>
			<EntryCartCreate
				v-if="dialogType=='submit'"
				:details="cartItems"
				:entry-category-id="selectedEntryCategoryId"
				:init="sumKeys(cartItems, ['weightInit'])"
				:spare="sumKeys( cartItems, ['weightSpare'])"
				:jeweller="sumKeys(cartItems, ['weightJeweller'])"
				@close="dialog=false"
				@updated="onCloseDialog"
			/>
		</v-dialog>
	</EntryCart>
</template>

<style scoped>
table, th, tr {
	border: 1px solid grey;
	border-collapse: collapse;
	@media print {
		font-size: 10px;

	}
}

td {
	padding-top: 8px;
	padding-bottom: 8px;
}

</style>