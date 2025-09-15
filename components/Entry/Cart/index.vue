<script
	setup
	lang="ts"
>

const carts = ref<any[]>([]);
const addToCart = (item: any): void => {
	carts.value.push({...item});
}
const removeFromCart = (index: number): void => {
	carts.value.splice(index, 1);
}

const reset = () => {
	carts.value = [];
}

const assignArray = (arr: any[]): void => {
	if (!Array.isArray(arr)) return;
	carts.value = arr;
}
const isManufacturing = computed(() => carts.value.every(c => c.isManufacturing));
const validate = computed(() => {
	if (carts.value.length === 0) return false;
	if (Array.from(carts.value).every((c: any) => !c.isManufacturing)) return true;
	else {
		const castId = carts.value[0].castId;
		if (Array.from(carts.value).every((c: any) => c.castId == castId)) return true;
	}
	return false;
})
</script>

<template>
	<slot
		:cartItems="carts"
		:add="addToCart"
		:remove="removeFromCart"
		:assign="assignArray"
		:reset="reset"
		:validate="validate"
		:isManufacturing="isManufacturing"
	></slot>
</template>

<style scoped>

</style>