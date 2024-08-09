<script setup lang="ts">

</script>

<template>
	<div class="d-flex flex-row align-center">
		<v-responsive max-width="220" class="pa-2">
			<v-select
				:label="$t('status')"
				variant="outlined"
				density="comfortable"
				hide-details
			/>
		</v-responsive>
		<v-responsive max-width="220" class="py-2">
			<v-text-field
				:label="$t('search')"
				variant="outlined"
				density="comfortable"
				append-inner-icon="$search"
				hide-details
			/>
		</v-responsive>
	</div>
</template>

<style scoped>

</style>