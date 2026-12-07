/* =========================================================
   HARVESTIFY - SCRIPT.JS
   ========================================================= */


/* =========================================================
   1. NAVBAR SCROLL EFFECT
   ========================================================= */

const navbar = document.querySelector(".navbar");

if (navbar) {
    window.addEventListener("scroll", function () {

        if (window.scrollY > 30) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }

    });
}


/* =========================================================
   2. MOBILE MENU
   ========================================================= */

const menuButton = document.getElementById("menuButton");
const navMenu = document.getElementById("navMenu");

if (menuButton && navMenu) {

    menuButton.addEventListener("click", function () {

        navMenu.classList.toggle("active");

    });

}


/* =========================================================
   3. CLOSE MOBILE MENU AFTER CLICKING LINK
   ========================================================= */

const navLinks = document.querySelectorAll("#navMenu a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        if (navMenu) {
            navMenu.classList.remove("active");
        }

    });

});


/* =========================================================
   4. SMOOTH SCROLLING
   ========================================================= */

const allAnchorLinks =
    document.querySelectorAll('a[href^="#"]');

allAnchorLinks.forEach(function (link) {

    link.addEventListener("click", function (event) {

        const targetId =
            this.getAttribute("href");

        /*
           Ignore empty # links
        */

        if (!targetId || targetId === "#") {
            return;
        }

        const targetSection =
            document.querySelector(targetId);

        if (targetSection) {

            event.preventDefault();

            targetSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    });

});


/* =========================================================
   5. DISCOVER HARVESTIFY BUTTON
   ========================================================= */

/*
   Your existing button:

   Discover Harvestify → #about

   Smooth scrolling is already handled above.
*/

const discoverButton =
    document.querySelector(".primary-button");

if (discoverButton) {

    discoverButton.addEventListener("click", function () {

        console.log(
            "Discover Harvestify clicked"
        );

    });

}


/* =========================================================
   6. HERO "HOW IT WORKS" BUTTON
   ========================================================= */

/*
   Your existing button:

   How it works → #how
*/

const secondaryButton =
    document.querySelector(".secondary-button");

if (secondaryButton) {

    secondaryButton.addEventListener("click", function () {

        console.log(
            "How it works clicked"
        );

    });

}


/* =========================================================
   7. DEMO INTERACTION
   ========================================================= */

/*
   Your website currently does NOT have a real
   "Try Demo" button.

   So we make the SELL IMPACT card itself clickable.

   When the user clicks the card, a demo popup appears.
*/

const sellCard =
    document.querySelector(".sell-card");


if (sellCard) {

    sellCard.style.cursor = "pointer";

    sellCard.addEventListener("click", function () {

        showHarvestifyDemo();

    });

}


/* =========================================================
   8. HARVESTIFY DEMO
   ========================================================= */

function showHarvestifyDemo() {

    /*
       Prevent duplicate popup
    */

    if (document.getElementById("harvestifyDemo")) {
        return;
    }


    /* Sample transaction */

    const quantity = 5;

    const buyPrice = 1000;

    const sellPrice = 1300;


    /* Capital gain */

    const capitalGain =
        (sellPrice - buyPrice) * quantity;


    /* Demo tax calculation */

    const estimatedTax =
        capitalGain * 0.20;


    /*
       Create popup
    */

    const demo =
        document.createElement("div");

    demo.id = "harvestifyDemo";

    
demo.innerHTML = `

    <div class="demo-modal">

        <button
            class="demo-close"
            id="closeDemo"
            aria-label="Close"
        >×</button>

        <div class="demo-topline">
            
            <span class="demo-label">ILLUSTRATIVE DEMO</span>
        </div>

        <p class="demo-eyebrow">
            HARVESTIFY · SELL SIMULATOR
        </p>

        <h2>Before you sell.</h2>

        <p class="demo-description">
            Understand the potential financial impact
            before making your selling decision.
        </p>

        <div class="demo-stock">

            <div>
                <small>STOCK</small>
                <strong>RELIANCE</strong>
            </div>

            <div class="demo-sample-status">
                <span class="demo-live-dot"></span>
                SAMPLE DATA
            </div>

        </div>

        <div class="demo-metrics">

            <div class="demo-metric">
                <small>QUANTITY</small>
                <strong>${quantity} shares</strong>
            </div>

            <div class="demo-metric">
                <small>SELL PRICE / SHARE</small>
                <strong>₹${sellPrice.toLocaleString("en-IN")}</strong>
            </div>

            <div class="demo-metric">
                <small>FIFO BUY PRICE / SHARE</small>
                <strong>₹${buyPrice.toLocaleString("en-IN")}</strong>
            </div>

            <div class="demo-metric demo-gain">
                <small>CAPITAL GAIN</small>
                <strong>₹${capitalGain.toLocaleString("en-IN")}</strong>
            </div>

        </div>

        <div class="demo-tax-card">
            <div>
                <small>ESTIMATED TAX</small>
                <p>Based on demo assumptions</p>
            </div>

            <strong>
                ₹${estimatedTax.toLocaleString("en-IN")}
            </strong>
        </div>

        <div class="demo-result">
            <div>
                <small>ESTIMATED TAX IMPACT</small>
                <strong>
                    ₹${estimatedTax.toLocaleString("en-IN")}
                </strong>
            </div>

            <span class="demo-result-arrow">↗</span>
        </div>

        <p class="demo-disclaimer">
            Sample calculation for demonstration only.
            Actual gains and tax depend on transaction history
            and applicable tax rules.
        </p>

    </div>

`;



    document.body.appendChild(demo);


    /* =====================================================
       POPUP STYLING
       ===================================================== */

    demo.style.position = "fixed";

    demo.style.inset = "0";

    demo.style.zIndex = "99999";

    demo.style.display = "flex";

    demo.style.alignItems = "center";

    demo.style.justifyContent = "center";

    demo.style.padding = "20px";

    demo.style.background =
        "rgba(0, 0, 0, 0.78)";

    demo.style.backdropFilter =
        "blur(10px)";


    const modal =
        demo.querySelector(".demo-modal");


    modal.style.position = "relative";

    modal.style.width = "100%";

    modal.style.maxWidth = "480px";

    modal.style.padding = "38px";

    modal.style.background =
        "#0E1014";

    modal.style.color =
        "#F4F1EA";

    modal.style.border =
        "1px solid rgba(214,179,106,0.35)";

    modal.style.borderRadius =
        "20px";

    modal.style.boxShadow =
        "0 30px 100px rgba(0,0,0,0.6)";

    modal.style.fontFamily =
        "DM Sans, sans-serif";


    /* =====================================================
       CLOSE BUTTON
       ===================================================== */

    const closeButton =
        document.getElementById("closeDemo");


    closeButton.addEventListener(
        "click",
        function () {

            demo.remove();

        }
    );


    /* =====================================================
       CLICK OUTSIDE TO CLOSE
       ===================================================== */

    demo.addEventListener(
        "click",
        function (event) {

            if (event.target === demo) {

                demo.remove();

            }

        }
    );

}


/* =========================================================
   9. ESCAPE KEY CLOSES DEMO
   ========================================================= */

document.addEventListener(
    "keydown",
    function (event) {

        if (event.key === "Escape") {

            const demo =
                document.getElementById(
                    "harvestifyDemo"
                );

            if (demo) {
                demo.remove();
            }

        }

    }
);


/* =========================================================
   10. SCROLL REVEAL ANIMATION
   ========================================================= */

const revealElements =
    document.querySelectorAll(
        ".feature-card, .problem-card, .founder-card, .process-item"
    );


if ("IntersectionObserver" in window) {

    const observer =
        new IntersectionObserver(

            function (entries) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.style.opacity =
                            "1";

                        entry.target.style.transform =
                            "translateY(0)";

                        observer.unobserve(
                            entry.target
                        );

                    }

                });

            },

            {
                threshold: 0.15
            }

        );


    revealElements.forEach(
        function (element) {

            element.style.opacity = "0";

            element.style.transform =
                "translateY(30px)";

            element.style.transition =
                "opacity 0.7s ease, transform 0.7s ease";

            observer.observe(element);

        }
    );

}


/* =========================================================
   11. BUTTON PRESS EFFECT
   ========================================================= */

const buttons =
    document.querySelectorAll(
        "button, .primary-button, .secondary-button, .nav-button"
    );


buttons.forEach(function (button) {

    button.addEventListener(
        "mousedown",
        function () {

            this.style.transform =
                "scale(0.97)";

        }
    );


    button.addEventListener(
        "mouseup",
        function () {

            this.style.transform = "";

        }
    );


    button.addEventListener(
        "mouseleave",
        function () {

            this.style.transform = "";

        }
    );

});


/* =========================================================
   12. FIX "#" LINKS
   ========================================================= */

/*
   Founder LinkedIn buttons currently have:

   href="#"

   So clicking them should NOT jump the page
   to the top.
*/

const emptyLinks =
    document.querySelectorAll('a[href="#"]');


emptyLinks.forEach(function (link) {

    link.addEventListener(
        "click",
        function (event) {

            event.preventDefault();

            console.log(
                "This link needs a real URL."
            );

        }
    );

});


/* =========================================================
   13. FINAL MESSAGE
   ========================================================= */

console.log(
    "✓ Harvestify JavaScript loaded successfully."
);


/* ===== HARVESTIFY SAMPLE SALE CALCULATOR ===== */

const calculateButton = document.getElementById("calculateImpact");

if (calculateButton) {
    calculateButton.addEventListener("click", function () {
        const quantityInput = document.getElementById("sellQuantity");
        const buyPriceInput = document.getElementById("buyPrice");
        const sellPriceInput = document.getElementById("sellPrice");
        const errorMessage = document.getElementById("simulatorError");

        const quantity = Number(quantityInput.value);
        const buyPrice = Number(buyPriceInput.value);
        const sellPrice = Number(sellPriceInput.value);

        errorMessage.textContent = "";

        if (
            quantityInput.value.trim() === "" ||
            buyPriceInput.value.trim() === "" ||
            sellPriceInput.value.trim() === "" ||
            !Number.isSafeInteger(quantity) ||
            quantity < 1 ||
            !Number.isFinite(buyPrice) ||
            !Number.isFinite(sellPrice) ||
            buyPrice < 0 ||
            sellPrice < 0
        ) {
            errorMessage.textContent =
                "Please enter a whole number of shares and valid non-negative prices.";
            return;
        }

        const saleValue = quantity * sellPrice;
        const purchaseCost = quantity * buyPrice;
        const capitalGain = saleValue - purchaseCost;

        const money = new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });

        document.getElementById("saleValue").textContent =
            money.format(saleValue);

        document.getElementById("purchaseCost").textContent =
            money.format(purchaseCost);

        document.getElementById("capitalGain").textContent =
            money.format(capitalGain);

        const gainElement = document.getElementById("capitalGain");
        gainElement.style.color =
            capitalGain >= 0 ? "#70C39B" : "#FF9B91";
    });
}


/* ===== Harvestify Interactive Stock Graph ===== */
(() => {
    const root = document.getElementById("stockGraph");
    if (!root || root.dataset.initialized === "true") return;
    root.dataset.initialized = "true";

    const svg = root.querySelector("#stockSvg");
    const area = root.querySelector("#graphArea");
    const line = root.querySelector("#graphLine");
    const pointsGroup = root.querySelector("#graphPoints");
    const tooltip = root.querySelector("#graphTooltip");
    const tooltipDate = root.querySelector("#tooltipDate");
    const tooltipPrice = root.querySelector("#tooltipPrice");
    const changeLabel = root.querySelector("#graphChange");
    const highLabel = root.querySelector("#graphHigh");
    const midLabel = root.querySelector("#graphMid");
    const lowLabel = root.querySelector("#graphLow");
    const labels = root.querySelector("#graphLabels");
    const chart = root.querySelector("#graphChart");
    const buttons = root.querySelectorAll(".graph-periods button[data-period]");

    // Sample data for the UI demo, not live market prices.
    const demoData = {
        "1W": {
            dates: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
            prices: [1080, 1095, 1088, 1110, 1102, 1120, 1125]
        },
        "1M": {
            dates: ["Oct 1", "Oct 6", "Oct 11", "Oct 16",
                    "Oct 21", "Oct 26", "Oct 31"],
            prices: [1000, 1040, 1025, 1070, 1055, 1100, 1125]
        },
        "3M": {
            dates: ["Aug", "Aug 15", "Sep", "Sep 15",
                    "Oct 1", "Oct 10", "Oct 21"],
            prices: [1000, 1035, 1015, 1080, 1055, 1110, 1125]
        },
        "6M": {
            dates: ["May", "Jun", "Jul", "Aug",
                    "Sep", "Oct 1", "Oct 21"],
            prices: [1000, 1050, 1020, 1090, 1060, 1150, 1125]
        },
        "1Y": {
            dates: ["Nov", "Dec", "Jan", "Feb", "Mar", "Apr",
                    "May", "Jun", "Jul", "Aug", "Sep", "Oct"],
            prices: [1000, 1040, 1025, 1080, 1060, 1110,
                     1090, 1140, 1120, 1170, 1150, 1125]
        }
    };

    const formatPrice = value =>
        "₹" + Math.round(value).toLocaleString("en-IN");

    function render(period) {
        const data = demoData[period];
        if (!data) return;

        const values = data.prices;
        const min = Math.min(...values);
        const max = Math.max(...values);
        const padding = Math.max((max - min) * 0.22, 20);
        const lower = min - padding;
        const upper = max + padding;
        const range = upper - lower;

        const coords = values.map((price, index) => ({
            x: index * 500 / (values.length - 1),
            y: 140 - ((price - lower) / range) * 120,
            price,
            date: data.dates[index]
        }));

        const linePath = coords.map((p, index) =>
            `${index === 0 ? "M" : "L"}${p.x},${p.y}`
        ).join(" ");

        area.setAttribute(
            "d",
            `${linePath} L500,160 L0,160 Z`
        );
        line.setAttribute("d", linePath);

        // Replay the line-drawing animation after each range change.
        line.style.animation = "none";
        void line.getBoundingClientRect();
        line.style.animation = "";

        pointsGroup.replaceChildren();

        coords.forEach((p, index) => {
            const group = document.createElementNS(
                "http://www.w3.org/2000/svg", "g"
            );

            const hit = document.createElementNS(
                "http://www.w3.org/2000/svg", "circle"
            );
            hit.setAttribute("cx", p.x);
            hit.setAttribute("cy", p.y);
            hit.setAttribute("r", "13");
            hit.setAttribute("class", "graph-hit");
            hit.setAttribute("tabindex", "0");
            hit.setAttribute("role", "button");
            hit.setAttribute(
                "aria-label",
                `${p.date}, illustrative price ${formatPrice(p.price)}`
            );

            const dot = document.createElementNS(
                "http://www.w3.org/2000/svg", "circle"
            );
            dot.setAttribute("cx", p.x);
            dot.setAttribute("cy", p.y);
            dot.setAttribute("r", index === coords.length - 1 ? "4.5" : "2.5");
            dot.setAttribute("class", "graph-point");

            function showTooltip() {
                pointsGroup.querySelectorAll(".graph-point")
                    .forEach(point => point.setAttribute("r", "2.5"));
                dot.setAttribute("r", "5.5");

                tooltipDate.textContent = p.date;
                tooltipPrice.textContent = formatPrice(p.price);
                tooltip.style.display = "flex";

                const chartWidth = chart.clientWidth;
                const chartHeight = chart.clientHeight;
                const svgLeft = 48;
                const plotWidth = Math.max(chartWidth - svgLeft, 1);

                const x = svgLeft + (p.x / 500) * plotWidth;
                const y = (p.y / 160) * chartHeight;

                const tipWidth = tooltip.offsetWidth;
                const left = Math.max(
                    0,
                    Math.min(x - tipWidth / 2, chartWidth - tipWidth)
                );

                tooltip.style.left = `${left}px`;
                tooltip.style.top =
                    `${Math.max(0, Math.min(y - 62, chartHeight - 55))}px`;
            }

            hit.addEventListener("pointerenter", showTooltip);
            hit.addEventListener("focus", showTooltip);
            hit.addEventListener("click", showTooltip);
            hit.addEventListener("pointerleave", () => {
                if (!hit.matches(":focus")) {
                    tooltip.style.display = "none";
                    dot.setAttribute(
                        "r", index === coords.length - 1 ? "4.5" : "2.5"
                    );
                }
            });
            hit.addEventListener("blur", () => {
                tooltip.style.display = "none";
            });

            group.append(hit, dot);
            pointsGroup.append(group);
        });

        highLabel.textContent = formatPrice(upper);
        midLabel.textContent = formatPrice((upper + lower) / 2);
        lowLabel.textContent = formatPrice(lower);

        const first = values[0];
        const last = values[values.length - 1];
        const change = ((last - first) / first) * 100;
        changeLabel.textContent =
            `${change >= 0 ? "↗ +" : "↘ "}${change.toFixed(1)}%`;

        labels.children[0].textContent = data.dates[0];
        labels.children[1].textContent = data.dates[
            Math.floor((data.dates.length - 1) / 4)
        ];
        labels.children[2].textContent = data.dates[
            Math.floor((data.dates.length - 1) / 2)
        ];
        labels.children[3].textContent = data.dates[
            Math.floor(3 * (data.dates.length - 1) / 4)
        ];
        labels.children[4].textContent = data.dates[data.dates.length - 1];

        buttons.forEach(button => {
            const selected = button.dataset.period === period;
            button.classList.toggle("active", selected);
            button.setAttribute("aria-pressed", String(selected));
        });

        tooltip.style.display = "none";
    }

    buttons.forEach(button => {
        button.addEventListener("click", () => {
            render(button.dataset.period);
        });
    });

    render("1Y");
})();



/* ==========================================
   HARVESTIFY AUTOMATIC PRODUCT WALKTHROUGH
========================================== */

function showHarvestifyDemo() {
    if (document.getElementById("harvestifyTour")) return;

    const steps = [
        {
            kicker: "01 / DASHBOARD OVERVIEW",
            title: "Your portfolio.<br><span>Understood.</span>",
            description: "Start with a clear view of your realized STCG, LTCG, available tax-loss offset and estimated tax payable.",
            visual: `
                <div class="tour-metrics">
                    <div class="tour-metric"><small>REALIZED STCG</small><strong>₹2,450</strong></div>
                    <div class="tour-metric"><small>REALIZED LTCG</small><strong>₹10,000</strong></div>
                    <div class="tour-metric"><small>TAX-LOSS OFFSET</small><strong>₹1,200</strong></div>
                    <div class="tour-metric highlight"><small>ESTIMATED TAX</small><strong>Review</strong></div>
                </div>`
        },
        {
            kicker: "02 / TRADEBOOK UPLOAD",
            title: "Bring your trades.<br><span>We organise them.</span>",
            description: "Harvestify's workflow starts with a supported Zerodha or Groww tradebook CSV. This walkthrough uses a sample file, not your actual transactions.",
            visual: `
                <div class="tour-upload">
                    <div style="font-size:38px">↥</div>
                    <strong>Upload Tradebook CSV</strong>
                    <p style="color:#929C94;margin-top:8px">Zerodha / Groww sample workflow</p>
                    <div class="tour-file">✓ sample_tradebook.csv</div>
                </div>`
        },
        {
            kicker: "03 / FIFO HOLDINGS LEDGER",
            title: "Every purchase lot.<br><span>Clearly organised.</span>",
            description: "FIFO means First In, First Out. The earliest eligible purchase lots are considered first when reconstructing a sale.",
            visual: `
                <div class="tour-row"><span>Stock</span><strong>RELIANCE</strong></div>
                <div class="tour-lot"><small>LOT 01 · EARLIEST PURCHASE</small><strong>5 shares × ₹1,000</strong></div>
                <div class="tour-lot"><small>LOT 02 · NEXT PURCHASE</small><strong>10 shares × ₹1,100</strong></div>
                <div class="tour-row"><span>Ledger status</span><strong>Sample lots reconstructed</strong></div>`
        },
        {
            kicker: "04 / CAPITAL GAINS & CA CSV",
            title: "Understand your gains.<br><span>Review the breakdown.</span>",
            description: "Review the illustrative STCG and LTCG categories, then explore how the platform organises a capital-gains summary for CA review.",
            visual: `
                <div class="tour-module"><strong>Section 111A · STCG</strong><small>Short-term capital gains summary</small></div>
                <div class="tour-module"><strong>Section 112A · LTCG</strong><small>Long-term capital gains summary</small></div>
                <div class="tour-row"><span>Report</span><strong>CA-ready CSV workflow</strong></div>`
        },
        {
            kicker: "05 / WHAT-IF SALE SIMULATOR",
            title: "Before you sell.<br><span>See the possible impact.</span>",
            description: "Explore a hypothetical sale by changing the quantity and selling price. See the illustrative sale value and capital gain.",
            visual: `
                <div class="tour-row"><span>Stock</span><strong>RELIANCE</strong></div>
                <div class="tour-row"><span>Quantity</span><strong>5 shares</strong></div>
                <div class="tour-row"><span>Purchase price / share</span><strong>₹1,000</strong></div>
                <div class="tour-row"><span>Selling price / share</span><strong>₹1,300</strong></div>
                <div class="tour-row"><span>Illustrative capital gain</span><strong>₹1,500</strong></div>`
        },
        {
            kicker: "06 / TARGET-GAIN PLANNER",
            title: "Have a target?<br><span>Explore a scenario.</span>",
            description: "Compare hypothetical sale quantities and prices to explore how a target realized gain could affect your portfolio.",
            visual: `
                <div class="tour-module"><strong>YOUR TARGET</strong><small>Illustrative realized gain: ₹5,000</small></div>
                <div class="tour-row"><span>Scenario A</span><strong>Smaller sale quantity</strong></div>
                <div class="tour-row"><span>Scenario B</span><strong>Larger sale quantity</strong></div>
                <div class="tour-row"><span>Compare</span><strong>Potential gain outcomes</strong></div>`
        },
        {
            kicker: "07 / URGENT CASH PLANNER",
            title: "Need cash?<br><span>Compare your options.</span>",
            description: "Explore possible sale scenarios to raise a target amount of cash while reviewing their potential gain and tax implications.",
            visual: `
                <div class="tour-module"><strong>CASH REQUIREMENT</strong><small>Illustrative target: ₹20,000</small></div>
                <div class="tour-row"><span>Option A</span><strong>Compare sale proceeds</strong></div>
                <div class="tour-row"><span>Option B</span><strong>Review realized loss/gain</strong></div>
                <div class="tour-row"><span>Goal</span><strong>Understand the trade-off</strong></div>`
        },
        {
            kicker: "08 / YOUR HARVESTIFY SUMMARY",
            title: "Know. Calculate.<br><span>Grow.</span>",
            description: "From tradebook data to FIFO lots, capital gains and sale planning — Harvestify brings the workflow together so you can understand the possible impact before your next move.",
            visual: `
                <div class="tour-metrics">
                    <div class="tour-metric"><small>PORTFOLIO</small><strong>Organised</strong></div>
                    <div class="tour-metric"><small>FIFO</small><strong>Explained</strong></div>
                    <div class="tour-metric"><small>SCENARIOS</small><strong>Compared</strong></div>
                    <div class="tour-metric highlight"><small>CLARITY</small><strong>Achieved</strong></div>
                </div>
                <p class="tour-disclaimer">You have completed the Harvestify product walkthrough.</p>`
        }
    ];

    let currentStep = 0;
    let timer = null;
    let closed = false;

    const tour = document.createElement("div");
    tour.id = "harvestifyTour";

    tour.innerHTML = `
        <header class="tour-header">
            <div class="tour-brand">
                <span>◉</span> HARVESTIFY
                <small style="color:#929C94;letter-spacing:0"> / PRODUCT TOUR</small>
            </div>
            <button class="tour-close" id="tourClose" aria-label="Close tour">×</button>
        </header>

        <div class="tour-progress">
            <div class="tour-progress-fill" id="tourProgress"></div>
        </div>

        <main class="tour-main">
            <section class="tour-copy" id="tourCopy"></section>

            <section class="tour-scene" id="tourScene">
                <div class="tour-scene-top">
                    <small>HARVESTIFY WORKSPACE</small>
                    <span class="tour-status">● SAMPLE DATA</span>
                </div>
                <div id="tourVisual"></div>
            </section>
        </main>

        <footer class="tour-footer">
            <span id="tourCounter">01 / 08</span>
            <div class="tour-actions">
                <span>AUTOMATIC WALKTHROUGH</span>
                <button class="tour-replay" id="tourReplay" hidden>Replay ↻</button>
                <button class="tour-finish" id="tourFinish" hidden>Finish tour →</button>
            </div>
        </footer>
    `;

    document.body.appendChild(tour);
    document.body.style.overflow = "hidden";

    const copy = tour.querySelector("#tourCopy");
    const visual = tour.querySelector("#tourVisual");
    const scene = tour.querySelector("#tourScene");
    const progress = tour.querySelector("#tourProgress");
    const counter = tour.querySelector("#tourCounter");
    const replay = tour.querySelector("#tourReplay");
    const finish = tour.querySelector("#tourFinish");

    function closeTour() {
        if (closed) return;
        closed = true;
        clearTimeout(timer);
        document.removeEventListener("keydown", onEscape);
        tour.remove();
        document.body.style.overflow = "";
    }

    function onEscape(event) {
        if (event.key === "Escape") closeTour();
    }

    function renderStep(index) {
        currentStep = index;
        const step = steps[index];

        copy.innerHTML = `
            <p class="tour-kicker">${step.kicker}</p>
            <h1>${step.title}</h1>
            <p>${step.description}</p>
        `;

        visual.innerHTML = step.visual;

        scene.style.animation = "none";
        void scene.offsetWidth;
        scene.style.animation = "";

        progress.style.width =
            `${((index + 1) / steps.length) * 100}%`;

        counter.textContent =
            `${String(index + 1).padStart(2, "0")} / ${String(steps.length).padStart(2, "0")}`;

        const isLast = index === steps.length - 1;
        replay.hidden = !isLast;
        finish.hidden = !isLast;

        if (!isLast) {
            timer = setTimeout(() => {
                if (!closed) renderStep(index + 1);
            }, 3600);
        }
    }

    tour.querySelector("#tourClose").addEventListener("click", closeTour);
    finish.addEventListener("click", closeTour);

    replay.addEventListener("click", () => {
        clearTimeout(timer);
        renderStep(0);
    });

    tour.addEventListener("click", event => {
        if (event.target === tour) closeTour();
    });

    document.addEventListener("keydown", onEscape);

    renderStep(0);
}

/* Open the tour from the Explore Harvestify CTA */
const exploreTourButton =
    document.getElementById("exploreHarvestify");

if (exploreTourButton) {
    exploreTourButton.addEventListener("click", function(event) {
        event.preventDefault();
        showHarvestifyDemo();
    });
}



/* ======================================
   INTERACTIVE FOUNDER PROFILES
====================================== */

const founderCards = document.querySelectorAll(".founder-card");

const founderProfiles = {
    "Janvi Chaudhary": {
        bio: "Originated the idea behind Harvestify and helped shape its core vision. Focused on identifying the problem, defining the platform's purpose, and shaping the product experience around investors' needs.",
        education: "AI/ML Student"
    },

    "Harshita Prasad": {
        bio: "Contributed ideas and perspectives that helped shape Harvestify's concept and design. Focused on refining the platform's approach and contributing to the technology and systems behind its development.",
        education: "AI/ML Student"
    },

    "Roshni Kumari": {
        bio: "Contributing to Harvestify's brand identity, website portfolio, and public relations.",
        education: "Chemical Engineering Student"
    }
};

function openFounderProfile(card) {

    const name = card.querySelector("h3").textContent.trim();
    const role = card.querySelector(".founder-role").textContent.trim();

    const profile = founderProfiles[name];

    if (!profile) return;

    const photo = card.dataset.photo;

    const overlay = document.createElement("div");

    overlay.className = "founder-profile-overlay";

    overlay.innerHTML = `
        <div class="founder-profile-box">

            <button class="profile-close"
                    aria-label="Close profile">×</button>

            <img
                src="${photo}"
                alt="${name}"
                class="founder-profile-photo"
            >

            <div class="founder-profile-info">

                <p class="profile-label">
                    MEET THE FOUNDERS
                </p>

                <h2>${name}</h2>

                <p class="profile-role">
                    ${role}
                </p>

                <p class="profile-bio">
                    ${profile.bio}
                </p>

                <p class="profile-education">
                    ${profile.education}
                </p>

                <a href="#"
                   class="profile-link">
                    LinkedIn ↗
                </a>

            </div>
        </div>
    `;

    document.body.appendChild(overlay);
    document.body.style.overflow = "hidden";

    function closeProfile() {
        overlay.remove();
        document.body.style.overflow = "";
        document.removeEventListener("keydown", handleEscape);
    }

    overlay.querySelector(".profile-close")
        .addEventListener("click", closeProfile);

    overlay.addEventListener("click", function(event) {
        if (event.target === overlay) {
            closeProfile();
        }
    });

    function handleEscape(event) {
        if (event.key === "Escape") {
            closeProfile();
        }
    }

    document.addEventListener("keydown", handleEscape);

    overlay.querySelector(".profile-link")
        .addEventListener("click", function(event) {
            event.preventDefault();
            alert("Add the founder's actual LinkedIn URL here.");
        });
}

founderCards.forEach(card => {

    card.addEventListener("click", function(event) {

        if (event.target.closest("a")) return;

        openFounderProfile(card);

    });

    card.addEventListener("keydown", function(event) {

        if (event.target !== card) return;

        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openFounderProfile(card);
        }

    });

});

const featureDetails = {

    fifo: {
        title: "FIFO — First In, First Out",

        description:
            "FIFO is an accounting method used to identify which shares are treated as sold first. The earliest eligible purchased shares are considered first.",

        example: `
            <p>You purchased Reliance shares:</p>
            <p>Lot 1 — 5 shares at ₹1,000 each</p>
            <p>Lot 2 — 5 shares at ₹1,200 each</p>
            <p>You now decide to sell <strong>5 shares</strong>.</p>
            <p>Under FIFO, the earliest eligible lot (Lot 1) is considered first.</p>
            <p><strong>Cost basis = ₹5,000</strong></p>
        `,

        takeaway:
            "FIFO helps identify the purchase cost and holding period of shares being sold."
    },

    gain: {
        title: "Capital Gain",

        description:
            "Capital gain is the profit earned when you sell an investment for more than its purchase cost. It helps you understand the financial outcome of a sale.",

        example: `
            <p>Shares sold = 5</p>
            <p>Purchase price per share = ₹1,000</p>
            <p>Selling price per share = ₹1,300</p>
            <p>Sale Value = 5 × ₹1,300 = <strong>₹6,500</strong></p>
            <p>Purchase Cost = 5 × ₹1,000 = ₹5,000</p>
            <p>Capital Gain = ₹6,500 − ₹5,000</p>
            <p><strong>Capital Gain = ₹1,500</strong></p>
        `,

        takeaway:
            "Capital gain tells you how much profit a potential transaction generates before applicable charges and taxes."
    },

    tax: {
        title: "Understanding Tax Impact",

        description:
            "Selling shares may create a tax liability. The applicable treatment depends on factors such as holding period, type of security and applicable Indian tax rules.",

        example: `
            <p>Suppose your illustrative capital gain is ₹1,500.</p>
            <p>The tax treatment may differ depending on whether the gain is:</p>
            <p><strong>STCG:</strong> Short-Term Capital Gain</p>
            <p><strong>LTCG:</strong> Long-Term Capital Gain</p>
            <p>The applicable rate, exemptions and other conditions must be checked before estimating tax.</p>
        `,

        takeaway:
            "Harvestify aims to help investors understand potential tax consequences before making a selling decision. Actual tax depends on the applicable rules and complete transaction details."
    }
};

const featureModal = document.getElementById("featureModal");
const featureTitle = document.getElementById("featureTitle");
const featureDescription = document.getElementById("featureDescription");
const featureExample = document.getElementById("featureExample");
const featureTakeaway = document.getElementById("featureTakeaway");

function openFeature(key) {

    const data = featureDetails[key];

    if (!data) return;

    featureTitle.textContent = data.title;
    featureDescription.textContent = data.description;
    featureExample.innerHTML = data.example;
    featureTakeaway.textContent = data.takeaway;

    featureModal.classList.add("active");
    featureModal.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

    document.getElementById("modalClose").focus();
}

function closeFeature() {

    featureModal.classList.remove("active");
    featureModal.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";

}

document.querySelectorAll(".problem-card").forEach(card => {

    card.addEventListener("click", () => {
        openFeature(card.dataset.feature);
    });

});

document.getElementById("modalClose")
    .addEventListener("click", closeFeature);

document.getElementById("modalDone")
    .addEventListener("click", closeFeature);

featureModal.addEventListener("click", event => {

    if (event.target === featureModal) {
        closeFeature();
    }

});

document.addEventListener("keydown", event => {

    if (event.key === "Escape" &&
        featureModal.classList.contains("active")) {
        closeFeature();
    }

});
