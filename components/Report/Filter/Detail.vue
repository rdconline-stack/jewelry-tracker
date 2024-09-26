<script
	setup
	lang="ts"
>
const filter = ref<any>({
	materialCode: 'K',
	netLevel: null,
});

const form = ref<boolean>()
const materials = useState<any[]>('materials')

const emit = defineEmits<{
	(e: 'update', filter: any | null): void
}>()
</script>

<template>
	<v-form v-model="form">
		<v-card width="400">
			<v-card-title class="text-body-2 d-flex ga-2 font-weight-bold">
				<v-icon icon="mdi-filter"/>
				<span>{{ $t('filter') }}</span>
			</v-card-title>
			<v-divider/>
			<v-row
				dense
				no-gutters
				class="ga-2 pa-2"
			>
				<v-col cols="7">
					<v-select
						:label="$t('material')"
						variant="outlined"
						hide-details
						item-value="code"
						clearable
						:items="materials"
						v-model="filter.materialCode"
					/>
				</v-col>
				<v-col>
					<v-text-field
						active
						type="number"
						hide-spin-buttons
						variant="outlined"
						clearable
						:rules="[
							v => v >= 0 || $t('cannotSmallerThan') + '0',
							v => v <= 100 || $t('cannotBiggerThan') + '100',
						]"
						v-model="filter.netLevel"
						suffix="%"
					/>
				</v-col>
			</v-row>
			<v-divider/>
			<v-card-actions>
				<UtilBtnClose @close="emit('update', null)"/>
				<v-spacer/>
				<UtilBtnSubmit
					text="filter"
					append-icon="mdi-magnify"
					@submit="emit('update',filter)"
				/>
			</v-card-actions>
		</v-card>
	</v-form>
</template>

<style scoped>

</style>