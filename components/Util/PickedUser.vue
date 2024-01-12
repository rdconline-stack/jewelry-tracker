<script setup lang="ts">
import type {User} from "~/utils/util";

const prop = defineProps(['label'])
const users = await useFetch<User>('/api/user');
const selectedUser = ref(null);
const roles = ref(['Assembly', 'Designer', 'Setting'])
</script>

<template>
  <v-text-field
      variant="outlined"
      density="comfortable"
      :label="label"
      hide-details
  >
    <template v-slot:append>
      <v-dialog width="auto" persistent="">
        <template v-slot:activator="{props}">
          <v-btn
              :icon="selectedUser? 'mdi-account-check' : 'mdi-account-search'"
              v-bind="props"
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
                    console.log(event[0]);
                  }"
              >

                <template
                    v-for="(item, i) in users.data.value"
                >
                  <v-list-item
                      :value="item"
                      color="indigo"
                  >
                    <template v-slot:prepend>{{ i + 1 }}. &nbsp;</template>
                    <template v-slot:title>
                      <strong>
                        {{ item.firstname + ' ' + item.lastname }}
                      </strong>
                    </template>
                    <template v-slot:subtitle>
                      {{ item.role }}
                    </template>
                    <template v-slot:append>
                      <v-avatar size="40" v-if="item.avatar_url">
                        <v-img
                            cover=""
                            :src="item.avatar_url"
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
              >close</v-btn>
              <v-spacer></v-spacer>
              <v-btn
                  variant="flat"
                  disabled=""
                  @click="()=> {
                    isActive.value = false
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