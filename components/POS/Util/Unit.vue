<script setup lang="ts">
import type {Product} from "~/types/inventory";

const item = defineModel<Product>('item');
</script>

<template>
	<div v-if="item" class="d-flex flex-column align-end ga-1">
		<div>
			<UtilMaterialView
				variant="flat"
				size="small"
				:code="item.materialCode"
				:level="item.netLevel"
			/>
		</div>
		<div>
			<b>{{ item.weight }}</b>
			<template v-if="item.netLevel"> x
				<span class="text-orange-accent-4">
					{{ item.netLevel }}%
				</span> =
				<span
					class="text-indigo font-weight-bold"
					v-tooltip="'ទម្ងន់សុទ្ធ'"
				>{{ item.weight * item.netLevel / 100 }}</span>
			</template>
		</div>
	</div>
</template>

<style scoped>

</style>