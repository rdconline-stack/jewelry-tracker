<script
	setup
	lang="ts"
>
const prop = defineProps<{
	isRemaining: boolean;
}>();

const submitData = ref<any>({});
watch(() => prop.isRemaining, () => {

})

</script>

<template>
	<v-card>
		<v-card-text>
			Hello back!
		</v-card-text>
		<v-card-actions>
		</v-card-actions>
	</v-card>
</template>

<style scoped>

</style>