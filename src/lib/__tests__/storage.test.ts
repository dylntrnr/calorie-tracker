import { DEFAULT_STORE, loadStore, saveStore, STORAGE_KEY } from "../storage";

const mockStore = {
  ...DEFAULT_STORE,
  settings: { ...DEFAULT_STORE.settings, calorieGoal: 2500 },
};

describe("storage", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("saves and loads store", () => {
    saveStore(mockStore);
    const raw = window.localStorage.getItem(STORAGE_KEY);
    expect(raw).not.toBeNull();
    const loaded = loadStore();
    expect(loaded.settings.calorieGoal).toBe(2500);
  });

  it("falls back to default", () => {
    const loaded = loadStore();
    expect(loaded.settings.calorieGoal).toBe(DEFAULT_STORE.settings.calorieGoal);
  });
});
