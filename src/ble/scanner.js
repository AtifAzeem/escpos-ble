// const noble = require("@stoprocent/noble");

// class Scanner {

//     constructor() {
//         this.devices = new Map();
//     }

//     async start() {

//         noble.on("stateChange", async (state) => {

//             console.log("Bluetooth:", state);

//             if (state === "poweredOn") {
//                 await noble.startScanningAsync([], false);
//                 console.log("Scanning...");
//             }
//         });

//         noble.on("discover", (peripheral) => {

//             const id = peripheral.id;

//             if (this.devices.has(id))
//                 return;

//             this.devices.set(id, peripheral);

//             console.log({
//                 id: peripheral.id,
//                 name: peripheral.advertisement.localName,
//                 address: peripheral.address,
//                 rssi: peripheral.rssi
//             });

//         });

//     }

// }

// module.exports = Scanner;

// const noble = require("@stoprocent/noble");

// noble.on("stateChange", async (state) => {

//     if (state === "poweredOn") {

//         console.log("Scanning...");

//         await noble.startScanningAsync([], false);
//     }
// });

// noble.on("discover", async (peripheral) => {

//     if (peripheral.address !== "03:00:ef:09:52:f1")
//         return;

//     console.log("Found printer!");

//     await noble.stopScanningAsync();

//     await peripheral.connectAsync();

//     console.log("Connected!");

//     const { services } =
//         await peripheral.discoverAllServicesAndCharacteristicsAsync();

//     console.log("Services:");

//     for (const service of services) {

//         console.log(service.uuid);

//     }

//     process.exit(0);

// });