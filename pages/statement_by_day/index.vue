<script
	setup
	lang="ts"
>
import {StatementCreatePickDate} from "#components";

const {back} = useRouter();


const date = ref();

const updateDate = (event: any) => {
	date.value = event
}

const {data, status} = await useLazyAsyncData(`cast-by-day`, () => useCast().listCast({
	dateFilter: 'cast_date',
	startDate: useDateFormat(date.value, 'YYYY-MM-DD').value,
	endDate: useDateFormat(date.value, 'YYYY-MM-DD').value,
	status: 'cut',
	limit: 100
}), {
	immediate: false,
	watch: [date]
})
const casts = computed(() => {
	if (status.value == 'success') {
		return data.value?.records
	}
	return []
});

const selectedCast = ref(null)


const categories = computed<any>(() => {
	const cats = useState('entryCategories');
	return cats.value ? cats.value : [];
})

const filter = ref({
	createdBys: null,
	status: 'closable',
	categoryId: null,
	entryNumber: null,
	isStatement: true,
});
const selectedItems = ref<any[]>([]);

const resetFilter = () => {
	filter.value.createdBys = null;
	filter.value.categoryId = null;
	filter.value.entryNumber = null;
	selectedItems.value = [];
	
}

const currentPage = ref(1);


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
				<div class="flex-fill">
					<v-chip-group
						v-model="selectedCast"
						selected-class="text-primary font-weight-bold"
						mandatory
					>
						<v-chip
							v-for="cast in casts"
							:key="cast.id"
							:text="cast.remark"
							:value="cast.id"
						></v-chip>
					</v-chip-group>
					<v-divider/>
					<StatementCreateTable v-model:cast-id="selectedCast"/>
				</div>
				<v-card
					width="800"
					:height="$vuetify.display.height - 115"
					border
				></v-card>
			</div>
		</template>
	</v-sheet>


</template>

<style scoped>

</style>