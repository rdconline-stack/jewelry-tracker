<script
	setup
	lang="ts"
>
type Shape = {
	id: number,
	shapeName: string,
	avatarUrl: string,
	isWidthEqual: boolean,
}
const prop = defineProps<{ shapeName: string }>();

const shapes = useState<any[]>('stoneShape', () => {
	return []
});
const shape = computed<Shape>(() => {
	if (shapes.value && shapes.value.length > 0) {
		return shapes.value.find((sh: any) => sh.shapeName == prop.shapeName)
	}
	return {}
});

</script>

<template>
	<slot :shape="shape"/>
</template>

<style scoped>

</style>