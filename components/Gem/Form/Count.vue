<script
	setup
	lang="ts"
>
import type {GemItem} from "~/types/gem";

const prop = defineProps<{
	item: GemItem
}>();
const dialog = ref(false);
const counted = ref<any>();
const shapeMap = useState<any>('shapeMap');
const response = ref<'found' | 'abandon'>('found');
const resource = ref(['stock', 'customer', 'unknown'])
const activeDialog = () => {
	dialog.value = true;
}
</script>

<template>
	<slot
		:dialog="activeDialog"
		:counted="counted"
	/>
	<v-dialog
		v-model="dialog"
		persistent
		width="auto"
	>
		<v-card
			class="text-body-2"
		>
			<v-card-title class="text-body-2">
				{{ $t('prepareStone') }}
			</v-card-title>
			<v-divider/>
			<v-card-text class="pa-2 d-flex flex-row">
				<v-sheet width="350">
					<v-sheet
						border
						class="d-flex flex-row align-center border-dashed pa-2"
					>
						<UtilImage
							:border="false"
							:src="shapeMap[item.shape].avatarUrl"
						/>
						<v-spacer/>
						<div class="d-flex flex-column align-end ga-2">
							<div>{{ $t('size') }}៖ <b class="text-indigo">{{ item.length }}mm </b> X {{ item.width }}
							</div>
							<div>
								{{ $t('weight') }}៖<b>{{ item.weightCT }} ct</b>
							</div>
							<div>
								{{ $t('quantity') }}៖ <b>{{ item.quantity }} p</b>
							</div>
						</div>
					</v-sheet>
					<div class="d-flex flex-row align-center my-3 pb-3">
						<v-responsive
							max-width="210"
							min-width="220"
							class="pt-2"
						>
							<v-select
								prepend-icon="mdi-palette-swatch-variant"
								:label="$t('stoneType')"
								density="comfortable"
								variant="outlined"
								hide-details
							></v-select>
						</v-responsive>
						<div
							:class="response === 'found' ? 'text-success' : 'text-error'"
							class="flex-fill text-end text-uppercase"
						>{{ response }}
							<v-icon
								
								:icon="response === 'found' ? 'mdi-check-circle' : 'mdi-close-circle'"
								:color="response === 'found' ? 'success' : 'error'"
							/>
						</div>
					</div>
					<v-row dense>
						<v-col>
							<v-text-field
								:label="$t('quantity')"
								variant="outlined"
								density="comfortable"
								suffix="p"
								type="number"
								hide-spin-buttons
								active
							/>
						</v-col>
						<v-col>
							<v-text-field
								:label="$t('weightL')"
								variant="outlined"
								density="comfortable"
								suffix="l"
								type="number"
								hide-spin-buttons
								active
							/>
						</v-col>
						<v-col>
							<v-text-field
								:label="$t('weightCT')"
								variant="outlined"
								density="comfortable"
								suffix="ct"
								type="number"
								hide-spin-buttons
								active
							/>
						</v-col>
					</v-row>
					<v-select
						variant="outlined"
						:label="$t('resource')"
						:items="resource"
						hide-details
					></v-select>
				</v-sheet>
				<div class="pa-4">
					<UtilViewUpload
						:crop="false"
						@uploaded="$emit('update:photoUrl', $event)"
					/>
				</div>
			</v-card-text>
			<v-divider/>
			<v-card-actions>
				<v-btn
					:text="$t('close')"
					@click="dialog=false"
				/>
				<v-spacer/>
				<v-btn
					variant="elevated"
					color="primary"
					:text="$t('pick')"
					@click="dialog=false"
				/>
			</v-card-actions>
		</v-card>
	</v-dialog>
</template>

<style scoped>

</style>