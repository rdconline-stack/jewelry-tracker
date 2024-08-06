<script setup lang="ts">
const emit = defineEmits<{
	(e: 'close', customer: any): void
}>()
const selectedCustomer = ref<any>();
const dialog = ref(false);
const active = () => {
	dialog.value = true
}
const close = (event: any) => {
	if (event) {
		selectedCustomer.value = event;
		emit('close', selectedCustomer.value)
	}
	dialog.value = false
}
</script>

<template>
	<slot
		:customer="selectedCustomer"
		:active="active"
	></slot>
	<v-dialog
		v-model="dialog"
		width="auto"
		persistent
		no-click-animation
	>
		<UtilSelectCustomer
			:title="$t('pick')+$t('customer')"
			@close="close"
		/>
	</v-dialog>
</template>

<style scoped>

</style>