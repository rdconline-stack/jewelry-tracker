<script
	setup
	lang="ts"
>
import {useDateFormat} from "@vueuse/core";

interface Props {
	title?: string;
	width?: number;
	disabled?: boolean;
}

withDefaults(defineProps<Props>(), {
	disabled: false,
	title: $t('date'),
	width: 350
});
const dialog = ref(false);
const fullDateRange = defineModel('view', {
	type: String,
	default: ''
});
const start = ref<any>(null);
const end = ref<any>(null);
const emit = defineEmits<{
	(e: 'select', obj: any): void
}>();
const active = () => {
	start.value = null;
	end.value = null;
	dialog.value = true
}

const onPicked = () => {
	fullDateRange.value = `${useDateFormat(start, 'DD/MM/YYYY').value} - ${useDateFormat(end, 'DD/MM/YYYY').value}`;
	emit('select', {
		start: useDateFormat(start, 'YYYY-MM-DD').value,
		end: useDateFormat(end, 'YYYY-MM-DD').value
	});
	dialog.value = false
}
const onClear = () => {
	start.value = null;
	end.value = null;
	emit('select', {
		start: null,
		end: null,
	});
}
</script>

<template>
	<v-text-field
		:min-width="width"
		variant="outlined"
		density="comfortable"
		:label="title"
		:model-value="fullDateRange"
		hide-details
		clearable
		:disabled="disabled"
		@click:clear="onClear"
	>
		<template #prepend>
			<v-btn
				class="mr-0"
				variant="tonal"
				color="indigo"
				icon="mdi-calendar-weekend-outline"
				:disabled="disabled"
				@click="active"
			/>
		</template>
	</v-text-field>
	<v-dialog
		v-model="dialog"
		width="auto"
		persistent
	>
		<v-card class="pa-0">
			<v-card-title class="text-body-1 font-weight-bold text-indigo">
				{{ title }}
			</v-card-title>
			<v-divider></v-divider>
			<v-date-picker
				elevation="0"
				:multiple="'range'"
				color="indigo"
				hide-header
				show-adjacent-months
				@update:model-value="arg => {
                    start = arg[0]
                    end = arg[arg.length - 1]
                  }"
			>
			
			</v-date-picker>
			<v-card-actions>
				<v-btn
					:text="$t('close')"
					@click="dialog=false"
				></v-btn>
				<v-spacer></v-spacer>
				<v-btn
					variant="flat"
					text="Ok"
					color="indigo"
					:disabled="start === null || end === null"
					@click="onPicked"
				></v-btn>
			</v-card-actions>
		</v-card>
	</v-dialog>
</template>

<style scoped>

</style>