const Printer = require("../src/printer");

async function main() {

    const printer = new Printer();

    await printer.connect("03:00:ef:09:52:f1");

    await printer.write(
        Buffer.from("Hello from Printer.write()\n")
    );

    console.log("Printed!");

    process.exit(0);

}

main().catch(console.error);