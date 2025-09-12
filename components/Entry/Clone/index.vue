<script
	setup
	lang="ts"
>
const props = defineProps<{
	entry: any
}>()
const emit = defineEmits<{
	(e: 'close'): void
}>();

const entryId = computed(() => props.entry.id);

const loading = ref(false);

const detail = ref<any>();
const stones = ref<any[]>([]);
const materials = ref<any[]>([]);
const items = ref<any[]>([]);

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
}
onMounted(() => {
	fetchData()
})

</script>

<template>
	<v-card>
		<v-toolbar density="compact">
			<template #prepend>
				<v-btn
					@click="emit('close')"
					text="close"
					rounded
					variant="tonal"
					prepend-icon="mdi-close-circle"
					class="font-weight-bold"
				></v-btn>
			</template>
		</v-toolbar>
		<EntryCart #="{cartItems, add, remove, reset, validate, isManufacturing}">
			<div>
				<UtilLoading v-if="loading"/>
				<div
					v-else
					class="d-flex flex-row justify-space-between pa-1"
				>
					<v-sheet
						class="text-body-2 flex-fill pa-2"
					>
						<!--<editor-fold desc="Header">-->
						<!--						<div class="d-flex flex-row justify-space-between">-->
						<!--							<div class="d-flex flex-column align-content-start ga-1">-->
						<!--								<div>-->
						<!--									<span>Nº៖</span>-->
						<!--									<b>{{ detail?.entryNumber }}</b>-->
						<!--									<b v-if="detail?.status != 'in_progress'"> ({{ $t(detail?.status) }})</b>-->
						<!--								</div>-->
						<!--								<div>{{ useDateFormat(detail?.createdAt, 'DD/MM/YYYY hh:mm a').value }}</div>-->
						<!--								<div>-->
						<!--									<span>បង្កើតដោយ៖</span> <b>{{ detail?.createdByProfile?.fullName }}</b>-->
						<!--								</div>-->
						<!--								<div class="d-flex flex-row align-center ga-2">-->
						<!--									<span v-if="detail?.castRemark ||detail?.castEntryNumber">ពុម្ភ៖ {{-->
						<!--											detail?.castEntryNumber-->
						<!--										}}</span>-->
						<!--									<div-->
						<!--										class="bg-primary rounded-xl px-3"-->
						<!--										v-if="detail?.castRemark "-->
						<!--									>{{ detail?.castRemark }}-->
						<!--									</div>-->
						<!--								</div>-->
						<!--								<div v-if="detail?.castDate">ថ្ងៃចាក់៖ <b>{{-->
						<!--										useDateFormat(detail?.castDate, 'DD/MM/YY')-->
						<!--									}}</b></div>-->

						<!--							</div>-->
						<!--							<v-sheet-->
						<!--								class="d-flex flex-column justify-start align-end ga-1"-->
						<!--							>-->
						<!--								<div class="flex-row w-100 d-flex justify-space-between">-->
						<!--									<div>កញ្ចប់៖</div>-->
						<!--									<div>{{ formatNum(detail?.weightInit) }}</div>-->
						<!--								</div>-->
						<!--								<div class="flex-row w-100 d-flex justify-space-between">-->
						<!--									<div>នៅជាង៖</div>-->
						<!--									<div class="font-weight-bold">{{ formatNum(detail?.weightJeweller) }}</div>-->
						<!--								</div>-->
						<!--								<div class="flex-row w-100 d-flex justify-space-between">-->
						<!--									<div>នៅសល់៖</div>-->
						<!--									<div class="font-weight-bold">{{ formatNum(detail?.weightSpare) }}</div>-->
						<!--								</div>-->
						<!--							</v-sheet>-->
						<!--						</div>-->
						<!--						<LogicEntryCategory-->
						<!--							:id="detail?.categoryId"-->
						<!--							#="{title,color}"-->
						<!--						>-->
						<!--							<h3-->
						<!--								class="text-capitalize text-center my-2"-->
						<!--								:class="`text-${color}`"-->
						<!--							>-->
						<!--								{{ title }}-->
						<!--							</h3>-->
						<!--						</LogicEntryCategory>-->
						<v-table
							density="compact"
							class="border"
							:height="$vuetify.display.height - 229"
							fixed-header
						>
							<thead>
							<tr>
								<th>Nº</th>
								<th>រូបភាព (x{{ items.length }})</th>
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
								v-for="(item, index) in (<any[]>items || [])"
							>
								<tr
									class="cursor-pointer align-center"
								>
									<td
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
												ត្បូងបន្ថែម៖ +
												<!--												{{-->
												<!--													formatNum(sumArray(item.stones.filter((item: any) => !item.isRemaining), 'weight'), 'standard', 1)-->
												<!--												}}-->
											</div>
											<div
												v-if="item.jewellerIds && item.jewellerIds.length > 0"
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
										</div>
										<div class="d-flex flex-row">
											<template v-if="item.photoUrls">
												<UtilImgWithHover
													v-for="(src, index) in item.photoUrls.split(';')"
													:key="index"
													:src
												/>
											</template>
										</div>
									</td>
									<td
										width="90"
										align="center"
									>
										<HelpJsonObj :obj="item"/>

									</td>
								</tr>
								<!--<editor-fold desc="Stone Detail">-->
								<!--								<template v-if="stones.length >0">-->
								<!--									<tr-->
								<!--										v-for="(st, i) in stonesByJewelryId(item.jewelryId)"-->
								<!--										:key="i"-->
								<!--									>-->
								<!--										<td-->
								<!--											:colspan="5"-->
								<!--											class="text-caption align-center pa-0"-->
								<!--										>-->
								<!--											<div-->
								<!--												class="d-flex flex-row ga-2 align-center pa-1"-->
								<!--												:class="st.isRemaining ? 'bg-indigo-lighten-5':''"-->
								<!--											>-->
								<!--												<v-sheet-->
								<!--													width="12"-->
								<!--													class="bg-transparent"-->
								<!--												>{{ i + 1 }}.-->
								<!--												</v-sheet>-->
								<!--												<LogicStoneByShapeName-->
								<!--													:shape-name="st.shapeName"-->
								<!--													#default="{-->
								<!--														shape-->
								<!--													}"-->
								<!--												>-->
								<!--													<UtilImage-->
								<!--														v-if="shape.avatarUrl"-->
								<!--														:border="false"-->
								<!--														:width="20"-->
								<!--														:height="20"-->
								<!--														:src="shape.avatarUrl"-->
								<!--													/>-->

								<!--													<LogicStoneByStoneTypeId-->
								<!--														:id="st.stoneTypeId"-->
								<!--														#default="{stone}"-->
								<!--													>-->
								<!--														<v-sheet-->
								<!--															v-if="stone.name "-->
								<!--															min-width="55"-->
								<!--															class="bg-transparent"-->
								<!--														>{{ stone.name }}-->
								<!--														</v-sheet>-->
								<!--													</LogicStoneByStoneTypeId>-->
								<!--													<v-sheet-->
								<!--														min-width="90"-->
								<!--														class="bg-transparent"-->
								<!--													>-->
								<!--														<b>{{ st.length }}</b>mm-->
								<!--														<span-->
								<!--															v-if="!shape.isWidthEqual"-->
								<!--														>-->
								<!--															x {{ st.width }}-->
								<!--														</span>-->
								<!--													</v-sheet>-->
								<!--												</LogicStoneByShapeName>-->
								<!--												<v-spacer/>-->
								<!--												<v-icon-->
								<!--													size="small"-->
								<!--													icon="mdi-weight-gram"-->
								<!--												/>-->
								<!--												<v-sheet-->
								<!--													class="bg-transparent"-->
								<!--													width="50"-->
								<!--												>: {{ formatNum(st.weight, 'standard', 1) }} ct-->
								<!--												</v-sheet>-->
								<!--												&lt;!&ndash;												&ndash;&gt;-->
								<!--												<v-sheet-->
								<!--													width="35"-->
								<!--													class="text-end bg-transparent"-->
								<!--												>x <b>{{ st.quantity }}</b></v-sheet>-->
								<!--												<v-spacer/>-->
								<!--												<v-sheet-->
								<!--													min-width="135"-->
								<!--													class="text-end bg-transparent text-caption"-->
								<!--												>{{ useDateFormat(st.updatedAt, 'DD/MM/YY hh:mm A').value }}-->
								<!--												</v-sheet>-->
								<!--												<v-sheet-->
								<!--													width="60"-->
								<!--													class="bg-transparent"-->
								<!--												>-->
								<!--													<v-chip-->
								<!--														v-if="st.isRemaining"-->
								<!--														variant="text"-->
								<!--														size="small"-->
								<!--														:text="$t('return')"-->

								<!--													/>-->
								<!--													<v-chip-->
								<!--														color="indigo"-->
								<!--														append-icon="mdi-arrow-top-right-thick"-->
								<!--														v-else-->
								<!--														variant="text"-->
								<!--														size="small"-->
								<!--														:text="$t('give')"-->
								<!--													/>-->
								<!--												</v-sheet>-->
								<!--												<v-spacer/>-->
								<!--												<v-sheet-->
								<!--													width="120"-->
								<!--													class="bg-transparent text-caption"-->
								<!--												>-->
								<!--													<div v-if="st.note">{{ st.note }}</div>-->
								<!--												</v-sheet>-->
								<!--												<v-sheet-->
								<!--													width="50"-->
								<!--													class="text-caption text-end bg-transparent"-->
								<!--												>-->

								<!--													<b :class="{'text-purple':st.stoneStatus=== 'customer'}">{{-->
								<!--															$t(st.stoneStatus)-->
								<!--														}}</b>-->
								<!--												</v-sheet>-->
								<!--											</div>-->
								<!--										</td>-->
								<!--									</tr>-->
								<!--								</template>-->
								<!--</editor-fold>-->
							</template>
							</tbody>
						</v-table>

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
							<v-btn
								:disabled="!validate"
								width="200"
								variant="elevated"
								append-icon="mdi-send-circle"
							>{{ $t('give') }}
							</v-btn>
						</div>
					</v-sheet>

					<!--</editor-fold>-->
				</div>
			</div>
		</EntryCart>
	</v-card>
</template>

<style scoped>

</style>