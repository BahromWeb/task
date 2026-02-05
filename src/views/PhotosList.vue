<template>
  <q-page padding>
    <div class="page-header q-mb-lg">
      <h4 class="text-h4 text-weight-bold q-ma-none">🖼️ Rasmlar Galereyasi</h4>
      <p class="text-body2 text-grey-7 q-mt-sm">
        JSONPlaceholder rasmlar to'plami
      </p>
    </div>

    <q-card flat bordered class="q-mb-md">
      <q-card-section>
        <div class="row items-center justify-between">
          <div class="text-body2">
            Jami: <strong>{{ jamiRasmlar }}</strong> ta rasm
          </div>
          <q-pagination
            v-model="jorySahifa"
            :max="jamiSahifalar"
            :max-pages="7"
            direction-links
            boundary-links
            @update:model-value="rasmlarniYuklash"
          />
        </div>
      </q-card-section>
    </q-card>

    <div v-if="yuklanmoqda" class="row justify-center q-py-xl">
      <q-spinner color="primary" size="3em" />
    </div>

    <div v-else-if="rasmlar.length > 0" class="row q-col-gutter-md">
      <div
        v-for="rasm in rasmlar"
        :key="rasm.id"
        class="col-6 col-sm-4 col-md-3 col-lg-2"
      >
        <q-card
          flat
          bordered
          class="rasm-card cursor-pointer"
          @click="rasmniOchish(rasm)"
        >
          <q-img :src="rasm.thumbnailUrl" :ratio="1" loading="lazy">
            <template v-slot:loading>
              <div class="row justify-center items-center full-height">
                <q-spinner color="white" size="32px" />
              </div>
            </template>
            <div
              class="absolute-bottom text-subtitle2 text-center glass-effect"
            >
              #{{ rasm.id }}
            </div>
          </q-img>
          <q-tooltip>
            {{ rasm.title }}
          </q-tooltip>
        </q-card>
      </div>
    </div>

    <q-card v-else flat bordered class="text-center q-py-xl">
      <q-card-section>
        <q-icon name="photo" size="4em" color="grey-5" />
        <p class="text-h6 text-grey-7 q-mt-md">Rasmlar topilmadi</p>
      </q-card-section>
    </q-card>

    <q-dialog v-model="rasmDialogi" maximized>
      <q-card v-if="tanlanganRasm">
        <q-bar class="bg-primary text-white">
          <div class="text-subtitle1">{{ tanlanganRasm.title }}</div>
          <q-space />
          <q-btn dense flat icon="download" @click="rasmniYuklash" />
          <q-btn dense flat icon="close" v-close-popup />
        </q-bar>

        <q-card-section class="q-pa-none bg-black">
          <div class="row justify-center items-center" style="min-height: 90vh">
            <q-img
              :src="tanlanganRasm.url"
              fit="contain"
              style="max-width: 100%; max-height: 90vh"
            >
              <template v-slot:loading>
                <div class="row justify-center items-center full-height">
                  <q-spinner color="white" size="3em" />
                </div>
              </template>
            </q-img>
          </div>
        </q-card-section>

        <q-card-section class="bg-grey-2">
          <div class="row q-col-gutter-md">
            <div class="col">
              <div class="text-caption text-grey-7">Rasm ID</div>
              <div class="text-body1">{{ tanlanganRasm.id }}</div>
            </div>
            <div class="col">
              <div class="text-caption text-grey-7">Album ID</div>
              <div class="text-body1">
                <a
                  @click="albumgaOtish(tanlanganRasm.albumId)"
                  class="text-primary cursor-pointer"
                >
                  {{ tanlanganRasm.albumId }}
                </a>
              </div>
            </div>
          </div>
        </q-card-section>
      </q-card>
    </q-dialog>
  </q-page>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import { useQuasar } from "quasar";
import { sahifaliRasmlar } from "../services/photoService";

const router = useRouter();
const $q = useQuasar();

const rasmlar = ref([]);
const yuklanmoqda = ref(true);
const jorySahifa = ref(1);
const sahifaHajmi = ref(30);
const jamiRasmlar = ref(5000);
const jamiSahifalar = ref(0);
const rasmDialogi = ref(false);
const tanlanganRasm = ref(null);

const rasmlarniYuklash = async () => {
  try {
    yuklanmoqda.value = true;
    const natija = await sahifaliRasmlar(jorySahifa.value, sahifaHajmi.value);

    rasmlar.value = natija.data;
    jamiRasmlar.value = natija.jami;
    jamiSahifalar.value = natija.jamiSahifalar;
  } catch (err) {
    $q.notify({
      type: "negative",
      message: "Xatolik yuz berdi",
      caption: err.message,
    });
  } finally {
    yuklanmoqda.value = false;
  }
};

const rasmniOchish = (rasm) => {
  tanlanganRasm.value = rasm;
  rasmDialogi.value = true;
};

const albumgaOtish = (albumId) => {
  rasmDialogi.value = false;
  router.push(`/albums/${albumId}`);
};

const rasmniYuklash = () => {
  if (tanlanganRasm.value) {
    window.open(tanlanganRasm.value.url, "_blank");
  }
};

onMounted(() => {
  rasmlarniYuklash();
});
</script>

<style scoped>
.rasm-card {
  transition: all 0.3s ease;
  overflow: hidden;
}

.rasm-card:hover {
  transform: scale(1.05);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
}

.page-header {
  border-left: 4px solid var(--q-primary);
  padding-left: 16px;
}

.glass-effect {
  background: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(10px);
  padding: 4px;
}
</style>
