<script
	setup
	lang="ts"
>
type Shape = {
	id?: number,
	shapeName?: string,
	avatarUrl?: string,
	isWidthEqual?: boolean,
}
const prop = defineProps<Shape>();

const shapes = useState<any[]>('stoneShape', () => {
	return []
});
const shape = computed<Shape>(() => {
	if (!shapes.value) return {};
	return shapes.value.find((sh: any) => sh.shapeName == prop.shapeName || sh.id == prop.id)
});

</script>

<template>
	<slot :shape="shape"/>
</template>

<style scoped>

</style>