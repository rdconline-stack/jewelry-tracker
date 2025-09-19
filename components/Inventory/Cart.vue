<script
	setup
	lang="ts"

>
const prop = defineProps<{
	submitComponent: any
}>();
const emit = defineEmits<{
	(e: 'close', res: any): void
}>()
const component = shallowRef();
const bind = shallowRef({
	event: {},
	prop: {}
});
const dialog = ref(false)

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
const submit = () => {
	component.value = prop.submitComponent;
	bind.value = {
		prop: {
			carts: carts.value
		},
		event: {
			close: () => {
				dialog.value = false
			},
			submit: (event: any) => {
				emit('close', event)
				carts.value = []
				dialog.value = false
			}
		}
	}
	dialog.value = true;
}
</script>

<template>
	<slot
		:carts="carts"
		:add="addToCart"
		:removeIndex="removeFromCart"
		:reset="reset"
		:submitForm="submit"
	></slot>
	<v-dialog
		v-model="dialog"
		persistent
		width="auto"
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