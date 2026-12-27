const { chromium } = require("playwright");
const fs = require("fs");

const URL = "http://127.0.0.1:5501/index.html";

(async () => {
    console.log("=================================");
    console.log(" Fischer Connect UI Scanner");
    console.log("=================================");

    const browser = await chromium.launch({
        headless: true
    });

    const page = await browser.newPage({
        viewport: {
            width: 1440,
            height: 900
        }
    });

    console.log(`Opening: ${URL}`);

    await page.goto(URL, {
        waitUntil: "networkidle"
    });

    console.log("✓ Page loaded");

    // Capture screenshot
    await page.screenshot({
        path: "live-ui.png",
        fullPage: true
    });

    console.log("✓ Screenshot captured");

    // Find visible elements
    const elements = await page.locator("body *").evaluateAll((nodes) => {

        return nodes
            .filter((element) => {

                const style = window.getComputedStyle(element);
                const rect = element.getBoundingClientRect();

                return (
                    style.display !== "none" &&
                    style.visibility !== "hidden" &&
                    parseFloat(style.opacity) > 0 &&
                    rect.width > 0 &&
                    rect.height > 0
                );

            })
            .map((element, index) => {

                const style = window.getComputedStyle(element);
                const rect = element.getBoundingClientRect();

                return {

                    id: index,

                    tag: element.tagName.toLowerCase(),

                    text: element.innerText
                        ? element.innerText
                            .trim()
                            .replace(/\s+/g, " ")
                            .slice(0, 150)
                        : "",

                    classes: Array.from(element.classList),

                    position: {
                        x: Math.round(rect.x),
                        y: Math.round(rect.y)
                    },

                    size: {
                        width: Math.round(rect.width),
                        height: Math.round(rect.height)
                    },

                    styles: {

                        color: style.color,

                        backgroundColor:
                            style.backgroundColor,

                        fontFamily:
                            style.fontFamily,

                        fontSize:
                            style.fontSize,

                        fontWeight:
                            style.fontWeight,

                        lineHeight:
                            style.lineHeight,

                        letterSpacing:
                            style.letterSpacing,

                        padding:
                            style.padding,

                        margin:
                            style.margin,

                        gap:
                            style.gap,

                        border:
                            style.border,

                        borderRadius:
                            style.borderRadius,

                        boxShadow:
                            style.boxShadow,

                        opacity:
                            style.opacity

                    }

                };

            });

    });

    // Remove technical/decorative elements
    const filteredElements = elements.filter((element) => {

        return (
            element.tag !== "script" &&
            element.tag !== "style" &&
            element.tag !== "path" &&
            element.tag !== "defs" &&
            element.tag !== "symbol"
        );

    });

    const result = {

        source: "Fischer Connect",

        url: URL,

        viewport: {
            width: 1440,
            height: 900
        },

        capturedAt:
            new Date().toISOString(),

        elementCount:
            filteredElements.length,

        elements:
            filteredElements

    };

    fs.writeFileSync(
        "live-ui.json",
        JSON.stringify(result, null, 2)
    );

    await browser.close();

    console.log("✓ UI styles extracted");
    console.log("✓ live-ui.json created");
    console.log("✓ live-ui.png created");

    console.log("");
    console.log(
        `Detected ${filteredElements.length} visible elements`
    );

    console.log("");
    console.log("Scanner completed.");

})();