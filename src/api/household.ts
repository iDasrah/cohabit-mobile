import {Household, HouseholdCreation, InviteCodeCheckResponse} from "@/types/household";
import {authClient} from "@/lib/auth-client";
import {HouseholdMember} from "@/types/householdMember";

const API_URL = `${process.env.EXPO_PUBLIC_API_URL}/api/households`;

export async function checkInviteCode(code: string) {
    try {
        const response = await fetch(`${API_URL}/invite/check/${code}`);

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || "Failed to check invite code");
        }

        return await response.json() as InviteCodeCheckResponse;
    } catch (error) {
        console.error("Error checking invite code:", error);
        throw error;
    }
}

export async function createHousehold(household: HouseholdCreation) {
    const {data: session} = await authClient.getSession();
    const token = session?.session.token;

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`,
            },
            body: JSON.stringify(household),
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || "Failed to create household");
        }

        return await response.json() as Household;
    } catch (error) {
        console.error("Error creating household:", error);
        throw error;
    }
}

export async function joinHousehold(code: string) {
    const {data: session} = await authClient.getSession();
    const token = session?.session.token;

    try {
        const response = await fetch(`${API_URL}/join`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`,
            },
            body: JSON.stringify({inviteCode: code}),
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || "Failed to join household");
        }

        return await response.json() as HouseholdMember;
    } catch (error) {
        console.error("Error joining household:", error);
        throw error;
    }
}