<script
	setup
	lang="ts"
>
const {back} = useRouter()
</script>

<template>
	<v-empty-state
		min-width="500"
		:action-text="$t('back')+ $t('page') +$t('main')"
		image="/svg/connection.svg"
		title="មិនមានសិទ្ធគ្រប់គ្រង!"
		@click:action="back"
	></v-empty-state>
</template>

<style scoped>

</style>