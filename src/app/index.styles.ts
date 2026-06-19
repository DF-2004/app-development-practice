import {StyleSheet} from 'react-native';
import { Dimensions } from "react-native";

const { width } = Dimensions.get("window");

const baseFontSize = width * 0.05 > 30 ? 30 : width * 0.05;
const baseIconSize = width * 0.4 > 150 ? 150 : width * 0.4;
export
const styles = StyleSheet.create({
    gridColumn: {
        flex: 1,
        backgroundColor: "#F5F7FA",
    },

    gridRow: {
        flex: 1,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
    },

    gridItem1: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },

    cityText: {
        paddingTop: 30,
        fontSize: baseFontSize + 10,
        fontWeight: "700",
        color: "#0f3060",
    },
    locationIcon: {
        marginTop: 30,
        width: baseIconSize * 0.25,
        height: baseIconSize * 0.25,
        marginRight: 8,
    },

    descriptionText: {
        marginTop: 4,
        fontSize: baseFontSize,
        color: "#b5c2dc",
        textTransform: "capitalize",
    },

    temperatureText: {
        fontSize: baseFontSize + 47,
        fontWeight: "400",
        color: "#05266a",
    },

    weekDayText: {
        paddingBottom: 20,
        fontSize: baseFontSize,
        fontWeight: "500",
        color: "#8699b3",
    },

    weatherIcon: {
        width: baseIconSize,
        height: baseIconSize,
    },
    forecastList: {
        padding: 12,
    },
});