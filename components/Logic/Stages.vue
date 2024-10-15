<script
	setup
	lang="ts"
>
const stages = ['CASTING', 'ASSEMBLY', 'SETTING', 'FINISHING', 'FINISHED'];
</script >

<template >
	<slot
		:stages="stages"
	/>
</template >
<style scoped>

</style >