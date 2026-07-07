import {Dimensions, StyleSheet} from "react-native";
const { width } = Dimensions.get("window");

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
});

export default styles;