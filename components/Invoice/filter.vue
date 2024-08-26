<script setup lang="ts">
import type {InvoiceStatus} from "~/types/pos";

const status = useState<InvoiceStatus[]>('invoiceStatus');
const filter = ref<any>({})
const emit = defineEmits<{
	(e: 'filter', filter: any): void
}>()
</script>

<template>
	<div class="d-flex flex-row align-center">
		<v-responsive max-width="220" class="pa-2">
			<v-select
				:items="status"
				item-title="value"
				:label="$t('status')"
				variant="outlined"
				density="comfortable"
				hide-details
			/>
		</v-responsive>
		<v-responsive max-width="220" class="py-2 pr-2">
			<v-text-field
				:label="$t('search')"
				variant="outlined"
				density="comfortable"
				append-inner-icon="$search"
				hide-details
			/>
		</v-responsive>
		<v-btn icon="$search" @click="emit('filter', filter)"/>
	</div>
</template>

<style scoped>

</style>