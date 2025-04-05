<script
	setup
	lang="ts"
>
const users = await useUser().list();
const prop = defineProps<{
	userIds?: any
}>();
const usersFiltered = computed(() => {
	let filterUsers = users.value;
	if (prop.userIds) {
		filterUsers = filterUsers.filter((user: any) => prop.userIds.includes(user.id));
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