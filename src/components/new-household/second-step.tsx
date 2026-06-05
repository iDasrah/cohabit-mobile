import React from 'react'
import CurrentStep from "@/components/new-household/current-step";
import {StyleSheet, Text, TouchableOpacity, View} from "react-native";
import {colors} from "@/constants/colors";
import {ArrowRight, Heart, ShieldCheck} from "lucide-react-native";
import {HouseholdMode} from "@/types/household";

interface NewHouseholdSecondStepProps {
    selectedMode: HouseholdMode;
    onSelectMode: (mode: HouseholdMode) => void;
    onNext: () => void;
}

export default function NewHouseholdSecondStep({selectedMode, onSelectMode, onNext}: NewHouseholdSecondStepProps) {
    return (
        <>
            <CurrentStep currentStep={2} maxStep={4}/>
            <View style={style.header}>
                <Text style={style.title}>Choisissez votre mode</Text>
                <Text style={style.subtitle}>Définissez la dynamique de votre colocation. Vous pourrez changer plus
                    tard.</Text>
            </View>
            <View style={style.modesContainer}>
                <TouchableOpacity
                    style={[style.modeContainer, selectedMode === HouseholdMode.TRUST && {backgroundColor: colors.secondary["300"]}]}
                    activeOpacity={.8} onPress={() => onSelectMode(HouseholdMode.TRUST)}>
                    <View style={[style.iconContainer, {backgroundColor: colors.secondary["100"]}]}>
                        <Heart size={32} color={colors.neutral["900"]}/>
                    </View>
                    <Text style={style.modeTitle}>Mode confiance</Text>
                    <Text style={style.modeSubtitle}>
                        Une approche bienveillante basée sur la bonne foi. Idéal pour les amis de longue date qui
                        privilégient la simplicité.
                    </Text>
                    <View style={style.modeFooter}>
                        <View style={[style.badge, {backgroundColor: colors.secondary["100"]}]}>
                            <Text style={style.badgeText}>Sans validation</Text>
                        </View>
                        <View style={[style.badge, {backgroundColor: colors.secondary["100"]}]}>
                            <Text style={style.badgeText}>Rappels doux</Text>
                        </View>
                    </View>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[style.modeContainer, selectedMode === HouseholdMode.STRICT && {backgroundColor: colors.primary["300"]}]}
                    activeOpacity={.8} onPress={() => onSelectMode(HouseholdMode.STRICT)}>
                    <View style={[style.iconContainer, {backgroundColor: colors.primary["600"]}]}>
                        <ShieldCheck size={32} color={colors.neutral["100"]}/>
                    </View>
                    <Text style={style.modeTitle}>Mode rigueur</Text>
                    <Text style={style.modeSubtitle}>
                        Une approche bienveillante basée sur la bonne foi. Idéal pour les amis de longue date qui
                        privilégient la simplicité.
                    </Text>
                    <View style={style.modeFooter}>
                        <View style={[style.badge, {backgroundColor: colors.primary["100"]}]}>
                            <Text style={style.badgeText}>Photos requises</Text>
                        </View>
                        <View style={[style.badge, {backgroundColor: colors.primary["100"]}]}>
                            <Text style={style.badgeText}>Validation</Text>
                        </View>
                    </View>
                </TouchableOpacity>
            </View>
            <View style={style.bottomContainer}>
                <TouchableOpacity style={[style.nextButton, {backgroundColor: colors.primary["500"]}]}
                                  activeOpacity={.8} onPress={onNext}>
                    <Text style={style.nextButtonText}>Suivant</Text>
                    <ArrowRight size={24} color="white"/>
                </TouchableOpacity>
            </View>
        </>
    )
}

const style = StyleSheet.create({
    header: {
        gap: 10
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
    },
    subtitle: {
        fontSize: 18,
        color: colors.neutral["900"]
    },
    modesContainer: {
        marginTop: 20,
        gap: 20
    },
    modeContainer: {
        backgroundColor: colors.neutral["50"],
        width: "100%",
        padding: 20,
        borderRadius: 20,
    },
    iconContainer: {
        width: 60,
        height: 60,
        borderRadius: 15,
        alignItems: 'center',
        justifyContent: 'center'
    },
    modeTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        marginTop: 10
    },
    modeSubtitle: {
        fontSize: 16,
        color: colors.neutral["900"],
        marginTop: 5
    },
    modeFooter: {
        flexDirection: 'row',
        marginTop: 20,
        gap: 10
    },
    badge: {
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 15
    },
    badgeText: {
        fontSize: 12,
        color: colors.neutral["900"],
        textTransform: "uppercase"
    },
    bottomContainer: {
        marginTop: 30,
        alignItems: 'center'
    },
    nextButton: {
        width: "100%",
        padding: 20,
        borderRadius: 32,
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 10
    },
    nextButtonText: {
        color: "white",
        fontWeight: 'bold',
        fontSize: 20,
    },
});