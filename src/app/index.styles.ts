import {StyleSheet} from 'react-native';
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
        fontSize: 34,
        fontWeight: "700",
        color: "#0f3060",
    },
    locationIcon: {
        marginTop: 30,
        width: 28,
        height: 28,
        marginRight: 8,
    },

    descriptionText: {
        marginTop: 4,
        fontSize: 25,
        color: "#b5c2dc",
        textTransform: "capitalize",
    },

    temperatureText: {
        fontSize: 72,
        fontWeight: "400",
        color: "#05266a",
    },

    weekDayText: {
        paddingBottom: 20,
        fontSize: 22,
        fontWeight: "500",
        color: "#8699b3",
    },

    weatherIcon: {
        width: 140,
        height: 140,
    },
    forecastList: {
        padding: 12,
    },
});