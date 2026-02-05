import { storageService } from "./storageService";

const API_BASE_URL = "https://jsonplaceholder.typicode.com";
const STORAGE_KEY = "foydalanuvchilar_malumoti";
const CACHE_DAVOMIYLIGI = 10 * 60 * 1000;

const keshYaroqlimi = () => {
  const oxirgiYuklash = storageService.get("users_oxirgi_yuklash");
  if (!oxirgiYuklash) return false;
  return Date.now() - oxirgiYuklash < CACHE_DAVOMIYLIGI;
};

export const getFoydalanuvchilar = async () => {
  try {
    const mahalliyFoydalanuvchilar = storageService.get(STORAGE_KEY) || [];

    if (mahalliyFoydalanuvchilar.length > 0 && keshYaroqlimi()) {
      return mahalliyFoydalanuvchilar;
    }

    const response = await fetch(`${API_BASE_URL}/users`);
    if (!response.ok) {
      throw new Error(`HTTP xatolik! holat: ${response.status}`);
    }

    const apiFoydalanuvchilar = await response.json();
    storageService.set(STORAGE_KEY, apiFoydalanuvchilar);
    storageService.set("users_oxirgi_yuklash", Date.now());

    return apiFoydalanuvchilar;
  } catch (error) {
    console.error("Foydalanuvchilarni yuklashda xatolik:", error);
    const keshlangan = storageService.get(STORAGE_KEY);
    return keshlangan || [];
  }
};

export const getFoydalanuvchiById = async (id) => {
  const foydalanuvchilar = await getFoydalanuvchilar();
  const foydalanuvchi = foydalanuvchilar.find((f) => f.id === parseInt(id));

  if (foydalanuvchi) {
    return foydalanuvchi;
  }

  try {
    const response = await fetch(`${API_BASE_URL}/users/${id}`);
    if (!response.ok) throw new Error("Foydalanuvchi topilmadi");
    return await response.json();
  } catch (error) {
    console.error("Foydalanuvchini yuklashda xatolik:", error);
    throw error;
  }
};

export const getFoydalanuvchiPostlari = async (userId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/users/${userId}/posts`);
    if (!response.ok) throw new Error("Postlarni yuklash amalga oshmadi");
    return await response.json();
  } catch (error) {
    console.error("Foydalanuvchi postlarini yuklashda xatolik:", error);
    return [];
  }
};

export const getFoydalanuvchiAlbumlari = async (userId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/users/${userId}/albums`);
    if (!response.ok) throw new Error("Albumlarni yuklash amalga oshmadi");
    return await response.json();
  } catch (error) {
    console.error("Foydalanuvchi albumlarini yuklashda xatolik:", error);
    return [];
  }
};

export const getFoydalanuvchiTodolari = async (userId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/users/${userId}/todos`);
    if (!response.ok) throw new Error("Todolarni yuklash amalga oshmadi");
    return await response.json();
  } catch (error) {
    console.error("Foydalanuvchi todolarini yuklashda xatolik:", error);
    return [];
  }
};

export const foydalanuvchilarniQidirish = async (sorov) => {
  const foydalanuvchilar = await getFoydalanuvchilar();
  const kichikSorov = sorov.toLowerCase();

  return foydalanuvchilar.filter(
    (f) =>
      f.name.toLowerCase().includes(kichikSorov) ||
      f.email.toLowerCase().includes(kichikSorov) ||
      f.username.toLowerCase().includes(kichikSorov),
  );
};
