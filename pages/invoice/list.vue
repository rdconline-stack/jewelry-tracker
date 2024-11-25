<script
	setup
	lang="ts"
>

</script>

<template>
	<div class="pl-2 pb-2 ga-2 d-flex flex-row align-center">
		<v-responsive
			max-width="220"
			class="pt-2"
		>
			<v-text-field
				:label="$t('search')"
				append-inner-icon="$search"
				hide-details
			/>
		</v-responsive>
	</div>
	<v-divider/>
</template>

<style scoped>

</style>