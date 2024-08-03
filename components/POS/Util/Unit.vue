<script setup lang="ts">
import type {ObtainableItem} from "~/types/pos";

const item = defineModel<ObtainableItem>('item');
</script>

<template>
	<div v-if="item" class="d-flex flex-column align-end">
		<div>
			<v-chip size="small" v-if="item.quantity" class="font-weight-bold">x{{ item.quantity }}</v-chip>
			<UtilMaterialView
				size="small"
				:code="item.materialCode"
				:level="item.netLevel"
			/>
		</div>
		<div>
			{{$t('weight')}}: {{item.weight}}
			<template v-if="item.netLevel">x
				<span class="text-orange-accent-4">
					{{ item.netLevel }}%
				</span> =
				<span class="text-indigo font-weight-bold" v-tooltip="'ទម្ងន់សុទ្ធ'">{{ item.weight * item.netLevel / 100 }}</span>
			</template>
		</div>
	</div>
</template>

<style scoped>

</style>