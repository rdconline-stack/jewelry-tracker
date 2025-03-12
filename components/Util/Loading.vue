<script
	setup
	lang="ts"
>

</script>

<template>
	<div
		class="pt-5 text-center d-flex flex-column align-center ga-3"
	>
		<v-progress-circular
			size="40"
			indeterminate
		/>
		{{ $t('loadingData') }}
	</div>
</template>

<style scoped>

</style>