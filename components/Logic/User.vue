<script
	setup
	lang="ts"
>
const users = await useUser().list();
const prop = defineProps<{
	userIds?: any[]
}>();
const usersFiltered = computed(() => {
	let filterUsers = users.value;
	if (prop.userIds && prop.userIds.length > 0) {
		filterUsers = filterUsers.filter(user => (prop.userIds || []).includes(user.id));
	}
	return filterUsers
})

</script>

<template>
	<slot
		:users="users"
		:filteredUsers="usersFiltered"
	></slot>
</template>

<style scoped>

</style>