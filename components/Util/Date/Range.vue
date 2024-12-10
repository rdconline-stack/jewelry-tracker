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
	disabled: false
});
const dialog = ref(false);
const fullDateRange = ref<any>();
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
</script>

<template>
	<v-sheet
		:width="width || 370"
		min-width="325"
	>
		<v-text-field
			variant="outlined"
			density="comfortable"
			:label="$t('date')"
			class="font-weight-bold"
			v-model="fullDateRange"
			hide-details
			clearable
			:disabled="disabled"
			@click:clear="() => {
                 start = null
                 end = null
            }"
		>
			<template #append>
				<v-btn
					variant="tonal"
					color="indigo"
					icon="mdi-calendar-weekend-outline"
					:disabled="disabled"
					@click="active"
				/>
			</template>
		</v-text-field>
	</v-sheet>
	<v-dialog
		v-model="dialog"
		width="auto"
		persistent
	>
		<v-card class="pa-0">
			<v-card-title class="text-body-1 font-weight-bold text-indigo">
				{{ title || 'ជ្រើសរើសកាលបរិច្ឆេទជា រយះពេល' }}
			</v-card-title>
			<v-divider></v-divider>
			<v-date-picker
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
			<v-divider></v-divider>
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