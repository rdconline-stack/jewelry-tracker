<script
	setup
	lang="ts"
>
const props = withDefaults(defineProps<{
	width?: number,
	height?: number | 'auto',
	item: any,
	picked?: boolean,
}>(), {
	width: 206,
	height: 'auto',
	picked: false,
});

const emit = defineEmits<{
	(e: 'selected'): void;
}>()
const showPrice = defineModel('showPrice', {default: true})
</script>

<template>
	<v-hover
		#="{
		props, isHovering
	}"
	>

		<v-card
			@click="emit('selected')"
			v-bind="props"
			:border="!isHovering"
			:height
			:width
			:elevation="isHovering? 3 : 0"
			rounded
			class="pa-1 pb-0 cursor-pointer text-body-2"
		>
			<LogicStoneByShapeName
				:id="item.shapeId"
				#default="{shape}"
			>
				<div class="d-flex flex-row justify-space-between">
					<div class="d-flex flex-column">
						<div class="text-caption">
							{{ item.code }}
						</div>
						<LogicStoneByStoneTypeId
							:id="item.typeId"
							#default="{stone}"
						>
							<div class="font-weight-bold">{{ stone?.name }}</div>
						</LogicStoneByStoneTypeId>
						<div class="pt-1">
							<v-avatar
								v-tooltip:top="shape?.shapeName.toUpperCase()"
								variant="text"
								tile
								size="x-small"
								:image="useImageUrl(shape?.avatarUrl, 80, 80,'120')"
							></v-avatar>
							<span
								class="text-capitalize"
							>{{ item.color }}</span>
						</div>
					</div>
					<v-badge
						offset-y="5"
						offset-x="5"
						color="success"
						icon="mdi-check"
						:model-value="picked"
					>
						<UtilImgWithHover
							height="80"
							width="80"
							init-size="180"
							:src="item.avatarUrl"
						/>
					</v-badge>
				</div>
				<div class="d-flex flex-row">
					<div class="font-weight-bold text-primary">
						{{ formatNum(item.length, 'standard', 1)
						}} mm
					</div>
					<span v-if="!shape.isWidthEqual"> x{{ formatNum(item.width, 'standard', 1) }}
							x{{ formatNum(item.depth, 'standard', 1) }}</span>
				</div>
			</LogicStoneByShapeName>
			<v-divider class="mx-2 mt-2"/>
			<v-card-actions class="d-flex flex-row justify-space-evenly pa-0 pt-1">
				<div class="d-flex flex-column align-center ">
					<div>
						<b class="text-accent">{{ formatNum(item.weight, 'standard', 2) }}</b>ct
					</div>

					<div v-if="showPrice">
						<v-chip
							label
							color="accent"
							size="small"
							:variant="item.priceAsWeight > 0 ?'elevated': 'text'"
						>{{ formatCurrency(item.priceAsWeight, 'standard', 1) }}
						</v-chip>
					</div>
				</div>
				<div>≈</div>
				<div class="d-flex flex-column align-center">
					<div>
						<b class="text-primary">{{ formatNum(item.quantity) }}</b>p
					</div>

					<div v-if="showPrice">
						<v-chip
							label
							color="primary"
							size="small"
							:variant="item.priceAsQuantity > 0 ?'elevated': 'text'"
						>{{ formatCurrency(item.priceAsQuantity, 'standard', 1) }}
						</v-chip>
					</div>
				</div>
			</v-card-actions>
		</v-card>
	</v-hover>
</template>

<style scoped>

</style>