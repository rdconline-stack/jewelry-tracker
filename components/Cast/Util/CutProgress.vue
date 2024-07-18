<script setup lang="ts">
import type {CastDetail} from "~/types/cast";

const prop = defineProps<{
	item: CastDetail
}>();
const emit = defineEmits<{
	(e: 'change', item: any | null): void
}>()
const loading = ref(false);
const weightInit = ref<number>();
const currentStatus = ref<string>('');
const currentWeight = ref<number | null>();
const submitCut = async () => {
	loading.value = true;
	const res = await useCast().submitDetail({
		id: prop.item.id,
		status: 'cut',
		weightResult: weightInit.value
	});
	if (res) {
		currentStatus.value = 'cut';
		currentWeight.value = weightInit.value
		emit('change', res)
	}
	loading.value = false;
};
onMounted(() => {
	currentStatus.value = prop.item.status;
	currentWeight.value = prop.item.weightResult;
})
</script>

<template>
	<div class="d-flex flex-column align-end">
		<v-alert
			v-if="currentStatus === 'wax'"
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
		<div v-if="currentStatus === 'cast'">
			<v-sheet width="200">
				<v-text-field
					:label="$t('weight')+$t('cut')"
					prepend-inner-icon="mdi-scissors-cutting"
					variant="outlined"
					hide-spin-buttons
					hide-details
					type="number"
					v-model="weightInit"
					@keydown.enter="submitCut"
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
		<div v-if="currentStatus === 'cut'">
			<v-sheet width="200">
				<v-text-field
					:label="$t('cut')+$t('checked')"
					variant="outlined"
					hide-spin-buttons
					hide-details
					type="number"
					readonly
					v-model="currentWeight"
				>
					<template #append>
						<v-icon  color="success" icon="mdi-checkbox-multiple-marked-circle-outline"></v-icon>
					</template>
				</v-text-field>
			</v-sheet>
		</div>
		<div v-if="currentStatus === 'broken'">
			<v-sheet width="200">
				<v-text-field
					color="error"
					:label="$t('cut')+$t('checked')"
					variant="outlined"
					hide-spin-buttons
					hide-details
					type="number"
					readonly
					v-model="currentWeight"
				>
					<template #append>
						<v-icon  color="error" icon="mdi-close-octagon-outline"></v-icon>
					</template>
				</v-text-field>
			</v-sheet>
		</div>
	</div>
</template>

<style scoped>

</style>