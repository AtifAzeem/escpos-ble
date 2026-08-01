class EscPos {

    constructor(columns = 32) {

        this.chunks = [];
        this.columns = columns;

    }

    build() {

        return Buffer.concat(this.chunks);

    }

    /* -------------------------------------------------------------------------- */
    /*                               Basic Printing                               */
    /* -------------------------------------------------------------------------- */

    text(value = "") {

        this.chunks.push(
            Buffer.from(String(value) + "\n", "utf8")
        );

        return this;

    }

    feed(lines = 1) {

        this.chunks.push(
            Buffer.from("\n".repeat(lines), "utf8")
        );

        return this;

    }

    blank(lines = 1) {

        return this.feed(lines);

    }

    /* -------------------------------------------------------------------------- */
    /*                                   Styles                                   */
    /* -------------------------------------------------------------------------- */

    bold(enable = true) {

        this.chunks.push(
            Buffer.from([
                0x1B,
                0x45,
                enable ? 1 : 0
            ])
        );

        return this;

    }

    normal() {

        return this.bold(false);

    }

    size(width = 1, height = 1) {

        width = Math.max(1, Math.min(width, 8));
        height = Math.max(1, Math.min(height, 8));

        const value =
            ((width - 1) << 4) |
            (height - 1);

        this.chunks.push(
            Buffer.from([
                0x1D,
                0x21,
                value
            ])
        );

        return this;

    }

    normalSize() {

        return this.size(1, 1);

    }

    kitchenItem() {

        return this
            .size(1, 2)     // Double Height
            .bold();

    }

    normalText() {

        return this
            .normalSize()
            .normal();

    }

    /* -------------------------------------------------------------------------- */
    /*                                 Alignment                                  */
    /* -------------------------------------------------------------------------- */

    left() {

        this.chunks.push(
            Buffer.from([
                0x1B,
                0x61,
                0x00
            ])
        );

        return this;

    }

    center() {

        this.chunks.push(
            Buffer.from([
                0x1B,
                0x61,
                0x01
            ])
        );

        return this;

    }

    right() {

        this.chunks.push(
            Buffer.from([
                0x1B,
                0x61,
                0x02
            ])
        );

        return this;

    }

    /* -------------------------------------------------------------------------- */
    /*                            Receipt Components                              */
    /* -------------------------------------------------------------------------- */

    title(value) {

        return this
            .center()
            .bold()
            .text(String(value).toUpperCase())
            .normal()
            .left();

    }

    subtitle(value) {

        return this
            .center()
            .text(String(value))
            .left();

    }

    label(value) {

        return this
            .bold()
            .text(String(value).toUpperCase())
            .normal();

    }

    footer(value) {

        return this
            .center()
            .text(String(value))
            .left();

    }

    divider(char = "-") {

        this.text(
            char.repeat(this.columns)
        );

        return this;

    }

    // Alias
    line(char = "-") {

        return this.divider(char);

    }

    row(left = "", right = "") {

        left = String(left);
        right = String(right);

        const padding = Math.max(
            1,
            this.columns - left.length - right.length
        );

        this.text(
            left +
            " ".repeat(padding) +
            right
        );

        return this;

    }

    orderItem(item = {}) {

        const {
            quantity = "",
            name = "",
            variant = null,
            addons = []
        } = item;

        this
            .kitchenItem()
            .text(`${quantity} × ${name}`)
            .normalText();

        if (variant) {

            this.text(`  ${variant}`);

        }

        for (const addon of addons) {

            this.text(`  + ${addon}`);

        }

        this.blank();

        return this;

    }

}

module.exports = EscPos;