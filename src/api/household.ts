import {Household, HouseholdCreation} from "@/types/household";
import {authClient} from "@/lib/auth-client";

const API_URL = `${process.env.EXPO_PUBLIC_API_URL}/api/households`;

export async function createHousehold(household: HouseholdCreation) {
    const { data: session } = await authClient.getSession();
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