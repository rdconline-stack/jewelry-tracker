<script setup lang="ts">
import type {StoneItem} from "~/components/Entry/Accessory/StoneItem.vue";

withDefaults(defineProps<{
	title?: string,
	icon?: string

}>(), {
	title: $t('calculateStoneWeight'),
	icon: 'mdi-cached'
});
const emit = defineEmits(['calculated']);
const dialog = ref(false);
const activeDialog = () => {
	dialog.value = true;
};

const stoneData = ref<StoneItem>({
	length: 0,
	shape: null,
	stoneTypeId: null,
	quantity: 0,
	weightCT: 0,
	weightL: 0,
});
const resultComputed = computed(()=> {
	const carat = 0;
	const weightL = 0;
	const quantity = 0;
	return {
		carat, weightL, quantity
	}
})
const submitCalculated = () => {
	dialog.value = false;
	emit('calculated', stoneData.value)
}
</script>

<template>
	<slot :active="activeDialog"/>
	<v-dialog
		persistent
		width="700"
		v-model="dialog"
	>
		<v-card>
			<v-card-title class="text-body-2 d-flex ga-2 align-center">
				<v-icon :icon="icon"/>
				<span>{{ title }}</span>
			</v-card-title>
			<v-divider></v-divider>
			<v-card-text
				class="pa-2"
			>
				<v-row dense>

					<v-col cols="8">
						<div class="d-flex ga-2">
							<v-select
								:label="$t('shape')"
								variant="outlined"
								prepend-inner-icon="mdi-shape"
							></v-select>
							<v-select
								:label="$t('type')"
								variant="outlined"
							></v-select>
						</div>
						<div class="d-flex flex-row align-center ga-2">
							<v-text-field
								active
								:label="$t('weightCT')"
								variant="outlined"
								suffix="CT"
								hide-details
								type="number"
								v-model="stoneData.weightCT"
							></v-text-field>
							<div>OR</div>
							<div class="d-flex flex-column">
								<v-text-field
									active
									:label="$t('width')"
									variant="outlined"
									suffix="CT"
									type="number"
									v-model="stoneData.weightCT"
								></v-text-field>
								<v-text-field
									active
									:label="$t('height')"
									variant="outlined"
									suffix="CT"
									hide-details
									type="number"
									v-model="stoneData.weightCT"
								></v-text-field>
							</div>
						</div>
					</v-col>
					<v-col align="center" align-self="center">
						<div class="d-flex flex-row justify-space-between">{{resultComputed.weightL}}</div>
						<div>{{resultComputed.carat}}</div>
						<div>{{resultComputed.quantity}}</div>
					</v-col>
				</v-row>
			</v-card-text>
			<v-divider></v-divider>
			<v-card-actions>
				<v-btn
					:text="$t('close')"
					@click="dialog = false"
				/>
				<v-spacer></v-spacer>
				<v-btn
					variant="flat"
					color="success"
					:text="$t('calculate')"
					@click.exact="submitCalculated"
				/>
			</v-card-actions>
		</v-card>
	</v-dialog>
</template>

<style scoped>

</style>