<template>
  <q-page padding>
    <div class="page-header q-mb-lg">
      <div class="row items-center justify-between">
        <div>
          <h4 class="text-h4 text-weight-bold q-ma-none">📚 Albumlar</h4>
          <p class="text-body2 text-grey-7 q-mt-sm">Barcha albumlar ro'yxati</p>
        </div>
        <q-btn
          unelevated
          color="primary"
          label="Yangi album"
          icon="add"
          @click="yangisiYaratish"
        />
      </div>
    </div>

    <q-card flat bordered class="q-mb-md">
      <q-card-section>
        <q-input
          v-model="qidiruvMatni"
          outlined
          dense
          placeholder="Album qidirish..."
        >
          <template v-slot:prepend>
            <q-icon name="search" />
          </template>
        </q-input>
      </q-card-section>
    </q-card>

    <div v-if="yuklanmoqda" class="row justify-center q-py-xl">
      <q-spinner color="primary" size="3em" />
    </div>

    <div v-else-if="filtrlangaAlbumlar.length > 0" class="row q-col-gutter-md">
      <div
        v-for="album in filtrlangaAlbumlar"
        :key="album.id"
        class="col-12 col-sm-6 col-md-4 col-lg-3"
      >
        <q-card flat bordered class="album-card full-height cursor-pointer">
          <q-card-section @click="batafsil(album.id)" class="text-center">
            <q-icon name="photo_album" size="64px" color="primary" />
            <div class="text-subtitle1 text-weight-medium q-mt-md">
              {{ album.title }}
            </div>
            <div class="text-caption text-grey-6" v-if="album.isLocal">
              <q-chip dense size="sm" color="blue-2" text-color="blue-9">
                Mahalliy
              </q-chip>
            </div>
          </q-card-section>

          <q-separator />

          <q-card-actions align="center">
            <q-btn
              flat
              dense
              color="primary"
              icon="edit"
              @click.stop="tahrirlash(album)"
            >
              <q-tooltip>Tahrirlash</q-tooltip>
            </q-btn>
            <q-btn
              flat
              dense
              color="negative"
              icon="delete"
              @click.stop="ochirish(album.id)"
            >
              <q-tooltip>O'chirish</q-tooltip>
            </q-btn>
          </q-card-actions>
        </q-card>
      </div>
    </div>

    <q-card v-else flat bordered class="text-center q-py-xl">
      <q-card-section>
        <q-icon name="photo_album" size="4em" color="grey-5" />
        <p class="text-h6 text-grey-7 q-mt-md">Albumlar topilmadi</p>
      </q-card-section>
    </q-card>

    <q-dialog v-model="dialogOchiq" persistent>
      <q-card style="min-width: 400px">
        <q-card-section>
          <div class="text-h6">
            {{ tahrirlanadigan ? "Albumni tahrirlash" : "Yangi album" }}
          </div>
        </q-card-section>

        <q-card-section>
          <q-input
            v-model="forma.title"
            outlined
            label="Album nomi *"
            :rules="[(val) => (val && val.length > 0) || 'Album nomi majburiy']"
          />
        </q-card-section>

        <q-card-actions align="right">
          <q-btn flat label="Bekor qilish" color="grey" v-close-popup />
          <q-btn
            unelevated
            :label="tahrirlanadigan ? 'Yangilash' : 'Yaratish'"
            color="primary"
            @click="saqlash"
            :loading="saqlanmoqda"
          />
        </q-card-actions>
      </q-card>
    </q-dialog>
  </q-page>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { useRouter } from "vue-router";
import { useQuasar } from "quasar";
import {
  getAlbumlar,
  albumYaratish,
  albumYangilash,
  albumOchirish,
} from "../services/albumService";

const router = useRouter();
const $q = useQuasar();

const albumlar = ref([]);
const yuklanmoqda = ref(true);
const dialogOchiq = ref(false);
const saqlanmoqda = ref(false);
const tahrirlanadigan = ref(null);
const qidiruvMatni = ref("");

const forma = ref({
  title: "",
});

const filtrlangaAlbumlar = computed(() => {
  if (!qidiruvMatni.value) return albumlar.value;

  const qidiruv = qidiruvMatni.value.toLowerCase();
  return albumlar.value.filter((a) => a.title.toLowerCase().includes(qidiruv));
});

const albumlarniYuklash = async () => {
  try {
    yuklanmoqda.value = true;
    albumlar.value = await getAlbumlar();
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

const yangisiYaratish = () => {
  tahrirlanadigan.value = null;
  forma.value = { title: "" };
  dialogOchiq.value = true;
};

const tahrirlash = (album) => {
  tahrirlanadigan.value = album;
  forma.value = { title: album.title };
  dialogOchiq.value = true;
};

const saqlash = async () => {
  if (!forma.value.title.trim()) {
    $q.notify({
      type: "warning",
      message: "Album nomi majburiy",
    });
    return;
  }

  try {
    saqlanmoqda.value = true;

    if (tahrirlanadigan.value) {
      await albumYangilash(tahrirlanadigan.value.id, forma.value);
      $q.notify({
        type: "positive",
        message: "Album yangilandi",
      });
    } else {
      await albumYaratish(forma.value);
      $q.notify({
        type: "positive",
        message: "Album yaratildi",
      });
    }

    dialogOchiq.value = false;
    await albumlarniYuklash();
  } catch (err) {
    $q.notify({
      type: "negative",
      message: "Xatolik yuz berdi",
      caption: err.message,
    });
  } finally {
    saqlanmoqda.value = false;
  }
};

const ochirish = async (id) => {
  $q.dialog({
    title: "Tasdiqlash",
    message: "Albumni o'chirishni xohlaysizmi?",
    cancel: true,
    persistent: true,
  }).onOk(async () => {
    try {
      await albumOchirish(id);
      $q.notify({
        type: "positive",
        message: "Album o'chirildi",
      });
      await albumlarniYuklash();
    } catch (err) {
      $q.notify({
        type: "negative",
        message: "Xatolik yuz berdi",
        caption: err.message,
      });
    }
  });
};

const batafsil = (id) => {
  router.push(`/albums/${id}`);
};

onMounted(() => {
  albumlarniYuklash();
});
</script>

<style scoped>
.album-card {
  transition: all 0.3s ease;
}

.album-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);
}

.page-header {
  border-left: 4px solid var(--q-primary);
  padding-left: 16px;
}
</style>
