<script
	setup
	lang="ts"
>
import {invoiceSampleStatuses} from "~/utils/status";


const invoiceStatuses = invoiceSampleStatuses
const status = defineModel<string | null>('status', {
	default: null,
	required: true
});
const foundByValue = invoiceStatuses.find((item: any) => item.value == status.value)
const emit = defineEmits<{
	(e: 'pick'): void
}>();
</script>

<template>
	<v-sheet
		@click="emit('pick')"
		rounded
		width="150"
		:class="`bg-${foundByValue?.color}-darken-4`"
		class="fill-height d-flex flex-column ga-1 align-center justify-center text-body-2 cursor-pointer"
	>
		<v-icon :icon="foundByValue?.icon"/>
		<span>{{ foundByValue?.title }}</span>
	</v-sheet>
</template>

<style scoped>

</style>