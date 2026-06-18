import { StyleSheet } from 'react-native';
import { Dimensions } from "react-native";

const { width } = Dimensions.get("window");

const baseFontSize = width * 0.05;
const baseIconSize = width * 0.1;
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
        fontSize: baseFontSize ,
        flex:3
    },
    description: {
        flex:3 ,
        fontSize: baseFontSize - 2,
        color: "#b5c2dc"
    },

    temperatureContainer: {
        flex:2,
        flexDirection: "row",
        alignItems: "center",
    },

    icon: {
        width: baseIconSize ,
        height: baseIconSize ,
        marginRight: 4,
    },

    temperature: {
        fontSize: baseFontSize ,
        fontWeight: "600",
    },
});