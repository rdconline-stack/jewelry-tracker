<script setup>
const prop = defineProps(['label', 'compact'])
const emit = defineEmits(['selected', 'clear']);
const {data: users} = await useFetch('/api/user');
const selectedUser = ref(null);
const roles = ref(['Assembly', 'Designer', 'Setting']);
const user = computed(() => {
  if (selectedUser.value) {
    return selectedUser.value.firstName + ' ' + selectedUser.value.lastName;
  }
  return '';
})

</script>

<template>
  <v-text-field
      variant="outlined"
      :density="compact ? 'compact' : 'comfortable'"
      :label="label"
      hide-details
      readonly=""
      :model-value="user"
      clearable=""
      @click:clear="()=> {
        selectedUser = null;
        emit('clear')
      }"
  >
    <template v-slot:append-inner>
      <v-dialog width="auto" persistent="">
        <template v-slot:activator="{props}">
          <v-btn
              size="small"
              :icon="selectedUser ? 'mdi-account-check' : 'mdi-account-arrow-up'"
              v-bind="props"
              :color="selectedUser ? 'indigo' : 'warning'"
              :disabled="selectedUser !== null"
              variant="text"
          ></v-btn>
        </template>
        <template v-slot:default="{isActive}">
          <v-card width="450">
            <v-card-title class="text-body-1">
              {{ label || '?' }}
            </v-card-title>
            <v-divider></v-divider>
            <div class="d-flex flex-row align-center pa-2">
              <v-select
                  variant="outlined"
                  density="compact"
                  label="Role"
                  :items="roles"
                  clearable=""
                  hide-details
              ></v-select>
              &nbsp;
              <v-text-field
                  variant="outlined"
                  density="compact"
                  label="Search"
                  hide-details
                  clearable=""
              >
              </v-text-field>
            </div>
            <v-card-text class="pa-1">
              <v-list
                  density="comfortable"
                  height="450"
                  border
                  class="pa-0 overflow-y-auto"
                  @update:selected="(event) => {
                    selectedUser = event[0];
                  }"
              >

                <template
                    v-for="(item, i) in users"
                >
                  <v-list-item
                      :value="item"
                      color="indigo"
                  >
                    <template v-slot:prepend>{{ i + 1 }}. &nbsp;</template>
                    <template v-slot:title>
                      <strong>
                        {{ item.firstName + ' ' + item.lastName }}
                      </strong>
                    </template>
                    <template v-slot:subtitle>
                      {{ item.role }}
                    </template>
                    <template v-slot:append>
                      <v-avatar size="50">
                        <v-img
                            v-if="item.avatarUrl"
                            cover=""
                            :src="item.avatarUrl"
                        ></v-img>
                      </v-avatar>
                    </template>
                  </v-list-item>
                  <v-divider></v-divider>
                </template>

              </v-list>

            </v-card-text>
            <v-divider></v-divider>
            <v-card-actions>
              <v-btn
                  @click="isActive.value = false"
              >close
              </v-btn>
              <v-spacer></v-spacer>
              <v-btn
                  variant="flat"
                  :disabled="selectedUser === null"
                  @click="()=> {
                    isActive.value = false;
                    emit('selected', selectedUser.id);
                  }"
              >
                select
              </v-btn>
            </v-card-actions>
          </v-card>
        </template>
      </v-dialog>
    </template>
  </v-text-field>
</template>

<style scoped>

</style>