<script
	setup
	lang="ts"
>
const props = withDefaults(defineProps<{
	width?: number | string,
	height?: number | 'auto',
	item: any,
	border?: boolean,
}>(), {
	width: 206,
	height: 'auto',
	border: false,
});

</script>

<template>
	<v-hover #="{props, isHovering}">
		<v-card
			v-bind="props"
			:border="!isHovering && border"
			:height
			:min-width="width"
			:elevation="isHovering? 2 : 0"
			rounded
			class="cursor-pointer text-body-2 d-flex flex-row align-center ga-1 pa-1"
		>
			<UtilImgWithHover
				height="70"
				width="70"
				init-size="180"
				:src="item.avatarUrl"
			/>
			<LogicStoneByShapeName
				:id="item.shapeId"
				#default="{shape}"
			>
				<div class="d-flex flex-column align-start justify-center font-10">
					<LogicStoneByStoneTypeId
						:id="item.typeId"
						#default="{stone}"
					>
						<div class="font-weight-bold">{{ stone.name }} <span class="text-caption">
							({{ item.code }})
						</span></div>
					</LogicStoneByStoneTypeId>
					<div class="pt-1">
						<v-avatar
							v-tooltip:top="shape.shapeName.toUpperCase()"
							variant="text"
							tile
							size="x-small"
							:image="useImageUrl(shape?.avatarUrl, 80, 80,'120')"
						></v-avatar>
						<span
							class="text-capitalize"
						>{{ item.color }}</span>
					</div>
					<div class="d-flex flex-row">
						<div class="font-weight-bold text-primary">
							{{ formatNum(item.length, 'standard', 1) }} mm
						</div>
						<span v-if="!shape.isWidthEqual"> x{{ formatNum(item.width, 'standard', 1) }}
							x{{ formatNum(item.depth, 'standard', 1) }}</span>
					</div>
				</div>

			</LogicStoneByShapeName>
		</v-card>
	</v-hover>
</template>

<style scoped>
.font-10 {
	@media print {
		font-size: 10px;
	}
}
</style>