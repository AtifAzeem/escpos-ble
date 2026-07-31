const noble = require("@stoprocent/noble");

noble.on("stateChange", async (state) => {

    if (state === "poweredOn") {

        console.log("Scanning...");

        await noble.startScanningAsync([], false);
    }
});

noble.on("discover", async (peripheral) => {

    console.log(peripheral.address);

    if (peripheral.address !== "03:00:ef:09:52:f1")
        return;

    console.log("Found printer!");

    await noble.stopScanningAsync();

    await peripheral.connectAsync();

    console.log("Connected!");

    const { services, characteristics } =
    await peripheral.discoverAllServicesAndCharacteristicsAsync();

    console.log("\nServices");

    for (const service of services) {
        console.log(service.uuid);
    }

    console.log("\nCharacteristics");

    for (const c of characteristics) {

        console.log({
            uuid: c.uuid,
            properties: c.properties
        });

    }
    let tx = null;

    for (const c of characteristics) {
        if (c.uuid === "49535343884143f4a8d4ecbe34729bb3") {
            tx = c;
            break;
        }
    }

    if (!tx) {
        throw new Error("TX characteristic not found");
    }

    console.log("\nFound TX characteristic!");

    const data = Buffer.from("Hello from Node.js\n");

    // First try this
    await tx.writeAsync(data, false);

    console.log("Print command sent!");
});