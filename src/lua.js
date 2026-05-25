function convertToLua(obj, path = "") {
    for (const [key, value] of Object.entries(obj)) {
        const currentPath = path ? `${path}.${key}` : key;

        let type;

        if (Array.isArray(value)) {
            type = "array";
        } else if (value === null) {
            type = "null";
        } else {
            type = typeof value;
        }

        console.log(`${currentPath}: ${type}`);

        if (type === "object") {
            convertToLua(value, currentPath);
        }

        if (type === "array") {
            value.forEach((item, index) => {
                if (typeof item === "object" && item !== null) {
                    convertToLua(item, `${currentPath}[${index}]`);
                } else {
                    console.log(`${currentPath}[${index}]: ${typeof item}`);
                }
            });
        }
    }

}