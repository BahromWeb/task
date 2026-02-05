import { storageService } from "./storageService";

const API_BASE_URL = "https://jsonplaceholder.typicode.com";
const STORAGE_KEY = "todolar_malumoti";
const CACHE_DAVOMIYLIGI = 5 * 60 * 1000;

const keshYaroqlimi = () => {
  const oxirgiYuklash = storageService.get("todos_oxirgi_yuklash");
  if (!oxirgiYuklash) return false;
  return Date.now() - oxirgiYuklash < CACHE_DAVOMIYLIGI;
};

export const getTodolar = async () => {
  try {
    const mahalliyTodolar = storageService.get(STORAGE_KEY) || [];

    if (mahalliyTodolar.length > 0 && keshYaroqlimi()) {
      return mahalliyTodolar;
    }

    const response = await fetch(`${API_BASE_URL}/todos`);
    if (!response.ok) {
      throw new Error(`HTTP xatolik! holat: ${response.status}`);
    }

    const apiTodolar = await response.json();
    storageService.set(STORAGE_KEY, apiTodolar);
    storageService.set("todos_oxirgi_yuklash", Date.now());

    return apiTodolar;
  } catch (error) {
    console.error("Todolarni yuklashda xatolik:", error);
    const keshlangan = storageService.get(STORAGE_KEY);
    return keshlangan || [];
  }
};

export const getTodoById = async (id) => {
  const todolar = await getTodolar();
  const todo = todolar.find((t) => t.id === parseInt(id));

  if (todo) {
    return todo;
  }

  try {
    const response = await fetch(`${API_BASE_URL}/todos/${id}`);
    if (!response.ok) throw new Error("Todo topilmadi");
    return await response.json();
  } catch (error) {
    console.error("Todoni yuklashda xatolik:", error);
    throw error;
  }
};

export const todoYaratish = async (todoMalumoti) => {
  if (!todoMalumoti.title) {
    throw new Error("Sarlavha majburiy");
  }

  try {
    const todolar = await getTodolar();
    const maksId =
      todolar.length > 0 ? Math.max(...todolar.map((t) => t.id)) : 0;

    const yangTodo = {
      id: maksId + 1,
      userId: todoMalumoti.userId || 1,
      title: todoMalumoti.title.trim(),
      completed: todoMalumoti.completed || false,
      createdAt: new Date().toISOString(),
      isLocal: true,
    };

    const yangilanganTodolar = [yangTodo, ...todolar];
    storageService.set(STORAGE_KEY, yangilanganTodolar);

    return yangTodo;
  } catch (error) {
    console.error("Todo yaratishda xatolik:", error);
    throw error;
  }
};

export const todoYangilash = async (id, todoMalumoti) => {
  try {
    const todolar = await getTodolar();
    const index = todolar.findIndex((t) => t.id === parseInt(id));

    if (index === -1) {
      throw new Error("Todo topilmadi");
    }

    const yangilanganTodo = {
      ...todolar[index],
      title: todoMalumoti.title.trim(),
      completed: todoMalumoti.completed,
      updatedAt: new Date().toISOString(),
    };

    todolar[index] = yangilanganTodo;
    storageService.set(STORAGE_KEY, todolar);

    return yangilanganTodo;
  } catch (error) {
    console.error("Todoni yangilashda xatolik:", error);
    throw error;
  }
};

export const todoHolatiniOzgartirish = async (id) => {
  try {
    const todolar = await getTodolar();
    const index = todolar.findIndex((t) => t.id === parseInt(id));

    if (index === -1) {
      throw new Error("Todo topilmadi");
    }

    todolar[index] = {
      ...todolar[index],
      completed: !todolar[index].completed,
      updatedAt: new Date().toISOString(),
    };

    storageService.set(STORAGE_KEY, todolar);
    return todolar[index];
  } catch (error) {
    console.error("Todo holatini o'zgartirishda xatolik:", error);
    throw error;
  }
};

export const todoOchirish = async (id) => {
  try {
    const todolar = await getTodolar();
    const todoId = parseInt(id);

    const todoMavjud = todolar.some((t) => t.id === todoId);
    if (!todoMavjud) {
      throw new Error("Todo topilmadi");
    }

    const filtrlangan = todolar.filter((t) => t.id !== todoId);
    storageService.set(STORAGE_KEY, filtrlangan);

    return true;
  } catch (error) {
    console.error("Todoni o'chirishda xatolik:", error);
    throw error;
  }
};

export const todolarniFilterlash = async (holat) => {
  const todolar = await getTodolar();

  if (holat === "completed") {
    return todolar.filter((t) => t.completed);
  } else if (holat === "active") {
    return todolar.filter((t) => !t.completed);
  }

  return todolar;
};
