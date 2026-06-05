import React from 'react'
import CurrentStep from "@/components/new-household/current-step";
import {StyleSheet, Text, TextInput, TouchableOpacity, View} from "react-native";
import {colors} from "@/constants/colors";
import {Control, Controller} from "react-hook-form";
import {ArrowRight, Eye, EyeOff, Lock, Mail, User} from "lucide-react-native";

interface NewHouseholdThirdStepProps {
    control: Control<{
        householdTitle: string
        name: string
        email: string
        password: string
    }, any, {
        householdTitle: string
        name: string
        email: string
        password: string
    }>;
    onSubmit: () => void;
}

export default function NewHouseholdThirdStep({control, onSubmit}: NewHouseholdThirdStepProps) {
    const [showPassword, setShowPassword] = React.useState(false);

    return (
        <>
            <CurrentStep currentStep={3} maxStep={4}/>
            <View style={style.header}>
                <Text style={style.title}>Créez votre compte</Text>
                <Text style={style.subtitle}>Vous y êtes presque.</Text>
            </View>
            <View style={style.formContainer}>
                <View>
                    <Text style={style.formTitle}>Nom</Text>
                    <Controller control={control} rules={{required: true}} render={({field}) => (
                        <View style={style.inputContainer}>
                            <User size={20} color={colors.neutral["600"]} style={style.inputIcon}/>
                            <TextInput textContentType="name" style={style.input} placeholder="John Doe" onChangeText={field.onChange} />
                        </View>
                    )} name="name"/>
                </View>
                <View>
                    <Text style={style.formTitle}>Adresse e-mail</Text>
                    <Controller control={control} rules={{required: true}} render={({field}) => (
                        <View style={style.inputContainer}>
                            <Mail size={20} color={colors.neutral["600"]} style={style.inputIcon}/>
                            <TextInput textContentType="emailAddress" style={style.input} placeholder="john.doe@cohabit.com" onChangeText={field.onChange} />
                        </View>
                    )} name="email"/>
                </View>
                <View>
                    <Text style={style.formTitle}>Mot de passe</Text>
                    <Controller control={control} rules={{required: true}} render={({field}) => (
                        <View style={style.inputContainer}>
                            <Lock size={20} color={colors.neutral["600"]} style={style.inputIcon}/>
                            <TextInput secureTextEntry={!showPassword} textContentType="newPassword" style={style.input} placeholder="Mot de passe" onChangeText={field.onChange} />
                            <TouchableOpacity activeOpacity={.8} onPress={() => setShowPassword(!showPassword)}>
                                {showPassword ? (
                                    <EyeOff size={20} color={colors.neutral["600"]} style={style.inputIcon}/>
                                ) : (
                                    <Eye size={20} color={colors.neutral["600"]} style={style.inputIcon}/>
                                )}
                            </TouchableOpacity>
                        </View>
                    )} name="password"/>
                </View>
            </View>
            <View style={style.bottomContainer}>
                <TouchableOpacity style={[style.nextButton, {backgroundColor: colors.primary["500"]}]}
                                  activeOpacity={.8} onPress={onSubmit}>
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
    formContainer: {
        backgroundColor: colors.neutral["50"],
        padding: 25,
        borderRadius: 16,
        marginTop: 20,
        gap: 20
    },
    formTitle: {
        fontSize: 12,
        fontWeight: 'bold',
        marginBottom: 10,
        textTransform: "uppercase"
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.neutral["400"],
        paddingVertical: 18,
        paddingHorizontal: 12,
        borderRadius: 8,
        fontSize: 16,
        borderWidth: 1,
        borderColor: colors.neutral["600"],
    },
    inputIcon: {
        marginRight: 8
    },
    input: {
        flex: 1,
        fontSize: 16,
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