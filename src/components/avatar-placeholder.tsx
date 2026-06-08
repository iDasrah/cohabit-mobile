import {View, Text, StyleSheet} from 'react-native'
import React from 'react'

interface AvatarPlaceholderProps {
    initials: string;
    backgroundColor: string;
}

export default function AvatarPlaceholder({initials, backgroundColor}: AvatarPlaceholderProps) {
    return (
        <View style={[style.container, {backgroundColor}]}>
            <Text style={style.text}>{initials}</Text>
        </View>
    )
}

const style = StyleSheet.create({
    container: {

    },
    text: {

    }
});
