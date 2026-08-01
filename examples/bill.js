const Printer = require("../src/printer/Printer");
const EscPos = require("../src/escpos/EscPos");

async function main() {

    const printer = new Printer();

    await printer.connect("03:00:ef:09:52:f1");

    const receipt = new EscPos();

    receipt

        .title("ZISTEA")
        .subtitle("Cafe & Tea House")
        .subtitle("GSTIN: 22ABCDE1234F1Z5")

        .divider("=")

        .row("Bill No", "#1042")
        .row("Table", "5")
        .row("Cashier", "Atif")
        .row("Date", "01 Aug 2026")
        .row("Time", "01:25 PM")

        .divider()

        .row("ITEM", "TOTAL")

        .divider()

        .row("2 x Masala Tea", "₹80")
        .row("1 x Veg Sandwich", "₹120")
        .row("1 x French Fries", "₹90")
        .row("2 x Brownie", "₹160")

        .divider()

        .row("Subtotal", "₹450")
        .row("GST (5%)", "₹22.50")

        .divider("=")

        .center()
        .kitchenItem()
        .text("TOTAL ₹472.50")
        .normalText()
        .left()

        .divider("=")

        .row("Payment", "UPI")
        .row("Status", "PAID")

        .divider()

        .center()
        .text("THANK YOU!")
        .text("VISIT AGAIN")

        .feed(5);

    await printer.write(receipt.build());

    console.log("Bill printed!");

    await printer.disconnect();

}

main().catch(console.error);