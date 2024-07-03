<script setup lang="ts">
import type {CastDetail} from "~/types/cast";

defineProps<{
	item: CastDetail
}>();
const emit = defineEmits<{
	(e: 'change', item: any | null): void
}>()
const loading = ref(false);
const submitCut = () => {
	loading.value = true;
	setTimeout(() => {
		loading.value = false
	}, 800)
};
const weightInit = ref<number>();
</script>

<template>
	<div class="d-flex flex-column align-end">
		<v-alert
			v-if="item.status === 'setupWax'"
			size="small"
			icon="mdi-account-clock-outline"
			rounded
			width="200"
			density="comfortable"
			class="text-right"
			type="error"
			variant="tonal"
			:text="$t('waitToCast')"
			border
		></v-alert>
		<div v-if="item.status === 'casted'">
			<v-sheet width="200">
				<v-text-field
					:label="$t('weight')+$t('cut')"
					prepend-inner-icon="mdi-scissors-cutting"
					variant="outlined"
					hide-spin-buttons
					hide-details
					type="number"
					@focusin="$event.target.select()"
					v-model="weightInit"
					:rules="[
						v => !!v  || $t('needToFill'),
						v => v >= 0
					]"
				>
					<template #append>
						<v-btn
							:disabled="!weightInit || weightInit <= 0"
							variant="text"
							icon="mdi-send-circle"
							:loading="loading"
							@click="submitCut"
						>

						</v-btn>
					</template>
				</v-text-field>
			</v-sheet>
		</div>
		<v-alert
			v-if="item.status === 'cut'"
			size="small"
			icon="mdi-checkbox-marked-circle-outline"
			rounded
			width="200"
			density="comfortable"
			class="text-right"
			type="success"
			variant="text"
			:text="$t('cut')+$t('checked')"
			border="end"
		></v-alert>
	</div>
</template>

<style scoped>

</style>