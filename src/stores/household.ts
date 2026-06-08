import {create} from "zustand";
import {createJSONStorage, persist} from "zustand/middleware/persist";
import {createMMKV} from "react-native-mmkv";

const store = createMMKV();
const storage = {
    setItem: (name: string, value: string) => store.set(name, value),
    getItem: (name: string) => store.getString(name) || null,
    removeItem: (name: string) => store.remove(name),
}

interface HouseholdStoreState {
    currentHouseholdId: string | null;
}

interface HouseholdStoreActions {
    setCurrentHousehold: (id: string) => void;
    clearCurrentHousehold: () => void;
}

type HouseholdStore = HouseholdStoreState & HouseholdStoreActions;

export const useHouseholdStore = create<HouseholdStore>()(persist(set => (
    {
        currentHouseholdId: null,
        setCurrentHousehold: (id: string) => set({ currentHouseholdId: id }),
        clearCurrentHousehold: () => set({ currentHouseholdId: null }),
    }),
    {
        name: "household-store",
        storage: createJSONStorage(() => storage),
    }
));