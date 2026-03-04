window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch18',
    number: 18,
    title: 'Large Deviations',
    subtitle: "Cramer's theorem, rate functions, Sanov's theorem, and the Gartner-Ellis theorem",
    sections: [
        // ============================================================
        // SECTION 1: Introduction to Large Deviations
        // ============================================================
        {
            id: 'ch18-sec01',
            title: 'Introduction to Large Deviations',
            content: `
<div class="env-block intuition">
    <div class="env-title">Beyond the Central Limit Theorem</div>
    <div class="env-body">
        <p>The Central Limit Theorem tells us that the sample mean \\(\\bar{X}_n\\) of i.i.d. random variables is approximately Gaussian near the true mean \\(\\mu\\). But what about the probability that \\(\\bar{X}_n\\) lands <em>far</em> from \\(\\mu\\)? The CLT approximation breaks down in the tails. Large deviation theory provides sharp exponential estimates for these rare event probabilities, revealing that they decay as \\(e^{-nI(x)}\\) for a <strong>rate function</strong> \\(I(x)\\) that captures the "cost" of the deviation.</p>
    </div>
</div>

<p class="section-roadmap"><strong>Section goal:</strong> Motivate large deviation theory through concrete examples, understand exponential decay of rare event probabilities, and introduce the large deviation principle (LDP).</p>

<h2>Why Large Deviations?</h2>

<p>Consider \\(X_1, X_2, \\ldots\\) i.i.d. with mean \\(\\mu\\) and let \\(\\bar{X}_n = \\frac{1}{n}\\sum_{i=1}^n X_i\\). The law of large numbers guarantees \\(\\bar{X}_n \\to \\mu\\) almost surely. But <em>how fast</em> do tail probabilities vanish? Specifically, for \\(a > \\mu\\), what is the asymptotic behavior of \\(\\mathbb{P}(\\bar{X}_n \\geq a)\\)?</p>

<div class="env-block example">
    <div class="env-title">Example (Fair Coin Flips)</div>
    <div class="env-body">
        <p>Let \\(X_i \\sim \\text{Bernoulli}(1/2)\\). Then \\(\\bar{X}_n = \\frac{S_n}{n}\\) where \\(S_n\\) counts heads. For \\(a = 0.7\\):</p>
        <p>\\[\\mathbb{P}\\bigl(\\bar{X}_n \\geq 0.7\\bigr) = \\sum_{k \\geq 0.7n} \\binom{n}{k} 2^{-n}.\\]</p>
        <p>Direct computation reveals exponential decay:</p>
        <table style="margin:1em auto; border-collapse:collapse;">
            <tr><th style="padding:4px 12px; border-bottom:1px solid #444;">n</th><th style="padding:4px 12px; border-bottom:1px solid #444;">\\(\\mathbb{P}(\\bar{X}_n \\geq 0.7)\\)</th><th style="padding:4px 12px; border-bottom:1px solid #444;">\\(-\\frac{1}{n}\\log \\mathbb{P}\\)</th></tr>
            <tr><td style="padding:4px 12px; text-align:center;">10</td><td style="padding:4px 12px; text-align:center;">0.1719</td><td style="padding:4px 12px; text-align:center;">0.1761</td></tr>
            <tr><td style="padding:4px 12px; text-align:center;">50</td><td style="padding:4px 12px; text-align:center;">\\(4.13 \\times 10^{-4}\\)</td><td style="padding:4px 12px; text-align:center;">0.1557</td></tr>
            <tr><td style="padding:4px 12px; text-align:center;">100</td><td style="padding:4px 12px; text-align:center;">\\(2.37 \\times 10^{-7}\\)</td><td style="padding:4px 12px; text-align:center;">0.1527</td></tr>
            <tr><td style="padding:4px 12px; text-align:center;">500</td><td style="padding:4px 12px; text-align:center;">\\(\\sim 10^{-33}\\)</td><td style="padding:4px 12px; text-align:center;">0.1497</td></tr>
        </table>
        <p>The normalized log-probability converges to \\(I(0.7) = 0.7\\log\\frac{0.7}{0.5} + 0.3\\log\\frac{0.3}{0.5} \\approx 0.1187\\). This is the <strong>rate function</strong> evaluated at 0.7.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-exponential-decay"></div>

<h2>The Exponential Scale</h2>

<p>Large deviation theory operates on the <strong>logarithmic scale</strong>. Instead of tracking \\(\\mathbb{P}(\\bar{X}_n \\in A)\\) directly, we study the limit</p>
<p>\\[\\lim_{n \\to \\infty} \\frac{1}{n} \\log \\mathbb{P}(\\bar{X}_n \\in A).\\]</p>
<p>When this limit exists and equals \\(-\\inf_{x \\in A} I(x)\\) for some function \\(I\\), we say the sequence satisfies a <strong>large deviation principle</strong> (LDP) with rate function \\(I\\).</p>

<div class="env-block definition">
    <div class="env-title">Definition (Large Deviation Principle)</div>
    <div class="env-body">
        <p>A sequence of probability measures \\(\\{\\mu_n\\}\\) on a topological space \\(\\mathcal{X}\\) satisfies a <strong>large deviation principle</strong> (LDP) with speed \\(n\\) and rate function \\(I: \\mathcal{X} \\to [0, \\infty]\\) if:</p>
        <ol>
            <li><strong>Upper bound:</strong> For every closed set \\(F \\subseteq \\mathcal{X}\\),
            \\[\\limsup_{n \\to \\infty} \\frac{1}{n} \\log \\mu_n(F) \\leq -\\inf_{x \\in F} I(x).\\]</li>
            <li><strong>Lower bound:</strong> For every open set \\(G \\subseteq \\mathcal{X}\\),
            \\[\\liminf_{n \\to \\infty} \\frac{1}{n} \\log \\mu_n(G) \\geq -\\inf_{x \\in G} I(x).\\]</li>
        </ol>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Remark (Upper and Lower Bounds)</div>
    <div class="env-body">
        <p>The upper bound applies to closed sets and the lower bound to open sets. For sets \\(A\\) where \\(\\inf_{x \\in A^\\circ} I(x) = \\inf_{x \\in \\bar{A}} I(x)\\) (called \\(I\\)-continuity sets), both bounds coincide and we get the exact asymptotics:</p>
        <p>\\[\\lim_{n \\to \\infty} \\frac{1}{n} \\log \\mu_n(A) = -\\inf_{x \\in A} I(x).\\]</p>
    </div>
</div>

<h2>Comparison: CLT vs Large Deviations</h2>

<p>The CLT and large deviation theory complement each other. For \\(\\bar{X}_n\\) with mean \\(\\mu\\) and variance \\(\\sigma^2\\):</p>
<ul>
    <li><strong>CLT regime</strong> (\\(x - \\mu = O(1/\\sqrt{n})\\)): \\(\\mathbb{P}(\\bar{X}_n \\geq \\mu + \\delta/\\sqrt{n}) \\approx \\Phi^c(\\delta/\\sigma)\\), polynomial tail.</li>
    <li><strong>Large deviation regime</strong> (\\(x - \\mu = O(1)\\)): \\(\\mathbb{P}(\\bar{X}_n \\geq a) \\approx e^{-nI(a)}\\), exponential decay.</li>
</ul>

<div class="viz-placeholder" data-viz="viz-clt-vs-ld"></div>

<div class="env-block warning">
    <div class="env-title">Warning</div>
    <div class="env-body">
        <p>Large deviation theory is <em>logarithmically</em> precise: it identifies the exponential rate but not necessarily the prefactor. For \\(\\mathbb{P}(\\bar{X}_n \\geq a) \\sim C_n e^{-nI(a)}\\), large deviation theory pins down \\(I(a)\\) but the polynomial factor \\(C_n\\) requires finer analysis (e.g., saddle-point methods or exact asymptotics).</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example (Gaussian Large Deviations)</div>
    <div class="env-body">
        <p>If \\(X_i \\sim N(0, 1)\\), then \\(\\bar{X}_n \\sim N(0, 1/n)\\). We can compute exactly:</p>
        <p>\\[\\mathbb{P}(\\bar{X}_n \\geq a) = \\mathbb{P}(Z \\geq a\\sqrt{n}) \\sim \\frac{1}{a\\sqrt{2\\pi n}} e^{-na^2/2}.\\]</p>
        <p>Thus the rate function is \\(I(a) = a^2/2\\), which is the Legendre transform of the log-moment generating function \\(\\Lambda(\\theta) = \\theta^2/2\\).</p>
    </div>
</div>
`,
            visualizations: [
                {
                    id: 'viz-exponential-decay',
                    title: 'Exponential Decay of Rare Event Probabilities',
                    description: 'Watch how P(sample mean >= a) decays exponentially with n for Bernoulli(1/2) random variables. Adjust the threshold a to see how the rate function I(a) changes.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, scale: 1, originX: 70, originY: 350});
                        var ctx = viz.ctx;
                        var threshold = 0.65;

                        VizEngine.createSlider(controls, 'a (threshold)', 0.55, 0.95, threshold, 0.05, function(v) {
                            threshold = v;
                            draw();
                        });

                        function binomialTailProb(n, a) {
                            var k0 = Math.ceil(a * n);
                            if (k0 > n) return 1e-300;
                            var logProb = -Infinity;
                            for (var k = k0; k <= n; k++) {
                                var logBinom = 0;
                                for (var j = 0; j < k; j++) {
                                    logBinom += Math.log(n - j) - Math.log(j + 1);
                                }
                                logBinom -= n * Math.log(2);
                                if (logProb === -Infinity) {
                                    logProb = logBinom;
                                } else {
                                    var maxVal = Math.max(logProb, logBinom);
                                    logProb = maxVal + Math.log(Math.exp(logProb - maxVal) + Math.exp(logBinom - maxVal));
                                }
                            }
                            return logProb;
                        }

                        function rateFunction(a) {
                            if (a <= 0 || a >= 1) return Infinity;
                            return a * Math.log(a / 0.5) + (1 - a) * Math.log((1 - a) / 0.5);
                        }

                        function draw() {
                            viz.clear();
                            var nValues = [];
                            var logProbs = [];
                            for (var n = 5; n <= 200; n += 5) {
                                var lp = binomialTailProb(n, threshold);
                                if (isFinite(lp)) {
                                    nValues.push(n);
                                    logProbs.push(-lp / n);
                                }
                            }
                            var maxN = 200;
                            var maxRate = Math.max(0.8, rateFunction(threshold) * 1.5);
                            var scaleX = (viz.width - 100) / maxN;
                            var scaleY = (viz.height - 80) / maxRate;
                            var ox = 70;
                            var oy = viz.height - 40;

                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.moveTo(ox, 20);
                            ctx.lineTo(ox, oy);
                            ctx.lineTo(viz.width - 10, oy);
                            ctx.stroke();

                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var tick = 0; tick <= maxN; tick += 50) {
                                var tx = ox + tick * scaleX;
                                ctx.fillText(tick, tx, oy + 5);
                                ctx.strokeStyle = viz.colors.grid;
                                ctx.lineWidth = 0.5;
                                ctx.beginPath();
                                ctx.moveTo(tx, 20);
                                ctx.lineTo(tx, oy);
                                ctx.stroke();
                            }

                            ctx.textAlign = 'right';
                            ctx.textBaseline = 'middle';
                            for (var yt = 0; yt <= maxRate; yt += 0.1) {
                                var ty = oy - yt * scaleY;
                                if (ty < 20) break;
                                ctx.fillStyle = viz.colors.text;
                                ctx.fillText(yt.toFixed(1), ox - 6, ty);
                                ctx.strokeStyle = viz.colors.grid;
                                ctx.lineWidth = 0.5;
                                ctx.beginPath();
                                ctx.moveTo(ox, ty);
                                ctx.lineTo(viz.width - 10, ty);
                                ctx.stroke();
                            }

                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var i = 0; i < nValues.length; i++) {
                                var px = ox + nValues[i] * scaleX;
                                var py = oy - logProbs[i] * scaleY;
                                if (py < 20) py = 20;
                                if (i === 0) ctx.moveTo(px, py);
                                else ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            for (var j = 0; j < nValues.length; j++) {
                                var dpx = ox + nValues[j] * scaleX;
                                var dpy = oy - logProbs[j] * scaleY;
                                if (dpy < 20) dpy = 20;
                                ctx.fillStyle = viz.colors.blue;
                                ctx.beginPath();
                                ctx.arc(dpx, dpy, 3, 0, Math.PI * 2);
                                ctx.fill();
                            }

                            var Ia = rateFunction(threshold);
                            var ly1 = oy - Ia * scaleY;
                            if (ly1 >= 20) {
                                ctx.strokeStyle = viz.colors.orange;
                                ctx.lineWidth = 2;
                                ctx.setLineDash([6, 4]);
                                ctx.beginPath();
                                ctx.moveTo(ox, ly1);
                                ctx.lineTo(viz.width - 10, ly1);
                                ctx.stroke();
                                ctx.setLineDash([]);
                            }

                            viz.screenText('n (sample size)', viz.width / 2, oy + 28, viz.colors.text, 12);
                            viz.screenText('-(1/n) log P(mean >= a)', 16, viz.height / 2, viz.colors.text, 11, 'center');
                            viz.screenText('a = ' + threshold.toFixed(2) + ',  I(a) = ' + Ia.toFixed(4), viz.width / 2, 14, viz.colors.white, 14);
                            viz.screenText('I(a) limit', viz.width - 50, ly1 >= 20 ? ly1 - 10 : 30, viz.colors.orange, 11);
                        }

                        draw();
                        return viz;
                    }
                },
                {
                    id: 'viz-clt-vs-ld',
                    title: 'CLT vs Large Deviations',
                    description: 'Compare the Gaussian (CLT) approximation to the true tail probability. The CLT is accurate near the mean but large deviation theory captures the true exponential decay in the tails.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, scale: 40, originX: 350, originY: 320});
                        var ctx = viz.ctx;
                        var nVal = 20;

                        VizEngine.createSlider(controls, 'n', 5, 100, nVal, 5, function(v) {
                            nVal = v;
                            draw();
                        });

                        function normalPdf(x, mu, sigma2) {
                            return Math.exp(-0.5 * (x - mu) * (x - mu) / sigma2) / Math.sqrt(2 * Math.PI * sigma2);
                        }

                        function bernoulliPmf(n, k) {
                            if (k < 0 || k > n) return 0;
                            var logP = 0;
                            for (var j = 0; j < k; j++) {
                                logP += Math.log(n - j) - Math.log(j + 1);
                            }
                            logP -= n * Math.log(2);
                            return Math.exp(logP);
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            var mu = 0.5;
                            var sigma2 = 0.25 / nVal;
                            viz.drawFunction(function(x) {
                                return normalPdf(x, mu, sigma2) * 0.5;
                            }, -0.5, 1.5, viz.colors.teal, 2, 300);

                            ctx.fillStyle = viz.colors.blue + '88';
                            for (var k = 0; k <= nVal; k++) {
                                var xVal = k / nVal;
                                var prob = bernoulliPmf(nVal, k);
                                var barH = prob * nVal * 0.5;
                                var barW = 0.8 / nVal;
                                var s1 = viz.toScreen(xVal - barW / 2, barH);
                                var s2 = viz.toScreen(xVal + barW / 2, 0);
                                ctx.fillRect(s1[0], s1[1], s2[0] - s1[0], s2[1] - s1[1]);
                            }

                            viz.screenText('True distribution (blue bars) vs CLT Gaussian (teal curve)', viz.width / 2, 16, viz.colors.white, 13);
                            viz.screenText('n = ' + nVal, viz.width / 2, 36, viz.colors.text, 12);
                            viz.screenText('CLT accurate near center; tails need large deviation theory', viz.width / 2, 56, viz.colors.text, 11);
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch18-ex01',
                    type: 'proof',
                    title: 'Exponential Decay for Bernoulli',
                    question: 'Let X_1, X_2, ... be i.i.d. Bernoulli(1/2). Show that for any a in (1/2, 1), P(S_n/n >= a) decays exponentially in n. Specifically, use Markov\'s inequality with the exponential function: for any theta > 0, P(S_n >= na) <= e^{-n theta a} (E[e^{theta X_1}])^n. Optimize over theta to find the tightest bound.',
                    hint: 'Apply Markov\'s inequality to e^{theta S_n}. Use independence to factor the expectation. Then minimize over theta > 0 using calculus.',
                    solution: 'By Markov\'s inequality: P(S_n >= na) = P(e^{theta S_n} >= e^{theta na}) <= e^{-theta na} E[e^{theta S_n}]. By independence: E[e^{theta S_n}] = (E[e^{theta X_1}])^n = ((1 + e^theta)/2)^n. So P(S_n/n >= a) <= exp(-n[theta a - log((1+e^theta)/2)]). Maximizing over theta: d/dtheta [theta a - log((1+e^theta)/2)] = a - e^theta/(1+e^theta) = 0, giving e^theta = a/(1-a), so theta* = log(a/(1-a)). Substituting: the exponent becomes a log(2a) + (1-a)log(2(1-a)) = a log(a/0.5) + (1-a)log((1-a)/0.5), which is the binary KL divergence D_KL(a || 0.5).'
                },
                {
                    id: 'ch18-ex02',
                    type: 'computation',
                    title: 'Gaussian Rate Function',
                    question: 'Let X_i be i.i.d. N(0, 1). Compute the rate function I(a) for the sample mean by: (1) finding the log-moment generating function Lambda(theta) = log E[e^{theta X_1}], (2) computing the Legendre transform I(a) = sup_theta {theta a - Lambda(theta)}.',
                    hint: 'For X ~ N(0,1), E[e^{theta X}] = e^{theta^2/2}.',
                    solution: 'Step 1: Lambda(theta) = log E[e^{theta X_1}] = log(e^{theta^2/2}) = theta^2/2. Step 2: I(a) = sup_theta {theta a - theta^2/2}. Taking derivative: a - theta = 0, so theta* = a. Thus I(a) = a*a - a^2/2 = a^2/2. The rate function for N(0,1) is I(a) = a^2/2, a parabola centered at the mean.'
                },
                {
                    id: 'ch18-ex03',
                    type: 'conceptual',
                    title: 'LDP Upper and Lower Bounds',
                    question: 'Explain why the LDP upper bound is stated for closed sets and the lower bound for open sets. Give an example showing that the upper bound can fail for open sets if the rate function has a discontinuity at the boundary.',
                    hint: 'Think about a sequence of point masses approaching a limit point. The infimum over an open set might not equal the infimum over its closure.',
                    solution: 'The distinction is topological: for closed sets, the upper bound P(X_n in F) <= e^{-n inf_F I} holds because closed sets "capture" limit points. For open sets, the lower bound P(X_n in G) >= e^{-n inf_G I} holds because we only need one point in G with small rate. Example: if mu_n concentrates on points x_n -> x_0 with x_n in G but x_0 not in G, then inf_{G} I might differ from inf_{closure(G)} I. The separation into open/closed sets allows us to handle boundary effects gracefully.'
                }
            ]
        },
        // ============================================================
        // SECTION 2: Cramer's Theorem
        // ============================================================
        {
            id: 'ch18-sec02',
            title: "Cramer's Theorem",
            content: `
<div class="env-block intuition">
    <div class="env-title">The Fundamental Result</div>
    <div class="env-body">
        <p>Cramer's theorem is the cornerstone of large deviation theory. It states that for i.i.d. random variables, the empirical mean satisfies an LDP with rate function given by the Legendre transform of the log-moment generating function. This elegant connection between exponential moments and tail probabilities is one of the deepest results in probability.</p>
    </div>
</div>

<p class="section-roadmap"><strong>Section goal:</strong> State and prove Cramer's theorem, understand the log-moment generating function, and compute rate functions via the Legendre transform.</p>

<h2>The Log-Moment Generating Function</h2>

<div class="env-block definition">
    <div class="env-title">Definition (Log-Moment Generating Function)</div>
    <div class="env-body">
        <p>For a random variable \\(X\\), the <strong>log-moment generating function</strong> (also called the <strong>cumulant generating function</strong>) is</p>
        <p>\\[\\Lambda(\\theta) = \\log \\mathbb{E}[e^{\\theta X}], \\quad \\theta \\in \\mathbb{R}.\\]</p>
        <p>The <strong>effective domain</strong> is \\(D_\\Lambda = \\{\\theta \\in \\mathbb{R} : \\Lambda(\\theta) < \\infty\\}\\). We always have \\(0 \\in D_\\Lambda\\) and \\(\\Lambda(0) = 0\\).</p>
    </div>
</div>

<div class="env-block proposition">
    <div class="env-title">Proposition (Properties of \\(\\Lambda\\))</div>
    <div class="env-body">
        <p>The log-moment generating function \\(\\Lambda\\) satisfies:</p>
        <ol>
            <li>\\(\\Lambda\\) is convex on \\(D_\\Lambda\\) (by Holder's inequality).</li>
            <li>\\(\\Lambda(0) = 0\\) and \\(\\Lambda'(0) = \\mathbb{E}[X]\\) (when finite).</li>
            <li>\\(\\Lambda''(0) = \\text{Var}(X)\\) (when finite).</li>
            <li>\\(D_\\Lambda\\) is a convex set (possibly all of \\(\\mathbb{R}\\)).</li>
        </ol>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-log-mgf"></div>

<div class="env-block example">
    <div class="env-title">Example (Common Log-MGFs)</div>
    <div class="env-body">
        <ul>
            <li><strong>\\(N(\\mu, \\sigma^2)\\):</strong> \\(\\Lambda(\\theta) = \\mu\\theta + \\sigma^2\\theta^2/2\\), \\(D_\\Lambda = \\mathbb{R}\\).</li>
            <li><strong>Bernoulli(\\(p\\)):</strong> \\(\\Lambda(\\theta) = \\log(1 - p + pe^\\theta)\\), \\(D_\\Lambda = \\mathbb{R}\\).</li>
            <li><strong>Exponential(\\(\\lambda\\)):</strong> \\(\\Lambda(\\theta) = -\\log(1 - \\theta/\\lambda)\\) for \\(\\theta < \\lambda\\), \\(D_\\Lambda = (-\\infty, \\lambda)\\).</li>
            <li><strong>Poisson(\\(\\lambda\\)):</strong> \\(\\Lambda(\\theta) = \\lambda(e^\\theta - 1)\\), \\(D_\\Lambda = \\mathbb{R}\\).</li>
        </ul>
    </div>
</div>

<h2>The Legendre Transform (Fenchel-Legendre Duality)</h2>

<div class="env-block definition">
    <div class="env-title">Definition (Legendre-Fenchel Transform)</div>
    <div class="env-body">
        <p>The <strong>Legendre-Fenchel transform</strong> (or <strong>convex conjugate</strong>) of \\(\\Lambda\\) is</p>
        <p>\\[\\Lambda^*(x) = \\sup_{\\theta \\in \\mathbb{R}} \\bigl\\{\\theta x - \\Lambda(\\theta)\\bigr\\}.\\]</p>
        <p>This is also called the <strong>rate function</strong> or <strong>Cramer transform</strong> of the distribution.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-legendre-transform"></div>

<div class="env-block proposition">
    <div class="env-title">Proposition (Properties of \\(\\Lambda^*\\))</div>
    <div class="env-body">
        <p>The Legendre-Fenchel transform \\(\\Lambda^*\\) satisfies:</p>
        <ol>
            <li>\\(\\Lambda^*\\) is convex and lower semicontinuous (as a supremum of affine functions).</li>
            <li>\\(\\Lambda^*(x) \\geq 0\\) for all \\(x\\), and \\(\\Lambda^*(\\mu) = 0\\) where \\(\\mu = \\Lambda'(0) = \\mathbb{E}[X]\\).</li>
            <li>If \\(\\Lambda\\) is differentiable and strictly convex, the supremum is attained at \\(\\theta^* = (\\Lambda')^{-1}(x)\\), i.e., \\(\\Lambda'(\\theta^*) = x\\).</li>
            <li><strong>Fenchel-Young inequality:</strong> \\(\\theta x \\leq \\Lambda(\\theta) + \\Lambda^*(x)\\) for all \\(\\theta, x\\).</li>
        </ol>
    </div>
</div>

<h2>Cramer's Theorem</h2>

<div class="env-block theorem">
    <div class="env-title">Theorem (Cramer, 1938)</div>
    <div class="env-body">
        <p>Let \\(X_1, X_2, \\ldots\\) be i.i.d. random variables with log-moment generating function \\(\\Lambda(\\theta) = \\log \\mathbb{E}[e^{\\theta X_1}]\\). Assume \\(D_\\Lambda\\) has nonempty interior (i.e., \\(\\Lambda(\\theta) < \\infty\\) for some \\(\\theta \\neq 0\\)). Then \\(\\bar{X}_n = \\frac{1}{n}\\sum_{i=1}^n X_i\\) satisfies an LDP with speed \\(n\\) and rate function \\(I(x) = \\Lambda^*(x)\\). That is:</p>
        <ol>
            <li>For every closed set \\(F\\): \\(\\displaystyle\\limsup_{n \\to \\infty} \\frac{1}{n} \\log \\mathbb{P}(\\bar{X}_n \\in F) \\leq -\\inf_{x \\in F} \\Lambda^*(x)\\).</li>
            <li>For every open set \\(G\\): \\(\\displaystyle\\liminf_{n \\to \\infty} \\frac{1}{n} \\log \\mathbb{P}(\\bar{X}_n \\in G) \\geq -\\inf_{x \\in G} \\Lambda^*(x)\\).</li>
        </ol>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof Sketch (Upper Bound)</div>
    <div class="env-body">
        <p>Fix \\(a > \\mu = \\mathbb{E}[X_1]\\). For any \\(\\theta > 0\\), by the exponential Markov inequality:</p>
        <p>\\[\\mathbb{P}(\\bar{X}_n \\geq a) = \\mathbb{P}\\bigl(e^{\\theta n \\bar{X}_n} \\geq e^{\\theta n a}\\bigr) \\leq e^{-\\theta n a} \\mathbb{E}[e^{\\theta n \\bar{X}_n}] = e^{-\\theta n a} \\bigl(\\mathbb{E}[e^{\\theta X_1}]\\bigr)^n = e^{-n[\\theta a - \\Lambda(\\theta)]}.\\]</p>
        <p>Optimizing over \\(\\theta > 0\\): \\(\\mathbb{P}(\\bar{X}_n \\geq a) \\leq e^{-n \\sup_{\\theta > 0}[\\theta a - \\Lambda(\\theta)]} = e^{-n\\Lambda^*(a)}\\). The full upper bound for closed sets requires a compactness argument (exponential tightness).</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof Sketch (Lower Bound via Change of Measure)</div>
    <div class="env-body">
        <p>For the lower bound, use an <strong>exponential tilting</strong> (change of measure). Define the tilted distribution \\(\\tilde{P}_\\theta\\) by \\(d\\tilde{P}_\\theta / dP = e^{\\theta X - \\Lambda(\\theta)}\\). Under \\(\\tilde{P}_\\theta\\), \\(X\\) has mean \\(\\Lambda'(\\theta)\\). Choose \\(\\theta^*\\) so that \\(\\Lambda'(\\theta^*) = a\\). Then \\(\\bar{X}_n \\approx a\\) under \\(\\tilde{P}_{\\theta^*}\\), and the likelihood ratio gives:</p>
        <p>\\[\\mathbb{P}(\\bar{X}_n \\in B_\\epsilon(a)) = \\tilde{\\mathbb{E}}_{\\theta^*}\\bigl[e^{-\\theta^* n\\bar{X}_n + n\\Lambda(\\theta^*)} \\mathbf{1}_{\\bar{X}_n \\in B_\\epsilon(a)}\\bigr] \\geq e^{-n[\\theta^* a - \\Lambda(\\theta^*) + \\delta]} \\tilde{P}_{\\theta^*}(\\bar{X}_n \\in B_\\epsilon(a)).\\]</p>
        <p>Since \\(\\tilde{P}_{\\theta^*}(\\bar{X}_n \\in B_\\epsilon(a)) \\to 1\\) by the law of large numbers, we obtain the lower bound \\(\\geq -\\Lambda^*(a)\\).</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example (Rate Functions via Cramer's Theorem)</div>
    <div class="env-body">
        <p><strong>Gaussian \\(N(0,1)\\):</strong> \\(\\Lambda(\\theta) = \\theta^2/2\\). Then \\(I(x) = \\sup_\\theta(\\theta x - \\theta^2/2) = x^2/2\\).</p>
        <p><strong>Bernoulli(\\(p\\)):</strong> \\(\\Lambda(\\theta) = \\log(1-p+pe^\\theta)\\). Then \\(I(x) = x\\log(x/p) + (1-x)\\log((1-x)/(1-p))\\) for \\(x \\in [0,1]\\), which is the KL divergence \\(D_{\\text{KL}}(\\text{Ber}(x) \\| \\text{Ber}(p))\\).</p>
        <p><strong>Poisson(\\(\\lambda\\)):</strong> \\(\\Lambda(\\theta) = \\lambda(e^\\theta - 1)\\). Then \\(I(x) = x\\log(x/\\lambda) - x + \\lambda\\) for \\(x \\geq 0\\).</p>
    </div>
</div>
`,
            visualizations: [
                {
                    id: 'viz-log-mgf',
                    title: 'Log-Moment Generating Function',
                    description: 'Visualize the log-MGF Lambda(theta) for different distributions. Note how it is always convex with Lambda(0) = 0.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, scale: 40, originX: 350, originY: 280});
                        var distChoice = 0;

                        VizEngine.createButton(controls, 'N(0,1)', function() { distChoice = 0; draw(); });
                        VizEngine.createButton(controls, 'Bernoulli(0.3)', function() { distChoice = 1; draw(); });
                        VizEngine.createButton(controls, 'Poisson(2)', function() { distChoice = 2; draw(); });
                        VizEngine.createButton(controls, 'Exp(1)', function() { distChoice = 3; draw(); });

                        var dists = [
                            {name: 'N(0,1)', fn: function(t) { return t * t / 2; }, domain: [-4, 4]},
                            {name: 'Bernoulli(0.3)', fn: function(t) { return Math.log(0.7 + 0.3 * Math.exp(t)); }, domain: [-4, 4]},
                            {name: 'Poisson(2)', fn: function(t) { return 2 * (Math.exp(t) - 1); }, domain: [-3, 2.5]},
                            {name: 'Exp(1)', fn: function(t) { return t < 0.95 ? -Math.log(1 - t) : NaN; }, domain: [-3, 0.9]}
                        ];

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            var d = dists[distChoice];
                            viz.drawFunction(d.fn, d.domain[0], d.domain[1], viz.colors.blue, 2.5, 400);
                            viz.drawPoint(0, 0, viz.colors.orange, 'Lambda(0) = 0', 5);

                            viz.screenText('Lambda(theta) = log E[e^(theta X)]', viz.width / 2, 16, viz.colors.white, 14);
                            viz.screenText('Distribution: ' + d.name, viz.width / 2, 38, viz.colors.teal, 13);
                            viz.screenText('theta', viz.width - 30, viz.originY + 16, viz.colors.text, 12);
                        }

                        draw();
                        return viz;
                    }
                },
                {
                    id: 'viz-legendre-transform',
                    title: 'Legendre Transform Geometry',
                    description: 'The Legendre transform I(x) = sup_theta {theta*x - Lambda(theta)} has a beautiful geometric interpretation: for a given x, we find the theta maximizing the gap between the line theta*x and the curve Lambda(theta). Drag the slider to see how I(x) varies.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, scale: 50, originX: 350, originY: 300});
                        var ctx = viz.ctx;
                        var xTarget = 1.5;

                        VizEngine.createSlider(controls, 'x', -3, 3, xTarget, 0.1, function(v) {
                            xTarget = v;
                            draw();
                        });

                        function Lambda(t) { return t * t / 2; }
                        function LambdaPrime(t) { return t; }

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            viz.drawFunction(Lambda, -3.5, 3.5, viz.colors.blue, 2.5, 400);

                            var thetaStar = xTarget;
                            var Ivalue = thetaStar * xTarget - Lambda(thetaStar);

                            viz.drawFunction(function(t) {
                                return xTarget * t;
                            }, -3.5, 3.5, viz.colors.teal, 1.5, 200);

                            var gap = function(t) {
                                return xTarget * t - Lambda(t);
                            };

                            var gapAtStar = gap(thetaStar);
                            var tS = viz.toScreen(thetaStar, Lambda(thetaStar));
                            var tSline = viz.toScreen(thetaStar, xTarget * thetaStar);

                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 2;
                            ctx.setLineDash([4, 3]);
                            ctx.beginPath();
                            ctx.moveTo(tS[0], tS[1]);
                            ctx.lineTo(tSline[0], tSline[1]);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            viz.drawPoint(thetaStar, Lambda(thetaStar), viz.colors.blue, null, 5);
                            viz.drawPoint(thetaStar, xTarget * thetaStar, viz.colors.teal, null, 5);

                            viz.screenText('Lambda(theta) = theta^2/2 (blue curve)', viz.width / 2, 14, viz.colors.white, 12);
                            viz.screenText('Line: theta * x (teal)', viz.width / 2, 32, viz.colors.teal, 12);
                            viz.screenText('x = ' + xTarget.toFixed(1) + ',  theta* = ' + thetaStar.toFixed(1) + ',  I(x) = ' + Ivalue.toFixed(3), viz.width / 2, 52, viz.colors.orange, 13);
                            viz.screenText('I(x) = max gap (orange dashes)', viz.width / 2, 70, viz.colors.orange, 11);
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch18-ex04',
                    type: 'computation',
                    title: 'Poisson Rate Function',
                    question: 'Let X_i be i.i.d. Poisson(lambda). Compute the rate function I(x) by finding the Legendre transform of Lambda(theta) = lambda(e^theta - 1). Show that I(x) = x log(x/lambda) - x + lambda for x >= 0.',
                    hint: 'Set d/dtheta [theta x - lambda(e^theta - 1)] = 0 to find theta* = log(x/lambda), then substitute back.',
                    solution: 'Lambda(theta) = lambda(e^theta - 1). I(x) = sup_theta [theta x - lambda(e^theta - 1)]. FOC: x - lambda e^theta = 0, so e^{theta*} = x/lambda, theta* = log(x/lambda). Substituting: I(x) = x log(x/lambda) - lambda(x/lambda - 1) = x log(x/lambda) - x + lambda. At x = lambda: I(lambda) = lambda log(1) - lambda + lambda = 0, confirming the minimum is at the mean.'
                },
                {
                    id: 'ch18-ex05',
                    type: 'proof',
                    title: 'Convexity of the Rate Function',
                    question: 'Prove that the Legendre-Fenchel transform Lambda*(x) = sup_theta {theta x - Lambda(theta)} is always convex, regardless of whether Lambda is convex.',
                    hint: 'Lambda*(x) is a supremum of affine functions of x. Use the fact that a pointwise supremum of convex functions is convex.',
                    solution: 'For each fixed theta, the function g_theta(x) = theta x - Lambda(theta) is an affine (hence convex) function of x. Since Lambda*(x) = sup_theta g_theta(x) is the pointwise supremum of a family of affine functions, it is convex. Explicitly: for t in [0,1] and any x, y, Lambda*(tx + (1-t)y) = sup_theta {theta(tx+(1-t)y) - Lambda(theta)} = sup_theta {t(theta x - Lambda(theta)) + (1-t)(theta y - Lambda(theta)) + (2t-t-1+t)Lambda(theta)} ... More directly: Lambda*(tx+(1-t)y) = sup_theta {t[theta x - Lambda(theta)] + (1-t)[theta y - Lambda(theta)]} <= t sup_theta{theta x - Lambda(theta)} + (1-t) sup_theta{theta y - Lambda(theta)} = t Lambda*(x) + (1-t) Lambda*(y).'
                },
                {
                    id: 'ch18-ex06',
                    type: 'computation',
                    title: 'Bernoulli Rate Function',
                    question: 'For X_i i.i.d. Bernoulli(p), show that the Cramer rate function is I(x) = x log(x/p) + (1-x) log((1-x)/(1-p)) for x in [0,1], which is the KL divergence D_KL(Ber(x) || Ber(p)). Compute I(0.7) when p = 0.5.',
                    hint: 'Lambda(theta) = log(1-p+pe^theta). Set the derivative equal to x to find theta*.',
                    solution: 'Lambda(theta) = log(q + pe^theta) where q = 1-p. Lambda\'(theta) = pe^theta / (q + pe^theta). Setting Lambda\'(theta*) = x: pe^{theta*} / (q + pe^{theta*}) = x, so e^{theta*} = qx / (p(1-x)), theta* = log(qx/(p(1-x))). Substituting: I(x) = theta* x - Lambda(theta*) = x log(qx/(p(1-x))) - log(q + p * qx/(p(1-x))) = x log(qx/(p(1-x))) - log(q/(1-x)) = x log(x/p) + (1-x)log((1-x)/q). For p = 0.5: I(0.7) = 0.7 log(1.4) + 0.3 log(0.6) = 0.7(0.3365) + 0.3(-0.5108) = 0.2356 - 0.1532 = 0.0824. (Using natural log: I(0.7) = 0.7 ln(1.4) + 0.3 ln(0.6) approx 0.0824.)'
                },
                {
                    id: 'ch18-ex07',
                    type: 'proof',
                    title: 'Exponential Tilting',
                    question: 'Let X have distribution P with log-MGF Lambda(theta). Define the tilted distribution P_theta by dP_theta/dP(x) = e^{theta x - Lambda(theta)}. Show that: (a) P_theta is a valid probability measure, (b) E_{P_theta}[X] = Lambda\'(theta), (c) Var_{P_theta}(X) = Lambda\'\'(theta).',
                    hint: 'For (a), integrate dP_theta/dP against P. For (b) and (c), differentiate Lambda(theta) and interpret.',
                    solution: '(a) integral of e^{theta x - Lambda(theta)} dP(x) = e^{-Lambda(theta)} E_P[e^{theta X}] = e^{-Lambda(theta)} e^{Lambda(theta)} = 1. (b) E_{P_theta}[X] = integral x e^{theta x - Lambda(theta)} dP(x) = e^{-Lambda(theta)} E_P[X e^{theta X}] = e^{-Lambda(theta)} d/dtheta E_P[e^{theta X}] = e^{-Lambda(theta)} e^{Lambda(theta)} Lambda\'(theta) = Lambda\'(theta). (c) E_{P_theta}[X^2] = e^{-Lambda(theta)} d^2/dtheta^2 E[e^{theta X}] / ... More cleanly: log E_{P_theta}[e^{sX}] = Lambda(theta+s) - Lambda(theta), so d/ds|_{s=0} = Lambda\'(theta) = mean, d^2/ds^2|_{s=0} = Lambda\'\'(theta) = variance.'
                }
            ]
        },
        // ============================================================
        // SECTION 3: Rate Functions and Their Properties
        // ============================================================
        {
            id: 'ch18-sec03',
            title: 'Rate Functions and Their Properties',
            content: `
<div class="env-block intuition">
    <div class="env-title">The Geometry of Unlikely Events</div>
    <div class="env-body">
        <p>The rate function \\(I(x)\\) quantifies the "difficulty" of observing a sample mean near \\(x\\). It is zero at the true mean (no difficulty) and grows as we move away. Its convexity reflects the fact that extreme deviations are exponentially harder than moderate ones. Understanding the properties of rate functions is essential for applying large deviation results in practice.</p>
    </div>
</div>

<p class="section-roadmap"><strong>Section goal:</strong> Define good rate functions, study their convexity properties, explore uniqueness of minimizers, and work through detailed examples.</p>

<h2>Good Rate Functions</h2>

<div class="env-block definition">
    <div class="env-title">Definition (Rate Function)</div>
    <div class="env-body">
        <p>A function \\(I: \\mathcal{X} \\to [0, \\infty]\\) is a <strong>rate function</strong> if it is lower semicontinuous, i.e., for every \\(\\alpha \\geq 0\\), the level set \\(\\{x : I(x) \\leq \\alpha\\}\\) is closed.</p>
        <p>A rate function is called a <strong>good rate function</strong> if all its level sets \\(\\{x : I(x) \\leq \\alpha\\}\\) are <em>compact</em>.</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Remark</div>
    <div class="env-body">
        <p>A good rate function on \\(\\mathbb{R}\\) must satisfy \\(I(x) \\to \\infty\\) as \\(|x| \\to \\infty\\). This ensures that the probability of very large deviations decays super-exponentially. The Cramer rate function \\(\\Lambda^*\\) is always a good rate function when the effective domain \\(D_\\Lambda\\) contains an open interval around 0.</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem (Cramer's Rate Function is Good)</div>
    <div class="env-body">
        <p>If \\(\\Lambda(\\theta) < \\infty\\) for all \\(\\theta\\) in a neighborhood of 0, then \\(\\Lambda^*\\) is a good rate function. In particular:</p>
        <ol>
            <li>\\(\\Lambda^*\\) is convex and lower semicontinuous.</li>
            <li>\\(\\Lambda^*(x) \\geq 0\\) with equality if and only if \\(x = \\mathbb{E}[X]\\).</li>
            <li>\\(\\Lambda^*(x) \\to \\infty\\) as \\(|x| \\to \\infty\\).</li>
        </ol>
    </div>
</div>

<h2>Convexity and Strict Convexity</h2>

<p>Since \\(\\Lambda^*\\) is the supremum of affine functions, it is always convex. Under mild conditions, it is <em>strictly</em> convex on the interior of its effective domain.</p>

<div class="env-block proposition">
    <div class="env-title">Proposition (Strict Convexity)</div>
    <div class="env-body">
        <p>If \\(\\Lambda\\) is differentiable and strictly convex on the interior of \\(D_\\Lambda\\), then \\(\\Lambda^*\\) is strictly convex on the range of \\(\\Lambda'\\). Equivalently, if the distribution of \\(X\\) is non-degenerate, then \\(\\Lambda^*\\) is strictly convex.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-rate-function-gallery"></div>

<h2>Uniqueness of the Minimizer</h2>

<div class="env-block proposition">
    <div class="env-title">Proposition (Unique Minimizer)</div>
    <div class="env-body">
        <p>If \\(I\\) is a good rate function with \\(I(x_0) = 0\\), then \\(x_0\\) is the unique minimizer and corresponds to the mean \\(\\mu = \\mathbb{E}[X]\\). For any closed set \\(F\\) not containing \\(x_0\\), \\(\\inf_{x \\in F} I(x) > 0\\), so \\(\\mathbb{P}(\\bar{X}_n \\in F)\\) decays exponentially.</p>
    </div>
</div>

<h2>The Duality Between \\(\\Lambda\\) and \\(\\Lambda^*\\)</h2>

<div class="env-block theorem">
    <div class="env-title">Theorem (Legendre-Fenchel Duality)</div>
    <div class="env-body">
        <p>If \\(\\Lambda\\) is convex and lower semicontinuous, then \\(\\Lambda^{**} = \\Lambda\\), i.e., the double Legendre transform recovers the original function. More precisely:</p>
        <p>\\[\\Lambda(\\theta) = \\sup_{x \\in \\mathbb{R}} \\{\\theta x - \\Lambda^*(x)\\}.\\]</p>
        <p>This duality means that \\(\\Lambda\\) and \\(\\Lambda^*\\) encode the same information in dual representations.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example (Rate Functions for Common Distributions)</div>
    <div class="env-body">
        <p><strong>1. Gaussian \\(N(\\mu, \\sigma^2)\\):</strong> \\(I(x) = \\frac{(x - \\mu)^2}{2\\sigma^2}\\). This is a parabola centered at \\(\\mu\\), so deviations of size \\(\\delta\\) from the mean cost \\(\\delta^2/(2\\sigma^2)\\).</p>
        <p><strong>2. Exponential(1):</strong> \\(I(x) = x - 1 - \\log x\\) for \\(x > 0\\), \\(I(x) = +\\infty\\) for \\(x \\leq 0\\). The minimum is at \\(x = 1\\) (the mean) with \\(I(1) = 0\\).</p>
        <p><strong>3. Bernoulli(\\(p\\)):</strong> \\(I(x) = x \\log(x/p) + (1-x)\\log((1-x)/(1-p))\\) for \\(x \\in [0,1]\\). This is the KL divergence and is asymmetric around \\(p\\).</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-rate-func-properties"></div>

<h2>Contraction Principle</h2>

<div class="env-block theorem">
    <div class="env-title">Theorem (Contraction Principle)</div>
    <div class="env-body">
        <p>If \\(\\{\\mu_n\\}\\) satisfies an LDP on \\(\\mathcal{X}\\) with good rate function \\(I\\) and \\(f: \\mathcal{X} \\to \\mathcal{Y}\\) is continuous, then \\(\\{\\mu_n \\circ f^{-1}\\}\\) satisfies an LDP on \\(\\mathcal{Y}\\) with good rate function</p>
        <p>\\[J(y) = \\inf_{x \\in f^{-1}(y)} I(x).\\]</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Remark (Intuition for the Contraction Principle)</div>
    <div class="env-body">
        <p>The contraction principle says: the cheapest way to produce an unlikely output \\(y = f(x)\\) is to find the cheapest input \\(x\\) that maps to \\(y\\). This is the variational principle underlying many applications of large deviations.</p>
    </div>
</div>
`,
            visualizations: [
                {
                    id: 'viz-rate-function-gallery',
                    title: 'Rate Function Gallery',
                    description: 'Compare rate functions I(x) for different distributions. Each rate function is zero at the mean and grows as we deviate. Note the different shapes reflecting the tail behavior of each distribution.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, scale: 50, originX: 350, originY: 340});
                        var showDist = 0;

                        VizEngine.createButton(controls, 'N(0,1)', function() { showDist = 0; draw(); });
                        VizEngine.createButton(controls, 'Bernoulli(0.5)', function() { showDist = 1; draw(); });
                        VizEngine.createButton(controls, 'Poisson(2)', function() { showDist = 2; draw(); });
                        VizEngine.createButton(controls, 'Exp(1)', function() { showDist = 3; draw(); });

                        var funcs = [
                            {
                                name: 'N(0,1): I(x) = x^2/2',
                                fn: function(x) { return x * x / 2; },
                                domain: [-3, 3],
                                mean: 0
                            },
                            {
                                name: 'Bernoulli(0.5): I(x) = x ln(2x) + (1-x) ln(2(1-x))',
                                fn: function(x) {
                                    if (x <= 0.001 || x >= 0.999) return 8;
                                    return x * Math.log(x / 0.5) + (1 - x) * Math.log((1 - x) / 0.5);
                                },
                                domain: [0.01, 0.99],
                                mean: 0.5
                            },
                            {
                                name: 'Poisson(2): I(x) = x ln(x/2) - x + 2',
                                fn: function(x) {
                                    if (x <= 0.01) return 8;
                                    return x * Math.log(x / 2) - x + 2;
                                },
                                domain: [0.05, 6],
                                mean: 2
                            },
                            {
                                name: 'Exp(1): I(x) = x - 1 - ln(x)',
                                fn: function(x) {
                                    if (x <= 0.01) return 8;
                                    return x - 1 - Math.log(x);
                                },
                                domain: [0.05, 5],
                                mean: 1
                            }
                        ];

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            var f = funcs[showDist];
                            viz.drawFunction(f.fn, f.domain[0], f.domain[1], viz.colors.blue, 2.5, 400);
                            viz.drawPoint(f.mean, 0, viz.colors.orange, 'I(mu)=0', 6);

                            viz.screenText('Rate Function: ' + f.name, viz.width / 2, 16, viz.colors.white, 13);
                            viz.screenText('Minimum at mean (orange dot), I(mu) = 0', viz.width / 2, 38, viz.colors.text, 11);
                        }

                        draw();
                        return viz;
                    }
                },
                {
                    id: 'viz-rate-func-properties',
                    title: 'Rate Function Properties: Level Sets and Convexity',
                    description: 'Explore the level sets {x : I(x) <= alpha} of the rate function. For a good rate function, these level sets are compact (closed and bounded). Adjust alpha to see how the level set expands.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, scale: 50, originX: 350, originY: 340});
                        var ctx = viz.ctx;
                        var alpha = 1.0;

                        VizEngine.createSlider(controls, 'alpha (level)', 0.1, 4, alpha, 0.1, function(v) {
                            alpha = v;
                            draw();
                        });

                        function I(x) { return x * x / 2; }

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            var bound = Math.sqrt(2 * alpha);
                            viz.shadeBetween(
                                function(x) { return (Math.abs(x) <= bound) ? I(x) : 0; },
                                function() { return 0; },
                                -bound, bound,
                                viz.colors.teal + '44'
                            );

                            viz.drawFunction(I, -3.5, 3.5, viz.colors.blue, 2.5, 400);

                            var aScreen = viz.toScreen(0, alpha);
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 1.5;
                            ctx.setLineDash([5, 3]);
                            ctx.beginPath();
                            ctx.moveTo(0, aScreen[1]);
                            ctx.lineTo(viz.width, aScreen[1]);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            var leftPt = viz.toScreen(-bound, 0);
                            var rightPt = viz.toScreen(bound, 0);
                            ctx.strokeStyle = viz.colors.green;
                            ctx.lineWidth = 3;
                            ctx.beginPath();
                            ctx.moveTo(leftPt[0], leftPt[1]);
                            ctx.lineTo(rightPt[0], rightPt[1]);
                            ctx.stroke();

                            viz.drawPoint(-bound, 0, viz.colors.green, (-bound).toFixed(2), 5);
                            viz.drawPoint(bound, 0, viz.colors.green, bound.toFixed(2), 5);

                            viz.screenText('I(x) = x^2/2,  Level alpha = ' + alpha.toFixed(1), viz.width / 2, 16, viz.colors.white, 13);
                            viz.screenText('Level set = [' + (-bound).toFixed(2) + ', ' + bound.toFixed(2) + '] (green)', viz.width / 2, 38, viz.colors.green, 12);
                            viz.screenText('Compact level sets => good rate function', viz.width / 2, 56, viz.colors.text, 11);
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch18-ex08',
                    type: 'proof',
                    title: 'Lower Semicontinuity of Legendre Transform',
                    question: 'Prove that the Legendre-Fenchel transform Lambda*(x) = sup_theta {theta x - Lambda(theta)} is lower semicontinuous, i.e., for any sequence x_n -> x, we have Lambda*(x) <= liminf Lambda*(x_n).',
                    hint: 'For each fixed theta, the function x -> theta x - Lambda(theta) is continuous. Use the fact that a supremum of continuous functions is lower semicontinuous.',
                    solution: 'Fix any theta. The function g_theta(x) = theta x - Lambda(theta) is continuous, hence lower semicontinuous. If x_n -> x, then g_theta(x_n) -> g_theta(x), so g_theta(x) <= liminf Lambda*(x_n) since g_theta(x_n) <= Lambda*(x_n). Taking the supremum over theta on the left: Lambda*(x) = sup_theta g_theta(x) <= liminf Lambda*(x_n). Alternatively: {x : Lambda*(x) <= alpha} = intersection_theta {x : theta x - Lambda(theta) <= alpha}, an intersection of closed (half-plane) sets, hence closed.'
                },
                {
                    id: 'ch18-ex09',
                    type: 'computation',
                    title: 'Exponential Rate Function',
                    question: 'Compute the rate function for X ~ Exp(lambda) with lambda = 1. Verify that I(1) = 0 and compute I(2) and I(1/2).',
                    hint: 'Lambda(theta) = -log(1 - theta) for theta < 1. Optimize theta x + log(1-theta) over theta < 1.',
                    solution: 'Lambda(theta) = -log(1 - theta) for theta < 1. I(x) = sup_{theta < 1} {theta x + log(1-theta)}. FOC: x - 1/(1-theta) = 0, so theta* = 1 - 1/x (valid since x > 0 implies theta* < 1). I(x) = (1-1/x)x + log(1/x) = x - 1 - log(x). Check: I(1) = 1 - 1 - log(1) = 0. I(2) = 2 - 1 - log(2) = 1 - 0.6931 = 0.3069. I(1/2) = 0.5 - 1 - log(0.5) = -0.5 + 0.6931 = 0.1931.'
                },
                {
                    id: 'ch18-ex10',
                    type: 'proof',
                    title: 'Contraction Principle Application',
                    question: 'Let X_1, ..., X_n be i.i.d. N(0,1) and define Y_n = (X_bar_n)^2. Using the contraction principle with f(x) = x^2, find the rate function J(y) for Y_n. Compute P(Y_n >= a) on the log scale for a > 0.',
                    hint: 'The rate function for X_bar_n is I(x) = x^2/2. Apply J(y) = inf_{x: x^2 = y} I(x) = inf_{x: x^2 = y} x^2/2.',
                    solution: 'The rate function for X_bar_n is I(x) = x^2/2. With f(x) = x^2, we need J(y) = inf_{x^2 = y} I(x) = inf_{x^2 = y} x^2/2. For y >= 0, x^2 = y means x = +/-sqrt(y), so J(y) = y/2 for y >= 0. For the tail: (1/n) log P(Y_n >= a) -> -inf_{y >= a} J(y) = -J(a) = -a/2. So P((X_bar_n)^2 >= a) decays as e^{-na/2}, consistent with P(|X_bar_n| >= sqrt(a)) = P(|Z| >= sqrt(na)) where Z ~ N(0,1).'
                },
                {
                    id: 'ch18-ex11',
                    type: 'conceptual',
                    title: 'Good vs Non-Good Rate Functions',
                    question: 'Give an example of a rate function that is NOT good (i.e., has non-compact level sets). What goes wrong with the LDP in such cases?',
                    hint: 'Consider a distribution on R where the MGF exists only at theta = 0, such as a Cauchy distribution or a distribution with very heavy tails.',
                    solution: 'Consider X with P(X = n) = c/n^2 (appropriately normalized). The MGF E[e^{theta X}] = infinity for all theta > 0, so Lambda(theta) = infinity for theta > 0. The Legendre transform gives Lambda*(x) = sup_theta {theta x - Lambda(theta)} = sup_{theta <= 0} {theta x - Lambda(theta)}. For x > E[X], this may give Lambda*(x) = 0 for large x (flat rate function), meaning the level sets {x : Lambda*(x) <= alpha} are unbounded, hence not compact. The consequence is that the LDP upper bound may fail without additional exponential tightness conditions. The LDP may still hold with a non-good rate function, but uniqueness of the minimizer and convergence guarantees become weaker.'
                }
            ]
        },
        // ============================================================
        // SECTION 4: Sanov's Theorem
        // ============================================================
        {
            id: 'ch18-sec04',
            title: "Sanov's Theorem",
            content: `
<div class="env-block intuition">
    <div class="env-title">Large Deviations for Distributions</div>
    <div class="env-body">
        <p>Cramer's theorem handles scalar means. But what if we want to quantify how unlikely it is for the <em>entire empirical distribution</em> to deviate from the true distribution? Sanov's theorem answers this by showing that the rate function for empirical measures is the Kullback-Leibler (KL) divergence. This is a far-reaching generalization that connects information theory with large deviations.</p>
    </div>
</div>

<p class="section-roadmap"><strong>Section goal:</strong> Define empirical measures, state Sanov's theorem, understand KL divergence as a rate function, and explore applications.</p>

<h2>Empirical Measures</h2>

<div class="env-block definition">
    <div class="env-title">Definition (Empirical Measure)</div>
    <div class="env-body">
        <p>Given i.i.d. random variables \\(X_1, \\ldots, X_n\\) taking values in a finite alphabet \\(\\mathcal{A} = \\{a_1, \\ldots, a_k\\}\\), the <strong>empirical measure</strong> (or <strong>type</strong>) is the random probability measure</p>
        <p>\\[L_n = \\frac{1}{n}\\sum_{i=1}^n \\delta_{X_i},\\]</p>
        <p>where \\(\\delta_x\\) is the Dirac measure at \\(x\\). Equivalently, \\(L_n(a_j) = \\frac{1}{n}\\#\\{i : X_i = a_j\\}\\) is the empirical frequency of symbol \\(a_j\\).</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Remark</div>
    <div class="env-body">
        <p>The empirical measure \\(L_n\\) is a random element of the simplex \\(\\mathcal{P}(\\mathcal{A}) = \\{(p_1, \\ldots, p_k) : p_j \\geq 0, \\sum p_j = 1\\}\\). By the law of large numbers, \\(L_n \\to P\\) almost surely in the weak topology, where \\(P\\) is the true distribution. Sanov's theorem gives the rate of this convergence.</p>
    </div>
</div>

<h2>Kullback-Leibler Divergence</h2>

<div class="env-block definition">
    <div class="env-title">Definition (KL Divergence / Relative Entropy)</div>
    <div class="env-body">
        <p>For two probability distributions \\(Q\\) and \\(P\\) on a finite alphabet \\(\\mathcal{A}\\), the <strong>Kullback-Leibler divergence</strong> (or <strong>relative entropy</strong>) is</p>
        <p>\\[D_{\\text{KL}}(Q \\| P) = \\sum_{a \\in \\mathcal{A}} Q(a) \\log \\frac{Q(a)}{P(a)},\\]</p>
        <p>with the conventions \\(0 \\log 0 = 0\\) and \\(Q(a) \\log(Q(a)/0) = +\\infty\\) if \\(Q(a) > 0\\).</p>
    </div>
</div>

<div class="env-block proposition">
    <div class="env-title">Proposition (Properties of KL Divergence)</div>
    <div class="env-body">
        <ol>
            <li><strong>Non-negativity (Gibbs' inequality):</strong> \\(D_{\\text{KL}}(Q \\| P) \\geq 0\\) with equality iff \\(Q = P\\).</li>
            <li><strong>Not symmetric:</strong> In general, \\(D_{\\text{KL}}(Q \\| P) \\neq D_{\\text{KL}}(P \\| Q)\\).</li>
            <li><strong>Convexity:</strong> \\(D_{\\text{KL}}(Q \\| P)\\) is convex in \\(Q\\) for fixed \\(P\\), and convex in \\(P\\) for fixed \\(Q\\).</li>
            <li><strong>Not a metric:</strong> KL divergence does not satisfy the triangle inequality.</li>
        </ol>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-kl-divergence"></div>

<h2>Sanov's Theorem</h2>

<div class="env-block theorem">
    <div class="env-title">Theorem (Sanov)</div>
    <div class="env-body">
        <p>Let \\(X_1, X_2, \\ldots\\) be i.i.d. with distribution \\(P\\) on a finite alphabet \\(\\mathcal{A}\\). Then the empirical measures \\(L_n\\) satisfy an LDP on \\(\\mathcal{P}(\\mathcal{A})\\) with speed \\(n\\) and good rate function</p>
        <p>\\[I(Q) = D_{\\text{KL}}(Q \\| P).\\]</p>
        <p>In particular, for any set \\(\\Gamma \\subseteq \\mathcal{P}(\\mathcal{A})\\) with \\(\\inf_{Q \\in \\Gamma^\\circ} D_{\\text{KL}}(Q \\| P) = \\inf_{Q \\in \\bar{\\Gamma}} D_{\\text{KL}}(Q \\| P)\\):</p>
        <p>\\[\\lim_{n \\to \\infty} \\frac{1}{n} \\log \\mathbb{P}(L_n \\in \\Gamma) = -\\inf_{Q \\in \\Gamma} D_{\\text{KL}}(Q \\| P).\\]</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof Sketch (Finite Alphabet Case)</div>
    <div class="env-body">
        <p>For a type (empirical distribution) \\(Q_n\\) with \\(Q_n(a_j) = k_j/n\\), the multinomial probability is:</p>
        <p>\\[\\mathbb{P}(L_n = Q_n) = \\frac{n!}{k_1! \\cdots k_m!} \\prod_{j=1}^m P(a_j)^{k_j}.\\]</p>
        <p>By Stirling's approximation \\(\\log(k!) \\approx k\\log k - k\\):</p>
        <p>\\[\\frac{1}{n} \\log \\mathbb{P}(L_n = Q_n) \\approx -\\sum_{j} \\frac{k_j}{n} \\log \\frac{k_j/n}{P(a_j)} = -D_{\\text{KL}}(Q_n \\| P).\\]</p>
        <p>The number of types is polynomial in \\(n\\) (at most \\((n+1)^{|\\mathcal{A}|}\\)), so the exponential rate is determined by the most likely type in any set \\(\\Gamma\\).</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-empirical-deviation"></div>

<h2>Applications of Sanov's Theorem</h2>

<div class="env-block example">
    <div class="env-title">Example (Hypothesis Testing)</div>
    <div class="env-body">
        <p>In binary hypothesis testing, we observe \\(X_1, \\ldots, X_n\\) and test \\(H_0: P = P_0\\) vs \\(H_1: P = P_1\\). The optimal error exponent for the type-I error (Stein's lemma) is:</p>
        <p>\\[\\lim_{n \\to \\infty} \\frac{1}{n} \\log \\alpha_n = -D_{\\text{KL}}(P_1 \\| P_0),\\]</p>
        <p>when the type-II error is held below a fixed threshold. This is a direct consequence of Sanov's theorem applied to the acceptance region of the test.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example (Recovering Cramer from Sanov)</div>
    <div class="env-body">
        <p>Cramer's theorem is a corollary of Sanov's theorem via the contraction principle. The sample mean is a continuous function of the empirical measure: \\(\\bar{X}_n = \\int x \\, dL_n\\). By the contraction principle:</p>
        <p>\\[I_{\\text{Cramer}}(a) = \\inf_{Q : \\int x \\, dQ = a} D_{\\text{KL}}(Q \\| P).\\]</p>
        <p>This shows that the most efficient way to produce a sample mean of \\(a\\) is to tilt the distribution just enough to make \\(a\\) the new mean, and the cost is the KL divergence of this tilt.</p>
    </div>
</div>

<div class="env-block corollary">
    <div class="env-title">Corollary (Number of Types)</div>
    <div class="env-body">
        <p>The number of distinct types (empirical distributions) of \\(n\\) i.i.d. samples from an alphabet of size \\(k\\) is at most \\(\\binom{n+k-1}{k-1} \\leq (n+1)^{k-1}\\). This polynomial growth is negligible on the exponential scale, which is why Sanov's theorem captures the exact exponential rate.</p>
    </div>
</div>
`,
            visualizations: [
                {
                    id: 'viz-kl-divergence',
                    title: 'KL Divergence for Binary Distributions',
                    description: 'Visualize D_KL(Ber(q) || Ber(p)) as a function of q for fixed p. The KL divergence is zero when q = p and grows asymmetrically. Adjust p to see how the rate function changes.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, scale: 1, originX: 70, originY: 350});
                        var ctx = viz.ctx;
                        var pVal = 0.5;

                        VizEngine.createSlider(controls, 'p (true prob)', 0.1, 0.9, pVal, 0.05, function(v) {
                            pVal = v;
                            draw();
                        });

                        function klDiv(q, p) {
                            if (q <= 0.001 || q >= 0.999) return 5;
                            return q * Math.log(q / p) + (1 - q) * Math.log((1 - q) / (1 - p));
                        }

                        function draw() {
                            viz.clear();

                            var ox = 70, oy = viz.height - 50;
                            var plotW = viz.width - 100, plotH = viz.height - 80;
                            var maxKL = 3;

                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.moveTo(ox, 20);
                            ctx.lineTo(ox, oy);
                            ctx.lineTo(ox + plotW, oy);
                            ctx.stroke();

                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var qt = 0; qt <= 1; qt += 0.2) {
                                var qx = ox + qt * plotW;
                                ctx.fillText(qt.toFixed(1), qx, oy + 5);
                            }
                            ctx.textAlign = 'right';
                            ctx.textBaseline = 'middle';
                            for (var kl = 0; kl <= maxKL; kl += 0.5) {
                                var ky = oy - (kl / maxKL) * plotH;
                                ctx.fillStyle = viz.colors.text;
                                ctx.fillText(kl.toFixed(1), ox - 6, ky);
                                ctx.strokeStyle = viz.colors.grid;
                                ctx.lineWidth = 0.5;
                                ctx.beginPath();
                                ctx.moveTo(ox, ky);
                                ctx.lineTo(ox + plotW, ky);
                                ctx.stroke();
                            }

                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            var started = false;
                            for (var i = 0; i <= 200; i++) {
                                var q = 0.005 + 0.99 * i / 200;
                                var kv = klDiv(q, pVal);
                                if (kv > maxKL) kv = maxKL;
                                var px = ox + q * plotW;
                                var py = oy - (kv / maxKL) * plotH;
                                if (!started) { ctx.moveTo(px, py); started = true; }
                                else ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            var pScreen = ox + pVal * plotW;
                            ctx.fillStyle = viz.colors.orange;
                            ctx.beginPath();
                            ctx.arc(pScreen, oy, 6, 0, Math.PI * 2);
                            ctx.fill();

                            viz.screenText('q', ox + plotW / 2, oy + 28, viz.colors.text, 12);
                            viz.screenText('D_KL(Ber(q) || Ber(p))', ox + plotW / 2, 14, viz.colors.white, 14);
                            viz.screenText('p = ' + pVal.toFixed(2) + '  (orange dot = minimum at q = p)', ox + plotW / 2, 36, viz.colors.orange, 12);
                        }

                        draw();
                        return viz;
                    }
                },
                {
                    id: 'viz-empirical-deviation',
                    title: 'Empirical Distribution Deviation',
                    description: 'Simulate n samples from a distribution and compare the empirical distribution to the true distribution. As n increases, the empirical distribution converges; Sanov\'s theorem quantifies the probability of deviations.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, scale: 1, originX: 50, originY: 350});
                        var ctx = viz.ctx;
                        var nSamples = 50;
                        var trueP = [0.3, 0.2, 0.15, 0.25, 0.1];
                        var labels = ['A', 'B', 'C', 'D', 'E'];
                        var empCounts = [0, 0, 0, 0, 0];

                        function sample() {
                            empCounts = [0, 0, 0, 0, 0];
                            for (var i = 0; i < nSamples; i++) {
                                var u = Math.random();
                                var cum = 0;
                                for (var j = 0; j < trueP.length; j++) {
                                    cum += trueP[j];
                                    if (u < cum) { empCounts[j]++; break; }
                                }
                            }
                        }

                        VizEngine.createSlider(controls, 'n (samples)', 10, 500, nSamples, 10, function(v) {
                            nSamples = v;
                            sample();
                            draw();
                        });
                        VizEngine.createButton(controls, 'Resample', function() { sample(); draw(); });

                        function klDivMulti(emp, tru) {
                            var kl = 0;
                            for (var j = 0; j < emp.length; j++) {
                                if (emp[j] > 0) kl += emp[j] * Math.log(emp[j] / tru[j]);
                            }
                            return kl;
                        }

                        function draw() {
                            viz.clear();
                            var ox = 80, oy = viz.height - 50;
                            var plotW = viz.width - 120, plotH = viz.height - 90;
                            var barW = plotW / (labels.length * 3);
                            var maxP = 0.5;

                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.moveTo(ox, 30);
                            ctx.lineTo(ox, oy);
                            ctx.lineTo(ox + plotW, oy);
                            ctx.stroke();

                            var empP = [];
                            for (var j = 0; j < labels.length; j++) {
                                empP.push(empCounts[j] / nSamples);
                            }

                            for (var j = 0; j < labels.length; j++) {
                                var cx = ox + (j + 0.5) * (plotW / labels.length);
                                var trueH = (trueP[j] / maxP) * plotH;
                                var empH = (empP[j] / maxP) * plotH;

                                ctx.fillStyle = viz.colors.blue + '88';
                                ctx.fillRect(cx - barW - 2, oy - trueH, barW, trueH);
                                ctx.strokeStyle = viz.colors.blue;
                                ctx.lineWidth = 1;
                                ctx.strokeRect(cx - barW - 2, oy - trueH, barW, trueH);

                                ctx.fillStyle = viz.colors.orange + '88';
                                ctx.fillRect(cx + 2, oy - empH, barW, empH);
                                ctx.strokeStyle = viz.colors.orange;
                                ctx.strokeRect(cx + 2, oy - empH, barW, empH);

                                ctx.fillStyle = viz.colors.text;
                                ctx.font = '12px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.textBaseline = 'top';
                                ctx.fillText(labels[j], cx, oy + 5);
                            }

                            var kl = klDivMulti(empP, trueP);

                            viz.screenText('True distribution (blue) vs Empirical (orange)', viz.width / 2, 10, viz.colors.white, 13);
                            viz.screenText('n = ' + nSamples + ',  D_KL(L_n || P) = ' + kl.toFixed(4), viz.width / 2, 30, viz.colors.teal, 12);
                            viz.screenText('Sanov: P(D_KL(L_n,P) > eps) ~ exp(-n * eps)', viz.width / 2, 48, viz.colors.text, 11);
                        }

                        sample();
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch18-ex12',
                    type: 'computation',
                    title: 'KL Divergence Computation',
                    question: 'Let P = (1/3, 1/3, 1/3) be the uniform distribution on {1, 2, 3} and Q = (1/2, 1/4, 1/4). Compute D_KL(Q || P) and D_KL(P || Q). Verify that they are different (KL is not symmetric).',
                    hint: 'D_KL(Q || P) = sum_i Q(i) log(Q(i)/P(i)). Use natural logarithm.',
                    solution: 'D_KL(Q || P) = (1/2)ln(3/2) + (1/4)ln(3/4) + (1/4)ln(3/4) = (1/2)ln(1.5) + (1/2)ln(0.75) = (1/2)(0.4055) + (1/2)(-0.2877) = 0.2027 + (-0.1438) = 0.0589. D_KL(P || Q) = (1/3)ln(2/3) + (1/3)ln(4/3) + (1/3)ln(4/3) = (1/3)(-0.4055) + (2/3)(0.2877) = -0.1352 + 0.1918 = 0.0566. Indeed D_KL(Q || P) = 0.0589 is not equal to D_KL(P || Q) = 0.0566, confirming asymmetry.'
                },
                {
                    id: 'ch18-ex13',
                    type: 'proof',
                    title: 'Non-negativity of KL Divergence',
                    question: 'Prove Gibbs\' inequality: D_KL(Q || P) >= 0 for any distributions Q, P on a finite alphabet, with equality if and only if Q = P. Use Jensen\'s inequality applied to the convex function -log.',
                    hint: 'Write D_KL(Q || P) = -sum Q(a) log(P(a)/Q(a)) and apply Jensen to -log since it is convex.',
                    solution: 'D_KL(Q || P) = sum_a Q(a) log(Q(a)/P(a)) = -sum_a Q(a) log(P(a)/Q(a)). Since -log is strictly convex, Jensen gives: -sum_a Q(a) log(P(a)/Q(a)) >= -log(sum_a Q(a) * P(a)/Q(a)) = -log(sum_a P(a)) = -log(1) = 0. Equality holds iff P(a)/Q(a) is constant Q-a.s., which since both sum to 1 means P = Q.'
                },
                {
                    id: 'ch18-ex14',
                    type: 'computation',
                    title: 'Sanov Applied to Biased Coins',
                    question: 'A fair coin is flipped n times. Using Sanov\'s theorem, compute the exponential rate at which P(fraction of heads > 0.6) decays. That is, find inf_{q > 0.6} D_KL(Ber(q) || Ber(0.5)).',
                    hint: 'For the Bernoulli case, D_KL is minimized at the boundary q = 0.6. The KL divergence formula is D_KL(Ber(q) || Ber(p)) = q log(q/p) + (1-q) log((1-q)/(1-p)).',
                    solution: 'Since D_KL(Ber(q) || Ber(0.5)) is continuous and strictly convex in q with minimum at q = 0.5, the infimum over q > 0.6 is attained at q = 0.6. D_KL(Ber(0.6) || Ber(0.5)) = 0.6 ln(0.6/0.5) + 0.4 ln(0.4/0.5) = 0.6 ln(1.2) + 0.4 ln(0.8) = 0.6(0.1823) + 0.4(-0.2231) = 0.1094 - 0.0892 = 0.0202. So P(fraction > 0.6) ~ exp(-0.0202 n). For n = 100, this gives roughly exp(-2.02) ~ 0.13, and for n = 1000, roughly exp(-20.2) ~ 1.7 x 10^{-9}.'
                }
            ]
        },
        // ============================================================
        // SECTION 5: The Gartner-Ellis Theorem
        // ============================================================
        {
            id: 'ch18-sec05',
            title: 'The Gartner-Ellis Theorem',
            content: `
<div class="env-block intuition">
    <div class="env-title">Beyond Independence</div>
    <div class="env-body">
        <p>Cramer's theorem requires i.i.d. random variables. Many real-world sequences (Markov chains, dependent time series, random fields) are not independent. The Gartner-Ellis theorem extends the LDP to sequences where only the <em>limiting</em> log-moment generating function exists, without requiring independence. This makes it one of the most versatile tools in large deviation theory.</p>
    </div>
</div>

<p class="section-roadmap"><strong>Section goal:</strong> State the Gartner-Ellis theorem, understand its conditions, compare with Cramer's theorem, and explore applications to non-i.i.d. settings.</p>

<h2>Setup and Assumptions</h2>

<p>Consider a sequence of random variables \\(S_n\\) (not necessarily sums of i.i.d. terms) and define</p>
<p>\\[\\Lambda_n(\\theta) = \\frac{1}{n} \\log \\mathbb{E}[e^{\\theta S_n}].\\]</p>

<div class="env-block definition">
    <div class="env-title">Definition (Limiting Log-MGF)</div>
    <div class="env-body">
        <p>The <strong>limiting log-moment generating function</strong> is</p>
        <p>\\[\\Lambda(\\theta) = \\lim_{n \\to \\infty} \\Lambda_n(\\theta) = \\lim_{n \\to \\infty} \\frac{1}{n} \\log \\mathbb{E}[e^{\\theta S_n}],\\]</p>
        <p>when this limit exists in \\([-\\infty, +\\infty]\\) for each \\(\\theta \\in \\mathbb{R}\\).</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Remark (Comparison with Cramer)</div>
    <div class="env-body">
        <p>In Cramer's setting, \\(S_n = \\sum_{i=1}^n X_i\\) with i.i.d. \\(X_i\\), so \\(\\Lambda_n(\\theta) = \\frac{1}{n} \\log (\\mathbb{E}[e^{\\theta X_1}])^n = \\log \\mathbb{E}[e^{\\theta X_1}]\\), which is already independent of \\(n\\). The Gartner-Ellis theorem handles the general case where \\(\\Lambda_n\\) varies with \\(n\\) but has a limit.</p>
    </div>
</div>

<h2>The Gartner-Ellis Theorem</h2>

<div class="env-block theorem">
    <div class="env-title">Theorem (Gartner-Ellis)</div>
    <div class="env-body">
        <p>Let \\(S_n\\) be a sequence of random variables such that the limit \\(\\Lambda(\\theta) = \\lim_{n \\to \\infty} \\frac{1}{n} \\log \\mathbb{E}[e^{\\theta S_n}]\\) exists for all \\(\\theta \\in \\mathbb{R}\\) (as an extended real number). Assume:</p>
        <ol>
            <li>\\(0 \\in D_\\Lambda^\\circ\\), where \\(D_\\Lambda = \\{\\theta : \\Lambda(\\theta) < \\infty\\}\\).</li>
            <li>\\(\\Lambda\\) is differentiable on \\(D_\\Lambda^\\circ\\) (the <strong>steepness condition</strong>).</li>
            <li>\\(\\Lambda\\) is lower semicontinuous.</li>
        </ol>
        <p>Then \\(S_n/n\\) satisfies an LDP with speed \\(n\\) and good rate function \\(\\Lambda^*(x) = \\sup_{\\theta \\in \\mathbb{R}} \\{\\theta x - \\Lambda(\\theta)\\}\\).</p>
    </div>
</div>

<div class="env-block warning">
    <div class="env-title">Warning (Steepness Condition)</div>
    <div class="env-body">
        <p>The differentiability (steepness) condition is crucial. Without it, the Gartner-Ellis theorem still provides the upper bound for closed sets and the lower bound for open sets, but only for points \\(x\\) in the range of \\(\\Lambda'\\). The full LDP may fail without steepness; this is called a <strong>partial LDP</strong>.</p>
    </div>
</div>

<h2>Applications</h2>

<h3>Markov Chains</h3>

<div class="env-block example">
    <div class="env-title">Example (Large Deviations for Markov Chains)</div>
    <div class="env-body">
        <p>Let \\((Y_n)_{n \\geq 0}\\) be an irreducible finite-state Markov chain with transition matrix \\(P\\) and \\(S_n = \\sum_{i=1}^n f(Y_i)\\) for some function \\(f\\). By the Perron-Frobenius theorem:</p>
        <p>\\[\\Lambda(\\theta) = \\lim_{n \\to \\infty} \\frac{1}{n} \\log \\mathbb{E}[e^{\\theta S_n}] = \\log \\rho(P_\\theta),\\]</p>
        <p>where \\(P_\\theta\\) is the matrix with entries \\(P_\\theta(i,j) = P(i,j) e^{\\theta f(j)}\\) and \\(\\rho(\\cdot)\\) denotes the spectral radius (largest eigenvalue). The Gartner-Ellis theorem then gives the LDP for \\(S_n/n\\).</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-gartner-ellis"></div>

<h3>Sample Variance</h3>

<div class="env-block example">
    <div class="env-title">Example (Large Deviations for Sample Variance)</div>
    <div class="env-body">
        <p>For i.i.d. \\(N(0, \\sigma^2)\\) random variables, the sample variance \\(V_n = \\frac{1}{n}\\sum X_i^2\\) satisfies an LDP. Since \\(X_i^2 \\sim \\sigma^2 \\chi^2_1\\), we have</p>
        <p>\\[\\Lambda(\\theta) = -\\frac{1}{2}\\log(1 - 2\\sigma^2\\theta) \\quad \\text{for } \\theta < \\frac{1}{2\\sigma^2}.\\]</p>
        <p>The rate function is \\(I(v) = \\frac{v}{2\\sigma^2} - \\frac{1}{2} - \\frac{1}{2}\\log\\frac{v}{\\sigma^2}\\) for \\(v > 0\\), which achieves its minimum \\(I(\\sigma^2) = 0\\) at the true variance.</p>
    </div>
</div>

<h3>Queueing Theory</h3>

<div class="env-block example">
    <div class="env-title">Example (Buffer Overflow in Queues)</div>
    <div class="env-body">
        <p>In a single-server queue with arrival rate \\(\\lambda\\) and service rate \\(\\mu > \\lambda\\), the probability that the queue length exceeds a high threshold \\(B\\) is exponentially small:</p>
        <p>\\[\\mathbb{P}(\\text{queue length} > B) \\sim e^{-\\gamma B},\\]</p>
        <p>where \\(\\gamma > 0\\) is determined by the large deviation rate function of the net input process. This is the foundation of the <strong>effective bandwidth</strong> theory in telecommunications, where large deviation rates guide resource allocation.</p>
    </div>
</div>

<h2>Varadhan's Integral Lemma</h2>

<div class="env-block theorem">
    <div class="env-title">Theorem (Varadhan's Lemma)</div>
    <div class="env-body">
        <p>If \\(\\{\\mu_n\\}\\) satisfies an LDP with good rate function \\(I\\) and \\(\\phi: \\mathcal{X} \\to \\mathbb{R}\\) is continuous and satisfies a tail condition, then</p>
        <p>\\[\\lim_{n \\to \\infty} \\frac{1}{n} \\log \\int e^{n\\phi(x)} \\mu_n(dx) = \\sup_{x \\in \\mathcal{X}} \\{\\phi(x) - I(x)\\}.\\]</p>
        <p>This is a powerful "Laplace principle": the integral is dominated by the point that optimally balances the reward \\(\\phi(x)\\) against the cost \\(I(x)\\).</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Remark (Varadhan's Lemma as a Dual of the LDP)</div>
    <div class="env-body">
        <p>Varadhan's lemma is, in a precise sense, equivalent to the LDP. It can be used as an alternative <em>definition</em> of the LDP: we say \\(\\{\\mu_n\\}\\) satisfies the Laplace principle with rate function \\(I\\) if Varadhan's formula holds for all bounded continuous \\(\\phi\\). Bryc's theorem then states that the Laplace principle is equivalent to the LDP with good rate function.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-varadhan"></div>

<h2>Summary and Outlook</h2>

<div class="env-block remark">
    <div class="env-title">The Big Picture</div>
    <div class="env-body">
        <p>Large deviation theory provides a unified framework for understanding rare events across probability theory:</p>
        <ul>
            <li><strong>Cramer's theorem:</strong> LDP for i.i.d. sample means via Legendre transform.</li>
            <li><strong>Sanov's theorem:</strong> LDP for empirical distributions via KL divergence.</li>
            <li><strong>Gartner-Ellis:</strong> LDP for non-i.i.d. sequences via limiting log-MGF.</li>
            <li><strong>Contraction principle:</strong> Transfer LDPs through continuous maps.</li>
            <li><strong>Varadhan's lemma:</strong> Evaluate exponential integrals via optimization.</li>
        </ul>
        <p>These tools find applications in statistical physics (free energy, phase transitions), information theory (channel coding), statistics (hypothesis testing, Bayesian asymptotics), finance (risk management), and queueing theory (buffer overflow).</p>
    </div>
</div>
`,
            visualizations: [
                {
                    id: 'viz-gartner-ellis',
                    title: 'Gartner-Ellis: Non-i.i.d. Large Deviations',
                    description: 'Compare the rate function from the Gartner-Ellis theorem for a simple dependent sequence versus the i.i.d. Cramer rate. The correlation modifies the rate function, showing that positive correlation makes large deviations more likely.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, scale: 50, originX: 350, originY: 340});
                        var rho = 0.0;

                        VizEngine.createSlider(controls, 'rho (correlation)', -0.8, 0.8, rho, 0.1, function(v) {
                            rho = v;
                            draw();
                        });

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            var sigma2iid = 1.0;
                            viz.drawFunction(function(x) {
                                return x * x / (2 * sigma2iid);
                            }, -3.5, 3.5, viz.colors.blue, 2, 300);

                            var sigma2dep = 1.0 / (1 - rho);
                            if (sigma2dep <= 0) sigma2dep = 0.01;
                            viz.drawFunction(function(x) {
                                return x * x / (2 * sigma2dep);
                            }, -3.5, 3.5, viz.colors.orange, 2.5, 300);

                            viz.drawPoint(0, 0, viz.colors.teal, 'I(0) = 0', 5);
                            viz.screenText('Blue: i.i.d. rate I(x) = x^2/2', viz.width / 2, 14, viz.colors.blue, 12);
                            viz.screenText('Orange: correlated rate I(x) = x^2/(2 sigma^2_eff)', viz.width / 2, 32, viz.colors.orange, 12);
                            viz.screenText('rho = ' + rho.toFixed(1) + ',  sigma^2_eff = ' + sigma2dep.toFixed(2), viz.width / 2, 52, viz.colors.teal, 12);
                            viz.screenText('Positive correlation => lower rate => deviations more likely', viz.width / 2, 70, viz.colors.text, 11);
                        }

                        draw();
                        return viz;
                    }
                },
                {
                    id: 'viz-varadhan',
                    title: "Varadhan's Lemma: Laplace Principle",
                    description: "Varadhan's lemma says exponential integrals are dominated by the optimizer of phi(x) - I(x). Adjust the test function phi to see how the optimal point (red dot) balances reward against deviation cost.",
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, scale: 50, originX: 350, originY: 300});
                        var ctx = viz.ctx;
                        var phiSlope = 1.0;

                        VizEngine.createSlider(controls, 'phi slope', -2, 3, phiSlope, 0.1, function(v) {
                            phiSlope = v;
                            draw();
                        });

                        function I(x) { return x * x / 2; }
                        function phi(x) { return phiSlope * x; }

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            viz.drawFunction(I, -3.5, 3.5, viz.colors.blue, 2, 300);

                            viz.drawFunction(phi, -3.5, 3.5, viz.colors.teal, 1.5, 200);

                            viz.drawFunction(function(x) {
                                return phi(x) - I(x);
                            }, -3.5, 3.5, viz.colors.purple, 2, 300);

                            var xStar = phiSlope;
                            var maxVal = phi(xStar) - I(xStar);
                            viz.drawPoint(xStar, maxVal, viz.colors.red, null, 7);

                            ctx.strokeStyle = viz.colors.red;
                            ctx.lineWidth = 1;
                            ctx.setLineDash([4, 3]);
                            var ps = viz.toScreen(xStar, 0);
                            var pt = viz.toScreen(xStar, maxVal);
                            ctx.beginPath();
                            ctx.moveTo(ps[0], ps[1]);
                            ctx.lineTo(pt[0], pt[1]);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            viz.screenText('I(x) = x^2/2 (blue)', 120, 16, viz.colors.blue, 11);
                            viz.screenText('phi(x) = ' + phiSlope.toFixed(1) + 'x (teal)', 120, 32, viz.colors.teal, 11);
                            viz.screenText('phi(x) - I(x) (purple)', 120, 48, viz.colors.purple, 11);
                            viz.screenText('sup{phi-I} = ' + maxVal.toFixed(3) + ' at x* = ' + xStar.toFixed(1), viz.width / 2, viz.height - 20, viz.colors.red, 13);
                            viz.screenText("Varadhan: (1/n) log integral e^{n phi} dmu_n -> sup{phi - I}", viz.width / 2, viz.height - 40, viz.colors.white, 11);
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch18-ex15',
                    type: 'computation',
                    title: 'Gartner-Ellis for AR(1)',
                    question: 'Consider the AR(1) process Y_t = rho Y_{t-1} + epsilon_t where epsilon_t are i.i.d. N(0,1) and |rho| < 1. Define S_n = sum_{t=1}^n Y_t. Compute Lambda(theta) = lim (1/n) log E[e^{theta S_n}] and identify the rate function for S_n/n.',
                    hint: 'The partial sums S_n of a stationary AR(1) have variance asymptotic to n * sigma^2/(1-rho)^2 where sigma^2 = 1/(1-rho^2). The log-MGF of S_n/n converges to theta^2 * sigma^2_{eff}/2.',
                    solution: 'For stationary AR(1) with Var(Y_t) = 1/(1-rho^2) and Cov(Y_t, Y_{t+k}) = rho^k/(1-rho^2), Var(S_n) = n/(1-rho^2) * [1 + 2rho/(1-rho) + O(1/n)] ~ n / (1-rho)^2 * 1/(1+rho). Since (Y_1,...,Y_n) is jointly Gaussian, S_n is Gaussian with mean 0 and variance ~ n sigma^2_eff where sigma^2_eff = 1/((1-rho)^2(1+rho)/(1)) = 1/(1-rho)^2 * 1/(1-rho^2) * (1-rho^2) = 1/(1-rho)^2. More carefully: sigma^2_eff = (1+rho)/((1-rho)(1-rho^2)) ... The limiting log-MGF is Lambda(theta) = theta^2/(2(1-rho)^2). Rate function: I(x) = x^2(1-rho)^2/2. Positive rho lowers the rate (larger effective variance), making deviations more likely.'
                },
                {
                    id: 'ch18-ex16',
                    type: 'proof',
                    title: "Varadhan's Lemma for Bounded Functions",
                    question: 'Prove Varadhan\'s lemma for the special case where phi is bounded and continuous and {mu_n} satisfies the LDP with good rate function I. Show: lim (1/n) log integral e^{n phi(x)} mu_n(dx) = sup_x {phi(x) - I(x)}.',
                    hint: 'Upper bound: for any delta > 0, cover the compact sublevel sets of I and use the LDP upper bound. Lower bound: for any x, use a small neighborhood and the LDP lower bound.',
                    solution: 'Upper bound: Let M = sup phi. For any L, split: integral e^{n phi} dmu_n = integral_{I<=L} + integral_{I>L}. The second part is <= e^{nM} mu_n(I > L) <= e^{nM} e^{-nL} (by LDP). For the first part, cover {I <= L} by finitely many balls B(x_i, delta), use LDP upper bound on each. After taking log/n and letting n -> infty, delta -> 0, L -> infty: limsup <= sup{phi - I}. Lower bound: fix x_0 and epsilon > 0. Then integral e^{n phi} dmu_n >= e^{n(phi(x_0)-epsilon)} mu_n(B(x_0,delta)). By LDP lower bound: liminf (1/n) log >= phi(x_0) - epsilon - I(x_0). Taking sup over x_0 and epsilon -> 0: liminf >= sup{phi - I}.'
                },
                {
                    id: 'ch18-ex17',
                    type: 'conceptual',
                    title: 'When Gartner-Ellis Fails',
                    question: 'Give an example where the limiting log-MGF Lambda(theta) exists but is NOT differentiable at some point, and explain why the full LDP may fail. What can still be concluded from the Gartner-Ellis theorem in this case?',
                    hint: 'Consider a mixture distribution or a sequence where the limiting Lambda has a "kink" (non-differentiable point). The Legendre transform of a non-smooth function may not be strictly convex.',
                    solution: 'Example: Let X_n = Z_n with P(Z_n = +1) = P(Z_n = -1) = 1/2. Consider S_n = n X_n (all mass on +/-n). Then Lambda_n(theta) = (1/n) log((e^{n theta} + e^{-n theta})/2). As n -> infty, Lambda(theta) = |theta| (a "V" shape). This Lambda is not differentiable at theta = 0. The Legendre transform gives Lambda*(x) = 0 for |x| <= 1 and infinity for |x| > 1. The full LDP fails because the "lower bound" at x = 0 would require Lambda*(0) = 0, but S_n/n only takes values +/- 1, never near 0. The partial LDP still holds: the upper bound for closed sets is valid, and the lower bound holds for points x in the range of Lambda\' (i.e., for |x| = 1 only in this case). This shows steepness/differentiability is not just a technicality but is necessary for the full LDP.'
                }
            ]
        }
    ]
});
