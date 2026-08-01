// const Printer = require("../src/printer");
// const EscPos = require("../src/escpos/EscPos");

// async function main() {

//     const printer = new Printer();

//     await printer.connect("03:00:ef:09:52:f1");

//     const receipt = new EscPos();

//     receipt
//         .text("Hello")
//         .text("Tea")
//         .text("Coffee");

//     await printer.write(receipt.build());

//     console.log("Printed!");

//     process.exit(0);

// }

// main().catch(console.error);

// const Printer = require("../src/printer");
// const EscPos = require("../src/escpos/EscPos");

// async function main() {

//     const printer = new Printer();

//     await printer.connect("03:00:ef:09:52:f1");

//     const receipt = new EscPos();

//     receipt
//         .bold()
//         .text("ZISTEA")
//         .normal()
//         .text("Kitchen Order")
//         .feed(3);

//     await printer.write(receipt.build());

//     console.log("Printed!");

// }

// main().catch(console.error);

const Printer = require("../src/printer/Printer");
const EscPos = require("../src/escpos/EscPos");

async function main() {

    const printer = new Printer();

    await printer.connect("03:00:ef:09:52:f1");

    // const receipt = new EscPos();

    // receipt
    //     .bold()
    //     .text("ZISTEA")
    //     .normal()
    //     .text("Kitchen Order")
    //     .text("------------------------------")
    //     .text("Tea")
    //     .text("Coffee")
    //     .feed(3);

    // await printer.write(receipt.build());

    // const receipt = new EscPos();

    // receipt
    //     .center()
    //     .bold()
    //     .text("ZISTEA")
    //     .normal()

    //     .line()

    //     .left()
    //     .text("Kitchen Order")

    //     .line("=")

    //     .feed(3);

    // await printer.write(receipt.build());

    // const receipt = new EscPos();

    // receipt
    //     .title("ZISTEA")
    //     .subtitle("KOT")

    //     .line()

    //     .row("#1023", "Table 5")
    //     .row("25 Jul 2026", "10:30 PM")

    //     .line()

    //     .orderItem({
    //         quantity: 2,
    //         name: "Tea",
    //         variant: "Large",
    //         addons: [
    //             "Extra Sugar",
    //             "Honey"
    //         ]
    //     })

    //     .orderItem({
    //         quantity: 1,
    //         name: "Burger"
    //     })

    //     .line()

    //     .label("Notes")
    //     .text("Less spicy")

    //     .line()

    //     .footer("3 Items")

    //     .feed(3);

    // await printer.write(
    //     receipt.build()
    // );

    // const receipt = new EscPos();

    // receipt

    //     .title("ZISTEA")
    //     .subtitle("KITCHEN ORDER")

    //     .line()

    //     .row("#1023", "Table 5")
    //     .row("01 Aug 2026", "12:15 PM")

    //     .line()

    //     .large()
    //     .bold()

    //     .text("2 × MASALA TEA")

    //     .normalSize()
    //     .normal()

    //     .text("  Large")
    //     .text("  + Extra Sugar")
    //     .text("  + Honey")

    //     .feed()

    //     .large()
    //     .bold()

    //     .text("1 × VEG SANDWICH")

    //     .normalSize()
    //     .normal()

    //     .text("  Cheese")
    //     .text("  + Mayo")

    //     .line()

    //     .label("Notes")

    //     .text("Less spicy")

    //     .line()

    //     .footer("3 Items")

    //     .feed(4);

    // await printer.write(receipt.build());
    // const receipt = new EscPos();

    // receipt

    //     .title("ZISTEA")
    //     .subtitle("Cafe & Tea House")
    //     .subtitle("Thank You For Visiting!")

    //     .divider("=")

    //     .row("Bill No", "#1042")
    //     .row("Table", "5")
    //     .row("Date", "01 Aug 2026")
    //     .row("Time", "1:15 PM")

    //     .divider()

    //     .row("ITEM", "AMOUNT")
    //     .divider()

    //     .row("2 x Masala Tea", "₹80")
    //     .row("1 x Veg Sandwich", "₹120")
    //     .row("1 x French Fries", "₹90")
    //     .row("2 x Brownie", "₹160")

    //     .divider()

    //     .row("Subtotal", "₹450")
    //     .row("GST (5%)", "₹22.50")

    //     .divider("=")

    //     .center()
    //     .bold()
    //     .size(1, 2)
    //     .text("TOTAL  ₹472.50")
    //     .normalText()
    //     .left()

    //     .divider("=")

    //     .row("Payment", "UPI")
    //     .row("Status", "PAID")

    //     .divider()

    //     .center()
    //     .text("THANK YOU!")
    //     .text("VISIT AGAIN ❤️")

    //     .feed(4);

    // await printer.write(receipt.build());

    const receipt = new EscPos();

    receipt
        .title("ZISTEA")
        .subtitle("KITCHEN ORDER")

        .divider("=")

        .row("Order", "#1048")
        .row("Table", "12")
        .row("Time", "07:48 PM")

        .divider()

        .orderItem({
            quantity: 2,
            name: "MASALA TEA",
            variant: "Large",
            addons: [
                "Extra Sugar",
                "Honey"
            ]
        })

        .orderItem({
            quantity: 1,
            name: "VEG SANDWICH",
            addons: [
                "Extra Cheese",
                "Jalapenos"
            ]
        })

        .orderItem({
            quantity: 3,
            name: "FRENCH FRIES"
        })

        .orderItem({
            quantity: 1,
            name: "COLD COFFEE",
            variant: "Without Ice"
        })

        .divider()

        .label("Notes")

        .text("No onion in sandwich")
        .text("Tea first, coffee later")

        .divider("=")

        .footer("7 ITEMS")

        .feed(4);

    await printer.write(receipt.build());


    console.log("Printed!");

}

main().catch(console.error);