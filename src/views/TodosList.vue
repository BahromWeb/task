<template>
  <q-page padding>
    <div class="page-header q-mb-lg">
      <div class="row items-center justify-between">
        <div class="row items-center q-gutter-sm">
          <CheckSquare :size="32" :stroke-width="2" class="text-primary" />
          <div>
            <h4 class="text-h4 text-weight-bold q-ma-none">
              Topshiriqlar (Todos)
            </h4>
            <p class="text-body2 text-grey-7 q-mt-sm">
              Barcha topshiriqlarni boshqaring
            </p>
          </div>
        </div>
        <q-btn
          unelevated
          color="primary"
          label="Yangi topshiriq"
          icon="add"
          @click="yangisiYaratish"
        />
      </div>
    </div>

    <q-card flat bordered class="q-mb-md">
      <q-card-section>
        <div class="row q-col-gutter-md items-center">
          <div class="col-12 col-md-6">
            <q-input
              v-model="qidiruvMatni"
              outlined
              dense
              placeholder="Topshiriq qidirish..."
            >
              <template v-slot:prepend>
                <q-icon name="search" />
              </template>
            </q-input>
          </div>
          <div class="col-12 col-md-6">
            <q-btn-toggle
              v-model="filter"
              spread
              unelevated
              toggle-color="primary"
              :options="[
                { label: 'Barchasi', value: 'all' },
                { label: 'Faol', value: 'active' },
                { label: 'Bajarilgan', value: 'completed' },
              ]"
              @update:model-value="todolarniFilterlash"
            />
          </div>
        </div>
      </q-card-section>
    </q-card>

    <div v-if="yuklanmoqda" class="row justify-center q-py-xl">
      <q-spinner color="primary" size="3em" />
    </div>

    <div v-else-if="filtrlangaTodolar.length > 0" class="q-gutter-sm">
      <q-card
        v-for="todo in filtrlangaTodolar"
        :key="todo.id"
        flat
        bordered
        class="todo-card"
      >
        <q-card-section class="row items-center">
          <q-checkbox
            :model-value="todo.completed"
            color="positive"
            @update:model-value="holatniOzgartirish(todo.id)"
            class="q-mr-md"
          />
          <div class="col">
            <span
              :class="todo.completed ? 'text-strike text-grey-7' : 'text-body1'"
            >
              {{ todo.title }}
            </span>
            <div class="text-caption text-grey-6" v-if="todo.isLocal">
              <q-chip dense size="sm" color="blue-2" text-color="blue-9">
                Mahalliy
              </q-chip>
            </div>
          </div>
          <q-btn
            flat
            dense
            round
            color="primary"
            icon="edit"
            @click="tahrirlash(todo)"
          >
            <q-tooltip>Tahrirlash</q-tooltip>
          </q-btn>
          <q-btn
            flat
            dense
            round
            color="negative"
            icon="delete"
            @click="ochirish(todo.id)"
          >
            <q-tooltip>O'chirish</q-tooltip>
          </q-btn>
        </q-card-section>
      </q-card>
    </div>

    <q-card v-else flat bordered class="text-center q-py-xl">
      <q-card-section>
        <q-icon name="task_alt" size="4em" color="grey-5" />
        <p class="text-h6 text-grey-7 q-mt-md">Topshiriqlar topilmadi</p>
      </q-card-section>
    </q-card>

    <q-dialog v-model="dialogOchiq" persistent>
      <q-card style="min-width: 400px">
        <q-card-section>
          <div class="text-h6">
            {{ tahrirlanadigan ? "Topshiriqni tahrirlash" : "Yangi topshiriq" }}
          </div>
        </q-card-section>

        <q-card-section>
          <q-input
            v-model="forma.title"
            outlined
            label="Topshiriq nomi *"
            :rules="[
              (val) => (val && val.length > 0) || 'Topshiriq nomi majburiy',
            ]"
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
import { useQuasar } from "quasar";
import {
  getTodolar,
  todoYaratish,
  todoYangilash,
  todoOchirish,
  todoHolatiniOzgartirish,
  todolarniFilterlash as filterTodos,
} from "../services/todoService";

const $q = useQuasar();

const todolar = ref([]);
const yuklanmoqda = ref(true);
const dialogOchiq = ref(false);
const saqlanmoqda = ref(false);
const tahrirlanadigan = ref(null);
const qidiruvMatni = ref("");
const filter = ref("all");

const forma = ref({
  title: "",
  completed: false,
});

const filtrlangaTodolar = computed(() => {
  let natija = todolar.value;

  // Qidiruv filtri
  if (qidiruvMatni.value) {
    const qidiruv = qidiruvMatni.value.toLowerCase();
    natija = natija.filter((t) => t.title.toLowerCase().includes(qidiruv));
  }

  return natija;
});

const todolarniYuklash = async () => {
  try {
    yuklanmoqda.value = true;
    todolar.value = await getTodolar();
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

const todolarniFilterlash = async () => {
  try {
    yuklanmoqda.value = true;
    todolar.value = await filterTodos(filter.value);
  } catch (err) {
    console.error("Filtrlashda xatolik:", err);
  } finally {
    yuklanmoqda.value = false;
  }
};

const yangisiYaratish = () => {
  tahrirlanadigan.value = null;
  forma.value = {
    title: "",
    completed: false,
  };
  dialogOchiq.value = true;
};

const tahrirlash = (todo) => {
  tahrirlanadigan.value = todo;
  forma.value = {
    title: todo.title,
    completed: todo.completed,
  };
  dialogOchiq.value = true;
};

const saqlash = async () => {
  if (!forma.value.title.trim()) {
    $q.notify({
      type: "warning",
      message: "Topshiriq nomi majburiy",
    });
    return;
  }

  try {
    saqlanmoqda.value = true;

    if (tahrirlanadigan.value) {
      await todoYangilash(tahrirlanadigan.value.id, forma.value);
      $q.notify({
        type: "positive",
        message: "Topshiriq yangilandi",
      });
    } else {
      await todoYaratish(forma.value);
      $q.notify({
        type: "positive",
        message: "Topshiriq yaratildi",
      });
    }

    dialogOchiq.value = false;
    await todolarniYuklash();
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

const holatniOzgartirish = async (id) => {
  try {
    await todoHolatiniOzgartirish(id);
    await todolarniYuklash();
  } catch (err) {
    $q.notify({
      type: "negative",
      message: "Xatolik yuz berdi",
      caption: err.message,
    });
  }
};

const ochirish = async (id) => {
  $q.dialog({
    title: "Tasdiqlash",
    message: "Topshiriqni o'chirishni xohlaysizmi?",
    cancel: true,
    persistent: true,
  }).onOk(async () => {
    try {
      await todoOchirish(id);
      $q.notify({
        type: "positive",
        message: "Topshiriq o'chirildi",
      });
      await todolarniYuklash();
    } catch (err) {
      $q.notify({
        type: "negative",
        message: "Xatolik yuz berdi",
        caption: err.message,
      });
    }
  });
};

onMounted(() => {
  todolarniYuklash();
});
</script>

<style scoped>
.todo-card {
  transition: all 0.2s ease;
}

.todo-card:hover {
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}

.page-header {
  border-left: 4px solid var(--q-primary);
  padding-left: 16px;
}
</style>
