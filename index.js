const puppeteer = require("puppeteer");

(async () => {
    const browser = await puppeteer.launch({
        headless: false,
        defaultViewport: null
    });

    const page = await browser.newPage();

    // Log token when it appears in the page
    await page.exposeFunction("logToken", (token) => {
        console.log("\n=== CAPTURED TOKEN ===");
        console.log(token);
        console.log("======================\n");
    });

    await page.goto("https://accounts.hcaptcha.com/demo", {
        waitUntil: "networkidle2"
    });

    // Watch DOM for token
    await page.evaluate(() => {
        const observer = new MutationObserver(() => {
            const el = document.querySelector(
                'textarea[name="h-captcha-response"], input[name="h-captcha-response"]'
            );

            if (!el) return;

            const value = el.value || el.textContent;

            if (typeof value === "string" && value.length > 20 && value.includes(".")) {
                window.logToken(value);
            }
        });

        observer.observe(document.body, {
            childList: true,
            subtree: true,
            attributes: true,
            characterData: true
        });
    });

    console.log("Page loaded. Solve the captcha manually and watch token appear.");
})();