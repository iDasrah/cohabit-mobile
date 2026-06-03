import {View, Text, StyleSheet} from "react-native";
import {colors} from "@/constants/colors";
import {Image} from "expo-image";
import {BadgeCheck} from "lucide-react-native";

export default function Header() {
    const avatar = "https://i.pravatar.cc/300";

    return (
      <View style={style.container}>
          <View style={style.group}>
              <Image source={avatar} style={style.avatar} />
              <Text style={style.appLogo}>Cohabit</Text>
          </View>
          <View style={[style.group, {gap: 4}, style.modeBadge]}>
              <BadgeCheck color={colors.secondary["95"]} fill={colors.secondary["50"]} />
              <Text style={style.badgeLabel}>Mode Confiance</Text>
          </View>
      </View>
  );
}

const style = StyleSheet.create({
    container: {
        backgroundColor: colors.background,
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
        color: colors.primary.base,
    },
    avatar: {
        width: 50,
        height: 50,
        borderRadius: 25,
        borderWidth: 1,
        borderColor: colors.primary.base,
    },
    modeBadge: {
        backgroundColor: colors.secondary["95"],
        paddingVertical: 4,
        paddingHorizontal: 8,
        borderRadius: 25,
        borderWidth: 1,
        borderColor: colors.secondary["90"],
    },
    badgeLabel: {
        fontSize: 12,
        fontWeight: "600",
        color: colors.secondary["50"],
    }
});