<script setup lang="ts">
import {useDateFormat, useTimeAgo} from "@vueuse/core";


const {data: items} = await useFetch('/api/entry-stone-note');
</script>

<template>
  <div>
    <v-list height="450" class="pa-0 overflow-y-auto">
      <v-divider></v-divider>
      <v-dialog
          width="auto"
          persistent
      >
        <template v-slot:activator="{props}">
          <v-list-item
              class="px-2"
          >
            <v-btn
                block
                text="បន្ថែមត្បូង"
                variant="flat"
                color="indigo"
                append-icon="mid-plus"
                v-bind="props"
            ></v-btn>
          </v-list-item>
        </template>
        <template v-slot:default="{isActive}">
          <EntryAccessoryFormAddStoneNote
              @close="isActive.value = false"
          />
        </template>
      </v-dialog>
      <v-divider></v-divider>
      <template v-for="(item, i) in items">
        <v-list-item class="text-body-2">
          <template #default>
            <v-row dense align="center">
              <v-col cols="4">
                <div class="d-flex flex-row justify-space-around">
                  <div>{{ i + 1 }}-</div>
                  <div class="text-caption">
                    <p>
                      {{ useDateFormat(item.createdAt, 'Do/MMM/YY hh:mm A').value }}
                    </p>
                    <strong>{{ useTimeAgo(item.createdAt).value }}
                      ({{ useDateFormat(item.createdAt, 'dddd').value }})</strong>
                  </div>
                </div>
              </v-col>
              <v-col>
                <UtilImage
                    :height="60"
                    :width="60"
                    :src="item.photoUrl"
                    :dialog="true"
                />
              </v-col>
              <v-col>
                {{ item.length }}mm
              </v-col>
              <v-col>
                <strong
                    class="text-indigo"
                    :class="item.weight<0 ? 'text-error': ''"
                >
                  <span v-if="item.weight>0">+</span>
                  {{ item.weight }}L
                </strong>
              </v-col>
              <v-col>
                <UtilNoteView
                    :width="120"
                    :note="item.note"
                />
              </v-col>
              <v-col align="end">
                <v-menu location="left">
                  <template v-slot:activator="{props}">
                    <v-btn
                        icon="mdi-dots-vertical-circle-outline"
                        variant="text"
                        v-bind="props"
                    ></v-btn>
                  </template>
                  <template #default>
                    <v-list density="compact" class="pa-0" variant="text">
                      <v-list-item
                          base-color="indigo-darken-1"
                      >
                        <template v-slot:prepend>
                          លុប
                        </template>
                        <template v-slot:append>
                          <v-icon>mdi-delete</v-icon>
                        </template>
                      </v-list-item>
                    </v-list>
                  </template>
                </v-menu>
              </v-col>
            </v-row>
          </template>
        </v-list-item>
        <v-divider></v-divider>
      </template>
    </v-list>
  </div>
</template>

<style scoped>

</style>