<script
	setup
	lang="ts"
>
const prop = defineProps<{
	filter: any
}>()
const types = useJewelry().types;
const materials = useState<any[]>('materials');
const filter = ref<any>({
	isManufacturing: prop.filter.isManufacturing,
	stage: prop.filter.stage,
	materialCode: prop.filter.materialCode,
	netLevel: prop.filter.netLevel,
})
const emit = defineEmits<{
	(e: 'close', res: any | null): void
}>()

</script>

<template>
	<UtilDialogCard
		icon="filter-outline"
		:title="$t('deepFilter')"
		@close="emit('close', null)"
	>
		<v-sheet
			min-width="500"
			class="d-flex flex-column text-body-1 ga-5 pa-2"
		>
			<div class="d-flex flex-row justify-space-between align-center">
				<pre>{{ $t('resource') }}:</pre>
				<v-btn-toggle
					border
					divided
					mandatory
					v-model="filter.isManufacturing"
				>
					<v-btn
						v-for="type in types"
						:append-icon="type.icon"
						:value="type.value"
						:color="type.color"
					>{{ type.title }}
					</v-btn>
				</v-btn-toggle>
			</div>
			
			<div
				class="d-flex flex-row justify-space-between align-center"
			>
				<pre>{{ $t('stage') }}:</pre>
				<LogicStages #="{stages}">
					<div>
						<v-select
							width="272"
							hide-details
							clearable
							:items="stages"
							v-model="filter.stage"
						>
							<template #item="{item, props}">
								<v-list-item
									v-bind="props"
									:title="$t(item.value)"
								>
								</v-list-item>
							</template>
							<template #selection="{item}">
								{{ $t(item.value) }}
							</template>
						</v-select>
					</div>
				</LogicStages>
			</div>
			<div
				class="d-flex flex-row justify-space-between align-center ga-1"
			>
				<pre>{{ $t('កម្រិតគ្រឿង') }}:</pre>
				<v-spacer/>
				<div>
					<v-select
						width="160"
						:label="$t('material')"
						:items="materials"
						item-value="code"
						item-title="name"
						clearable
						hide-details
						v-model="filter.materialCode"
					/>
				</div>
				<div>
					<v-text-field
						width="110"
						:label="$t('netLevel')"
						hide-details
						type="number"
						hide-spin-buttons
						suffix="%"
						v-model="filter.netLevel"
						@keydown.enter="emit('close', filter)"
					/>
				</div>
			</div>
		</v-sheet>
		<template #submit>
			<v-btn
				color="primary"
				variant="flat"
				text="Search"
				append-icon="mdi-magnify"
				@click="emit('close', filter)"
			/>
		</template>
	</UtilDialogCard>
</template>

<style scoped>

</style>