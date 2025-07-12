<script
	setup
	lang="ts"
>
import {StatementCreateEntriesByCast, StatementCreatePickDate} from "#components";

const {back} = useRouter();


const date = ref();

const updateDate = (event: any) => {
	date.value = event
}
const {data, status} = await useLazyAsyncData('cast-by-day', async () => {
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
const casts = computed(() => {
	if (status.value == 'success') {
		return data.value?.cast.records
	}
	return []
});
const jewelries = (castId?: number) => {
	if (status.value == 'success') {
		const arrayJewelries = data.value?.jewelry.records
		if (castId) {
			return arrayJewelries.filter((item: any) => item.castId === castId).sort((a, b) => a.isFinished - b.isFinished)
		}
		return arrayJewelries
	}
	return []
};


const arraySelectedEntries = ref<any[]>([]);

const currentPage = ref(1);
const notes = [
	{
		title: 'កំពុងដំណើរការ',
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

const selectedCast = (cast: any) => {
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
			selected: (arrayEntry: any[]) => {
				if (arrayEntry.length > 0) {
					arraySelectedEntries.value.concat(arrayEntry)
				}
				dialog.value = false
			}
		}
	};
	dialog.value = true;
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
				@click="date ? date=null: back()"
			/>
			<strong class="pl-2">
				{{ $t('closeEntryJewellerByDay') }}
			</strong>
		</template>
		<template #append>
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
					class="flex-fill overflow-x-auto d-flex flex-row flex-wrap align-content-start pa-1 ga-1"
					v-if="casts && casts.length >0"
				>
					<template v-for="cast in casts">
						<StatementCreateCastCard
							@selected="selectedCast(cast)"
							:cast
						/>
					</template>
				</div>
				<!--<editor-fold desc="Empty Array Cast">-->
				<div
					class="d-flex flex-fill d-flex flex-column align-center  justify-center"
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
				<v-card
					min-width="785"
					max-width="785"
					:height="$vuetify.display.height - 105 "
					border
					class="overflow-y-auto"
				>
					<div>{{ arraySelectedEntries.length }}</div>
					<div
						class="border ma-2 pa-2"
						v-for="item in arraySelectedEntries"
					>
						{{ item }}
					</div>
				</v-card>
			</div>
		</template>
	</v-sheet>
	
	<v-dialog
		v-model="dialog"
		persistent
		fullscreen
	>
		<component
			:is="component"
			v-bind="eventAndProp.prop"
			v-on="eventAndProp.event"
		></component>
	</v-dialog>


</template>

<style scoped>

</style>