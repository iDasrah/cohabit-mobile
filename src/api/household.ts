import {Household, HouseholdCreation, InviteCodeCheckResponse} from "@/types/household";
import {authClient} from "@/lib/auth-client";
import {HouseholdMember} from "@/types/householdMember";

const API_URL = `${process.env.EXPO_PUBLIC_API_URL}/api/households`;

export async function getHouseholdDetails(householdId: string) {
    const {data: session} = await authClient.getSession();
    const token = session?.session.token;

    const response = await fetch(`${API_URL}/${householdId}`, {
        headers: {
            "Authorization": `Bearer ${token}`,
        },
    }).catch((error) => {
        throw new Error("Une erreur réseau est survenue lors de la récupération des détails de la colocation");
    });

    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Une erreur est survenue lors de la récupération des détails de la colocation");
    }

    return await response.json() as Household;
}

export async function checkInviteCode(code: string) {
    const response = await fetch(`${API_URL}/invite/check/${code}`).catch((error) => {
        throw new Error("Une erreur réseau est survenue lors de la vérification du code d'invitation");
    });

    if (!response.ok) {
        if (response.status === 404) {
            throw new Error("Code d'invitation invalide");
        }

        const errorData = await response.json();
        throw new Error(errorData.error || "Une erreur est survenue lors de la vérification du code d'invitation");
    }

    return await response.json() as InviteCodeCheckResponse;
}

export async function createHousehold(household: HouseholdCreation) {
    const {data: session} = await authClient.getSession();
    const token = session?.session.token;

    const response = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`,
        },
        body: JSON.stringify(household),
    }).catch((error) => {
        throw new Error("Une erreur réseau est survenue lors de la création de la colocation");
    });

    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Une erreur est survenue lors de la création de la colocation");
    }

    return await response.json() as Household;
}

export async function joinHousehold(code: string) {
    const {data: session} = await authClient.getSession();
    const token = session?.session.token;

    const response = await fetch(`${API_URL}/join`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`,
        },
        body: JSON.stringify({inviteCode: code}),
    }).catch((error) => {
        throw new Error("Une erreur réseau est survenue lors de la tentative de rejoindre la colocation");
    });

    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Une erreur est survenue lors de la tentative de rejoindre la colocation");
    }

    return await response.json() as HouseholdMember;
}