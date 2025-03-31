<script
	setup
	lang="ts"
>
const prop = defineProps<{
	step: string,
	status: string
}>();
const checkEntry = computed(() => {
	return prop.step == 'assembly'.toUpperCase()
		|| prop.step == 'setting'.toUpperCase()
		|| prop.step == 'FINISHED'.toUpperCase()
		|| prop.step == 'FINISHING'.toUpperCase()
		|| (prop.step == 'CASTING' && prop.status == 'MERGED');
})
</script>

<template>
	<v-card
		variant="tonal"
		rounded
		color="error"
		v-if="!checkEntry"
	>
		<template #default>
			<div class="d-flex flex-column align-center ga-1 py-2">
				<v-icon icon="mdi-alert-box"/>
				<pre>មិនទាន់មានបញ្ជី</pre>
			</div>
		</template>
	</v-card>
</template>

<style scoped>

</style>