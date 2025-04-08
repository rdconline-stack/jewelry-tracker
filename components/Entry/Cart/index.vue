<script
	setup
	lang="ts"
	generic="T"
>

const carts = ref<T[]>([]);
const addToCart = (item: any): void => {
	carts.value.push({...item});
}
const removeFromCart = (index: number): void => {
	carts.value.splice(index, 1);
}
</script>

<template>
	<slot
		:cartItems="carts"
		:add="addToCart"
		:remove="removeFromCart"
	></slot>
</template>

<style scoped>

</style>