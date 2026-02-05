export const storageService = {
  get(key) {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    } catch (error) {
      console.error(
        `"${key}" kalitini localStorage dan olishda xatolik:`,
        error,
      );
      return null;
    }
  },

  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.error(
        `"${key}" kalitini localStorage ga saqlashda xatolik:`,
        error,
      );
      return false;
    }
  },

  remove(key) {
    try {
      localStorage.removeItem(key);
      return true;
    } catch (error) {
      console.error(
        `"${key}" kalitini localStorage dan o'chirishda xatolik:`,
        error,
      );
      return false;
    }
  },

  clear() {
    try {
      localStorage.clear();
      return true;
    } catch (error) {
      console.error("localStorage ni tozalashda xatolik:", error);
      return false;
    }
  },

  has(key) {
    return localStorage.getItem(key) !== null;
  },
};
