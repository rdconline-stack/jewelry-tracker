<script
	setup
	lang="ts"
>
import {EntryClearanceDetail, StatementCreateEntriesByCast, StatementCreatePickDate} from "#components";

const {back} = useRouter();


const date = ref();

const selectedDateObject = ref();
const updateDate = (event: any, castDateObj: any) => {
	selectedDateObject.value = castDateObj;
	date.value = event
}
const {data, status, refresh} = await useLazyAsyncData('cast-by-day', async () => {
	const [cast, jewelry] = await Promise.all([
		useCast().listCast({
			dateFilter: 'cast_date',
			startDate: useDateFormat(date.value, 'YYYY-MM-DD').value,
			endDate: useDateFormat(date.value, 'YYYY-MM-DD').value,
			status: 'cut',
			limit: 200
		}),
		useCast().listCastedDaily({cast_date: useDateFormat(date.value, 'YYYY-MM-DD').value})
	])
	return {cast, jewelry}
}, {
	immediate: false,
	watch: [date]
})
const casts = computed<any>(() => {
	let arrayCast: any[] = []
	if (status.value == 'success') {
		arrayCast = data.value?.cast?.records || []
	}
	if (arrayCast && arrayCast.length > 0) {
		arrayCast.forEach(cast => {
			if (cast.totalFinished == cast.totalCount && cast.complementCount == cast.totalCount) {
				arraySelectedEntries.value.push({
					id: cast.id,
					remark: cast.remark,
					entryNumber: cast.entryNumber,
					materialCode: cast.materialCode,
					netLevel: cast.netLevel,
					isComplement: true,
					entriesDetail: []
				})
			}
		})
	}
	return arrayCast
});
const jewelries = (castId?: number) => {
	if (status.value == 'success') {
		const arrayJewelries = data.value?.jewelry.records
		if (castId) {
			return arrayJewelries.filter((item: any) => item.castId === castId).sort((a: any, b: any) => a.isFinished - b.isFinished)
		}
		return arrayJewelries
	}
	return []
};


const arraySelectedEntries = ref<any[]>([]);

const currentPage = ref(1);
const notes = [
	{
		title: 'ស្ថិតក្នុងការងារជាង',
		description: 'គ្រឿងទាំងអស់ស្ថិតក្នុងដំណើរការជាង ដូច្នេះមិនអាចបង្កើតបញ្ជីកំទេចបានទេ',
		color: 'primary-light',
	},
	{
		title: 'អាចបង្កើត',
		color: 'accent',
		description: 'គ្រឿងទាំងអស់ត្រូវបានបញ្ចប់ ដូច្នេះអាចបង្កើតបញ្ជីទូទាត់កម្ទេចបាន'
	},
	{
		title: 'បានបង្កើត',
		color: 'primary',
		description: 'អ្នកបានបង្កើតបញ្ជីកម្ទេចរួចរាល់ ប៉ុន្តែរង់ចាំទទួល'
	},
	{
		title: 'បានទទួល',
		color: 'success',
		description: 'បញ្ជីកម្ទេចបានទូទាត់រួច'
	}
]

const dialog = ref(false);
const component = shallowRef();
const eventAndProp = shallowRef({
	event: {},
	prop: {}
})

const closeDate = () => {
	arraySelectedEntries.value = [];
	date.value = null
}

const fullScreen = ref(false);
const isDynamicComponent = ref(false);
const transition = ref(false)
const selectedCast = (cast: any) => {
	fullScreen.value = true
	isDynamicComponent.value = true
	transition.value = false
	component.value = StatementCreateEntriesByCast
	eventAndProp.value = {
		prop: {
			cast: cast,
			jewelries: jewelries(cast.id)
		},
		event: {
			close: () => {
				dialog.value = false
			},
			selected: (entryObject: any) => {
				arraySelectedEntries.value.push(entryObject)
				dialog.value = false
			}
		}
	};
	dialog.value = true;
}
const validateCast = (castId: number) => !!(arraySelectedEntries.value.find(cast => cast.id === castId));

const validateCannotCreated = computed(() => {
	const isCreatedStatementCast = casts.value.some((cast: any) => cast.statementApprovedCount || cast.statementPendingCount);
	const isNotFinishedAllJewelry = casts.value.some((cast: any) => cast.totalFinished < cast.totalCount);
	return (
		selectedDateObject.value.status === 'created' ||
		selectedDateObject.value.status === 'approved' ||
		isCreatedStatementCast ||
		isNotFinishedAllJewelry
	)
})

const validate = computed(() => {
	const arr1 = arraySelectedEntries.value.map((item: any) => item.id) || []
	const arr2 = casts.value.map((item: any) => item.id) || []
	return (
		Array.isArray(arr1) &&
		Array.isArray(arr2) &&
		arr1.length === arr2.length &&
		arr1.slice().sort().every((val, index) => val === arr2.slice().sort()[index]) &&
		selectedDateObject.value.status === 'pending' &&
		arr1.length > 0 &&
		arr2.length > 0
	);
});
const loading = ref(false);
const photos = ref([]);
const note = ref();

const onForm = () => {
	isDynamicComponent.value = false
	fullScreen.value = false;
	transition.value = true;
	dialog.value = true
}

const printPreview = (responseId: number) => {
	component.value = EntryClearanceDetail;
	isDynamicComponent.value = true;
	fullScreen.value = false;
	transition.value = true;
	eventAndProp.value = {
		event: {
			close: () => {
				dialog.value = false
				closeDate()
			}
		},
		prop: {
			id: responseId,
		}
	}
}
const onSubmit = async () => {
	loading.value = true;
	const res = await useEntry().createStatement({
		entryIds: arraySelectedEntries.value.flatMap(item => item.entriesDetail).map(item => item.id),
		photoUrls: photos.value.join(';'),
		castDate: useDateFormat(date.value, 'YYYY-MM-DD').value,
		note: note.value,
	});
	if (res) {
		printPreview(res.id);
	}
	loading.value = false
}

</script>

<template>
	<v-toolbar
		density="compact"
		elevation="0"
	>
		<template #prepend>
			<v-btn
				class="font-weight-bold"
				color="primary"
				prepend-icon="$back"
				rounded
				variant="tonal"
				:text="$t('return')"
				@click="date ? closeDate(): back()"
			/>
			<strong class="pl-2">
				{{ $t('closeEntryJewellerByDay') }}
			</strong>
		</template>
		<template #append>
			<v-spacer/>
			<div>
				<v-alert
					density="compact"
					variant="tonal"
					color="error"
					border="start"
				>
					<v-icon
						size="small"
						start
						icon="mdi-calendar-remove-outline"
					/>
					<span class="text-caption text-medium-emphasis">គ្រឿងទាំងអស់គួរបញ្ចប់ត្រឹម ១០ថ្ងៃហើយទូទាត់កម្ទេច!</span>
				</v-alert>
			</div>
			<v-menu>
				<template #activator="{  props }">
					<v-btn
						v-bind="props"
						variant="text"
						:text="$t('note')"
						append-icon="$alert"
					></v-btn>
				</template>
				<v-card
					min-width="200"
					max-width="300"
					min-height="200"
					variant="tonal"
					class="pa-1"
				>
					<h5 class="pa-2">លក្ខខ័ណ្ឌ៖</h5>
					<ul>
						<li
							v-for="(note, index) in notes"
							class="pa-2 text-body-2"
						>{{ index + 1 }}.
							<b :class="`text-${note.color}`">{{ note.title }}៖</b> <span class="text-medium-emphasis">{{
									note.description
								}}</span>
						</li>
					</ul>
				</v-card>
			</v-menu>
		</template>
	</v-toolbar>
	<v-sheet
		:height="$vuetify.display.height - 105"
	>
		<template v-if="!date">
			<StatementCreatePickDate @selected="updateDate"/>
		</template>
		<template v-else>
			<div
				v-if="status == 'pending'"
				class="fill-height d-flex flex-column align-center justify-center"
			>
				<UtilLoading/>
			</div>
			<div
				class="d-flex flex-row ga-1 pa-1"
				v-if="status == 'success'"
			>
				<div
					class="flex-fill overflow-x-auto d-flex flex-row flex-wrap align-content-start pa-1 ga-1 elevation-3 rounded"
					v-if="casts && casts.length >0"
				>
					<template v-for="cast in casts">
						<StatementCreateCastCard
							@selected="selectedCast(cast)"
							:selected="validateCast(cast.id)"
							:cast
						/>
					</template>
				</div>
				<!--<editor-fold desc="Empty Array Cast">-->
				<div
					class="d-flex flex-fill d-flex flex-column align-center justify-center"
					v-if="casts && casts.length == 0"
				>
					<v-empty-state
						icon="mdi-fire-off"
					>
						<template #text>
							<div>មិនមានចាក់សម្រាប់ថ្ងៃ</div>
							<b>{{ useDateFormat(date, 'ddd DD/MM/YYYY') }}</b>
						</template>
					</v-empty-state>
				
				</div>
				<!--</editor-fold>-->
				
				<div class="d-flex flex-column">
					<v-card
						min-width="785"
						max-width="785"
					>
						<StatementCreateCart v-model:cart="arraySelectedEntries"/>
					</v-card>
					<v-divider/>
					<v-sheet
						class="pa-2"
					>
						<v-alert
							v-if="validateCannotCreated"
							height="50"
							color="error"
							class="fill-height d-flex flex-row  justify-center align-center pa-3"
							border="start"
							variant="tonal"
						>
							<v-icon left>mdi-strategy</v-icon>
							មិនគ្រប់ល័ក្ខខ័ណ្ឌបង្កើត
						</v-alert>
						<v-btn
							v-else
							block
							height="50"
							:variant="validate ? 'elevated' : 'text'"
							@click="(validate && !validateCannotCreated) ? onForm() : undefined"
						>
							<template #default>
								<v-sheet
									class="bg-transparent d-flex flex-row align-center ga-2"
									width="300"
									v-if="!validate"
								>
									<v-progress-linear
										height="35"
										:model-value="percent(arraySelectedEntries.length, casts.length)"
										:color="colorPercent(percent(arraySelectedEntries.length, casts.length))"
									/>
								</v-sheet>
								<div v-else>
									{{ $t('createStatement') }}
								</div>
								<div class="text-body-2 font-weight-bold ml-2">{{
										useDateFormat(date, 'DD/MMM/YYYY').value
									}}
								</div>
							</template>
						</v-btn>
					</v-sheet>
				</div>
			</div>
		</template>
	</v-sheet>
	
	<v-dialog
		v-model="dialog"
		persistent
		width="auto"
		v-model:fullscreen="fullScreen"
		v-model:transition="transition"
	>
		<component
			v-if="isDynamicComponent"
			:is="component"
			v-bind="eventAndProp.prop"
			v-on="eventAndProp.event"
		></component>
		
		<EntryClearanceAskPending
			v-else
			:photo-rq="true"
			v-model:photos="photos"
			v-model:note="note"
			@close="dialog = false"
		>
			<template #default>
				<UtilBtnSubmit
					:disabled="loading || photos.length == 0"
					:loading
					@submit="onSubmit"
				/>
			</template>
		</EntryClearanceAskPending>
	</v-dialog>


</template>

<style scoped>

</style>