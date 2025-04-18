<script
	setup
	lang="ts"
>
const props = defineProps(['id']);
const groupMap = useState<any>('customerGroupMap');
const customerMap = useState<any>('customerMap');
const name = computed(() => {
	if (customerMap && customerMap.value) {
		return (customerMap.value[props.id]?.name || '');
	}
	return '';
});
const phone = computed(() => {
	if (customerMap && customerMap.value) {
		return (customerMap.value[props.id]?.phone || '');
	}
	return '';
});


const group = computed(() => {
	if (customerMap && customerMap.value) {
		return (customerMap.value[props.id]?.group || '');
	}
	return '';
});
const groupColor = computed(() => {
	if (groupMap && groupMap.value) {
		return (groupMap.value[group.value]?.color || '');
	}
	return '';
})
const foundCustomer = computed(() => {
	return useCustomer().findById(props.id) || {
		group: props.id,
	};
})
</script>
<template>
	<slot
		:customerName="name"
		:group="group"
		:color="groupColor"
		:phone="phone"
		:foundCustomer="foundCustomer"
	/>
</template>

<style scoped>

</style>