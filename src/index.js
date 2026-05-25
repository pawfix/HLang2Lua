
function addParseListener() {
    const HyprLangInput = document.getElementById("HyprLangInput");
    const LuaOutput = document.getElementById("LuaOutput");



    HyprLangInput.addEventListener("click", () => {
        console.log("Parsing")
        let value = HyprLangInput.value;
        let output = JSON.stringify(parse(value), null, 2)
        LuaOutput.value = output;

        console.log(convertToLua(parse(value)));
    });
}

document.addEventListener("DOMContentLoaded", () => {
    addParseListener();
})