import {StyleSheet, Text, View} from "react-native";
import {colors} from "@/constants/colors";
import {Image} from "expo-image";
import {BadgeCheck, ShieldCheck} from "lucide-react-native";
import {HouseholdMode} from "@/types/household";
import AvatarPlaceholder from "@/components/avatar-placeholder";
import {authClient} from "@/lib/auth-client";
import {useGetHouseholdDetails} from "@/queries/household";

export default function Header() {
    const {data: session} = authClient.useSession();
    // const {data: household} = useGetHouseholdDetails();

    const mode = HouseholdMode.TRUST;
    const modeBadge = mode === HouseholdMode.TRUST ? {
        backgroundColor: colors.secondary["100"],
        borderColor: colors.secondary["500"],
        label: "Mode Confiance",
        icon: <BadgeCheck color={colors.secondary["100"]} fill={colors.secondary["500"]}/>
    } : {
        backgroundColor: colors.primary["100"],
        borderColor: colors.primary["500"],
        label: "Mode Rigueur",
        icon: <ShieldCheck color={colors.primary["100"]} fill={colors.primary["500"]}/>
    };

    return (
        <View style={style.container}>
            <View style={style.group}>
                {session?.user.image ? (
                    <Image source={session.user.image} style={style.avatar}/>
                ) : (
                    <View style={style.avatar}>
                        <AvatarPlaceholder initials={session?.user.name[0] || ""} backgroundColor={colors.neutral["600"]} />
                    </View>
                )}
                <Text style={style.appLogo}>Cohabit</Text>
            </View>
            <View style={[style.group, {
                gap: 4,
                backgroundColor: modeBadge.backgroundColor,
                borderColor: modeBadge.borderColor
            }, style.modeBadge]}>
                {modeBadge.icon}
                <Text style={[style.badgeLabel, {color: modeBadge.borderColor}]}>{modeBadge.label}</Text>
            </View>
        </View>
    );
}

const style = StyleSheet.create({
    container: {
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: 16,
        paddingVertical: 12,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 1,
        },
        shadowOpacity: 0.1,
        shadowRadius: 1,
        elevation: 5,
    },
    group: {
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        gap: 16
    },
    appLogo: {
        fontSize: 24,
        fontWeight: "700",
        color: colors.primary["500"],
    },
    avatar: {
        width: 50,
        height: 50,
        borderRadius: 25,
        borderWidth: 1,
        borderColor: colors.primary["500"],
    },
    modeBadge: {
        paddingVertical: 4,
        paddingHorizontal: 8,
        borderRadius: 25,
        borderWidth: 1,
    },
    badgeLabel: {
        fontSize: 12,
        fontWeight: "600",
    }
});