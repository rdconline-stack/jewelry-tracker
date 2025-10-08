<script
	setup
	lang="ts"
>
const payload = ref({
	branchId: null,
	customerId: null,
	referenceOrderNumber: null,
	details: [],
	bookingAmount: null,
})

const component = shallowRef();
const bind = shallowRef({
	prop: {},
	event: {}
});
const dialog = ref(false)

const carts = ref<any[]>([]);
const summary = computed(() => {
	const weight = sumKeys(carts.value, ['weight'])
	const weightNet = sumKeys(carts.value, ['weightNet'])
	const weightPrice = sumKeys(carts.value, ['weightPrice'])
	const laborCost = sumKeys(carts.value, ['laborCost', 'chromeCost', 'settingCost']);
	let stone = 0;
	carts.value.forEach(item => {
		const total = sumKeys(item.stones, ['total']);
		stone += total;
	});
	const total = weightPrice + laborCost + stone;
	return {weight, weightNet, weightPrice, laborCost, stone, total}
});

const exchanges = ref<any[]>([]);
const branches = ref<any[]>([]);

const add = (item: any) => {
	if (!item) return;
	if (item.triggerIndex == null) {
		carts.value.push({...item});
	} else {
		carts.value[item.triggerIndex] = item;
	}
}
const remove = (index: number) => {
	carts.value.splice(index, 1);
}

const activeCustomer = () => {
	dialog.value = true
}
const activeSubmit = () => {
	dialog.value = true;
};

const loading = ref(false);
const initFetch = async () => {
	loading.value = true;
	try {
		const [exchange] = await usePOS().init();
		if (exchange) exchanges.value = exchange;
		exchanges.value = Array.from(exchanges.value).filter((e) => !e.parentId && e.isActive);
	} catch (e) {
		console.error(e);
	} finally {
		loading.value = false;
	}
}


watch(() => carts.value.length, (newLength) => {
	if (newLength > 0) {
		payload.value.customerId = carts.value[0].jwObj.customerId;
	} else {
		payload.value.customerId = null;
	}
}, {
	deep: true,
});

onMounted(() => {
	initFetch();
	useStone().list(true)
	useStone().listShape(true)
	useJewelry().categories(true);
})

</script>

<template>
	<slot
		:carts="carts"
		:add="add"
		:remove="remove"
		:summary="summary"
		:exchanges="exchanges"
		:branches="branches"
		:refreshInit="initFetch"
		:payload="payload"
		:submit="activeSubmit"
		:customer="activeCustomer"
	/>
	<v-dialog
		width="auto"
		persistent
		v-model="dialog"
	>
		<component
			:is="component"
			v-bind="bind.prop"
			v-on="bind.event"
		/>
	</v-dialog>
</template>

<style scoped>

</style>