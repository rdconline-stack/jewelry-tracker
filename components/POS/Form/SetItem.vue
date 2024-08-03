<script setup lang="ts">
import type {CartItem} from "~/types/pos";
import type {Product} from "~/types/inventory";


defineProps<{
	item: Product,
	currentMaterialRate: number;
}>();
const emit = defineEmits<{
	(e: 'close'): void,
	(e: 'add', item: any): void;
}>();
const submittedItem = ref<CartItem>();
</script>

<template>
	<v-card>
		<v-card-title class="pa-2 text-body-2">
			<div class="d-flex flex-column ga-1">
				<div>
					<v-chip label size="small" v-if="item.code">{{ item.code }}</v-chip>
				</div>
				<div>
					<InventoryUtilCategory
						:id="<number>item.categoryId"
						#default="{title}"
					>
						<b>{{ title }}-</b>
					</InventoryUtilCategory>
					<span>{{ item.title }}</span>
				</div>
			</div>
		</v-card-title>
		<v-divider></v-divider>
		<v-card-text class="pa-2  d-flex flex-row">
			<div class="d-flex flex-column ga-1">
				<UtilImage
					:width="300"
					:height="300"
					:border="false"
					:src="item.avatarUrl || ''"
				/>
				<UtilNoteView
					:height="70"
					:width="300"
					:note="item.description || ''"
				/>
			</div>
			<v-sheet max-width="300" class=" text-body-2 pa-2">
				<v-text-field
					reverse
					:label="$t('quantitySell')"
					variant="outlined"
					density="comfortable"
					type="number"
				>
					<template #prepend>
						<div class="text-body-2 d-flex flex-row align-center">{{$t('currentQuantity')}}: <v-sheet width="80" class="text-end">
							<v-chip class="font-weight-bold">x {{ item.quantity }}</v-chip></v-sheet></div>
					</template>
					<template #append-inner>
						P
					</template>
				</v-text-field>
				<v-text-field
					reverse
					:label="$t('weightSell')"
					variant="outlined"
					density="comfortable"
					type="number"
				>
					<template #prepend>
						<div class="text-body-2 d-flex flex-row align-center">
							{{$t('currentWeight')}}:
							<v-sheet width="80" class="text-end">{{item.weight}}</v-sheet>
						</div>
					</template>
					<template #append-inner>
						Tl
					</template>
				</v-text-field>
				<v-text-field
					reverse
					:label="$t('weightSell')"
					variant="outlined"
					density="comfortable"
					type="number"
					v-model="item.netLevel"
					
				>
					<template #prepend>
						<div class="text-body-2 d-flex flex-row align-center">{{$t('material')}}:
							<v-sheet width="68" class="text-end"><v-chip>{{ item.materialCode }}</v-chip></v-sheet>
						</div>
					</template>
					<template #append-inner>
						%
					</template>
				</v-text-field>
				<v-text-field
					reverse
					:label="$t('laborCost')"
					variant="outlined"
					density="comfortable"
					type="number"
				>
					<template #prepend>
							<v-sheet width="135" class="text-end"></v-sheet>
					</template>
					<template #append-inner>
						$
					</template>
				</v-text-field>
			</v-sheet>
		</v-card-text>
		<v-divider></v-divider>
		<v-card-actions>
			<v-btn
				:text="$t('close')"
				@click="emit('close')"
			/>
			<v-spacer/>
			<v-btn
				variant="flat"
				:text="$t('submit')"
				@click="emit('add', submittedItem)"
			/>
		</v-card-actions>
	</v-card>
</template>

<style scoped>

</style>