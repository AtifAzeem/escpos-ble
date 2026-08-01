// const Printer = require("./Printer");

// module.exports = Printer;

const Printer = require("./printer/Printer");
const EscPos = require("./escpos/EscPos");

module.exports = {
    Printer,
    EscPos
};