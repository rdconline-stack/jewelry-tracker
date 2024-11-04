<script
	setup
	lang="ts"
>
const height = ref(175);
const col = ref(2);
const filter = ref<any>({
	materialCode: 'K',
	netLevel: 65
})
</script>

<template>
	<div>
		<div>
			<UtilCameraCapture/>
		</div>
	</div>
</template>

<style scoped>

</style>