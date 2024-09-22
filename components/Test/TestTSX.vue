<script
	setup
	lang="tsx"
>

const prop = defineProps<{
	msg: string
}>()

const Nuxt3 = defineComponent(() => {
	return () => <span class="text-primary font-bold">Nuxt 3</span>
})

const Chip = defineComponent(() => {
	return () => <v-chip
		color="indigo"
		class="font-weight-bold"
	>{prop.msg}</v-chip>
})

const Btn = defineComponent({
	
	props: {
		message: String
	},
	render: (props: any) => {
		return (
			<v-btn rounded>{props.message}</v-btn>
		)
	}
})
</script>

<template>
	<div class="d-flex flex-row align-center pa-10 ga-10">
		<Nuxt3/>
		<Chip/>
		<Btn message="Submit Data"/>
		<TestReactive message="Hi"/>
	</div>
</template>

<style scoped>

</style>