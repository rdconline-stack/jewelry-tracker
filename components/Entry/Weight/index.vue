<script
	setup
	lang="ts"
>

defineProps<{
	item: any
}>()

</script>

<template>
	<v-card
		border
		:min-width="270"
		elevation="0"
		class="text-body-2"
	>
		<v-row
			align="center"
			class="ma-0 pa-0"
			dense
		>
			<v-col>
				<div>💍{{ $t('init') }}៖ <b>{{ item.weightInit }}</b>
					<b v-if="item.weightComplement">(<span v-if="item.weightComplement > 0">+</span> {{
							item.weightComplement
						}})</b></div>
				<div>💍{{ $t('spare') }}៖ <span class="text-error">{{ item.weightSpare }}</span></div>
				<div>👷{{ $t('jeweller') }}៖ {{ item.weightJeweller }}</div>
			</v-col>
			<v-col>
			
			</v-col>
		</v-row>
		<v-alert
			border="start"
			:border-color="color"
			:color="color"
			density="compact"
			variant="tonal"
		>
			<div
				class="d-flex justify-space-between"
			>
			</div>
		</v-alert>
	</v-card>
</template>

<style scoped>

</style>