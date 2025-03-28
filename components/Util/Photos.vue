<script
	setup
	lang="ts"
>
interface Props {
	width?: number | string,
	height?: number | string,
	src?: Array<string> | string,
	isUpToDate?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
	width: 80,
	height: 80,
	isUpToUpdate: false
});
const srcArray = computed(() => {
	if (!props.src) {
		return [];
	}
	if (Array.isArray(props.src)) {
		return props.src.filter((s: string) => !!s);
	}
	const arr = props.src.split(';').filter((s: string) => !!s);
	if (props.isUpToDate) {
		return arr.reverse();
	}
	return arr;
})

</script>

<template>
	<v-dialog width="auto">
		<template v-slot:activator="{props}">
			<v-card
				:width="<number>width"
				:height="<number>height"
				:disabled="srcArray.length < 1"
				v-bind="props"
			>
				<UtilImage
					:cover="false"
					:width="width"
					:height="height"
					:src="srcArray[0]"
				>
					<template #hover>
						<slot name="hover"/>
					</template>
				</UtilImage>
			</v-card>
		</template>
		<template #default>
			<v-card
				min-width="1000"
			>
				<v-carousel>
					<template v-for="src in srcArray">
						<v-carousel-item
							:src="useImageUrl(src, 0, 0)"
							:lazy-src="useImageUrl(src, <number>width, <number>height)"
						>
							<template #default>
								<slot
									name="action"
									:url="src"
								></slot>
							</template>
						</v-carousel-item>
					</template>
				</v-carousel>
			</v-card>
		</template>
	</v-dialog>
</template>

<style scoped>

</style>