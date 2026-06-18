import { StyleSheet } from 'react-native';
export const styles = StyleSheet.create({
    card: {
        flexDirection: "row",
        justifyContent: "space-evenly",
        alignItems: "center",

        backgroundColor: "white",
        borderRadius: 12,
        paddingHorizontal: 16,
        paddingVertical: 20,
        marginBottom: 8,
    },

    weekDay: {
        fontSize: 20,
        flex:3
    },
    description: {
        flex:3 ,
        fontSize: 18,
        color: "#b5c2dc"
    },

    temperatureContainer: {
        flex:2,
        flexDirection: "row",
        alignItems: "center",
    },

    icon: {
        width: 50,
        height: 50,
        marginRight: 4,
    },

    temperature: {
        fontSize: 20,
        fontWeight: "600",
    },
});