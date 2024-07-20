<script setup lang="ts">
// const prop = defineProps<{
// 	jewelryId: number
// }>();

</script>

<template>
	<v-card>
		<v-card-text>
			<v-timeline
				density="compact"
				side="end"
			>

				<v-timeline-item
					class="mb-6"
					hide-dot
				>
					<span>TODAY</span>
				</v-timeline-item>

				<v-timeline-item
					class="mb-4"
					dot-color="grey"
					size="small"
				>
					<div class="d-flex justify-space-between flex-grow-1">
						<div>
							This order was archived.
						</div>
						<div class="flex-shrink-0">
							15:26 EDT
						</div>
					</div>
				</v-timeline-item>

				<v-timeline-item
					class="mb-4"
					dot-color="primary"
					size="small"
				>
					<div class="d-flex justify-space-between flex-grow-1">
						<div>
							<v-chip
								class="ms-0"
								color="purple"
								size="small"
								label
							>
								APP
							</v-chip>
							Digital Downloads fulfilled 1 item.
						</div>
						<div class="flex-shrink-0">
							15:25 EDT
						</div>
					</div>
				</v-timeline-item>

				<v-timeline-item
					class="mb-4"
					dot-color="grey"
					size="small"
				>
					<div class="d-flex justify-space-between flex-grow-1">
						<div>
							Order confirmation email was sent to John Leider (john@google.com).
						</div>
						<div class="flex-shrink-0">
							15:25 EDT
						</div>
					</div>
				</v-timeline-item>

				<v-timeline-item
					class="mb-4"
					hide-dot
				>
					<v-btn
						variant="outlined"
					>
						Resend Email
					</v-btn>
				</v-timeline-item>

				<v-timeline-item
					class="mb-4"
					dot-color="grey"
					size="small"
				>
					<div class="d-flex justify-space-between flex-grow-1">
						<div>
							A $15.00 USD payment was processed on PayPal Express Checkout
						</div>
						<div class="flex-shrink-0">
							15:25 EDT
						</div>
					</div>
				</v-timeline-item>

				<v-timeline-item
					dot-color="grey"
					size="small"
				>
					<div class="d-flex justify-space-between flex-grow-1">
						<div>
							John Leider placed this order on Online Store (checkout #1937432132572).
						</div>
						<div class="flex-shrink-0">
							15:25 EDT
						</div>
					</div>
				</v-timeline-item>
			</v-timeline>
		</v-card-text>
	</v-card>
</template>

<style scoped>

</style>