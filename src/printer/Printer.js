const noble = require("@stoprocent/noble");

const Generic58 =
    require("../profiles/generic58");

class Printer {

    constructor(profile = Generic58) {

        this.profile = profile;

        this.peripheral = null;
        this.writeCharacteristic = null;

        this.connected = false;
        this.address = null;

    }

    async connect(address) {

        this.address = address;

        return new Promise((resolve, reject) => {

            const onStateChange = async (state) => {

                if (state !== "poweredOn")
                    return reject(
                        new Error("Bluetooth is not powered on")
                    );

                await noble.startScanningAsync([], false);

            };

            const onDiscover = async (peripheral) => {

                if (peripheral.address !== address)
                    return;

                try {

                    await noble.stopScanningAsync();

                    noble.removeListener(
                        "discover",
                        onDiscover
                    );

                    noble.removeListener(
                        "stateChange",
                        onStateChange
                    );

                    await peripheral.connectAsync();

                    const {
                        characteristics
                    } =
                        await peripheral.discoverAllServicesAndCharacteristicsAsync();

                    const writeCharacteristic =
                        characteristics.find(
                            c =>
                                c.uuid ===
                                this.profile.writeUUID
                        );

                    if (!writeCharacteristic)
                        throw new Error(
                            "Write characteristic not found"
                        );

                    this.peripheral = peripheral;
                    this.writeCharacteristic =
                        writeCharacteristic;

                    this.connected = true;

                    resolve();

                }
                catch (err) {

                    reject(err);

                }

            };

            noble.on(
                "stateChange",
                onStateChange
            );

            noble.on(
                "discover",
                onDiscover
            );

        });

    }

    async disconnect() {

        if (!this.connected)
            return;

        await this.peripheral.disconnectAsync();

        this.connected = false;

        this.peripheral = null;
        this.writeCharacteristic = null;

    }

    async reconnect() {

        if (!this.address)
            throw new Error(
                "No previous printer"
            );

        return this.connect(this.address);

    }

    isConnected() {

        return this.connected;

    }

    async write(buffer) {

        if (!this.connected)
            throw new Error(
                "Printer is not connected"
            );

        const CHUNK_SIZE = 180;

        for (
            let i = 0;
            i < buffer.length;
            i += CHUNK_SIZE
        ) {

            const chunk =
                buffer.slice(
                    i,
                    i + CHUNK_SIZE
                );

            await this.writeChunk(chunk);

        }

    }

    async writeChunk(buffer) {

        return new Promise((resolve, reject) => {

            this.writeCharacteristic.write(
                buffer,
                false,
                err => {

                    if (err)
                        reject(err);
                    else
                        resolve();

                }
            );

        });

    }

}

module.exports = Printer;