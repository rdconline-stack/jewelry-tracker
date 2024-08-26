<script setup lang="ts">
import type {MaterialRate} from "~/types/pos";

const prop = defineProps<{
	materialRate: MaterialRate;
}>();
const emit = defineEmits<{
	(e: 'close', res: any | null): void;
}>()
const dialog = ref(false);
const loading = ref(false);
const submitData = ref<{
	materialCode: string;
	bid: number;
	ask: number;
}>({
	materialCode: prop.materialRate.materialCode,
	bid: prop.materialRate.bid,
	ask: prop.materialRate.ask,
})
const form = ref(false);
const percentUpdate = (updateValue: number, latestValue: number) => {
	return ((updateValue - latestValue) / latestValue) * 100;
}
const active = () => {
	dialog.value = true
}
const updateMaterial = async () => {
	loading.value = true;
	const res = await usePOS().upsertMaterial(submitData.value);
	if (res) {
		emit('close', res);
		await usePOS().materialRates();
		dialog.value = false
	}
	loading.value = false;
}
</script>

<template>
	<slot :active="active"></slot>
	<v-dialog
		v-model="dialog"
		persistent
		width="auto"
	>
		<v-form
			v-model="form"
			@submit.prevent="updateMaterial"
		>
			<v-card width="320">
				<v-card-title class="text-body-2 d-flex flex-row ga-2 align-center font-weight-bold">
					<v-icon icon="mdi-update"/>
					<span>{{ $t('updateRate') }}</span>
					<v-spacer/>
					<v-chip class="font-weight-bold" :color="usePOS().materialColor(materialRate.materialCode)">
						{{ materialRate.materialCode }}
					</v-chip>
				</v-card-title>
				<v-divider></v-divider>
				<v-card-text class="pa-3">
					<v-text-field
						:label="$t('ask')"
						variant="outlined"
						type="number"
						v-model="submitData.ask"
						@focusin="$event.target.select()"
						:rules="[
							v => !!v || $t('needToFill')
						]"
					>
						<template #prepend>
							<v-sheet width="130">{{ materialRate.ask }}
								<v-chip
									variant="tonal"
									size="small"
									:color="usePOS().colorUpDown(percentUpdate(submitData.ask, materialRate.ask))"
								>
									{{ useUtil().numberFormatToFixed(percentUpdate(submitData.ask, materialRate.ask)) }}
									%
								</v-chip>
							</v-sheet>
						
						</template>
					</v-text-field>
					<v-sheet height="10"></v-sheet>
					<v-text-field
						:label="$t('bid')"
						variant="outlined"
						type="number"
						v-model="submitData.bid"
						@focusin="$event.target.select()"
						:rules="[
							v => !!v || $t('needToFill')
						]"
					>
						<template #prepend>
							<v-sheet width="130">{{ materialRate.bid }}
								<v-chip
									variant="tonal"
									size="small"
									:color="usePOS().colorUpDown(percentUpdate(submitData.bid, materialRate.bid))"
								>
									{{ useUtil().numberFormatToFixed(percentUpdate(submitData.bid, materialRate.bid)) }}
									%
								</v-chip>
							</v-sheet>
						
						</template>
					</v-text-field>
				</v-card-text>
				<v-divider></v-divider>
				<v-card-actions>
					<v-btn
						:text="$t('close')"
						@click="dialog=false"
					/>
					<v-spacer/>
					<v-btn
						:loading
						:disabled="loading || !form"
						:text="$t('submit')"
						variant="flat"
						type="submit"
					/>
				
				</v-card-actions>
			</v-card>
		</v-form>
	</v-dialog>
</template>

<style scoped>

</style>