const Printer = require("../src/printer");

async function main() {

    const printer = new Printer();

    await printer.connect("03:00:ef:09:52:f1");

    console.log("Connected successfully!");

}

main().catch(console.error);