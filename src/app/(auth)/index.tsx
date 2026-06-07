import {StyleSheet, Text, TouchableOpacity, View} from 'react-native'
import {colors} from "@/constants/colors";
import {HousePlus, UserPlus} from "lucide-react-native";
import {useRouter} from "expo-router";

export default function Welcome() {
    const router = useRouter();

    return (
        <View style={style.container}>
            <View style={style.heroContainer}>
                <Text style={style.title}>Bienvenue sur Cohabit</Text>
                <Text style={style.subtitle}>L'harmonie dans votre colocation commence ici.</Text>
            </View>
            <View style={style.imageContainer}>
            </View>
            <View style={style.buttonsContainer}>
                <TouchableOpacity style={style.createHouseholdButton} activeOpacity={.8}
                                  onPress={() => router.push("/(auth)/new-household")}>
                    <HousePlus size={24} color="white"/>
                    <Text style={[style.buttonText, {color: "white"}]}>Créer un nouveau foyer</Text>
                </TouchableOpacity>
                <TouchableOpacity style={style.joinHouseholdButton} activeOpacity={.8}
                                  onPress={() => router.push("/(auth)/join-household")}>
                    <UserPlus size={24} color={colors.primary["500"]}/>
                    <Text style={[style.buttonText, {color: colors.primary["500"]}]}>Rejoindre un foyer</Text>
                </TouchableOpacity>
                <TouchableOpacity activeOpacity={.5} onPress={() => router.push("/(auth)/signin")}>
                    <Text style={{color: colors.neutral["900"]}}>Déjà un compte ? Connecte-toi</Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}

const style = StyleSheet.create({
    container: {
        backgroundColor: colors.neutral["500"],
        flex: 1,
        justifyContent: 'space-around',
        alignItems: 'center',
        padding: 20
    },
    heroContainer: {
        alignItems: 'center',
        width: '100%',
        gap: 12
    },
    title: {
        fontSize: 36,
        fontWeight: 'bold',
        color: colors.primary["500"],
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 14,
        textAlign: 'center',
        width: "80%",
        color: colors.neutral["900"]
    },
    imageContainer: {
        width: 200,
        height: 200,
        borderRadius: 100,
        backgroundColor: colors.primary["500"],
    },
    buttonsContainer: {
        width: '100%',
        gap: 12,
        alignItems: "center"
    },
    createHouseholdButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        backgroundColor: colors.primary["500"],
        paddingVertical: 16,
        borderRadius: 16,
        width: "100%",
    },
    buttonText: {
        fontWeight: 'bold',
        fontSize: 16
    },
    joinHouseholdButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        backgroundColor: colors.neutral["500"],
        borderWidth: 1,
        borderColor: colors.neutral["600"],
        paddingVertical: 16,
        borderRadius: 16,
        width: "100%",
    },
});