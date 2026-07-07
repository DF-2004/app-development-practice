import {Dimensions, StyleSheet} from "react-native";

const {width} = Dimensions.get("window");

const baseFontSize = width * 0.06 > 30 ? 30 : width * 0.06;
export const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: "#F8F9FA",
    },
    title: {
        fontSize: baseFontSize,
        fontWeight: "700",
        marginBottom: 20,
        color: "#222",
    },
    locationsContainer: {
        marginBottom: 24,
    },
    locationCard: {
        backgroundColor: "#FFFFFF",
        paddingVertical: 14,
        paddingHorizontal: 16,
        borderRadius: 10,
        marginBottom: 10,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 1,
        },
        shadowOpacity: 0.08,
        shadowRadius: 2,
        elevation: 2,
    },
    locationText: {
        fontSize: baseFontSize * 0.75,
        color: "#333",
    },
    inputContainer: {
        marginBottom: 16,
    },scrollContent: {
        paddingBottom: 40,
    },
    input: {
        backgroundColor: "#FFFFFF",
        borderWidth: 1,
        borderColor: "#DDD",
        borderRadius: 10,
        paddingHorizontal: 14,
        paddingVertical: 12,
        fontSize: baseFontSize * 0.75,
    },
    buttonContainer: {
        marginTop: 8,
    },


    sectionTitle: {
        fontSize: baseFontSize * 0.8,
        fontWeight: "600",
        color: "#222",
        marginBottom: 12,
    },


    searchCard: {
        backgroundColor: "#FFFFFF",
        borderRadius: 16,
        padding: 16,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.08,
        shadowRadius: 4,
        elevation: 3,
    },

    searchInput: {
        backgroundColor: "#F3F4F6",
        borderRadius: 12,
        paddingHorizontal: 16,
        paddingVertical: 14,
        fontSize: baseFontSize * 0.75,
        color: "#222",
        borderWidth: 1,
        borderColor: "#E5E7EB",
        marginBottom: 12,
    },

    searchButton: {
        backgroundColor: "#3B82F6",
        borderRadius: 12,
        paddingVertical: 14,
        alignItems: "center",
        justifyContent: "center",
    },

    searchButtonText: {
        color: "#FFFFFF",
        fontSize: baseFontSize * 0.75,
        fontWeight: "600",
    },

    resultsList: {
        marginTop: 16,
    },

    resultCard: {
        backgroundColor: "#F8F9FA",
        borderRadius: 12,
        padding: 14,
        marginBottom: 10,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        borderWidth: 1,
        borderColor: "#ECECEC",
    },

    addText: {
        fontSize: baseFontSize * 0.9,
        fontWeight: "700",
        color: "#3B82F6",
    },
});

export default styles;