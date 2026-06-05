import {HouseholdCreation} from "@/types/household";
import {useMutation} from "@tanstack/react-query";
import {createHousehold} from "@/api/household";

export function useCreateHousehold() {
    return useMutation({
        mutationFn: async ({household}: {household: HouseholdCreation}) => createHousehold(household),
    });
}