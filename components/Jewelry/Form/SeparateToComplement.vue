<script
	setup
	lang="ts"
>
defineProps<{
	item: any
}>();

const type = ref<'piece' | 'whole'>('piece');
const submitData = ref({
	type: 'piece',
})

</script>

<template>
	<UtilDialogCard
		icon="gesture-spread"
		:title="$t('separateToComplement')"
	>
		<template #default>
			<v-sheet
				width="400"
				class="pa-1 d-flex flex-row justify-space-between align-center"
			>
				<div>{{ $t('typeBroken') }}</div>
				<v-btn-toggle
					v-model="submitData.type"
					divided
					border
					mandatory
				>
					<v-btn
						v-if="useMenu().checkKey('jewelry:broken-piece')"
						color="purple-lighten-4"
						value="piece"
						append-icon="mdi-image-broken"
					>{{ $t('piece') }}
					</v-btn>
					<v-btn
						v-if="useMenu().checkKey('jewelry:broken-whole')"
						color="red"
						value="whole"
						append-icon="mdi-car-brake-alert"
					>{{ $t('whole') }}
					</v-btn>
				</v-btn-toggle>
			</v-sheet>
		</template>
	</UtilDialogCard>
</template>

<style scoped>

</style>