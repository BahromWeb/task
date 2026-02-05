<template>
  <q-page class="q-pa-md">
    <div class="row justify-center">
      <div class="col-12 col-md-8 col-lg-6">
        <q-card flat bordered>
          <q-card-section class="bg-primary text-white">
            <div class="text-h5 flex items-center">
              <q-icon name="add_circle" size="32px" class="q-mr-sm" />
              Yangi Post Yaratish
            </div>
            <div class="text-subtitle2">
              Yangi post yaratish uchun ma'lumotlarni kiriting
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

              <div class="row q-gutter-sm q-mt-lg">
                <q-btn
                  type="submit"
                  color="primary"
                  icon="save"
                  label="Post Yaratish"
                  :loading="yuklanmoqda"
                  unelevated
                  class="col"
                />
                <q-btn
                  flat
                  color="grey-7"
                  icon="cancel"
                  label="Bekor Qilish"
                  :disable="yuklanmoqda"
                  @click="bekorQilish"
                  class="col"
                />
              </div>
            </q-form>
          </q-card-section>
        </q-card>

        <q-card flat bordered class="q-mt-md bg-blue-1">
          <q-card-section>
            <div
              class="text-weight-medium text-blue-9 q-mb-sm flex items-center"
            >
              <q-icon name="lightbulb" size="20px" class="q-mr-sm" />
              Ajoyib postlar yozish uchun maslahatlar
            </div>
            <ul class="q-pl-md text-blue-9">
              <li>Aniq va tushunarli sarlavha ishlating</li>
              <li>Mazmunni to'g'ri formatlang</li>
              <li>Xabaringizni qisqa va aniq yozing</li>
              <li>Nashr qilishdan oldin tekshirib ko'ring</li>
            </ul>
          </q-card-section>
        </q-card>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { ref, reactive } from "vue";
import { useRouter } from "vue-router";
import { useQuasar } from "quasar";
import { postYaratish } from "../services/postService";

const router = useRouter();
const $q = useQuasar();

const yuklanmoqda = ref(false);

const forma = reactive({
  title: "",
  body: "",
});

const formaniYuborish = async () => {
  yuklanmoqda.value = true;
  try {
    const yangPost = await postYaratish({
      title: forma.title.trim(),
      body: forma.body.trim(),
    });

    $q.notify({
      type: "positive",
      message: "Post muvaffaqiyatli yaratildi!",
      icon: "check_circle",
      caption: `#${yangPost.id} raqamli post yaratildi`,
    });

    // Yangi postga o'tish
    router.push({ name: "detail", params: { id: yangPost.id } });
  } catch (error) {
    $q.notify({
      type: "negative",
      message: "Post yaratishda xatolik",
      caption: error.message,
    });
  } finally {
    yuklanmoqda.value = false;
  }
};

const bekorQilish = () => {
  if (forma.title || forma.body) {
    $q.dialog({
      title: "O'zgarishlarni bekor qilasizmi?",
      message: "Saqlanmagan o'zgarishlaringiz bor. Chiqishni xohlaysizmi?",
      cancel: true,
      persistent: true,
      color: "warning",
    }).onOk(() => {
      router.push({ name: "posts" });
    });
  } else {
    router.push({ name: "posts" });
  }
};
</script>

<style scoped>
.block {
  display: block;
}
</style>
