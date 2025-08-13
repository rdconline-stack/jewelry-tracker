<script
	setup
	lang="ts"
>
import {useDate} from "vuetify";
import {useDateFormat} from "@vueuse/core";
import {
	CastActionPrintJewelryCastedDaily,
	CastSummaryInputDebrisByDay,
	CastTableCastedInfoByDay,
	EntryByCastDate
} from "#components";

const {back} = useRouter()
const today = ref([new Date()])

const {startOfMonth, endOfMonth} = useDate();
const startDate = ref<any>(startOfMonth(new Date()))
const endOfDate = ref<any>(endOfMonth(new Date()))

const filter = ref<any>({
	start_date: useDateFormat(startDate.value, 'YYYY-MM-DD').value,
	end_date: useDateFormat(endOfDate.value, 'YYYY-MM-DD').value,
})

const updateFilter = (monthIndex: number, year: number) => {
	today.value[0] = new Date(year, monthIndex, 1)
	filter.value.start_date = useDateFormat(<any>startOfMonth(new Date(year, monthIndex, 1)), 'YYYY-MM-DD').value
	filter.value.end_date = useDateFormat(<any>endOfMonth(new Date(year, monthIndex, 1)), 'YYYY-MM-DD').value
	refresh()
}
const {
	data,
	status,
	refresh
} = useLazyAsyncData('casted_monthly', async () => await useCast().listCastedMonthly(filter.value));
const summaryMonthly = ref();
const isFullscreen = ref(true);
const eventsComputed = computed<any>(() => {
	let recordsFiltered: any[] = data.value.records
	if (dayNotFinished.value) {
		recordsFiltered = recordsFiltered.filter((item: any) => item.totalJewelryFinished < item.totalJewelryCount)
	}
	let events: any[] = [];
	if (status.value === 'success') {
		summaryMonthly.value = data.value.summary
		recordsFiltered.forEach((item: any) => {
			events.push({
				id: item.id,
				start: new Date(item.castDate),
				end: new Date(item.castDate),
				count: {
					entryCount: item.totalCastCount,
					jewelryCount: item.totalJewelryCount,
					jewelryBroken: item.totalJewelryBroken,
					jewelryMerge: item.totalJewelryMerged,
					jewelryFinished: item.totalJewelryFinished,
					jewelryCut: item.totalJewelryCut,
					jewelryComplement: item.totalJewelryComplementCount
				},
				cast: {
					wax: item.weightWax,
					actual: item.weightActual,
					result: item.weightResult,
					clean: item.weightClean,
					shake: item.weightShake,
					root: item.weightRoot,
					jw: item.weightJewelry,
					cut: item.weightJewelryCut,
					cutComplement: item.castJewelryComplementWeight,
					remnant: item.weightRemnant,
					resultLoss: item.weightResultLoss,
					shakeLoss: item.weightShakeLoss,
					debris: item.castWeightDebris,
					loss: item.castWeightTotalLoss,
				},
				entry: {
					addedStone: item.entryWeightAddedStone,
					addedMaterial: item.entryWeightAddedMaterial,
					remainingMaterial: item.entryWeightRemainingMaterial,
					remainingStone: item.entryWeightRemainingStone,
					remainingMaterialAudit: item.entryWeightRemainingMaterialAudit,
					loss: item.entryWeightLoss,
					complement: item.entryWeightComplement,
					spare: item.entryWeightSpare,
				},
				statement: {
					addedStone: item.statementWeightAddedStone,
					addedMaterial: item.statementWeightAddedMaterial,
					remainingMaterial: item.statementWeightRemainingMaterial,
					remainingStone: item.statementWeightRemainingStone,
					remainingMaterialAudit: item.statementWeightRemainingMaterialAudit,
					loss: item.statementWeightLoss,
					complement: item.statementWeightComplement,
					spare: item.statementWeightSpare,
				},
				final: item.jewelryWeightFinal,
				burned: {
					weightDebris: item.castWeightDebrisAfterBurned,
					materialCode: item.materialCodeAfterBurned,
					netLevel: item.netAfterBurned,
					note: item.note,
					photoUrls: item.photoUrls,
				},
				isReportClosed: item.isReportClosed,
				record: {...item}
			});
		})
	}
	return events
})

const dialog = ref(false)
const componentType = shallowRef();
const propAndEvent = shallowRef({
	event: {},
	prop: {}
})

const dayNotFinished = ref(false);

const switchView = ref<'summary' | 'weight' | 'weightNet'>('summary');
const kgUnit = ref(false)

const detail = (item: any) => {
	isFullscreen.value = true
	componentType.value = CastTableCastedInfoByDay;
	propAndEvent.value = {
		prop: {item},
		event: {
			close: () => {
				dialog.value = false
			}
		}
	}
	dialog.value = true
}

const onAddedDebris = (event: any) => {
	isFullscreen.value = false
	componentType.value = CastSummaryInputDebrisByDay
	propAndEvent.value = {
		prop: {event},
		event: {
			close: () => {
				dialog.value = false
			},
			submit: (event: any) => {
				if (event) {
					refresh()
				}
				dialog.value = false
			}
		}
	}
	dialog.value = true
}

const showWeight = (value: any) => {
	if (kgUnit.value) {
		return formatNum(parseFloat(value) / 26.6666 / 1000, "standard", 3) + 'kg'
	} else {
		return formatNum(value)
	}
	
}
const updateSwitchView = (event: any) => {
	if (event == 'summary') {
		kgUnit.value = false
	}
}
const selectDay = (day: any) => {
	componentType.value = CastActionPrintJewelryCastedDaily;
	propAndEvent.value = {
		event: {
			close: () => {
				dialog.value = false
			}
		},
		prop: {
			castDate: day
		}
	}
	isFullscreen.value = false
	dialog.value = true
}

const entryListCastDate = (castDate: string) => {
	componentType.value = EntryByCastDate;
	propAndEvent.value = {
		prop: {
			date: castDate
		},
		event: {
			close: () => {
				dialog.value = false
			}
		}
	}
	dialog.value = true
}
</script>

<template>
	<v-toolbar density="compact">
		<template #prepend>
			<v-btn
				@click="back"
				rounded
				color="primary"
				variant="tonal"
				prepend-icon="mdi-arrow-left-circle"
				class="font-weight-bold"
			>{{ $t('back') }}
			</v-btn>
		</template>
		<template #title>
			<h5>តារាងគ្រឿងចាក់ប្រចាំខែ</h5>
		</template>
	</v-toolbar>
	<div class="d-flex flex-row justify-space-between align-center pr-1 ga-2">
		<UtilPickableMonth @selected:month="updateFilter"/>
		<div>
			<v-checkbox
				density="comfortable"
				:label="$t('progress')"
				hide-details
				v-model="dayNotFinished"
			></v-checkbox>
		</div>
		<v-spacer/>
		<v-btn-toggle
			density="compact"
			border
			divided
			v-model="switchView"
			@update:model-value="updateSwitchView"
		>
			<v-btn
				color="primary"
				value="summary"
			>{{ $t('summary') }}
			</v-btn>
			<v-btn
				color="warning"
				value="weight"
			>{{ $t('weight') }}
			</v-btn>
			<v-btn value="weightNet">{{ $t('weightNet') }}(24k)</v-btn>
		</v-btn-toggle>
		<b>Kg</b>
		<v-checkbox
			:disabled="switchView=='summary'"
			hide-details
			density="compact"
			v-model="kgUnit"
		></v-checkbox>
	
	</div>
	<div></div>
	<v-sheet
		:height="$vuetify.display.height - 145"
		class="d-flex flex-column justify-center ga-2 align-center"
		v-if="status === 'pending'"
	>
		<UtilLoading/>
	</v-sheet>
	<v-sheet
		:height="$vuetify.display.height - 145"
		class="overflow-y-auto pa-1"
		v-else-if="status === 'success'"
	>
		<v-calendar
			hide-header
			v-model="today"
			view-mode="month"
			:events="<any[]>eventsComputed"
		>
			<template #event="{ event }">
				<CastSummaryByDay
					:event
					@selected:day="selectDay"
					@selected="detail(event)"
					@input:debris="onAddedDebris(event)"
					@cast-date:entries="entryListCastDate(String(event.start))"
				/>
			</template>
		</v-calendar>
		<!--<editor-fold desc="Summary Total Monthly">-->
		<v-sheet
			class="d-flex flex-row align-center justify-space-between ga-2 pa-1"
			min-height="120"
		>
			<div class="font-weight-bold">{{ $t('total') + $t('monthly') }}:</div>
			<v-spacer/>
			<v-sheet
				min-width="200"
				border
				rounded
				class="d-flex flex-column ga-1 pa-2 text-body-2"
			>
				<h4>{{ $t('summary') }}</h4>
				<v-divider/>
				<div class="d-flex flex-row justify-space-between align-center">
					<pre class="text-center">{{ $t('castedCount') }}: </pre>
					<v-spacer/>
					<v-sheet
						min-width="80"
						class="font-weight-bold text-end"
					>{{ summaryMonthly.totalEntryCount }}
					</v-sheet>
				</div>
				<div class="d-flex flex-row justify-space-between align-center">
					<pre class="text-center">{{ $t('jewelryCastedCount') }}: </pre>
					<v-spacer/>
					<v-sheet
						min-width="80"
						class="font-weight-bold text-end"
					>{{ formatNum(summaryMonthly.totalJewelryCount) }}
					</v-sheet>
				</div>
				<div class="d-flex flex-row justify-space-between align-center">
					<pre class="text-center">{{ $t('brokenCount') }}: </pre>
					<v-spacer/>
					<v-sheet
						min-width="80"
						class="font-weight-bold text-end text-error"
					>{{ formatNum(summaryMonthly.totalJewelryBroken) }}
					</v-sheet>
				</div>
				<div class="d-flex flex-row justify-space-between align-center">
					<pre class="text-center">{{ $t('finishedCount') }}: </pre>
					<v-spacer/>
					<v-sheet
						min-width="80"
						class="font-weight-bold text-end text-success"
					>{{ formatNum(summaryMonthly.totalJewelryFinished) }}
					</v-sheet>
				</div>
			</v-sheet>
			<v-sheet
				min-width="200"
				border
				rounded
				class="d-flex flex-column ga-1 pa-2 text-body-2"
			>
				<h4>{{ $t('weight') }}</h4>
				<v-divider/>
				<div class="d-flex flex-row justify-space-between align-center">
					<pre class="text-center">{{ $t('actual') }}: </pre>
					<v-spacer/>
					<v-sheet
						min-width="80"
						class="font-weight-bold text-end"
					>{{ showWeight(summaryMonthly.weightActual) }}
					</v-sheet>
				</div>
				<div class="d-flex flex-row justify-space-between align-center">
					<pre class="text-center">{{ $t('result') }}: </pre>
					<v-spacer/>
					<v-sheet
						min-width="80"
						class="font-weight-bold text-end"
					>{{ showWeight(summaryMonthly.weightResult) }}
					</v-sheet>
				</div>
				<div class="d-flex flex-row justify-space-between align-center">
					<pre class="text-center">{{ $t('root') }}: </pre>
					<v-spacer/>
					<v-sheet
						min-width="80"
						class="font-weight-bold text-end text-purple"
					>{{ showWeight(summaryMonthly.weightRoot) }}
					</v-sheet>
				</div>
				<div class="d-flex flex-row justify-space-between align-center">
					<pre class="text-center">{{ $t('jw') }}: </pre>
					<v-spacer/>
					<v-sheet
						min-width="80"
						class="font-weight-bold text-end text-indigo"
					>{{ showWeight(summaryMonthly.weightJewelry) }}
					</v-sheet>
				</div>
				<div class="d-flex flex-row justify-space-between align-center">
					<pre class="text-center">{{ $t('cut') }}: </pre>
					<v-spacer/>
					<v-sheet
						min-width="80"
						class=" text-end text-indigo"
					>{{ showWeight(summaryMonthly.weightJewelryCut) }}
					</v-sheet>
				</div>
				<div class="d-flex flex-row justify-space-between align-center">
					<pre class="text-center">{{ $t('debris') }}: </pre>
					<v-spacer/>
					<v-sheet
						min-width="80"
						class="font-weight-bold text-end text-warning"
					>{{ showWeight(summaryMonthly.castWeightDebris) }}
					</v-sheet>
				</div>
				<div class="d-flex flex-row justify-space-between align-center">
					<pre class="text-center">{{ $t('loss') }}: </pre>
					<v-spacer/>
					<v-sheet
						min-width="80"
						class="font-weight-bold text-end text-error"
					>{{ showWeight(summaryMonthly.castWeightTotalLoss) }}
					</v-sheet>
				</div>
			</v-sheet>
			<v-sheet
				min-width="200"
				border
				rounded
				class="d-flex flex-column ga-1 pa-2 text-body-2"
			>
				<h4>{{ $t('weightNet') }}(24k)</h4>
				<v-divider/>
				<div class="d-flex flex-row justify-space-between align-center">
					<pre class="text-center">{{ $t('actual') }}: </pre>
					<v-spacer/>
					<v-sheet
						min-width="80"
						class="font-weight-bold text-end"
					>{{ showWeight(summaryMonthly.netWeightActual) }}
					</v-sheet>
				</div>
				<div class="d-flex flex-row justify-space-between align-center">
					<pre class="text-center">{{ $t('result') }}: </pre>
					<v-spacer/>
					<v-sheet
						min-width="80"
						class="font-weight-bold text-end"
					>{{ showWeight(summaryMonthly.netWeightResult) }}
					</v-sheet>
				</div>
				<div class="d-flex flex-row justify-space-between align-center">
					<pre class="text-center">{{ $t('root') }}: </pre>
					<v-spacer/>
					<v-sheet
						min-width="80"
						class="font-weight-bold text-end text-purple"
					>{{ showWeight(summaryMonthly.netWeightRoot) }}
					</v-sheet>
				</div>
				<div class="d-flex flex-row justify-space-between align-center">
					<pre class="text-center">{{ $t('jw') }}: </pre>
					<v-spacer/>
					<v-sheet
						min-width="80"
						class="font-weight-bold text-end text-indigo"
					>{{ showWeight(summaryMonthly.netWeightJewelry) }}
					</v-sheet>
				</div>
				<div class="d-flex flex-row justify-space-between align-center">
					<pre class="text-center">{{ $t('cut') }}: </pre>
					<v-spacer/>
					<v-sheet
						min-width="80"
						class=" text-end text-indigo"
					>{{ showWeight(summaryMonthly.netWeightJewelryCut) }}
					</v-sheet>
				</div>
				<div class="d-flex flex-row justify-space-between align-center">
					<pre class="text-center">{{ $t('debris') }}: </pre>
					<v-spacer/>
					<v-sheet
						min-width="80"
						class="font-weight-bold text-end text-warning"
					>{{ showWeight(summaryMonthly.netCastWeightDebris) }}
					</v-sheet>
				</div>
				<div class="d-flex flex-row justify-space-between align-center">
					<pre class="text-center">{{ $t('loss') }}: </pre>
					<v-spacer/>
					<v-sheet
						min-width="80"
						class="font-weight-bold text-end text-error"
					>{{ showWeight(summaryMonthly.netCastWeightTotalLoss) }}
					</v-sheet>
				</div>
			</v-sheet>
		</v-sheet>
		<!--</editor-fold>-->
	</v-sheet>
	<v-dialog
		persistent
		width="auto"
		v-model="dialog"
		v-model:fullscreen="isFullscreen"
	>
		<component
			:is="componentType"
			v-on="propAndEvent.event"
			v-bind="propAndEvent.prop"
		/>
	</v-dialog>
</template>

<style scoped>

</style>