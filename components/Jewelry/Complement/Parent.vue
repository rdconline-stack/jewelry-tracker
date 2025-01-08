<script
	setup
	lang="ts"
>
withDefaults(defineProps<{
	item: any;
	width?: number;
	imgWidth?: number;
	imgHeight?: number;
	
}>(), {
	width: 300,
	imgWidth: 90,
	imgHeight: 70,
})
</script>

<template>
	<v-card
		border
		:width="width"
		class="text-body-2 d-flex flex-row align-start ga-2 justify-start pa-1 bg-blue-lighten-5"
	>
		<div>
			<UtilImage
				:width="imgWidth"
				:height="imgHeight"
				:src="item.parentAvatarUrl"
				:dialog="true"
			/>
		</div>
		<div class="d-flex flex-column align-start">
			<strong>{{ item.parentCode }}</strong>
			<div
				class="text-caption"
			>
				<span v-if="item.grade">{{ $t('grade') }}: <b>{{ item.grade }}</b></span>
				<span v-if="item.size"> ,{{ $t('size') }}: <b>{{ item.size }}</b></span>
			</div>
			<div class="d-flex align-center">
				<v-chip
					size="small"
					v-if="item.materialCode"
					class="font-weight-bold"
					:color="item.materialCode.toUpperCase() === 'K' ?  'orange-darken-1' : 'blue'"
				>{{ item.materialCode }}-{{ item.netLevel }}%
				</v-chip>
				<span>ទម្ងន់៖<v-chip
					v-if="item.parentUpdatedWeight"
					size="small"
					color="indigo"
					variant="flat"
				>{{ item.parentUpdatedWeight }}</v-chip></span>
			</div>
		</div>
	</v-card>
</template>

<style scoped>

</style>