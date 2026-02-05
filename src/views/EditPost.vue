<template>
  <q-page class="q-pa-md">
    <div class="row justify-center">
      <div class="col-12 col-md-8 col-lg-6">
        <q-card flat bordered v-if="!yuklanmoqda">
          <q-card-section class="bg-secondary text-white">
            <div class="text-h5 flex items-center">
              <q-icon name="edit" size="32px" class="q-mr-sm" />
              #{{ postId }} Postni Tahrirlash
            </div>
            <div class="text-subtitle2">
              Quyidagi post ma'lumotlarini yangilang
            </div>
          </q-card-section>

          <q-separator />

          <q-card-section class="q-pa-lg">
            <q-form @submit="formaniYuborish" class="q-gutter-md">
              <div>
                <label class="text-weight-medium text-grey-8 q-mb-xs block">
                  Sarlavha <span class="text-negative">*</span>
                </label>
                <q-input
                  v-model="forma.title"
                  outlined
                  placeholder="Post sarlavhasini kiriting"
                  :rules="[
                    (val) => !!val || 'Sarlavha majburiy',
                    (val) =>
                      val.length >= 3 ||
                      'Sarlavha kamida 3 ta belgidan iborat bo\'lishi kerak',
                    (val) =>
                      val.length <= 200 ||
                      'Sarlavha 200 ta belgidan oshmasligi kerak',
                  ]"
                  lazy-rules
                  counter
                  maxlength="200"
                >
                  <template v-slot:prepend>
                    <q-icon name="title" />
                  </template>
                </q-input>
              </div>

              <div>
                <label class="text-weight-medium text-grey-8 q-mb-xs block">
                  Mazmun <span class="text-negative">*</span>
                </label>
                <q-input
                  v-model="forma.body"
                  type="textarea"
                  outlined
                  placeholder="Post mazmunini kiriting"
                  rows="10"
                  :rules="[
                    (val) => !!val || 'Mazmun majburiy',
                    (val) =>
                      val.length >= 10 ||
                      'Mazmun kamida 10 ta belgidan iborat bo\'lishi kerak',
                    (val) =>
                      val.length <= 2000 ||
                      'Mazmun 2000 ta belgidan oshmasligi kerak',
                  ]"
                  lazy-rules
                  counter
                  maxlength="2000"
                >
                  <template v-slot:prepend>
                    <q-icon name="article" />
                  </template>
                </q-input>
              </div>

              <div v-if="forma.title || forma.body" class="q-mt-md">
                <q-separator class="q-mb-md" />
                <div class="text-weight-medium text-grey-8 q-mb-sm">
                  Ko'rib chiqish
                </div>
                <q-card flat bordered class="bg-grey-1">
                  <q-card-section>
                    <div class="text-h6 text-weight-medium q-mb-sm">
                      {{ forma.title || "Sarlavha yo'q" }}
                    </div>
                    <div class="text-grey-8" style="white-space: pre-wrap">
                      {{ forma.body || "Mazmun hali yo'q..." }}
                    </div>
                  </q-card-section>
                </q-card>
              </div>

              <q-banner v-if="aslPost" rounded class="bg-blue-1 text-blue-9">
                <template v-slot:avatar>
                  <q-icon name="info" color="blue" />
                </template>
                <div class="text-caption">
                  <div v-if="aslPost.createdAt">
                    Yaratilgan: {{ vaqtFormatlash(aslPost.createdAt) }}
                  </div>
                  <div v-if="aslPost.updatedAt">
                    Oxirgi yangilanish: {{ vaqtFormatlash(aslPost.updatedAt) }}
                  </div>
                </div>
              </q-banner>

              <div class="row q-gutter-sm q-mt-lg">
                <q-btn
                  type="submit"
                  color="secondary"
                  icon="save"
                  label="Postni Yangilash"
                  :loading="yuborilmoqda"
                  :disable="!ozgarishlarBor"
                  unelevated
                  class="col"
                />
                <q-btn
                  flat
                  color="grey-7"
                  icon="cancel"
                  label="Bekor Qilish"
                  :disable="yuborilmoqda"
                  @click="bekorQilish"
                  class="col"
                />
              </div>

              <div
                v-if="ozgarishlarBor"
                class="text-caption text-orange-9 text-center"
              >
                <q-icon name="warning" /> Saqlanmagan o'zgarishlaringiz bor
              </div>
            </q-form>
          </q-card-section>
        </q-card>

        <q-card flat bordered v-else>
          <q-card-section>
            <q-skeleton type="text" class="text-h5" />
            <q-skeleton type="text" width="60%" />
          </q-card-section>
          <q-card-section>
            <q-skeleton type="rect" height="200px" />
          </q-card-section>
        </q-card>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from "vue";
import { useRouter, useRoute } from "vue-router";
import { useQuasar } from "quasar";
import { getPostById, postYangilash } from "../services/postService";

const router = useRouter();
const route = useRoute();
const $q = useQuasar();

const yuklanmoqda = ref(true);
const yuborilmoqda = ref(false);
const postId = computed(() => route.params.id);
const aslPost = ref(null);

const forma = reactive({
  title: "",
  body: "",
});

const ozgarishlarBor = computed(() => {
  if (!aslPost.value) return false;
  return (
    forma.title !== aslPost.value.title || forma.body !== aslPost.value.body
  );
});

const postniYuklash = async () => {
  yuklanmoqda.value = true;
  try {
    const post = await getPostById(postId.value);
    aslPost.value = post;
    forma.title = post.title;
    forma.body = post.body;
  } catch (error) {
    $q.notify({
      type: "negative",
      message: "Postni yuklashda xatolik",
      caption: error.message,
    });
    router.push({ name: "posts" });
  } finally {
    yuklanmoqda.value = false;
  }
};

const vaqtFormatlash = (vaqtSatri) => {
  const vaqt = new Date(vaqtSatri);
  return vaqt.toLocaleString("uz-UZ");
};

const formaniYuborish = async () => {
  yuborilmoqda.value = true;
  try {
    await postYangilash(postId.value, {
      title: forma.title.trim(),
      body: forma.body.trim(),
    });

    $q.notify({
      type: "positive",
      message: "Post muvaffaqiyatli yangilandi!",
      icon: "check_circle",
    });

    router.push({ name: "detail", params: { id: postId.value } });
  } catch (error) {
    $q.notify({
      type: "negative",
      message: "Postni yangilashda xatolik",
      caption: error.message,
    });
  } finally {
    yuborilmoqda.value = false;
  }
};

const bekorQilish = () => {
  if (ozgarishlarBor.value) {
    $q.dialog({
      title: "O'zgarishlarni bekor qilasizmi?",
      message: "Saqlanmagan o'zgarishlaringiz bor. Chiqishni xohlaysizmi?",
      cancel: true,
      persistent: true,
      color: "warning",
    }).onOk(() => {
      router.push({ name: "detail", params: { id: postId.value } });
    });
  } else {
    router.push({ name: "detail", params: { id: postId.value } });
  }
};

onMounted(() => {
  postniYuklash();
});
</script>

<style scoped>
.block {
  display: block;
}
</style>
