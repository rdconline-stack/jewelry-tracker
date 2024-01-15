<script setup lang="ts">
const dialog = ref(false);
const submit: Ref<any> = ref(
    {
      send_to: null,
      jewelries: [],
    }
);

provide('submit', submit);
const onSelectedJw = (event: any) => {
  submit.value.jewelries.push(event);
}

const search = ()=>{
  console.log(submit.value.jewelries);
}
</script>

<template>
  <div class="d-flex flex-row pa-3 align-center">
    <v-sheet width="220" class="pr-1">
      <v-dialog width="auto">
        <template v-slot:activator="{props}">
          <v-text-field
              variant="outlined"
              density="comfortable"
              label="វត្ថុធាតុនឹង ទឹក(%)"
              hide-details
          >
            <template v-slot:append-inner>
              <v-btn icon="mdi-arrow-up-box" variant="text" v-bind="props"></v-btn>
            </template>
          </v-text-field>
        </template>
        <template v-slot:default>
          <v-card width="400">
            <v-card-title class="text-body-1">
              ពត៏មានវត្ថុធាតុ
            </v-card-title>
            <v-divider></v-divider>
            <v-card-text class="pa-3">
              <v-row dense="">
                <v-col>
                  <v-select
                      label="វត្ថុធាតុ"
                      density="compact"
                      color="primary"
                      variant="outlined"
                  >
                  </v-select>
                </v-col>
                <v-col>
                  <v-text-field
                      label="ភាគរយ"
                      density="compact"
                      color="primary"
                      variant="outlined"
                      type="number"
                  >
                    <template v-slot:append-inner>
                      %
                    </template>
                  </v-text-field>
                </v-col>
              </v-row>
              <v-row dense="">
                <v-col>
                  <v-text-field
                      label="ទម្ងន់"
                      color="primary"
                      variant="outlined"
                      type="number"
                  >
                    <template v-slot:append-inner>
                      lbs
                    </template>
                  </v-text-field>
                </v-col>
              </v-row>
            </v-card-text>
            <v-divider></v-divider>
            <v-card-actions>
              <v-btn block="">
                filter
              </v-btn>
            </v-card-actions>
          </v-card>
        </template>
      </v-dialog>
    </v-sheet>
    <v-sheet width="200">
      <v-text-field
          variant="outlined"
          density="comfortable"
          hide-details
          label="SEARCH"
          append-inner-icon="mdi-magnify"
      ></v-text-field>
    </v-sheet>
    <v-sheet class="pl-1">
      <v-btn
          variant="flat"
          icon="mdi-magnify"
          @click="search"
      ></v-btn>
    </v-sheet>
    <v-sheet class="flex-fill text-end">
      <v-dialog
          v-model="dialog"
          fullscreen=""
          :scrim="false"
          transition="dialog-bottom-transition"
      >
        <template v-slot:activator="{props}">
          <v-btn v-bind="props" prepend-icon="mdi-plus" text="add list" color="indigo" variant="flat"
                 size="large"></v-btn>
        </template>
        <v-card>
          <v-toolbar
              density="comfortable"
          >
            <v-btn
                icon
                dark
                @click="dialog = false"
            >
              <v-icon>mdi-close</v-icon>
            </v-btn>
            <v-toolbar-title class="text-body-1">បង្កើតបញ្ជីជាង</v-toolbar-title>
            <v-spacer></v-spacer>
            <v-toolbar-items>

            </v-toolbar-items>
          </v-toolbar>
          <v-row dense="" class="ma-0">
            <v-col cols="7">
              <JewelryTable
                  @selected=onSelectedJw
              />
            </v-col>
            <v-divider vertical=""></v-divider>
            <v-col>
              <EntryPickedTable

              />
            </v-col>

          </v-row>

        </v-card>
      </v-dialog>
    </v-sheet>
  </div>
  <v-divider></v-divider>
  <EntryTable/>
</template>

<style scoped>
.dialog-bottom-transition-enter-active,
.dialog-bottom-transition-leave-active {
  transition: transform .2s ease-in-out;
}
</style>