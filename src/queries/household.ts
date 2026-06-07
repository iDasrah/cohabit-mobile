import {HouseholdCreation} from "@/types/household";
import {useMutation} from "@tanstack/react-query";
import {checkInviteCode, createHousehold, joinHousehold} from "@/api/household";

export function useCreateHousehold() {
    return useMutation({
        mutationFn: async ({household}: { household: HouseholdCreation }) => createHousehold(household),
    });
}

export function useJoinHousehold() {
    return useMutation({
        mutationFn: async ({code}: { code: string }) => joinHousehold(code),
    });
}

export function useCheckInviteCode() {
    return useMutation({
        mutationFn: async ({code}: { code: string }) => checkInviteCode(code),
    })
}