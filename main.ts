namespace MoreColors {
    // -----------------------------------------------------------------
    // A bigger, custom palette.
    //
    // Every constant here is an ordinary 24-bit color value, so it works
    // anywhere Arcade takes a color: backgrounds, images, sprites,
    // tiles, LEDs... The built-in `colors` palette only has about 15
    // entries; these are the extras.
    // -----------------------------------------------------------------

    /** Neon pink (deep pink) */
    export const NEON_PINK = 0xFF1493;

    /** Neon blue (deep sky blue) */
    export const NEON_BLUE = 0x00BFFF;

    /** Neon green */
    export const NEON_GREEN = 0x39FF14;

    /** Neon yellow */
    export const NEON_YELLOW = 0xFFEB3B;

    /** Hot magenta */
    export const MAGENTA = 0xFF00FF;

    /** Bright cyan */
    export const BRIGHT_CYAN = 0x00FFFF;

    /** Orange */
    export const ORANGE = 0xFFA500;

    /** Bright purple (blueviolet) */
    export const PURPLE = 0x8A2BE2;

    /** Lime green */
    export const LIME = 0x32CD32;

    /** Gold */
    export const GOLD = 0xFFD700;

    /** Teal */
    export const TEAL = 0x008080;

    /** Coral */
    export const CORAL = 0xFF7F50;

    /** Pink (light) */
    export const LIGHT_PINK = 0xFFC0CB;

    /** Navy */
    export const NAVY = 0x000080;

    /** Maroon (dark red) */
    export const MAROON = 0x800000;

    // -----------------------------------------------------------------
    // Hex colors: type any 24-bit color as a string.
    // -----------------------------------------------------------------

    /**
     * Make a color from a hex string, e.g. "FF00FF" or "#ff00ff".
     * @block
     */
    export function fromHex(hex: string): number {
        let h = hex.toLowerCase().replace("#", "").replace("0x", "");
        let v = parseInt(h, 16);
        if (isNaN(v)) {
            return 0;
        }
        return v & 0xFFFFFF;
    }

    /**
     * Set the game background to any color (hex string).
     * @block
     */
    export function setBackground(hex: string) {
        scene.setBackgroundColor(fromHex(hex));
    }

    /**
     * Make a solid image filled with any color.
     * @block
     */
    export function solidImage(hex: string, w = 16, h = 16): Image {
        let im = image.create(w, h);
        im.fill(fromHex(hex));
        return im;
    }

    /**
     * Recolor a sprite, keeping its shape.
     * @block
     */
    export function recolor(sprite: Sprite, hex: string) {
        let im = sprite.image;
        let c = fromHex(hex);
        for (let x = 0; x < im.width; x++) {
            for (let y = 0; y < im.height; y++) {
                if (im.getPixel(x, y) !== 0) {
                    im.setPixel(x, y, c);
                }
            }
        }
    }
}
