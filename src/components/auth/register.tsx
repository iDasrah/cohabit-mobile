import {StyleSheet, Text, TextInput, TouchableOpacity, View} from 'react-native'
import {colors} from "@/constants/colors";
import {Control, Controller} from "react-hook-form";
import {Eye, EyeOff, Lock, Mail, User} from "lucide-react-native";
import {useState} from "react";

interface RegisterProps {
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
}

export default function Register({control}: RegisterProps) {
    const [showPassword, setShowPassword] = useState(false);

    return (
        <View style={style.container}>
            <View>
                <Text style={style.inputTitle}>Nom</Text>
                <Controller control={control} rules={{required: true}} render={({field}) => (
                    <View style={style.inputContainer}>
                        <User size={20} color={colors.neutral["600"]} style={style.inputIcon}/>
                        <TextInput textContentType="name" style={style.input} placeholder="John Doe"
                                   onChangeText={field.onChange}/>
                    </View>
                )} name="name"/>
            </View>
            <View>
                <Text style={style.inputTitle}>Adresse e-mail</Text>
                <Controller control={control} rules={{required: true}} render={({field}) => (
                    <View style={style.inputContainer}>
                        <Mail size={20} color={colors.neutral["600"]} style={style.inputIcon}/>
                        <TextInput textContentType="emailAddress" style={style.input} placeholder="john.doe@cohabit.com"
                                   onChangeText={field.onChange}/>
                    </View>
                )} name="email"/>
            </View>
            <View>
                <Text style={style.inputTitle}>Mot de passe</Text>
                <Controller control={control} rules={{required: true}} render={({field}) => (
                    <View style={style.inputContainer}>
                        <Lock size={20} color={colors.neutral["600"]} style={style.inputIcon}/>
                        <TextInput secureTextEntry={!showPassword} textContentType="newPassword" style={style.input}
                                   placeholder="Mot de passe" onChangeText={field.onChange}/>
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
    )
}

const style = StyleSheet.create({
    container: {
        backgroundColor: colors.neutral["50"],
        padding: 25,
        borderRadius: 16,
        gap: 20
    },
    inputTitle: {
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
});