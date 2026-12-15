
export function validateAudioFile(file) {

    if (
        file !== null &&
        typeof file === "object" &&
        Number.isInteger(file.size) &&
        file.size >= 1 &&
        file.size <= 33554432
    ) {
    return true;
    }

    return false;
}


