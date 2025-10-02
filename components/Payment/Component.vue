<script
	setup
	lang="ts"
>
const componentSubmitForm = shallowRef();
const bind = shallowRef({
	prop: {},
	event: {}
});
const dialog = ref(false)
const carts = ref<any[]>([]);
const summary = computed(() => {
	return {}
});

const exchanges = ref<any[]>([]);
const branches = ref<any[]>([]);

const add = (item: any) => {
	if (!item) return;
	carts.value.push({...item});
}
const remove = (index: number) => {
	if (!index) return;
	carts.value.splice(index, 1);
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
callOnce(async () => {
	await initFetch();
})

</script>

<template>
	<slot
		:carts="carts"
		:add="add"
		:remove="remove"
		:summary="summary"
		:submit="activeSubmit"
		:exchanges="exchanges"
		:branches="branches"
		:refreshInit="initFetch"
	/>
	<v-dialog
		width="auto"
		persistent
		v-model="dialog"
	>
		<component
			:is="componentSubmitForm"
			v-bind="bind.prop"
			v-on="bind.event"
		/>
	</v-dialog>
</template>

<style scoped>

</style>