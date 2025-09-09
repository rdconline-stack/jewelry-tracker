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
</script>

<template>
	<slot
		:cartItems="carts"
		:add="addToCart"
		:remove="removeFromCart"
		:assign="assignArray"
		:reset="reset"
	></slot>
</template>

<style scoped>

</style>