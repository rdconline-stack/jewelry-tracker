<script
	setup
	lang="ts"
>
import type {GemSubmitData} from "~/types/gem";

const gemItem = ref<GemSubmitData>({
	shape: null,
	width: null,
	length: null,
	quantity: null,
	weightCT: null,
});

const emit = defineEmits<{
	(e: 'add', item: GemSubmitData): void
}>();
const shapeMap = useState<any>('shapeMap')
const dialog = ref(false);
const title = ref($t('addGemItem'));
const form = ref(false);
const shapes = useState<any[]>('stoneShape')
const active = () => {
	dialog.value = true;
}
const add = () => {
	emit('add', gemItem.value);
	dialog.value = false;
	gemItem.value = {
		shape: gemItem.value.shape,
		quantity: null,
		weightCT: null,
		width: null,
		length: null
	}
};
const isWidthEqual = computed(() => {
	let isEqually: boolean = false
	if (gemItem.value.shape) {
		isEqually = shapeMap.value[gemItem.value.shape].isWidthEqual;
	}
	if (isEqually) {
		gemItem.value.width = gemItem.value.length;
	}
	return isEqually;
})

</script>

<template>
	<slot :active="active"/>
	<v-dialog
		v-model="dialog"
		width="auto"
		persistent
	>
		<v-form
			v-model="form"
		>
			<v-card>
				<v-card-title class="font-weight-bold text-body-2">
					<span>{{ title }}</span>
				</v-card-title>
				<v-divider/>
				<v-card-text class="text-body-2 px-2 pt-0">
					<v-responsive
						width="350"
						class="py-2 "
					>
						<v-select
							variant="outlined"
							:label="$t('shape')"
							:items="shapes"
							item-title="shapeName"
							item-value="shapeName"
							:rules="[
								v => !!v || $t('needToFill')
							]"
							v-model="gemItem.shape"
						>
							<template #item="{item, props}">
								<v-list-item
									v-bind="props"
								>
									<template #title="{title}">
										<span class="text-uppercase px-2 font-weight-bold">{{ title }}</span>
									</template>
									<template #prepend>
										<UtilImage
											:border="false"
											:cover="true"
											:width="50"
											:height="50"
											:src="item.raw.avatarUrl"
										/>
									</template>
								</v-list-item>
							</template>
							<template #selection="{item}">
								<v-sheet class="d-flex flex-row ga-3 align-center">
									<UtilImage
										:border="false"
										:cover="true"
										:width="25"
										:height="25"
										:src="item.raw.avatarUrl"
									/>
									<strong class="text-uppercase">{{ item.raw.shapeName }}</strong>
								</v-sheet>
							</template>
						</v-select>
					</v-responsive>
					<v-responsive
						max-width="350"
						class="pt-2"
					>
						<v-row dense>
							<v-col>
								<v-text-field
									active
									:label="$t('length')"
									variant="outlined"
									v-model="gemItem.length"
									suffix="mm"
									type="number"
									hide-spin-buttons
									:rules="[
									v => !!v || $t('needToFill'),
									v => v > 0 || $t('needBiggerThan') + '0'
								]"
								></v-text-field>
							</v-col>
							<v-col>
								<v-text-field
									:disabled="isWidthEqual"
									active
									:label="$t('width')"
									variant="outlined"
									suffix="mm"
									v-model="gemItem.width"
									type="number"
									hide-spin-buttons
									:rules="[
									v => !!v || $t('needToFill'),
									v => v > 0 || $t('needBiggerThan') + '0'
								]"
								></v-text-field>
							</v-col>
						</v-row>
					</v-responsive>
					<v-responsive
						max-width="350"
						class="pt-2"
					>
						<v-row dense>
							<v-col>
								<v-text-field
									active
									:label="$t('weight')"
									variant="outlined"
									v-model="gemItem.weightCT"
									suffix="ct"
									type="number"
									hide-spin-buttons
									:rules="[
									v => !!v || $t('needToFill'),
									v => v > 0 || $t('needBiggerThan') + '0'
								]"
								></v-text-field>
							</v-col>
							<v-col>
								<v-text-field
									active
									:label="$t('quantity')"
									variant="outlined"
									suffix="p"
									v-model="gemItem.quantity"
									type="number"
									hide-spin-buttons
									:rules="[
										v => !!v || $t('needToFill'),
										v => v > 0 || $t('needBiggerThan') + '0'
									]"
									@keydown.enter="form ? add() : undefined"
								></v-text-field>
							</v-col>
						</v-row>
					</v-responsive>
				</v-card-text>
				<v-divider/>
				<v-card-actions>
					<v-btn
						:text="$t('close')"
						@click="dialog=false"
					/>
					<v-spacer/>
					<v-btn
						:disabled="!form"
						color="success"
						variant="flat"
						:text="$t('add')"
						append-icon="$plus"
						@click="add"
					></v-btn>
				</v-card-actions>
			</v-card>
		</v-form>
	</v-dialog>
</template>

<style scoped>

</style>