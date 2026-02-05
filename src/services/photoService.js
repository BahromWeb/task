import { storageService } from "./storageService";

const API_BASE_URL = "https://jsonplaceholder.typicode.com";
const STORAGE_KEY = "rasmlar_malumoti";
const CACHE_DAVOMIYLIGI = 15 * 60 * 1000;

const keshYaroqlimi = () => {
  const oxirgiYuklash = storageService.get("photos_oxirgi_yuklash");
  if (!oxirgiYuklash) return false;
  return Date.now() - oxirgiYuklash < CACHE_DAVOMIYLIGI;
};

export const getRasmlar = async (limit = 50) => {
  try {
    const mahalliyRasmlar = storageService.get(STORAGE_KEY) || [];

    if (mahalliyRasmlar.length > 0 && keshYaroqlimi()) {
      return mahalliyRasmlar.slice(0, limit);
    }

    const response = await fetch(`${API_BASE_URL}/photos?_limit=${limit}`);
    if (!response.ok) {
      throw new Error(`HTTP xatolik! holat: ${response.status}`);
    }

    const apiRasmlar = await response.json();
    storageService.set(STORAGE_KEY, apiRasmlar);
    storageService.set("photos_oxirgi_yuklash", Date.now());

    return apiRasmlar;
  } catch (error) {
    console.error("Rasmlarni yuklashda xatolik:", error);
    const keshlangan = storageService.get(STORAGE_KEY);
    return keshlangan ? keshlangan.slice(0, limit) : [];
  }
};

export const getRasmById = async (id) => {
  try {
    const response = await fetch(`${API_BASE_URL}/photos/${id}`);
    if (!response.ok) throw new Error("Rasm topilmadi");
    return await response.json();
  } catch (error) {
    console.error("Rasmni yuklashda xatolik:", error);
    throw error;
  }
};

export const getAlbumRasmlari = async (albumId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/albums/${albumId}/photos`);
    if (!response.ok) throw new Error("Rasmlarni yuklash amalga oshmadi");
    return await response.json();
  } catch (error) {
    console.error("Album rasmlarini yuklashda xatolik:", error);
    return [];
  }
};

export const sahifaliRasmlar = async (sahifa = 1, sahifaHajmi = 20) => {
  try {
    const boshlanish = (sahifa - 1) * sahifaHajmi;
    const response = await fetch(
      `${API_BASE_URL}/photos?_start=${boshlanish}&_limit=${sahifaHajmi}`,
    );

    if (!response.ok) throw new Error("Rasmlarni yuklash amalga oshmadi");

    const rasmlar = await response.json();
    const jami = 5000; // JSONPlaceholder da jami 5000 ta rasm bor

    return {
      data: rasmlar,
      jami,
      jorySahifa: sahifa,
      sahifaHajmi,
      jamiSahifalar: Math.ceil(jami / sahifaHajmi),
    };
  } catch (error) {
    console.error("Rasmlarni sahifalashda xatolik:", error);
    return {
      data: [],
      jami: 0,
      jorySahifa: sahifa,
      sahifaHajmi,
      jamiSahifalar: 0,
    };
  }
};
