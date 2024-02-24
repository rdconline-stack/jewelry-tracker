<script setup>

const prop = defineProps(['label', 'compact'])
const emit = defineEmits(['selected', 'clear']);
const staffGroups = await useStaff().groupList();
const staffs = await useStaff().list();
const selectedStaff = ref(null);
const user = computed(() => {
  if (selectedStaff.value) {
    return `${selectedStaff.value.name} ${selectedStaff.value.nickname? ('(' + selectedStaff.value.nickname + ')') : ''}`;
  }
  return '';
});
const filter = ref({
  search: null,
  group: null
});
const filteredStaffs = computed(() => {
  let filtered = staffs.value;
  if(filter.value.group) {
    filtered = filtered.filter(fi => fi.groupCode === filter.value.group);
  }
  if(filter.value.search) {
    filtered = filtered.filter(fi => (fi.name + (fi.nickname ?? '')).toLowerCase().includes(filter.value.search.toLocaleString().trim()))
  }
  return filtered;
});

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
        selectedStaff = null;
        emit('clear')
      }"
  >
    <template v-slot:append-inner>
      <v-dialog width="auto" persistent="">
        <template v-slot:activator="{props}">
          <v-btn
              size="small"
              :icon="selectedStaff ? 'mdi-account-check' : 'mdi-account-arrow-up'"
              v-bind="props"
              :color="selectedStaff ? 'indigo' : 'warning'"
              :disabled="selectedStaff !== null"
              variant="text"
          ></v-btn>
        </template>
        <template v-slot:default="{isActive}">
          <v-card width="450">
            <v-card-title class="text-body-1">
              {{ label || '?' }}
            </v-card-title>
            <v-divider></v-divider>
            <v-row dense class="ma-0">
              <v-col cols="6">
                <v-select
                    variant="outlined"
                    density="compact"
                    label="ក្រុមការងារ"
                    :items="staffGroups"
                    item-value="code"
                    item-title="description"
                    clearable=""
                    hide-details
                    v-model="filter.group"
                ></v-select>
              </v-col>
              <v-col>
                <v-text-field
                    variant="outlined"
                    density="compact"
                    label="Search"
                    hide-details
                    clearable=""
                    v-model="filter.search"
                >
                </v-text-field>
              </v-col>
            </v-row>
            <v-card-text class="pa-1">
              <v-list
                  density="comfortable"
                  height="450"
                  border
                  class="pa-0 overflow-y-auto"
                  @update:selected="(event) => {
                    selectedStaff = event[0];
                  }"
              >

                <template
                    v-for="(item, i) in filteredStaffs"
                >
                  <v-list-item
                      :value="item"
                      color="indigo"
                  >
                    <template v-slot:prepend>{{ i + 1 }}. &nbsp;</template>
                    <template v-slot:title>
                      <strong>
                        {{ item.name }}
                        <span v-if="item.nickname">({{item.nickname}})</span>
                      </strong>
                    </template>
                    <template v-slot:subtitle>
                      {{ item.role }}
                    </template>
                    <template v-slot:append>
                      <v-avatar size="50" :color="item.gender === 'M' ? 'blue':'red'">
                        <UtilImage
                            v-if="item.avatarUrl"
                            cover=""
                            size="50"
                            :src="item.avatarUrl"
                        ></UtilImage>
                        <span v-else>{{item.name[0]}}</span>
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
                  :disabled="selectedStaff === null"
                  @click="()=> {
                    isActive.value = false;
                    emit('selected', selectedStaff.id);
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