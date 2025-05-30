<script
	setup
	lang="ts"
>
import {useDate} from "vuetify";
import {useDateFormat} from "@vueuse/core";
import {CastTableCastedInfoByDay} from "#components";

const accessKey = useMenu().checkKey('cast:check_daily')
const {back} = useRouter()
definePageMeta({
	keepalive: false,
	key: 'cast_monthly',
	
})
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
const summaryMonthly = ref()
const eventsComputed = computed(() => {
	let events: any[] = [];
	if (status.value === 'success') {
		summaryMonthly.value = data.value.summary
		data.value.records.forEach((item: any) => {
			events.push({
				weight: {
					actual: item.weightActual,
					result: item.weightResult,
					// clean: item.weightClean,
					// shake: item.weightShake,
					root: item.weightRoot,
					jw: item.weightJewelry,
					cut: item.weightJewelryCut,
					// remnant: item.weightRemnant,
					// weightResultLoss: item.weightResultLoss,
					// weightShakeLoss: item.weightShakeLoss,
					debris: item.castWeightDebris,
					loss: item.castWeightTotalLoss,
					// entryWeightLoss: item.entryWeightLoss,
				},
				weightNet: {
					actual: item.netWeightActual,
					result: item.netWeightResult,
					// clean: item.weightClean,
					// shake: item.weightShake,
					root: item.netWeightRoot,
					jw: item.netWeightJewelry,
					cut: item.netWeightJewelryCut,
					// remnant: item.weightRemnant,
					// weightResultLoss: item.weightResultLoss,
					// weightShakeLoss: item.weightShakeLoss,
					debris: item.netCastWeightDebris,
					loss: item.netCastWeightTotalLoss,
				},
				summary: {
					castedCount: item.totalEntryCount,
					jewelryCastedCount: item.totalJewelryCount,
					brokenCount: item.totalJewelryBroken,
					finishedCount: item.totalJewelryFinished,
				},
				start: new Date(item.castDate),
				end: new Date(item.castDate),
			});
		})
	}
	return events
})

const dialog = ref(false)
const componentType = shallowRef();
const propAndProp = shallowRef({
	event: {},
	prop: {}
})

const switchView = ref<'summary' | 'weight' | 'weightNet'>('summary');
const kgUnit = ref(false)

const detail = (item: any) => {
	componentType.value = CastTableCastedInfoByDay;
	propAndProp.value = {
		prop: {item},
		event: {
			close: () => {
				dialog.value = false
			}
		}
	}
	dialog.value = true
}

const textClass = (value: string) => {
	if (value == 'root') {
		return 'text-purple'
	}
	if (value == 'jw') {
		return 'text-indigo'
	}
	if (value == 'cut') {
		return 'text-indigo font-weight-light'
	}
	if (value == 'loss') {
		return 'text-red'
	}
	if (value == 'debris') {
		return 'text-orange-darken-1'
	}
	return ''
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
onMounted(() => {
	useEntryCategory().list()
	if (!accessKey) {
		navigateTo('/')
	}
})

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
	<v-sheet
		:height="$vuetify.display.height - 150"
		class="d-flex flex-column justify-center ga-2 align-center"
		v-if="status === 'pending'"
	>
		<UtilLoading/>
	</v-sheet>
	<v-sheet
		:height="$vuetify.display.height - 150"
		class="overflow-y-auto pa-1"
		v-if="status === 'success'"
	>
		<div>{{ eventsComputed }}</div>
		<v-calendar
			hide-header
			v-model="today"
			view-mode="month"
			:events="eventsComputed"
		>
			<!--			<template #day-event="{ event}">-->
			<!--				<div>{{ event }}</div>-->
			<!--				<div>{{ event }}</div>-->
			<!--				<div>Hello</div>-->
			<!--				<div-->
			<!--					class="pa-2 d-flex flex-row justify-space-between flex-row-reverse ga-2 align-center"-->
			<!--					:class="day.isToday ? 'bg-orange-lighten-5' : ''"-->
			<!--				>-->
			<!--					<v-card-->
			<!--						class="pa-2 rounded"-->
			<!--						@click="detail(event)"-->
			<!--					>-->
			<!--						<CastActionProgressByDay-->
			<!--							:value="event.summary.finishedCount"-->
			<!--							:main="event.summary.jewelryCastedCount"-->
			<!--						/>-->
			<!--					</v-card>-->
			<!--					<div class="d-flex flex-column ga-1">-->
			<!--						<div-->
			<!--							class="text-body-2"-->
			<!--							v-for="e in Object.keys(event[switchView])"-->
			<!--						>-->
			<!--							{{ $t(e) }}: <b :class="textClass(e)">{{ showWeight(event[switchView][e]) }}</b>-->
			<!--						</div>-->
			<!--					</div>-->
			<!--				</div>-->
			<!--			</template>-->
		</v-calendar>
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
	</v-sheet>
	<v-dialog
		persistent
		v-model="dialog"
		fullscreen
	>
		<component
			:is="componentType"
			v-on="propAndProp.event"
			v-bind="propAndProp.prop"
		/>
	</v-dialog>
</template>

<style scoped>

</style>