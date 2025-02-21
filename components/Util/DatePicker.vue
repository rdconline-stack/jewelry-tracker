<script
	setup
	lang="ts"
>
import {useDate} from "vuetify";

const {addDays} = useDate();
const minDate = addDays(new Date(), -3);
const maxDate = new Date()
const date = ref()
const emit = defineEmits<{
	(e: 'change', date: Date): void
}>()


</script>

<template>
	<v-card>
		<v-date-picker
			hide-header
			hide-details
			rounded
			color="orange"
			:min="minDate"
			:max="maxDate"
			v-model="date"
		></v-date-picker>
		<v-divider/>
		<v-card-actions>
			<v-btn
				:disabled="!date"
				variant="tonal"
				block
				height="40"
				:text="$t('ok')"
				@click="emit('change', date)"
			></v-btn>
		</v-card-actions>
	</v-card>
</template>

<style scoped>

</style>