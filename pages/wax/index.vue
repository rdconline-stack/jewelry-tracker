<script
	setup
	lang="ts"
>
const itemPerPage = ref(10)
const height = ref(175);
const col = ref(2)
const filter = ref<any>({
	materialCode: 'K',
	netLevel: 65
})
</script>

<template>
	<TestTSX msg="Chhorn Sarun"/>
</template>

<style scoped>

</style>