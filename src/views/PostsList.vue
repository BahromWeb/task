<template>
  <q-page class="q-pa-md">
    <div class="q-mb-md">
      <div class="row items-center justify-between q-mb-md">
        <div class="col-12 col-md-8">
          <h4 class="q-my-none text-h4 text-weight-bold text-grey-9">
            Barcha Postlar
          </h4>
          <p class="text-grey-7 q-mt-sm q-mb-none">
            Postlarni boshqarish va ko'rib chiqish
          </p>
        </div>
        <div class="col-12 col-md-4 text-right q-mt-md q-mt-md-none">
          <q-btn
            color="primary"
            icon="add"
            label="Post Yaratish"
            unelevated
            @click="$router.push({ name: 'create' })"
            class="full-width"
            style="max-width: 200px"
          />
        </div>
      </div>

      <q-card flat bordered class="q-mb-md">
        <q-card-section>
          <div class="row q-col-gutter-md items-center">
            <div class="col-12 col-md-8">
              <q-input
                v-model="qidiruvSorovi"
                outlined
                placeholder="Postlarni sarlavha yoki mazmun bo'yicha qidirish..."
                dense
                clearable
                @update:model-value="qidiruvBajarish"
              >
                <template v-slot:prepend>
                  <q-icon name="search" />
                </template>
              </q-input>
            </div>
            <div class="col-12 col-md-4">
              <q-select
                v-model="sahifaHajmi"
                :options="sahifaHajmiTanlovi"
                label="Sahifadagi postlar soni"
                outlined
                dense
                @update:model-value="sahifaHajmiOzgartirish"
              />
            </div>
          </div>
        </q-card-section>
      </q-card>
    </div>

    <q-card flat bordered>
      <q-card-section class="q-pa-none">
        <q-table
          flat
          :rows="filtrlanganPostlar"
          :columns="ustunlar"
          row-key="id"
          :loading="yuklanmoqda"
          :rows-per-page-options="[0]"
          hide-pagination
          class="postlar-jadvali"
        >
          <template v-slot:body-cell-title="props">
            <q-td :props="props">
              <div
                class="text-weight-medium text-primary cursor-pointer"
                @click="postKorish(props.row.id)"
              >
                {{ props.row.title }}
              </div>
            </q-td>
          </template>

          <template v-slot:body-cell-body="props">
            <q-td :props="props">
              <div class="text-grey-8 ellipsis-2-lines">
                {{ props.row.body }}
              </div>
            </q-td>
          </template>

          <template v-slot:body-cell-actions="props">
            <q-td :props="props">
              <div class="row q-gutter-xs justify-end">
                <q-btn
                  flat
                  dense
                  round
                  color="primary"
                  icon="visibility"
                  size="sm"
                  @click="postKorish(props.row.id)"
                >
                  <q-tooltip>Batafsil Ko'rish</q-tooltip>
                </q-btn>
                <q-btn
                  flat
                  dense
                  round
                  color="secondary"
                  icon="edit"
                  size="sm"
                  @click="postTahrirlash(props.row.id)"
                >
                  <q-tooltip>Tahrirlash</q-tooltip>
                </q-btn>
                <q-btn
                  flat
                  dense
                  round
                  color="negative"
                  icon="delete"
                  size="sm"
                  @click="ochirishTasdiqlash(props.row)"
                >
                  <q-tooltip>O'chirish</q-tooltip>
                </q-btn>
              </div>
            </q-td>
          </template>

          <template v-slot:loading>
            <q-inner-loading showing color="primary" />
          </template>

          <template v-slot:no-data>
            <div
              class="full-width row flex-center text-grey-7 q-gutter-sm q-pa-lg"
            >
              <q-icon size="2em" name="info" />
              <span class="text-h6">
                {{
                  qidiruvSorovi
                    ? "Qidiruvga mos post topilmadi"
                    : "Hozircha postlar yo'q"
                }}
              </span>
            </div>
          </template>
        </q-table>
      </q-card-section>

      <q-card-section v-if="jamiSahifalar > 1">
        <div class="row justify-center">
          <q-pagination
            v-model="jorySahifa"
            :max="jamiSahifalar"
            :max-pages="7"
            direction-links
            boundary-links
            color="primary"
            @update:model-value="sahifaOzgartirish"
          />
        </div>
        <div class="text-center text-grey-7 q-mt-sm">
          {{ boshlanishElemeti }} dan {{ tugashElementi }} gacha, jami
          {{ jamiElementlar }} ta post
        </div>
      </q-card-section>
    </q-card>

    <div class="row justify-center q-mt-lg">
      <q-btn
        flat
        color="warning"
        icon="refresh"
        label="API Ma'lumotini Tiklash"
        @click="tiklashTasdiqlash"
      >
        <q-tooltip
          >Mahalliy o'zgarishlarni tozalash va API dan qayta yuklash</q-tooltip
        >
      </q-btn>
    </div>
  </q-page>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { useRouter } from "vue-router";
import { useQuasar } from "quasar";
import {
  sahifaliPostlar,
  postOchirish,
  apiMalumotiniTiklash,
  postlarniQidirish,
} from "../services/postService";

const router = useRouter();
const $q = useQuasar();

const yuklanmoqda = ref(false);
const postlar = ref([]);
const jorySahifa = ref(1);
const sahifaHajmi = ref(10);
const jamiElementlar = ref(0);
const jamiSahifalar = ref(0);
const qidiruvSorovi = ref("");
const qidiruvNatijalari = ref([]);

const sahifaHajmiTanlovi = [5, 10, 20, 50];

const ustunlar = [
  {
    name: "id",
    required: true,
    label: "ID",
    align: "left",
    field: "id",
    sortable: true,
    style: "width: 80px",
  },
  {
    name: "title",
    required: true,
    label: "Sarlavha",
    align: "left",
    field: "title",
    sortable: true,
  },
  {
    name: "body",
    label: "Mazmun",
    align: "left",
    field: "body",
    style: "max-width: 400px",
  },
  {
    name: "actions",
    label: "Amallar",
    align: "right",
    style: "width: 150px",
  },
];

const filtrlanganPostlar = computed(() => {
  return qidiruvSorovi.value ? qidiruvNatijalari.value : postlar.value;
});

const boshlanishElementi = computed(() => {
  return jamiElementlar.value === 0
    ? 0
    : (jorySahifa.value - 1) * sahifaHajmi.value + 1;
});

const tugashElementi = computed(() => {
  const tugash = jorySahifa.value * sahifaHajmi.value;
  return tugash > jamiElementlar.value ? jamiElementlar.value : tugash;
});

const postlarYuklash = async () => {
  yuklanmoqda.value = true;
  try {
    const natija = await sahifaliPostlar(jorySahifa.value, sahifaHajmi.value);
    postlar.value = natija.data;
    jamiElementlar.value = natija.jami;
    jamiSahifalar.value = natija.jamiSahifalar;
  } catch (error) {
    $q.notify({
      type: "negative",
      message: "Postlarni yuklashda xatolik",
      caption: error.message,
    });
  } finally {
    yuklanmoqda.value = false;
  }
};

const qidiruvBajarish = async (qiymat) => {
  if (!qiymat || qiymat.trim() === "") {
    qidiruvNatijalari.value = [];
    return;
  }

  try {
    qidiruvNatijalari.value = await postlarniQidirish(qiymat);
  } catch (error) {
    console.error("Qidiruv xatoligi:", error);
  }
};

const sahifaOzgartirish = (sahifa) => {
  jorySahifa.value = sahifa;
  postlarYuklash();
  window.scrollTo({ top: 0, behavior: "smooth" });
};

const sahifaHajmiOzgartirish = (qiymat) => {
  sahifaHajmi.value = qiymat;
  jorySahifa.value = 1;
  postlarYuklash();
};

const postKorish = (id) => {
  router.push({ name: "detail", params: { id } });
};

const postTahrirlash = (id) => {
  router.push({ name: "edit", params: { id } });
};

const ochirishTasdiqlash = (post) => {
  $q.dialog({
    title: "O'chirishni Tasdiqlash",
    message: `"${post.title}" postini o'chirishni xohlaysizmi?`,
    cancel: true,
    persistent: true,
    color: "negative",
  }).onOk(async () => {
    await postniOchirish(post.id);
  });
};

const postniOchirish = async (id) => {
  yuklanmoqda.value = true;
  try {
    await postOchirish(id);
    $q.notify({
      type: "positive",
      message: "Post muvaffaqiyatli o'chirildi",
      icon: "check_circle",
    });
    await postlarYuklash();
  } catch (error) {
    $q.notify({
      type: "negative",
      message: "Postni o'chirishda xatolik",
      caption: error.message,
    });
  } finally {
    yuklanmoqda.value = false;
  }
};

const tiklashTasdiqlash = () => {
  $q.dialog({
    title: "Ma'lumotni Tiklash",
    message:
      "Bu barcha mahalliy o'zgarishlarni tozalaydi va API dan ma'lumotni qayta yuklaydi. Ishonchingiz komilmi?",
    cancel: true,
    persistent: true,
    color: "warning",
  }).onOk(async () => {
    await malumotniTiklash();
  });
};

const malumotniTiklash = async () => {
  $q.loading.show({ message: "Ma'lumot tiklanmoqda..." });
  try {
    await apiMalumotiniTiklash();
    jorySahifa.value = 1;
    qidiruvSorovi.value = "";
    await postlarYuklash();
    $q.notify({
      type: "positive",
      message: "Ma'lumot muvaffaqiyatli tiklandi",
      icon: "check_circle",
    });
  } catch (error) {
    $q.notify({
      type: "negative",
      message: "Ma'lumotni tiklashda xatolik",
      caption: error.message,
    });
  } finally {
    $q.loading.hide();
  }
};

onMounted(() => {
  postlarYuklash();
});
</script>

<style scoped>
.postlar-jadvali {
  box-shadow: none;
}

.ellipsis-2-lines {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
}

.cursor-pointer {
  cursor: pointer;
}

.cursor-pointer:hover {
  text-decoration: underline;
}
</style>
