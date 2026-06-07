import {HouseholdCreation} from "@/types/household";
import {useMutation, useQuery} from "@tanstack/react-query";
import {checkInviteCode, createHousehold, getHouseholdDetails, joinHousehold} from "@/api/household";
import {useToastStore} from "@/stores/toast";

export function useGetHouseholdDetails(householdId: string) {
    return useQuery({
        queryKey: ["households", householdId],
        queryFn: async () => getHouseholdDetails(householdId),
    })
}

export function useCreateHousehold() {
    return useMutation({
        mutationFn: async ({household}: { household: HouseholdCreation }) => createHousehold(household),
        onError: (error) => useToastStore.getState().showToast(error.message, "error"),
    });
}

export function useJoinHousehold() {
    return useMutation({
        mutationFn: async ({code}: { code: string }) => joinHousehold(code),
        onError: (error) => useToastStore.getState().showToast(error.message, "error"),
    });
}

export function useCheckInviteCode() {
    return useMutation({
        mutationFn: async ({code}: { code: string }) => checkInviteCode(code),
        onError: (error) => useToastStore.getState().showToast(error.message, "error"),
    })
}