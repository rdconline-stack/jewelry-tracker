<script
	setup
	lang="ts"
>
const prop = withDefaults(defineProps<{
	isFast?: boolean
}>(), {
	isFast: false
})
const emit = defineEmits<{
	(e: 'updated:filter', filter: any): void
}>()

const isGrid = defineModel<boolean>('isGrid', {
	default: false,
	required: true
});
const castEntryNumber = defineModel<string>('castEntryNumber', {
	default: null,
})

const hasEntry = ref<boolean>(true);
const filter = ref<any>({
	isManufacturing: true,
	castRemark: null,
	castEntryNumber: castEntryNumber.value,
	categoryIds: null,
	search: null,
})

const loading = defineModel<boolean>('loading', {
	default: false,
});
const updateHasEntry = (event: any) => {
	if (event) {
		emit('updated:filter', {...filter.value, hasEntry: null});
	} else {
		emit('updated:filter', {...filter.value, hasEntry: false});
	}
}

const onFilter = () => {
	emit('updated:filter', filter.value);
}
const updateManufacture = () => {
	filter.value.castRemark = null;
	filter.value.castEntryNumber = null;
	emit('updated:filter', filter.value)
}
const reset = () => {
	const defaultFilter = {
		isManufacturing: true,
		castRemark: null,
		castEntryNumber: castEntryNumber.value,
		categoryIds: null,
		search: null,
	}
	Object.keys(defaultFilter).forEach((key: string) => {
		filter.value[key] = defaultFilter[key];
	})
	onFilter()
}
onMounted(() => {
	useJewelry().categories();
})

</script>

<template>
	<div class="pa-2 pb-2 ga-2 d-flex flex-row">
		<v-checkbox
			density="comfortable"
			hide-details
			v-model="filter.isManufacturing"
			@update:model-value="updateManufacture"
		>
			<template #label>
				<b>{{ $t('jw') + $t('manufacturing') }}</b>
			</template>
		</v-checkbox>
		<template v-if="!isFast">
			<v-btn-toggle
				border
				divided
				mandatory
				v-model="isGrid"
			>
				<v-btn
					:value="false"
					icon="mdi-list-box"
				></v-btn>
				<v-btn
					icon="mdi-shape"
					:value="true"
				>
				</v-btn>
			</v-btn-toggle>
			<div>
				<v-btn-toggle
					mandatory
					divided
					border
					color="primary"
					v-model="hasEntry"
					@update:model-value="updateHasEntry"
				>
					<v-btn
						:value="true"
						color="primary"
					>{{ $t('all') }}
					</v-btn>
					<v-btn
						:value="false"
						color="orange-darken-1"
					>
						{{ $t('noEntry') }}
					</v-btn>
				</v-btn-toggle>
			</div>
		</template>
		<template v-if="filter.isManufacturing">
			<div>
				<v-text-field
					width="120"
					:label="$t('castNumber')"
					type="number"
					hide-spin-buttons
					hide-details
					v-model="filter.castRemark"
					@keydown.enter="onFilter"
				/>
			</div>
			<div>
				<v-text-field
					width="160"
					:label="$t('entryNumber')+ $t('cast')"
					v-model="castEntryNumber"
					hide-spin-buttons
					hide-details
					clearable

					@keydown.enter="onFilter"
				/>
			</div>
		</template>
		<!--		<div>-->
		<!--			<UtilPickableJewelryCategory-->
		<!--				:multi="true"-->
		<!--				v-model:value="filter.categoryIds"-->
		<!--			></UtilPickableJewelryCategory>-->
		<!--		</div>-->
		<div>
			<v-text-field
				width="180"
				:label="$t('search')"
				append-inner-icon="mdi-magnify"
				placeholder="កូដ,...."
				hide-spin-buttons
				hide-details
				clearable
				autofocus
				v-model="filter.search"
				@keydown.enter="onFilter"
			/>
		</div>
		<div>
			<v-btn
				icon="$search"
				:disabled="loading"
				@click="onFilter"
			/>
		</div>
		<div>
			<v-btn
				variant="tonal"
				icon="$restart"
				@click="reset"
			/>
		</div>
	</div>
</template>

<style scoped>

</style>