<script setup lang="ts">
import type {Customer} from "~/types/pos";

defineProps<{
	customerId: number | null,
	customer?: Customer
}>()
</script>

<template>
	<v-card
		v-if="!customerId"
		border
		class="border-dashed d-flex align-center justify-center opacity-70 bg-red-lighten-5"
		elevation="0"
		min-width="200"
		height="50"
	>
		{{ $t('noCustomer') }}
	</v-card>
	<v-hover #default="{props, isHovering}">
		<v-card
			v-if="customerId && customer"
			border
			:class="{'font-weight-bold text-success': isHovering}"
			elevation="0"
			min-width="200"
			density="compact"
			v-bind="props"
		>
			<template #append>
				<v-icon>mdi-account-clock-outline</v-icon>
			</template>
			<template #title>
				<div class="text-body-2">{{ customer.group }}-{{ customer.fullName }}</div>
			</template>
			<template #subtitle>
				<div class="text-caption text-start">{{customer.phone}}</div>
			</template>
		</v-card>
	</v-hover>
</template>

<style scoped>

</style>