export enum HouseholdMode {
    TRUST = "TRUST",
    STRICT = "STRICT"
}

export type Household = {
    id: string;
    name: string;
    inviteCode: string;
    mode: HouseholdMode;
    createdAt: string;
    updatedAt: string;
}

export type HouseholdCreation = {
    name: string;
    mode?: HouseholdMode;
}

export type InviteCodeCheckResponse = {
    householdName: string;
}