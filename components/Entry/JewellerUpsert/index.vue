<script setup lang="ts">
interface Props {
  entry: any;
}

const props = defineProps<Props>();
const entryCategoryMap = await useEntryCategory().map();
const staffs = await useStaff().list();
const staffMap = await useStaff().map();
const emit = defineEmits(['close'])
</script>

<template>
  <v-card width="400">
    <v-card-title
        class="text-body-2 font-weight-bold"
    >
      កំណត់ឈ្មោះជាង (
      {{ entry.entryNumber }}
      <v-chip
          size="small"
          class="font-weight-bold"
          :append-icon="entryCategoryMap[entry.categoryId].icon"
          :text="entryCategoryMap[entry.categoryId].title"
          :color="entryCategoryMap[entry.categoryId].color"
      ></v-chip>
      )
    </v-card-title>
    <v-divider></v-divider>
    <v-card-text class="pa-0">
      <v-list class="pa-0 overflow-y-auto" height="400">
        <template v-for="(jw, i) in entry.jewellerIds">
          <v-list-item >
            <template #prepend>
              <v-avatar size="40">
                <UtilImage :src="staffMap[jw]?.avatarUrl || ''" size="40"/>
              </v-avatar>
            </template>
            <template #title >
              {{staffMap[jw]?.name || $t('undefined')}} {{`${staffMap[jw]?.nickname ? '('+ staffMap[jw].nickname + ')' : ''}`}}
            </template>
            <template #append>
              <v-btn
                  icon="mdi-close"
                  density="compact"
                  variant="tonal"
                  size="small"
                  color="error"
                  :title="$t('remove')"
              ></v-btn>
            </template>
          </v-list-item>
          <v-divider></v-divider>
        </template>
      </v-list>
    </v-card-text>
    <v-divider></v-divider>
    <v-card-actions>
      <v-btn
          variant="text"
          :text="$t('close')"
          @click="emit('close')"
      ></v-btn>
      <v-spacer></v-spacer>
      <v-btn variant="flat">{{ $t('add') }}</v-btn>
    </v-card-actions>
  </v-card>
</template>

<style scoped>

</style>