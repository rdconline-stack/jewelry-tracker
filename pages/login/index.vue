<script setup>

definePageMeta({
	layout: false
});
const redirect = useState('redirect');
if (redirect.value) {
	navigateTo(redirect.value);
} else {
	const res = await useAuthFetch('api/login', {
		body: useRoute().query,
		method: 'post'
	});
	if (res && res['loginToken']) {
		navigateTo({
			name: 'login-qr',
			query: {
				token: res['loginToken'],
				user_id: res['userId'],
			}
		})
	}
}
</script>
<template>
	<div class="h-screen bg-blue-grey-lighten-5 d-flex flex-row justify-center ma-auto">
		<UtilLoading text="Logging........!"/>
	</div>
</template>

<style scoped>

</style>