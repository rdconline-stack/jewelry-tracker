<template >
	<h1 >Loading...</h1 >
</template >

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
</script >

<style scoped>

</style >