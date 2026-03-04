// === Chapter 10: Central Limit Theorems ===
window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch10',
    number: 10,
    title: 'Central Limit Theorems',
    subtitle: 'Lindeberg-Levy CLT, Lindeberg-Feller conditions, Berry-Esseen bound, and multivariate CLT',
    sections: [
        // ================================================================
        // Section 1: The Classical CLT (Lindeberg-Levy)
        // ================================================================
        {
            id: 'ch10-sec01',
            title: 'The Classical CLT (Lindeberg-Levy)',
            content: `
<h2>The Classical CLT (Lindeberg-Levy)</h2>

<div class="env-block motivation">
    <div class="env-title">Chapter Overview</div>
    <div class="env-body">
        <p>The Central Limit Theorem (CLT) is arguably the most celebrated result in all of probability theory. It explains why the normal distribution appears so pervasively in nature: whenever we observe a quantity that arises as the aggregate of many small, independent contributions, the resulting distribution is approximately Gaussian, regardless of the distribution of each individual contribution. This chapter develops the classical CLT for i.i.d. summands, extends it to independent but non-identically distributed variables via the Lindeberg-Feller theorem, quantifies the rate of convergence through the Berry-Esseen bound, and generalizes to multivariate settings.</p>
    </div>
</div>

<div class="env-block intuition">
    <div class="env-title">Intuition: Why Sums Become Normal</div>
    <div class="env-body">
        <p>Consider rolling a single die: the distribution is uniform on \\(\\{1,2,3,4,5,6\\}\\), decidedly non-Gaussian. Now sum 30 independent dice rolls. The histogram of this sum looks strikingly bell-shaped. The deeper reason is that in Fourier space (via characteristic functions), summing independent variables corresponds to multiplying their characteristic functions. For standardized sums, this product converges to \\(e^{-t^2/2}\\), the characteristic function of the standard normal. The CLT is, at its heart, a statement about the stability of the Gaussian distribution under convolution.</p>
    </div>
</div>

<p>We begin with the standardization that lies at the foundation of the CLT.</p>

<div class="env-block definition">
    <div class="env-title">Definition 10.1 (Standardized Partial Sum)</div>
    <div class="env-body">
        <p>Let \\(X_1, X_2, \\ldots\\) be random variables with \\(\\mu_k = \\mathbb{E}[X_k]\\) and \\(\\sigma_k^2 = \\operatorname{Var}(X_k) < \\infty\\). Define the partial sum \\(S_n = \\sum_{k=1}^n X_k\\) and the <strong>standardized partial sum</strong></p>
        \\[Z_n = \\frac{S_n - \\mathbb{E}[S_n]}{\\sqrt{\\operatorname{Var}(S_n)}} = \\frac{\\sum_{k=1}^n (X_k - \\mu_k)}{\\sqrt{\\sum_{k=1}^n \\sigma_k^2}}.\\]
        <p>In the i.i.d. case with common mean \\(\\mu\\) and variance \\(\\sigma^2\\), this simplifies to</p>
        \\[Z_n = \\frac{\\bar{X}_n - \\mu}{\\sigma / \\sqrt{n}} = \\frac{S_n - n\\mu}{\\sigma\\sqrt{n}}.\\]
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 10.2 (Lindeberg-Levy Central Limit Theorem)</div>
    <div class="env-body">
        <p>Let \\(X_1, X_2, \\ldots\\) be i.i.d. random variables with \\(\\mathbb{E}[X_1] = \\mu\\) and \\(\\operatorname{Var}(X_1) = \\sigma^2 \\in (0, \\infty)\\). Then</p>
        \\[Z_n = \\frac{S_n - n\\mu}{\\sigma\\sqrt{n}} \\xrightarrow{d} N(0,1) \\quad \\text{as } n \\to \\infty.\\]
        <p>Equivalently, for every \\(x \\in \\mathbb{R}\\),</p>
        \\[\\lim_{n \\to \\infty} P(Z_n \\leq x) = \\Phi(x) = \\frac{1}{\\sqrt{2\\pi}} \\int_{-\\infty}^x e^{-u^2/2}\\, du.\\]
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof via Characteristic Functions</div>
    <div class="env-body">
        <p>Without loss of generality, assume \\(\\mu = 0\\) (replace \\(X_k\\) by \\(X_k - \\mu\\)). Let \\(\\varphi(t) = \\mathbb{E}[e^{itX_1}]\\) denote the common characteristic function. Since \\(\\mathbb{E}[X_1] = 0\\) and \\(\\mathbb{E}[X_1^2] = \\sigma^2 < \\infty\\), we have the Taylor expansion</p>
        \\[\\varphi(t) = 1 - \\frac{\\sigma^2 t^2}{2} + o(t^2) \\quad \\text{as } t \\to 0.\\]
        <p>The characteristic function of \\(Z_n = S_n/(\\sigma\\sqrt{n})\\) is</p>
        \\[\\varphi_{Z_n}(t) = \\left[\\varphi\\!\\left(\\frac{t}{\\sigma\\sqrt{n}}\\right)\\right]^n = \\left[1 - \\frac{t^2}{2n} + o\\!\\left(\\frac{t^2}{n}\\right)\\right]^n.\\]
        <p>Taking logarithms,</p>
        \\[\\log \\varphi_{Z_n}(t) = n \\log\\!\\left(1 - \\frac{t^2}{2n} + o\\!\\left(\\frac{t^2}{n}\\right)\\right) = n\\left(-\\frac{t^2}{2n} + o\\!\\left(\\frac{t^2}{n}\\right)\\right) \\to -\\frac{t^2}{2}.\\]
        <p>Therefore \\(\\varphi_{Z_n}(t) \\to e^{-t^2/2}\\), which is the characteristic function of \\(N(0,1)\\). By Levy's continuity theorem, \\(Z_n \\xrightarrow{d} N(0,1)\\).</p>
        <div class="qed">&#8718;</div>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Remark: Role of Levy's Continuity Theorem</div>
    <div class="env-body">
        <p>The final step uses Levy's continuity theorem (Chapter 9): if \\(\\varphi_{Z_n}(t) \\to \\varphi(t)\\) pointwise, and \\(\\varphi\\) is continuous at 0, then \\(Z_n\\) converges in distribution to a random variable whose characteristic function is \\(\\varphi\\). The continuity of \\(e^{-t^2/2}\\) at 0 is trivially satisfied.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="clt-histogram"></div>

<div class="env-block example">
    <div class="env-title">Example 10.3 (CLT for Coin Flips)</div>
    <div class="env-body">
        <p>Let \\(X_k \\sim \\text{Bernoulli}(1/2)\\). Then \\(S_n = \\sum_{k=1}^n X_k \\sim \\text{Binomial}(n, 1/2)\\), \\(\\mu = 1/2\\), \\(\\sigma^2 = 1/4\\). The CLT gives</p>
        \\[\\frac{S_n - n/2}{\\sqrt{n}/2} \\xrightarrow{d} N(0,1).\\]
        <p>Equivalently, \\(P(a \\leq S_n \\leq b) \\approx \\Phi\\!\\left(\\frac{b - n/2}{\\sqrt{n}/2}\\right) - \\Phi\\!\\left(\\frac{a - n/2}{\\sqrt{n}/2}\\right)\\) for large \\(n\\). The continuity correction (replacing \\(b\\) by \\(b + 1/2\\) and \\(a\\) by \\(a - 1/2\\)) improves accuracy for discrete distributions.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 10.4 (CLT for Exponential Variables)</div>
    <div class="env-body">
        <p>Let \\(X_k \\sim \\text{Exp}(1)\\), so \\(\\mu = 1\\) and \\(\\sigma^2 = 1\\). Then \\(S_n\\) has a \\(\\text{Gamma}(n,1)\\) distribution, and</p>
        \\[\\frac{S_n - n}{\\sqrt{n}} \\xrightarrow{d} N(0,1).\\]
        <p>Despite the pronounced right-skewness of each \\(X_k\\), the standardized sum becomes symmetric and Gaussian-like surprisingly quickly.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="clt-source-distributions"></div>
`,
            visualizations: [
                {
                    id: 'clt-histogram',
                    title: 'CLT: Sum Distribution Converging to Normal',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, originX: 60, originY: 360, scale: 1});
                        var nSamples = 5000;
                        var nTerms = 1;

                        function boxMuller() {
                            var u1 = Math.random(), u2 = Math.random();
                            return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
                        }

                        function sampleUniform() {
                            return Math.random() - 0.5;
                        }

                        function draw(n) {
                            viz.clear();
                            var ctx = viz.ctx;
                            var leftPad = 60, rightPad = 20, topPad = 40, botPad = 50;
                            var plotW = viz.width - leftPad - rightPad;
                            var plotH = viz.height - topPad - botPad;

                            var data = [];
                            for (var i = 0; i < nSamples; i++) {
                                var s = 0;
                                for (var j = 0; j < n; j++) {
                                    s += sampleUniform();
                                }
                                var mean = 0;
                                var sd = Math.sqrt(n / 12);
                                data.push(sd > 0 ? (s - mean) / sd : s);
                            }

                            var nBins = 40;
                            var binMin = -4, binMax = 4;
                            var binWidth = (binMax - binMin) / nBins;
                            var bins = new Array(nBins).fill(0);
                            for (var i = 0; i < data.length; i++) {
                                var idx = Math.floor((data[i] - binMin) / binWidth);
                                if (idx >= 0 && idx < nBins) bins[idx]++;
                            }

                            var maxCount = 0;
                            for (var i = 0; i < nBins; i++) {
                                if (bins[i] > maxCount) maxCount = bins[i];
                            }
                            var maxDensity = maxCount / (nSamples * binWidth);

                            var normalMax = 1 / Math.sqrt(2 * Math.PI);
                            var yScale = plotH / Math.max(maxDensity, normalMax) / 1.15;

                            ctx.fillStyle = viz.colors.blue + '88';
                            for (var i = 0; i < nBins; i++) {
                                var density = bins[i] / (nSamples * binWidth);
                                var x = leftPad + (i / nBins) * plotW;
                                var w = plotW / nBins;
                                var h = density * yScale;
                                ctx.fillRect(x, topPad + plotH - h, w - 1, h);
                            }

                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var px = 0; px <= plotW; px++) {
                                var xVal = binMin + (px / plotW) * (binMax - binMin);
                                var yVal = Math.exp(-xVal * xVal / 2) / Math.sqrt(2 * Math.PI);
                                var sy = topPad + plotH - yVal * yScale;
                                if (px === 0) ctx.moveTo(leftPad + px, sy);
                                else ctx.lineTo(leftPad + px, sy);
                            }
                            ctx.stroke();

                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(leftPad, topPad);
                            ctx.lineTo(leftPad, topPad + plotH);
                            ctx.lineTo(leftPad + plotW, topPad + plotH);
                            ctx.stroke();

                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            for (var v = -4; v <= 4; v += 2) {
                                var sx = leftPad + ((v - binMin) / (binMax - binMin)) * plotW;
                                ctx.fillText(v.toString(), sx, topPad + plotH + 16);
                            }

                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Standardized sum of ' + n + ' Uniform(-0.5, 0.5) variables', viz.width / 2, 18);
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillText('Histogram (' + nSamples + ' samples)', viz.width / 2 - 100, 34);
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText('N(0,1) density', viz.width / 2 + 100, 34);
                        }

                        draw(nTerms);

                        VizEngine.createSlider(controls, 'Number of terms n', 1, 50, 1, 1, function(v) {
                            nTerms = Math.round(v);
                            draw(nTerms);
                        });

                        VizEngine.createButton(controls, 'Resample', function() {
                            draw(nTerms);
                        });

                        return viz;
                    }
                },
                {
                    id: 'clt-source-distributions',
                    title: 'CLT for Different Source Distributions',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, originX: 60, originY: 360, scale: 1});
                        var nSamples = 5000;
                        var nTerms = 10;
                        var distType = 0;

                        function sampleDist(type) {
                            if (type === 0) {
                                return Math.random() - 0.5;
                            } else if (type === 1) {
                                return -Math.log(Math.random()) - 1;
                            } else {
                                return (Math.random() < 0.5) ? -1 : 1;
                            }
                        }

                        function distVar(type) {
                            if (type === 0) return 1 / 12;
                            if (type === 1) return 1;
                            return 1;
                        }

                        function distMean(type) {
                            return 0;
                        }

                        var distNames = ['Uniform(-0.5, 0.5)', 'Exp(1) - 1', 'Rademacher (+/-1)'];

                        function draw(n, type) {
                            viz.clear();
                            var ctx = viz.ctx;
                            var leftPad = 60, rightPad = 20, topPad = 40, botPad = 50;
                            var plotW = viz.width - leftPad - rightPad;
                            var plotH = viz.height - topPad - botPad;

                            var sd = Math.sqrt(n * distVar(type));
                            var data = [];
                            for (var i = 0; i < nSamples; i++) {
                                var s = 0;
                                for (var j = 0; j < n; j++) {
                                    s += sampleDist(type);
                                }
                                data.push(sd > 0 ? s / sd : 0);
                            }

                            var nBins = 40;
                            var binMin = -4, binMax = 4;
                            var binWidth = (binMax - binMin) / nBins;
                            var bins = new Array(nBins).fill(0);
                            for (var i = 0; i < data.length; i++) {
                                var idx = Math.floor((data[i] - binMin) / binWidth);
                                if (idx >= 0 && idx < nBins) bins[idx]++;
                            }

                            var maxCount = 0;
                            for (var i = 0; i < nBins; i++) {
                                if (bins[i] > maxCount) maxCount = bins[i];
                            }
                            var maxDensity = maxCount / (nSamples * binWidth);
                            var normalMax = 1 / Math.sqrt(2 * Math.PI);
                            var yScale = plotH / Math.max(maxDensity, normalMax) / 1.15;

                            ctx.fillStyle = viz.colors.teal + '88';
                            for (var i = 0; i < nBins; i++) {
                                var density = bins[i] / (nSamples * binWidth);
                                var x = leftPad + (i / nBins) * plotW;
                                var w = plotW / nBins;
                                var h = density * yScale;
                                ctx.fillRect(x, topPad + plotH - h, w - 1, h);
                            }

                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var px = 0; px <= plotW; px++) {
                                var xVal = binMin + (px / plotW) * (binMax - binMin);
                                var yVal = Math.exp(-xVal * xVal / 2) / Math.sqrt(2 * Math.PI);
                                var sy = topPad + plotH - yVal * yScale;
                                if (px === 0) ctx.moveTo(leftPad + px, sy);
                                else ctx.lineTo(leftPad + px, sy);
                            }
                            ctx.stroke();

                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(leftPad, topPad);
                            ctx.lineTo(leftPad, topPad + plotH);
                            ctx.lineTo(leftPad + plotW, topPad + plotH);
                            ctx.stroke();

                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            for (var v = -4; v <= 4; v += 2) {
                                var sx = leftPad + ((v - binMin) / (binMax - binMin)) * plotW;
                                ctx.fillText(v.toString(), sx, topPad + plotH + 16);
                            }

                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('CLT: Sum of ' + n + ' ' + distNames[type] + ' variables', viz.width / 2, 18);
                        }

                        draw(nTerms, distType);

                        VizEngine.createSlider(controls, 'n', 1, 60, 10, 1, function(v) {
                            nTerms = Math.round(v);
                            draw(nTerms, distType);
                        });

                        VizEngine.createButton(controls, 'Uniform', function() { distType = 0; draw(nTerms, distType); });
                        VizEngine.createButton(controls, 'Exponential', function() { distType = 1; draw(nTerms, distType); });
                        VizEngine.createButton(controls, 'Rademacher', function() { distType = 2; draw(nTerms, distType); });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch10-ex01',
                    type: 'proof',
                    difficulty: 2,
                    question: 'Let \\(X_1, X_2, \\ldots\\) be i.i.d. \\(\\text{Exp}(\\lambda)\\). Use the CLT to find the asymptotic distribution of \\(\\bar{X}_n\\). Specifically, identify the constants \\(a_n\\) and \\(b_n\\) such that \\(a_n(\\bar{X}_n - b_n) \\xrightarrow{d} N(0,1)\\).',
                    hint: 'Recall that \\(\\text{Exp}(\\lambda)\\) has mean \\(1/\\lambda\\) and variance \\(1/\\lambda^2\\).',
                    solution: 'We have \\(\\mu = 1/\\lambda\\) and \\(\\sigma^2 = 1/\\lambda^2\\). By the CLT, \\((\\bar{X}_n - 1/\\lambda)/(1/(\\lambda\\sqrt{n})) \\xrightarrow{d} N(0,1)\\), so \\(a_n = \\lambda\\sqrt{n}\\) and \\(b_n = 1/\\lambda\\).'
                },
                {
                    id: 'ch10-ex02',
                    type: 'computation',
                    difficulty: 2,
                    question: 'A fair coin is flipped 10000 times. Use the CLT to approximate \\(P(4950 \\leq S_{10000} \\leq 5050)\\) where \\(S_n\\) is the number of heads.',
                    hint: 'Standardize using \\(\\mu = 5000\\) and \\(\\sigma = 50\\). Use \\(\\Phi(1) \\approx 0.8413\\).',
                    solution: 'We have \\(\\mu = np = 5000\\) and \\(\\sigma = \\sqrt{np(1-p)} = 50\\). So \\(P(4950 \\leq S \\leq 5050) = P(-1 \\leq Z \\leq 1) \\approx 2\\Phi(1) - 1 \\approx 0.6827\\).'
                },
                {
                    id: 'ch10-ex03',
                    type: 'proof',
                    difficulty: 3,
                    question: 'In the proof of the Lindeberg-Levy CLT, verify the Taylor expansion \\(\\varphi(t) = 1 - \\sigma^2 t^2/2 + o(t^2)\\) under the assumption \\(\\mathbb{E}[X_1] = 0\\) and \\(\\mathbb{E}[X_1^2] = \\sigma^2 < \\infty\\).',
                    hint: 'Write \\(e^{itx} = 1 + itx - t^2 x^2/2 + r(t,x)\\) where \\(|r(t,x)| \\leq \\min(t^2 x^2/2, |t|^3|x|^3/6)\\). Take expectations.',
                    solution: 'We have \\(\\varphi(t) = \\mathbb{E}[e^{itX}] = \\mathbb{E}[1 + itX - t^2 X^2/2 + R]\\) where \\(|R| \\leq t^2 X^2/2\\). Since \\(\\mathbb{E}[X] = 0\\), the linear term vanishes. Thus \\(\\varphi(t) = 1 - \\sigma^2 t^2/2 + \\mathbb{E}[R]\\). To show \\(\\mathbb{E}[R] = o(t^2)\\), use the bound \\(|R| \\leq \\min(t^2 X^2, |t|^3|X|^3/6)\\) and dominated convergence: \\(\\mathbb{E}[R]/t^2 \\to 0\\) as \\(t \\to 0\\).'
                },
                {
                    id: 'ch10-ex04',
                    type: 'conceptual',
                    difficulty: 1,
                    question: 'Explain why the CLT does not apply to i.i.d. Cauchy random variables. What goes wrong with the standardization?',
                    hint: 'What are the mean and variance of the Cauchy distribution?',
                    solution: 'The Cauchy distribution has no finite mean and no finite variance, so the standardization \\((S_n - n\\mu)/(\\sigma\\sqrt{n})\\) is not defined. In fact, \\(\\bar{X}_n\\) for i.i.d. Cauchy variables is again Cauchy: it does not concentrate at all.'
                }
            ]
        },
        // ================================================================
        // Section 2: The Lindeberg Condition
        // ================================================================
        {
            id: 'ch10-sec02',
            title: 'The Lindeberg Condition',
            content: `
<h2>The Lindeberg Condition</h2>

<div class="env-block intuition">
    <div class="env-title">Intuition: Beyond the I.I.D. Case</div>
    <div class="env-body">
        <p>The Lindeberg-Levy CLT requires all summands to be identically distributed. But in many applications (for instance, when summing measurement errors from instruments of varying precision), the summands are independent but have different distributions. Under what conditions does the CLT still hold? The Lindeberg condition provides a remarkably complete answer: the CLT holds for independent (not necessarily identically distributed) summands if and only if no single summand dominates the total variance. This "uniform negligibility" is precisely what the Lindeberg condition captures.</p>
    </div>
</div>

<p>We now set up the general framework for triangular arrays. Let \\(X_{n,1}, X_{n,2}, \\ldots, X_{n,n}\\) be independent (row-wise) random variables with \\(\\mathbb{E}[X_{n,k}] = 0\\) and \\(\\sigma_{n,k}^2 = \\operatorname{Var}(X_{n,k}) < \\infty\\). Define</p>
\\[s_n^2 = \\sum_{k=1}^n \\sigma_{n,k}^2, \\qquad S_n = \\sum_{k=1}^n X_{n,k}.\\]

<div class="env-block definition">
    <div class="env-title">Definition 10.5 (Lindeberg Condition)</div>
    <div class="env-body">
        <p>The array \\(\\{X_{n,k}\\}\\) satisfies the <strong>Lindeberg condition</strong> if for every \\(\\varepsilon > 0\\),</p>
        \\[L_n(\\varepsilon) = \\frac{1}{s_n^2} \\sum_{k=1}^n \\mathbb{E}\\bigl[X_{n,k}^2 \\,\\mathbf{1}_{\\{|X_{n,k}| > \\varepsilon s_n\\}}\\bigr] \\to 0 \\quad \\text{as } n \\to \\infty.\\]
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Remark: Interpreting the Lindeberg Condition</div>
    <div class="env-body">
        <p>The quantity \\(L_n(\\varepsilon)\\) measures the relative contribution of "large" values (those exceeding \\(\\varepsilon s_n\\) in absolute value) to the total variance. The condition \\(L_n(\\varepsilon) \\to 0\\) means that no individual term can contribute a significant fraction of the total sum's variance through its tails. This is exactly the "no single dominant term" condition.</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 10.6 (Lindeberg-Feller CLT)</div>
    <div class="env-body">
        <p>Let \\(X_{n,1}, \\ldots, X_{n,n}\\) be independent with \\(\\mathbb{E}[X_{n,k}] = 0\\) and \\(s_n^2 = \\sum_{k=1}^n \\sigma_{n,k}^2 > 0\\). If the Lindeberg condition holds, then</p>
        \\[\\frac{S_n}{s_n} \\xrightarrow{d} N(0,1).\\]
        <p>Conversely, if \\(S_n/s_n \\xrightarrow{d} N(0,1)\\) and the <strong>uniform negligibility condition</strong></p>
        \\[\\max_{1 \\leq k \\leq n} \\frac{\\sigma_{n,k}^2}{s_n^2} \\to 0\\]
        <p>holds, then the Lindeberg condition holds. (This is the "Feller" part.)</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof Sketch (Lindeberg Direction)</div>
    <div class="env-body">
        <p>The strategy mirrors the i.i.d. proof but uses a more refined Taylor expansion. Write \\(\\varphi_{n,k}(t) = \\mathbb{E}[e^{itX_{n,k}/s_n}]\\). We need to show that</p>
        \\[\\prod_{k=1}^n \\varphi_{n,k}(t) \\to e^{-t^2/2}.\\]
        <p>Taking logarithms, it suffices to show \\(\\sum_{k=1}^n [\\varphi_{n,k}(t) - 1 + t^2\\sigma_{n,k}^2/(2s_n^2)] \\to 0\\). The key estimate is: for each \\(k\\),</p>
        \\[\\left|\\varphi_{n,k}(t) - 1 + \\frac{t^2 \\sigma_{n,k}^2}{2s_n^2}\\right| \\leq \\frac{t^2}{s_n^2}\\mathbb{E}\\bigl[X_{n,k}^2 \\min\\bigl(1, \\tfrac{|tX_{n,k}|}{s_n}\\bigr)\\bigr].\\]
        <p>Summing over \\(k\\) and using the Lindeberg condition to bound the contribution from large values yields the result.</p>
        <div class="qed">&#8718;</div>
    </div>
</div>

<p>A simpler sufficient condition is the Lyapunov condition, which implies Lindeberg.</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 10.7 (Lyapunov CLT)</div>
    <div class="env-body">
        <p>Let \\(X_{n,1}, \\ldots, X_{n,n}\\) be independent with \\(\\mathbb{E}[X_{n,k}] = 0\\). If there exists \\(\\delta > 0\\) such that the <strong>Lyapunov condition</strong></p>
        \\[\\frac{1}{s_n^{2+\\delta}} \\sum_{k=1}^n \\mathbb{E}\\bigl[|X_{n,k}|^{2+\\delta}\\bigr] \\to 0,\\]
        <p>then the Lindeberg condition holds, and therefore \\(S_n/s_n \\xrightarrow{d} N(0,1)\\).</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof (Lyapunov Implies Lindeberg)</div>
    <div class="env-body">
        <p>For any \\(\\varepsilon > 0\\), on the event \\(\\{|X_{n,k}| > \\varepsilon s_n\\}\\) we have \\(|X_{n,k}|^{2+\\delta} > (\\varepsilon s_n)^{\\delta} |X_{n,k}|^2\\). Therefore</p>
        \\[X_{n,k}^2 \\mathbf{1}_{\\{|X_{n,k}| > \\varepsilon s_n\\}} \\leq \\frac{|X_{n,k}|^{2+\\delta}}{(\\varepsilon s_n)^{\\delta}}.\\]
        <p>Summing and dividing by \\(s_n^2\\):</p>
        \\[L_n(\\varepsilon) \\leq \\frac{1}{\\varepsilon^{\\delta} s_n^{2+\\delta}} \\sum_{k=1}^n \\mathbb{E}[|X_{n,k}|^{2+\\delta}] \\to 0.\\]
        <div class="qed">&#8718;</div>
    </div>
</div>

<div class="viz-placeholder" data-viz="lindeberg-condition-viz"></div>

<div class="env-block example">
    <div class="env-title">Example 10.8 (Lindeberg Condition Fails)</div>
    <div class="env-body">
        <p>Let \\(X_1, X_2, \\ldots\\) be independent with \\(X_k = 0\\) for \\(k \\geq 2\\), and \\(X_1 \\sim N(0,1)\\). Then \\(S_n = X_1\\) for all \\(n\\), \\(s_n^2 = 1\\), and \\(S_n/s_n = X_1\\) trivially. But \\(\\sigma_{1}^2/s_n^2 = 1\\) for all \\(n\\), violating uniform negligibility. The Lindeberg condition fails because \\(L_n(\\varepsilon) = \\mathbb{E}[X_1^2 \\mathbf{1}_{\\{|X_1|>\\varepsilon\\}}] > 0\\) for all \\(\\varepsilon > 0\\).</p>
    </div>
</div>
`,
            visualizations: [
                {
                    id: 'lindeberg-condition-viz',
                    title: 'Lindeberg Condition Visualization',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, originX: 60, originY: 360, scale: 1});
                        var nVars = 10;
                        var outlierWeight = 1.0;

                        function draw(n, w) {
                            viz.clear();
                            var ctx = viz.ctx;
                            var leftPad = 60, rightPad = 20, topPad = 40, botPad = 60;
                            var plotW = viz.width - leftPad - rightPad;
                            var plotH = viz.height - topPad - botPad;

                            var sigmas = [];
                            var totalVar = 0;
                            for (var k = 0; k < n; k++) {
                                var sig2 = (k === 0) ? w * w : 1;
                                sigmas.push(sig2);
                                totalVar += sig2;
                            }
                            var sn = Math.sqrt(totalVar);

                            var eps = 0.5;
                            var lindebergTerms = [];
                            var totalL = 0;
                            for (var k = 0; k < n; k++) {
                                var sig = Math.sqrt(sigmas[k]);
                                var threshold = eps * sn;
                                var contrib;
                                if (sig > 0) {
                                    var z = threshold / sig;
                                    contrib = sigmas[k] * (1 - erf2(z / Math.sqrt(2))) + 0;
                                    var gaussTail = 2 * sig * sig * (1 - normalCDF(z));
                                    contrib = gaussTail;
                                } else {
                                    contrib = 0;
                                }
                                lindebergTerms.push(contrib / totalVar);
                                totalL += contrib / totalVar;
                            }

                            function normalCDF(x) {
                                var t = 1 / (1 + 0.2316419 * Math.abs(x));
                                var d = 0.3989422804 * Math.exp(-x * x / 2);
                                var p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
                                return x > 0 ? 1 - p : p;
                            }

                            function erf2(x) {
                                return 2 * normalCDF(x * Math.sqrt(2)) - 1;
                            }

                            var barW = Math.min(40, (plotW - 20) / n);
                            var maxL = 0;
                            for (var k = 0; k < n; k++) {
                                if (lindebergTerms[k] > maxL) maxL = lindebergTerms[k];
                            }
                            if (maxL < 0.001) maxL = 0.1;

                            for (var k = 0; k < n; k++) {
                                var bx = leftPad + 10 + k * (barW + 2);
                                var bh = (lindebergTerms[k] / maxL) * (plotH * 0.8);
                                ctx.fillStyle = k === 0 ? viz.colors.orange : viz.colors.blue;
                                ctx.fillRect(bx, topPad + plotH - bh, barW, bh);
                                ctx.fillStyle = viz.colors.text;
                                ctx.font = '9px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.fillText('X' + (k + 1), bx + barW / 2, topPad + plotH + 14);
                            }

                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(leftPad, topPad);
                            ctx.lineTo(leftPad, topPad + plotH);
                            ctx.lineTo(leftPad + plotW, topPad + plotH);
                            ctx.stroke();

                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Lindeberg terms (contribution to tail variance)', viz.width / 2, 18);
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.fillText('L_n(0.5) = ' + totalL.toFixed(4) + '  |  X1 std dev = ' + w.toFixed(1) + ', others = 1', viz.width / 2, topPad + plotH + 40);
                        }

                        draw(nVars, outlierWeight);

                        VizEngine.createSlider(controls, 'Number of variables', 3, 30, 10, 1, function(v) {
                            nVars = Math.round(v);
                            draw(nVars, outlierWeight);
                        });

                        VizEngine.createSlider(controls, 'X1 std deviation', 0.1, 20, 1, 0.1, function(v) {
                            outlierWeight = v;
                            draw(nVars, outlierWeight);
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch10-ex05',
                    type: 'proof',
                    difficulty: 3,
                    question: 'Let \\(X_1, X_2, \\ldots\\) be independent with \\(\\mathbb{E}[X_k] = 0\\) and \\(\\operatorname{Var}(X_k) = \\sigma_k^2\\). Suppose \\(\\sup_k \\mathbb{E}[|X_k|^3] < \\infty\\) and \\(s_n \\to \\infty\\). Verify the Lyapunov condition with \\(\\delta = 1\\).',
                    hint: 'Bound \\(\\sum \\mathbb{E}[|X_k|^3] \\leq n \\cdot M\\) where \\(M = \\sup_k \\mathbb{E}[|X_k|^3]\\), and use \\(s_n \\to \\infty\\).',
                    solution: 'With \\(\\delta = 1\\): \\(\\frac{1}{s_n^3}\\sum_{k=1}^n \\mathbb{E}[|X_k|^3] \\leq \\frac{nM}{s_n^3}\\). Since \\(s_n^2 = \\sum \\sigma_k^2 \\geq n \\cdot \\min_k \\sigma_k^2\\) (if variances are bounded below) or more generally \\(s_n \\to \\infty\\), the ratio \\(n/s_n^3 \\leq n/s_n^3\\). If \\(\\sigma_k^2 \\geq c > 0\\) for all \\(k\\), then \\(s_n \\geq \\sqrt{cn}\\) and \\(nM/s_n^3 \\leq M/(c^{3/2}\\sqrt{n}) \\to 0\\).'
                },
                {
                    id: 'ch10-ex06',
                    type: 'proof',
                    difficulty: 3,
                    question: 'Show that the Lindeberg condition implies uniform negligibility: \\(\\max_{1 \\leq k \\leq n} \\sigma_{n,k}^2 / s_n^2 \\to 0\\).',
                    hint: 'For any \\(\\varepsilon > 0\\), write \\(\\sigma_{n,k}^2 = \\mathbb{E}[X_{n,k}^2 \\mathbf{1}_{|X_{n,k}| \\leq \\varepsilon s_n}] + \\mathbb{E}[X_{n,k}^2 \\mathbf{1}_{|X_{n,k}| > \\varepsilon s_n}]\\). Bound the first term by \\(\\varepsilon^2 s_n^2\\).',
                    solution: 'We have \\(\\sigma_{n,k}^2/s_n^2 = (1/s_n^2)\\mathbb{E}[X_{n,k}^2 \\mathbf{1}_{|X_{n,k}| \\leq \\varepsilon s_n}] + (1/s_n^2)\\mathbb{E}[X_{n,k}^2 \\mathbf{1}_{|X_{n,k}| > \\varepsilon s_n}]\\). The first term is at most \\(\\varepsilon^2\\). The second is at most \\(L_n(\\varepsilon)\\). Taking max over \\(k\\): \\(\\max_k \\sigma_{n,k}^2/s_n^2 \\leq \\varepsilon^2 + L_n(\\varepsilon) \\to \\varepsilon^2\\). Since \\(\\varepsilon\\) is arbitrary, the limit is 0.'
                },
                {
                    id: 'ch10-ex07',
                    type: 'computation',
                    difficulty: 2,
                    question: 'Let \\(X_k\\) be independent with \\(P(X_k = k) = P(X_k = -k) = 1/(2k^2)\\) and \\(P(X_k = 0) = 1 - 1/k^2\\). Compute \\(\\sigma_k^2\\), \\(s_n^2\\), and check whether the Lindeberg condition holds.',
                    hint: 'Compute \\(\\sigma_k^2 = \\mathbb{E}[X_k^2] = k^2 \\cdot (1/k^2) = 1\\). Then \\(s_n^2 = n\\). For the Lindeberg condition, identify which terms have \\(|X_k| > \\varepsilon s_n\\).',
                    solution: 'We get \\(\\sigma_k^2 = 1\\) for all \\(k\\), so \\(s_n^2 = n\\). For the Lindeberg condition with threshold \\(\\varepsilon\\sqrt{n}\\): \\(|X_k| > \\varepsilon\\sqrt{n}\\) means \\(k > \\varepsilon\\sqrt{n}\\) (when \\(X_k \\neq 0\\)). So \\(L_n(\\varepsilon) = (1/n)\\sum_{k > \\varepsilon\\sqrt{n}} k^2 \\cdot (1/k^2) = (1/n)\\sum_{k > \\varepsilon\\sqrt{n}} 1 = (n - \\lfloor\\varepsilon\\sqrt{n}\\rfloor)/n \\to 1 \\neq 0\\). The Lindeberg condition fails.'
                }
            ]
        },
        // ================================================================
        // Section 3: Berry-Esseen Theorem
        // ================================================================
        {
            id: 'ch10-sec03',
            title: 'Berry-Esseen Theorem',
            content: `
<h2>Berry-Esseen Theorem</h2>

<div class="env-block intuition">
    <div class="env-title">Intuition: How Fast is the Convergence?</div>
    <div class="env-body">
        <p>The CLT tells us that \\(P(Z_n \\leq x) \\to \\Phi(x)\\), but says nothing about the speed. For practical applications (confidence intervals, hypothesis testing), we need to know how large \\(n\\) must be for the normal approximation to be accurate. The Berry-Esseen theorem provides a quantitative answer: the maximum error in the CDF approximation is at most \\(C \\cdot \\rho / (\\sigma^3 \\sqrt{n})\\), where \\(\\rho = \\mathbb{E}[|X_1 - \\mu|^3]\\). The rate \\(O(1/\\sqrt{n})\\) cannot be improved in general.</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 10.9 (Berry-Esseen Theorem)</div>
    <div class="env-body">
        <p>Let \\(X_1, X_2, \\ldots, X_n\\) be i.i.d. with \\(\\mathbb{E}[X_1] = 0\\), \\(\\mathbb{E}[X_1^2] = \\sigma^2 > 0\\), and \\(\\mathbb{E}[|X_1|^3] = \\rho < \\infty\\). Then</p>
        \\[\\sup_{x \\in \\mathbb{R}} \\left|P\\!\\left(\\frac{S_n}{\\sigma\\sqrt{n}} \\leq x\\right) - \\Phi(x)\\right| \\leq \\frac{C\\rho}{\\sigma^3 \\sqrt{n}},\\]
        <p>where \\(C\\) is an absolute constant. The best known value is \\(C \\leq 0.4748\\) (Shevtsova, 2011), and \\(C \\geq 0.4097\\) (Esseen, 1956), so \\(C \\in [0.4097, 0.4748]\\).</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Remark: The Role of the Third Moment</div>
    <div class="env-body">
        <p>The ratio \\(\\rho/\\sigma^3 = \\mathbb{E}[|X_1|^3]/\\sigma^3\\) measures the "non-Gaussianity" of the distribution. For the standard normal itself, \\(\\rho/\\sigma^3 = \\mathbb{E}[|Z|^3] = 2\\sqrt{2/\\pi} \\approx 1.596\\). For highly skewed or heavy-tailed distributions, this ratio is larger, and more samples are needed for a good normal approximation.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 10.10 (Berry-Esseen for Bernoulli)</div>
    <div class="env-body">
        <p>Let \\(X_k \\sim \\text{Bernoulli}(p) - p\\) (centered). Then \\(\\sigma^2 = p(1-p)\\) and \\(\\rho = \\mathbb{E}[|X_1|^3] = p(1-p)^3 + (1-p)p^3 = p(1-p)(p^2 + (1-p)^2)\\). The Berry-Esseen bound gives</p>
        \\[\\sup_x |P(Z_n \\leq x) - \\Phi(x)| \\leq \\frac{C(p^2 + (1-p)^2)}{\\sqrt{np(1-p)}}.\\]
        <p>For \\(p = 1/2\\), this is \\(C/(2\\sqrt{n}) \\approx 0.24/\\sqrt{n}\\). So for \\(n = 100\\), the error is at most about \\(0.024\\).</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="berry-esseen-viz"></div>

<div class="env-block theorem">
    <div class="env-title">Theorem 10.11 (Non-Uniform Berry-Esseen)</div>
    <div class="env-body">
        <p>Under the same conditions as Theorem 10.9,</p>
        \\[\\left|P\\!\\left(\\frac{S_n}{\\sigma\\sqrt{n}} \\leq x\\right) - \\Phi(x)\\right| \\leq \\frac{C'\\rho}{\\sigma^3 \\sqrt{n}(1 + |x|)^3}\\]
        <p>for an absolute constant \\(C'\\). This shows that the approximation is better in the tails than the uniform bound suggests.</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Remark: Optimality of the Rate</div>
    <div class="env-body">
        <p>The rate \\(1/\\sqrt{n}\\) in Berry-Esseen is optimal: for i.i.d. Bernoulli(1/2) variables, the supremum error is exactly of order \\(1/\\sqrt{n}\\). However, for specific distributions (e.g., those already close to Gaussian), the actual error may decrease faster. Edgeworth expansions provide higher-order refinements when additional moments exist.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="convergence-rate-viz"></div>
`,
            visualizations: [
                {
                    id: 'berry-esseen-viz',
                    title: 'Berry-Esseen Bound: CDF Gap',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, originX: 80, originY: 200, scale: 1});
                        var nVal = 5;

                        function normalCDF(x) {
                            var t = 1 / (1 + 0.2316419 * Math.abs(x));
                            var d = 0.3989422804 * Math.exp(-x * x / 2);
                            var p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
                            return x > 0 ? 1 - p : p;
                        }

                        function binomialCDF(x, n, p) {
                            if (x < 0) return 0;
                            if (x >= n) return 1;
                            var cdf = 0;
                            var binom = Math.pow(1 - p, n);
                            cdf += (0 <= x) ? binom : 0;
                            for (var k = 1; k <= Math.floor(x); k++) {
                                binom *= (n - k + 1) / k * p / (1 - p);
                                cdf += binom;
                            }
                            return Math.min(1, Math.max(0, cdf));
                        }

                        function draw(n) {
                            viz.clear();
                            var ctx = viz.ctx;
                            var leftPad = 80, rightPad = 20, topPad = 40, botPad = 50;
                            var plotW = viz.width - leftPad - rightPad;
                            var plotH = viz.height - topPad - botPad;

                            var prob = 0.5;
                            var mu = n * prob;
                            var sigma = Math.sqrt(n * prob * (1 - prob));

                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(leftPad, topPad);
                            ctx.lineTo(leftPad, topPad + plotH);
                            ctx.lineTo(leftPad + plotW, topPad + plotH);
                            ctx.stroke();

                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'right';
                            for (var y = 0; y <= 1; y += 0.25) {
                                var sy = topPad + plotH - y * plotH;
                                ctx.fillText(y.toFixed(2), leftPad - 6, sy + 3);
                                ctx.strokeStyle = viz.colors.grid || '#333';
                                ctx.lineWidth = 0.5;
                                ctx.beginPath();
                                ctx.moveTo(leftPad, sy);
                                ctx.lineTo(leftPad + plotW, sy);
                                ctx.stroke();
                            }

                            var xMin = -4, xMax = 4;
                            ctx.textAlign = 'center';
                            for (var xv = -4; xv <= 4; xv += 2) {
                                var sx = leftPad + ((xv - xMin) / (xMax - xMin)) * plotW;
                                ctx.fillText(xv.toString(), sx, topPad + plotH + 14);
                            }

                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var px = 0; px <= plotW; px++) {
                                var xVal = xMin + (px / plotW) * (xMax - xMin);
                                var sy = topPad + plotH - normalCDF(xVal) * plotH;
                                if (px === 0) ctx.moveTo(leftPad, sy);
                                else ctx.lineTo(leftPad + px, sy);
                            }
                            ctx.stroke();

                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2;
                            var maxGap = 0;
                            var maxGapX = 0;
                            for (var px = 0; px <= plotW; px++) {
                                var xVal = xMin + (px / plotW) * (xMax - xMin);
                                var realX = xVal * sigma + mu;
                                var empCDF = binomialCDF(Math.floor(realX), n, prob);
                                var normCDF = normalCDF(xVal);
                                var gap = Math.abs(empCDF - normCDF);
                                if (gap > maxGap) { maxGap = gap; maxGapX = xVal; }
                                var sy = topPad + plotH - empCDF * plotH;
                                if (px === 0) ctx.moveTo(leftPad, sy);
                                else ctx.lineTo(leftPad + px, sy);
                            }
                            ctx.stroke();

                            var rho = prob * (1 - prob) * (prob * prob + (1 - prob) * (1 - prob));
                            var sig3 = Math.pow(prob * (1 - prob), 1.5);
                            var beBound = 0.4748 * rho / (sig3 * Math.sqrt(n));

                            var gapPx = leftPad + ((maxGapX - xMin) / (xMax - xMin)) * plotW;
                            var y1 = topPad + plotH - normalCDF(maxGapX) * plotH;
                            var realXGap = maxGapX * sigma + mu;
                            var y2 = topPad + plotH - binomialCDF(Math.floor(realXGap), n, prob) * plotH;
                            ctx.strokeStyle = viz.colors.red;
                            ctx.lineWidth = 2;
                            ctx.setLineDash([4, 3]);
                            ctx.beginPath();
                            ctx.moveTo(gapPx, y1);
                            ctx.lineTo(gapPx, y2);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Berry-Esseen: Binomial(' + n + ', 0.5) vs Normal CDF', viz.width / 2, 18);
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText('Normal CDF', leftPad + 70, topPad + 20);
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillText('Binomial CDF (standardized)', leftPad + 70, topPad + 36);
                            ctx.fillStyle = viz.colors.red;
                            ctx.textAlign = 'left';
                            ctx.fillText('Max gap = ' + maxGap.toFixed(4), leftPad + plotW - 180, topPad + 20);
                            ctx.fillText('BE bound = ' + beBound.toFixed(4), leftPad + plotW - 180, topPad + 36);
                        }

                        draw(nVal);

                        VizEngine.createSlider(controls, 'n', 1, 100, 5, 1, function(v) {
                            nVal = Math.round(v);
                            draw(nVal);
                        });

                        return viz;
                    }
                },
                {
                    id: 'convergence-rate-viz',
                    title: 'Rate of Convergence Comparison',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, originX: 80, originY: 350, scale: 1});

                        function normalCDF(x) {
                            var t = 1 / (1 + 0.2316419 * Math.abs(x));
                            var d = 0.3989422804 * Math.exp(-x * x / 2);
                            var p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
                            return x > 0 ? 1 - p : p;
                        }

                        function binomialSupError(n, p) {
                            var mu = n * p;
                            var sigma = Math.sqrt(n * p * (1 - p));
                            var maxErr = 0;
                            for (var k = 0; k <= n; k++) {
                                var z = (k + 0.5 - mu) / sigma;
                                var bCDF = 0;
                                var binom = Math.pow(1 - p, n);
                                for (var j = 0; j <= k; j++) {
                                    if (j === 0) {
                                        bCDF += binom;
                                    } else {
                                        binom *= (n - j + 1) / j * p / (1 - p);
                                        bCDF += binom;
                                    }
                                }
                                var err = Math.abs(bCDF - normalCDF(z));
                                if (err > maxErr) maxErr = err;
                            }
                            return maxErr;
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var leftPad = 80, rightPad = 20, topPad = 40, botPad = 50;
                            var plotW = viz.width - leftPad - rightPad;
                            var plotH = viz.height - topPad - botPad;

                            var maxN = 80;
                            var pVals = [0.5, 0.3, 0.1];
                            var colors = [viz.colors.blue, viz.colors.teal, viz.colors.orange];

                            var yMax = 0.5;

                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(leftPad, topPad);
                            ctx.lineTo(leftPad, topPad + plotH);
                            ctx.lineTo(leftPad + plotW, topPad + plotH);
                            ctx.stroke();

                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'right';
                            for (var y = 0; y <= yMax; y += 0.1) {
                                var sy = topPad + plotH - (y / yMax) * plotH;
                                ctx.fillText(y.toFixed(1), leftPad - 6, sy + 3);
                            }
                            ctx.textAlign = 'center';
                            for (var xv = 10; xv <= maxN; xv += 10) {
                                var sx = leftPad + (xv / maxN) * plotW;
                                ctx.fillText(xv.toString(), sx, topPad + plotH + 14);
                            }

                            for (var pi = 0; pi < pVals.length; pi++) {
                                var p = pVals[pi];
                                ctx.strokeStyle = colors[pi];
                                ctx.lineWidth = 2;
                                ctx.beginPath();
                                var started = false;
                                for (var n = 2; n <= maxN; n += 1) {
                                    var err = binomialSupError(n, p);
                                    var sx = leftPad + (n / maxN) * plotW;
                                    var sy = topPad + plotH - (err / yMax) * plotH;
                                    sy = Math.max(topPad, Math.min(topPad + plotH, sy));
                                    if (!started) { ctx.moveTo(sx, sy); started = true; }
                                    else ctx.lineTo(sx, sy);
                                }
                                ctx.stroke();
                            }

                            ctx.strokeStyle = viz.colors.red;
                            ctx.lineWidth = 1.5;
                            ctx.setLineDash([5, 4]);
                            ctx.beginPath();
                            for (var n = 2; n <= maxN; n++) {
                                var bound = 0.4748 * 0.5 / Math.sqrt(n);
                                var sx = leftPad + (n / maxN) * plotW;
                                var sy = topPad + plotH - (bound / yMax) * plotH;
                                if (n === 2) ctx.moveTo(sx, sy);
                                else ctx.lineTo(sx, sy);
                            }
                            ctx.stroke();
                            ctx.setLineDash([]);

                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Sup-norm error vs n for Binomial(n,p)', viz.width / 2, 18);
                            ctx.font = '11px -apple-system,sans-serif';
                            var legendX = leftPad + plotW - 140;
                            for (var pi = 0; pi < pVals.length; pi++) {
                                ctx.fillStyle = colors[pi];
                                ctx.fillText('p = ' + pVals[pi], legendX, topPad + 16 + pi * 16);
                            }
                            ctx.fillStyle = viz.colors.red;
                            ctx.fillText('C/sqrt(n)', legendX, topPad + 16 + pVals.length * 16);
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch10-ex08',
                    type: 'computation',
                    difficulty: 2,
                    question: 'For \\(X_k \\sim \\text{Bernoulli}(1/2) - 1/2\\), compute the Berry-Esseen bound for \\(n = 100\\). What is the maximum CDF error guaranteed?',
                    hint: 'Compute \\(\\sigma^2 = 1/4\\), \\(\\rho = \\mathbb{E}[|X_1|^3] = 1/4\\), and use \\(C \\leq 0.4748\\).',
                    solution: 'We have \\(\\sigma^2 = 1/4\\), \\(\\rho = (1/2)(1/2)^3 + (1/2)(1/2)^3 = 1/4\\). The bound is \\(C\\rho/(\\sigma^3\\sqrt{n}) = 0.4748 \\cdot (1/4)/((1/8)\\sqrt{100}) = 0.4748 \\cdot 2/10 = 0.09496\\).'
                },
                {
                    id: 'ch10-ex09',
                    type: 'computation',
                    difficulty: 2,
                    question: 'How large must \\(n\\) be so that the Berry-Esseen bound for i.i.d. \\(\\text{Exp}(1) - 1\\) variables is at most 0.01?',
                    hint: 'For \\(\\text{Exp}(1) - 1\\): \\(\\sigma^2 = 1\\), \\(\\rho = \\mathbb{E}[|X_1 - 1|^3]\\). Compute \\(\\rho\\) and solve \\(C\\rho/(\\sigma^3\\sqrt{n}) \\leq 0.01\\).',
                    solution: 'For centered \\(\\text{Exp}(1)\\), \\(\\rho = \\mathbb{E}[|Y|^3]\\) where \\(Y = X - 1\\), \\(X \\sim \\text{Exp}(1)\\). One can compute \\(\\mathbb{E}[|X-1|^3] = \\int_0^1 (1-x)^3 e^{-x} dx + \\int_1^{\\infty}(x-1)^3 e^{-x}dx\\). Numerically \\(\\rho \\approx 2.36\\). Then \\(n \\geq (0.4748 \\cdot 2.36/0.01)^2 \\approx 12563\\).'
                },
                {
                    id: 'ch10-ex10',
                    type: 'conceptual',
                    difficulty: 2,
                    question: 'Explain why the Berry-Esseen bound cannot be improved to \\(o(1/\\sqrt{n})\\) in general. What distribution achieves the lower bound?',
                    hint: 'Consider the lattice distribution \\(\\text{Bernoulli}(1/2)\\) and the discontinuities in the CDF.',
                    solution: 'For Bernoulli(1/2), the standardized sum takes values on a lattice with spacing \\(1/\\sqrt{n}\\). The CDF has jumps at these points, while \\(\\Phi\\) is smooth. Near the median, the largest jump is of order \\(\\phi(0)/\\sqrt{n} = 1/(\\sqrt{2\\pi n})\\), giving a CDF gap of order \\(1/\\sqrt{n}\\). This shows the bound is sharp.'
                }
            ]
        },
        // ================================================================
        // Section 4: Multivariate CLT
        // ================================================================
        {
            id: 'ch10-sec04',
            title: 'Multivariate CLT',
            content: `
<h2>Multivariate CLT</h2>

<div class="env-block intuition">
    <div class="env-title">Intuition: From Scalars to Vectors</div>
    <div class="env-body">
        <p>Many statistical applications involve random vectors rather than random scalars. For instance, if we observe pairs \\((X_i, Y_i)\\) and wish to estimate the joint distribution of the sample means, we need a multivariate CLT. The key insight is the <strong>Cramer-Wold device</strong>: convergence in distribution of random vectors is equivalent to convergence of all one-dimensional projections. This reduces the multivariate CLT to the univariate case.</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition 10.12 (Multivariate Normal Distribution)</div>
    <div class="env-body">
        <p>A random vector \\(\\mathbf{X} = (X_1, \\ldots, X_d)^T\\) has a <strong>multivariate normal distribution</strong> \\(N_d(\\boldsymbol{\\mu}, \\boldsymbol{\\Sigma})\\) if for every \\(\\mathbf{a} \\in \\mathbb{R}^d\\), the linear combination \\(\\mathbf{a}^T \\mathbf{X}\\) is univariate normal (or a constant). The mean vector is \\(\\boldsymbol{\\mu} = \\mathbb{E}[\\mathbf{X}]\\) and the covariance matrix is \\(\\boldsymbol{\\Sigma} = \\operatorname{Cov}(\\mathbf{X}) = \\mathbb{E}[(\\mathbf{X} - \\boldsymbol{\\mu})(\\mathbf{X} - \\boldsymbol{\\mu})^T]\\).</p>
        <p>The characteristic function of \\(\\mathbf{X} \\sim N_d(\\boldsymbol{\\mu}, \\boldsymbol{\\Sigma})\\) is</p>
        \\[\\varphi_{\\mathbf{X}}(\\mathbf{t}) = \\mathbb{E}[e^{i\\mathbf{t}^T \\mathbf{X}}] = \\exp\\!\\left(i\\mathbf{t}^T \\boldsymbol{\\mu} - \\tfrac{1}{2}\\mathbf{t}^T \\boldsymbol{\\Sigma}\\, \\mathbf{t}\\right).\\]
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 10.13 (Cramer-Wold Device)</div>
    <div class="env-body">
        <p>A sequence of random vectors \\(\\mathbf{Y}_n \\in \\mathbb{R}^d\\) satisfies \\(\\mathbf{Y}_n \\xrightarrow{d} \\mathbf{Y}\\) if and only if for every \\(\\mathbf{a} \\in \\mathbb{R}^d\\),</p>
        \\[\\mathbf{a}^T \\mathbf{Y}_n \\xrightarrow{d} \\mathbf{a}^T \\mathbf{Y}.\\]
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof Sketch</div>
    <div class="env-body">
        <p>The forward direction is immediate from the continuous mapping theorem (\\(\\mathbf{x} \\mapsto \\mathbf{a}^T\\mathbf{x}\\) is continuous). For the converse, note that the characteristic function of \\(\\mathbf{Y}_n\\) at point \\(\\mathbf{t}\\) equals \\(\\mathbb{E}[e^{i\\mathbf{t}^T\\mathbf{Y}_n}]\\), which is the characteristic function of the scalar \\(\\mathbf{t}^T\\mathbf{Y}_n\\) evaluated at 1. If \\(\\mathbf{t}^T\\mathbf{Y}_n \\xrightarrow{d} \\mathbf{t}^T\\mathbf{Y}\\) for all \\(\\mathbf{t}\\), then \\(\\varphi_{\\mathbf{Y}_n}(\\mathbf{t}) \\to \\varphi_{\\mathbf{Y}}(\\mathbf{t})\\) for all \\(\\mathbf{t}\\). By Levy's continuity theorem for random vectors, \\(\\mathbf{Y}_n \\xrightarrow{d} \\mathbf{Y}\\).</p>
        <div class="qed">&#8718;</div>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 10.14 (Multivariate CLT)</div>
    <div class="env-body">
        <p>Let \\(\\mathbf{X}_1, \\mathbf{X}_2, \\ldots\\) be i.i.d. random vectors in \\(\\mathbb{R}^d\\) with \\(\\mathbb{E}[\\mathbf{X}_1] = \\boldsymbol{\\mu}\\) and \\(\\operatorname{Cov}(\\mathbf{X}_1) = \\boldsymbol{\\Sigma}\\) (a \\(d \\times d\\) positive semidefinite matrix with finite entries). Then</p>
        \\[\\sqrt{n}\\,(\\bar{\\mathbf{X}}_n - \\boldsymbol{\\mu}) \\xrightarrow{d} N_d(\\mathbf{0}, \\boldsymbol{\\Sigma}),\\]
        <p>where \\(\\bar{\\mathbf{X}}_n = \\frac{1}{n}\\sum_{k=1}^n \\mathbf{X}_k\\).</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof (via Cramer-Wold)</div>
    <div class="env-body">
        <p>Fix \\(\\mathbf{a} \\in \\mathbb{R}^d\\). Then \\(\\mathbf{a}^T\\mathbf{X}_k\\) are i.i.d. scalars with mean \\(\\mathbf{a}^T\\boldsymbol{\\mu}\\) and variance \\(\\mathbf{a}^T\\boldsymbol{\\Sigma}\\,\\mathbf{a}\\). By the univariate CLT,</p>
        \\[\\sqrt{n}\\,\\mathbf{a}^T(\\bar{\\mathbf{X}}_n - \\boldsymbol{\\mu}) = \\mathbf{a}^T\\!\\left(\\frac{1}{\\sqrt{n}}\\sum_{k=1}^n (\\mathbf{X}_k - \\boldsymbol{\\mu})\\right) \\xrightarrow{d} N(0, \\mathbf{a}^T\\boldsymbol{\\Sigma}\\,\\mathbf{a}).\\]
        <p>Since \\(\\mathbf{a}^T N_d(\\mathbf{0}, \\boldsymbol{\\Sigma}) \\sim N(0, \\mathbf{a}^T\\boldsymbol{\\Sigma}\\,\\mathbf{a})\\), the Cramer-Wold device gives the result.</p>
        <div class="qed">&#8718;</div>
    </div>
</div>

<div class="viz-placeholder" data-viz="multivariate-clt-viz"></div>

<div class="env-block example">
    <div class="env-title">Example 10.15 (Bivariate CLT)</div>
    <div class="env-body">
        <p>Let \\((X_i, Y_i)\\) be i.i.d. with \\(\\mathbb{E}[X_i] = \\mu_1\\), \\(\\mathbb{E}[Y_i] = \\mu_2\\), \\(\\operatorname{Var}(X_i) = \\sigma_1^2\\), \\(\\operatorname{Var}(Y_i) = \\sigma_2^2\\), and \\(\\operatorname{Cov}(X_i, Y_i) = \\rho \\sigma_1 \\sigma_2\\). Then</p>
        \\[\\sqrt{n}\\begin{pmatrix} \\bar{X}_n - \\mu_1 \\\\ \\bar{Y}_n - \\mu_2 \\end{pmatrix} \\xrightarrow{d} N_2\\!\\left(\\mathbf{0}, \\begin{pmatrix} \\sigma_1^2 & \\rho\\sigma_1\\sigma_2 \\\\ \\rho\\sigma_1\\sigma_2 & \\sigma_2^2 \\end{pmatrix}\\right).\\]
    </div>
</div>
`,
            visualizations: [
                {
                    id: 'multivariate-clt-viz',
                    title: 'Bivariate CLT: Scatter Converging to Bivariate Normal',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 500, originX: 350, originY: 250, scale: 60});
                        var nTerms = 1;
                        var nSamples = 800;

                        function boxMuller() {
                            var u1 = Math.random(), u2 = Math.random();
                            return [Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2),
                                    Math.sqrt(-2 * Math.log(u1)) * Math.sin(2 * Math.PI * u2)];
                        }

                        function samplePair() {
                            var x = Math.random() * 2 - 1;
                            var y = (Math.random() < 0.5 ? -1 : 1) * Math.random();
                            return [x, y];
                        }

                        function draw(n) {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();
                            var ctx = viz.ctx;

                            var points = [];
                            for (var i = 0; i < nSamples; i++) {
                                var sx = 0, sy = 0;
                                for (var j = 0; j < n; j++) {
                                    var p = samplePair();
                                    sx += p[0];
                                    sy += p[1];
                                }
                                points.push([sx / Math.sqrt(n), sy / Math.sqrt(n)]);
                            }

                            var varX = 1 / 3, varY = 1 / 3;
                            var sdX = Math.sqrt(varX), sdY = Math.sqrt(varY);

                            ctx.fillStyle = viz.colors.blue + '44';
                            for (var i = 0; i < points.length; i++) {
                                var px = points[i][0] / sdX;
                                var py = points[i][1] / sdY;
                                var screenPt = viz.toScreen(px, py);
                                ctx.beginPath();
                                ctx.arc(screenPt[0], screenPt[1], 2.5, 0, Math.PI * 2);
                                ctx.fill();
                            }

                            var radii = [1, 2, 3];
                            ctx.strokeStyle = viz.colors.orange + '66';
                            ctx.lineWidth = 1.5;
                            for (var ri = 0; ri < radii.length; ri++) {
                                var r = radii[ri];
                                ctx.beginPath();
                                for (var a = 0; a <= 360; a += 2) {
                                    var angle = a * Math.PI / 180;
                                    var ex = r * Math.cos(angle);
                                    var ey = r * Math.sin(angle);
                                    var sp = viz.toScreen(ex, ey);
                                    if (a === 0) ctx.moveTo(sp[0], sp[1]);
                                    else ctx.lineTo(sp[0], sp[1]);
                                }
                                ctx.closePath();
                                ctx.stroke();
                            }

                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Bivariate CLT: sum of ' + n + ' i.i.d. random pairs (standardized)', viz.width / 2, 18);
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText('Ellipses: 1,2,3-sigma contours of N(0,I)', viz.width / 2, 34);
                        }

                        draw(nTerms);

                        VizEngine.createSlider(controls, 'Number of terms n', 1, 50, 1, 1, function(v) {
                            nTerms = Math.round(v);
                            draw(nTerms);
                        });

                        VizEngine.createButton(controls, 'Resample', function() {
                            draw(nTerms);
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch10-ex11',
                    type: 'proof',
                    difficulty: 3,
                    question: 'Prove the Cramer-Wold device: \\(\\mathbf{Y}_n \\xrightarrow{d} \\mathbf{Y}\\) if and only if \\(\\mathbf{a}^T\\mathbf{Y}_n \\xrightarrow{d} \\mathbf{a}^T\\mathbf{Y}\\) for all \\(\\mathbf{a} \\in \\mathbb{R}^d\\).',
                    hint: 'For the forward direction, use the continuous mapping theorem. For the converse, show pointwise convergence of characteristic functions by choosing \\(\\mathbf{a} = \\mathbf{t}\\) and evaluating at 1.',
                    solution: 'Forward: \\(\\mathbf{x} \\mapsto \\mathbf{a}^T\\mathbf{x}\\) is continuous, so the continuous mapping theorem gives \\(\\mathbf{a}^T\\mathbf{Y}_n \\xrightarrow{d} \\mathbf{a}^T\\mathbf{Y}\\). Converse: For any \\(\\mathbf{t}\\), \\(\\varphi_{\\mathbf{Y}_n}(\\mathbf{t}) = \\mathbb{E}[e^{i\\mathbf{t}^T\\mathbf{Y}_n}]\\), which is the CF of \\(\\mathbf{t}^T\\mathbf{Y}_n\\) at 1. Since \\(\\mathbf{t}^T\\mathbf{Y}_n \\xrightarrow{d} \\mathbf{t}^T\\mathbf{Y}\\), Levy gives \\(\\varphi_{\\mathbf{Y}_n}(\\mathbf{t}) \\to \\varphi_{\\mathbf{Y}}(\\mathbf{t})\\) for all \\(\\mathbf{t}\\). By the multivariate Levy continuity theorem, \\(\\mathbf{Y}_n \\xrightarrow{d} \\mathbf{Y}\\).'
                },
                {
                    id: 'ch10-ex12',
                    type: 'computation',
                    difficulty: 2,
                    question: 'Let \\((X_i, Y_i)\\) be i.i.d. with \\(X_i \\sim \\text{Exp}(1)\\) and \\(Y_i = X_i + Z_i\\) where \\(Z_i \\sim N(0,1)\\) is independent of \\(X_i\\). Find the covariance matrix \\(\\boldsymbol{\\Sigma}\\) that appears in the multivariate CLT for \\(\\sqrt{n}(\\bar{\\mathbf{X}}_n - \\boldsymbol{\\mu})\\).',
                    hint: 'Compute \\(\\operatorname{Var}(X_i) = 1\\), \\(\\operatorname{Var}(Y_i) = \\operatorname{Var}(X_i) + \\operatorname{Var}(Z_i) = 2\\), and \\(\\operatorname{Cov}(X_i, Y_i) = \\operatorname{Var}(X_i) = 1\\).',
                    solution: 'We have \\(\\mu_1 = 1\\), \\(\\mu_2 = 1\\), \\(\\operatorname{Var}(X_i) = 1\\), \\(\\operatorname{Var}(Y_i) = 1 + 1 = 2\\), and \\(\\operatorname{Cov}(X_i, Y_i) = \\operatorname{Cov}(X_i, X_i + Z_i) = \\operatorname{Var}(X_i) = 1\\). So \\(\\boldsymbol{\\Sigma} = \\begin{pmatrix} 1 & 1 \\\\ 1 & 2 \\end{pmatrix}\\).'
                },
                {
                    id: 'ch10-ex13',
                    type: 'conceptual',
                    difficulty: 2,
                    question: 'Why is the Cramer-Wold device particularly useful for proving multivariate limit theorems? What alternative approaches exist?',
                    hint: 'Think about what it means to check convergence in distribution for random vectors directly.',
                    solution: 'Direct verification of multivariate convergence in distribution requires checking convergence of joint CDFs at all continuity points, which is cumbersome in high dimensions. Cramer-Wold reduces this to checking convergence of one-dimensional projections, for which we have powerful univariate tools (Levy continuity theorem, CLT). Alternatively, one can verify pointwise convergence of multivariate characteristic functions directly, but Cramer-Wold often simplifies the algebra.'
                }
            ]
        },
        // ================================================================
        // Section 5: Applications and Extensions
        // ================================================================
        {
            id: 'ch10-sec05',
            title: 'Applications and Extensions',
            content: `
<h2>Applications and Extensions</h2>

<div class="env-block intuition">
    <div class="env-title">Intuition: Beyond Sample Means</div>
    <div class="env-body">
        <p>The CLT tells us that standardized sums are asymptotically normal. But in practice, we often want the distribution of a <em>function</em> of the sample mean (e.g., the sample variance, a ratio of means, or a transformed parameter). The <strong>delta method</strong> extends the CLT to smooth functions of asymptotically normal statistics. It is one of the most widely used tools in applied statistics.</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 10.16 (Delta Method, Univariate)</div>
    <div class="env-body">
        <p>Suppose \\(\\sqrt{n}(T_n - \\theta) \\xrightarrow{d} N(0, \\sigma^2)\\) and \\(g: \\mathbb{R} \\to \\mathbb{R}\\) is differentiable at \\(\\theta\\) with \\(g'(\\theta) \\neq 0\\). Then</p>
        \\[\\sqrt{n}\\bigl(g(T_n) - g(\\theta)\\bigr) \\xrightarrow{d} N\\bigl(0,\\, [g'(\\theta)]^2 \\sigma^2\\bigr).\\]
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>By Taylor expansion, \\(g(T_n) - g(\\theta) = g'(\\theta)(T_n - \\theta) + o(|T_n - \\theta|)\\). Since \\(T_n \\xrightarrow{P} \\theta\\) (implied by the distributional convergence), the remainder is \\(o_P(1/\\sqrt{n})\\). Thus</p>
        \\[\\sqrt{n}(g(T_n) - g(\\theta)) = g'(\\theta) \\cdot \\sqrt{n}(T_n - \\theta) + o_P(1) \\xrightarrow{d} g'(\\theta) \\cdot N(0, \\sigma^2) = N(0, [g'(\\theta)]^2 \\sigma^2).\\]
        <div class="qed">&#8718;</div>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 10.17 (Variance-Stabilizing Transformation)</div>
    <div class="env-body">
        <p>Let \\(X_1, \\ldots, X_n \\sim \\text{Poisson}(\\lambda)\\). The CLT gives \\(\\sqrt{n}(\\bar{X}_n - \\lambda) \\xrightarrow{d} N(0, \\lambda)\\). The asymptotic variance \\(\\lambda\\) depends on the unknown parameter. Applying the delta method with \\(g(x) = \\sqrt{x}\\) (so \\(g'(\\lambda) = 1/(2\\sqrt{\\lambda})\\)):</p>
        \\[\\sqrt{n}(\\sqrt{\\bar{X}_n} - \\sqrt{\\lambda}) \\xrightarrow{d} N\\!\\left(0, \\frac{1}{4}\\right).\\]
        <p>The variance \\(1/4\\) no longer depends on \\(\\lambda\\). This is the <strong>variance-stabilizing transformation</strong> for the Poisson. For constructing confidence intervals, we get the simple formula \\(\\sqrt{\\bar{X}_n} \\pm z_{\\alpha/2}/(2\\sqrt{n})\\).</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 10.18 (Multivariate Delta Method)</div>
    <div class="env-body">
        <p>Suppose \\(\\sqrt{n}(\\mathbf{T}_n - \\boldsymbol{\\theta}) \\xrightarrow{d} N_d(\\mathbf{0}, \\boldsymbol{\\Sigma})\\) and \\(g: \\mathbb{R}^d \\to \\mathbb{R}^m\\) is differentiable at \\(\\boldsymbol{\\theta}\\) with Jacobian matrix \\(\\mathbf{J} = Dg(\\boldsymbol{\\theta})\\) (the \\(m \\times d\\) matrix of partial derivatives). Then</p>
        \\[\\sqrt{n}\\bigl(g(\\mathbf{T}_n) - g(\\boldsymbol{\\theta})\\bigr) \\xrightarrow{d} N_m(\\mathbf{0}, \\mathbf{J}\\boldsymbol{\\Sigma}\\mathbf{J}^T).\\]
    </div>
</div>

<div class="viz-placeholder" data-viz="delta-method-viz"></div>

<div class="env-block example">
    <div class="env-title">Example 10.19 (Ratio of Means)</div>
    <div class="env-body">
        <p>Let \\((X_i, Y_i)\\) be i.i.d. with \\(\\mu_X = \\mathbb{E}[X_i] \\neq 0\\), and consider \\(R_n = \\bar{Y}_n / \\bar{X}_n\\) as an estimator of \\(\\theta = \\mu_Y / \\mu_X\\). Set \\(g(x, y) = y/x\\). Then \\(\\nabla g(\\mu_X, \\mu_Y) = (-\\mu_Y/\\mu_X^2,\\, 1/\\mu_X)\\). The multivariate delta method gives</p>
        \\[\\sqrt{n}(R_n - \\theta) \\xrightarrow{d} N\\!\\left(0,\\, \\frac{\\sigma_Y^2}{\\mu_X^2} - \\frac{2\\rho\\sigma_X\\sigma_Y\\mu_Y}{\\mu_X^3} + \\frac{\\sigma_X^2 \\mu_Y^2}{\\mu_X^4}\\right).\\]
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition 10.20 (Variance-Stabilizing Transformation)</div>
    <div class="env-body">
        <p>If \\(\\sqrt{n}(T_n - \\theta) \\xrightarrow{d} N(0, v(\\theta))\\) where the variance \\(v(\\theta)\\) depends on \\(\\theta\\), a function \\(g\\) is called <strong>variance-stabilizing</strong> if</p>
        \\[[g'(\\theta)]^2 v(\\theta) = c\\]
        <p>for a constant \\(c\\) independent of \\(\\theta\\). This is achieved by choosing \\(g(\\theta) = \\int \\frac{1}{\\sqrt{v(\\theta)}}\\, d\\theta\\).</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 10.21 (Common Variance-Stabilizing Transformations)</div>
    <div class="env-body">
        <table style="width:100%; border-collapse: collapse; margin: 10px 0;">
            <tr style="border-bottom: 1px solid #555;">
                <th style="text-align:left; padding:4px;">Distribution</th>
                <th style="text-align:left; padding:4px;">\\(v(\\theta)\\)</th>
                <th style="text-align:left; padding:4px;">\\(g(\\theta)\\)</th>
                <th style="text-align:left; padding:4px;">Name</th>
            </tr>
            <tr>
                <td style="padding:4px;">Poisson(\\(\\lambda\\))</td>
                <td style="padding:4px;">\\(\\lambda\\)</td>
                <td style="padding:4px;">\\(\\sqrt{\\theta}\\)</td>
                <td style="padding:4px;">Square root</td>
            </tr>
            <tr>
                <td style="padding:4px;">Binomial(\\(n,p\\))</td>
                <td style="padding:4px;">\\(p(1-p)\\)</td>
                <td style="padding:4px;">\\(\\arcsin(\\sqrt{\\theta})\\)</td>
                <td style="padding:4px;">Arcsine</td>
            </tr>
            <tr>
                <td style="padding:4px;">Exponential(\\(\\lambda\\))</td>
                <td style="padding:4px;">\\(\\lambda^{-2}\\)</td>
                <td style="padding:4px;">\\(\\log(\\theta)\\)</td>
                <td style="padding:4px;">Logarithm</td>
            </tr>
        </table>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Remark: Second-Order Delta Method</div>
    <div class="env-body">
        <p>When \\(g'(\\theta) = 0\\), the first-order delta method yields a degenerate limit. In this case, a second-order expansion gives</p>
        \\[n\\bigl(g(T_n) - g(\\theta)\\bigr) \\xrightarrow{d} \\frac{g''(\\theta)}{2} \\sigma^2 \\chi_1^2.\\]
        <p>The limiting distribution is no longer normal, but a scaled chi-squared with one degree of freedom.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="var-stabilize-viz"></div>
`,
            visualizations: [
                {
                    id: 'delta-method-viz',
                    title: 'Delta Method Illustration',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, originX: 200, originY: 320, scale: 80});
                        var theta = 2.0;
                        var nVal = 20;

                        function draw(th, n) {
                            viz.clear();
                            viz.drawGrid(0.5);
                            viz.drawAxes();
                            var ctx = viz.ctx;

                            var g = function(x) { return Math.log(x); };
                            var gPrime = function(x) { return 1 / x; };

                            viz.drawFunction(g, 0.2, 5, viz.colors.blue, 2.5);

                            var tangentSlope = gPrime(th);
                            var gTh = g(th);
                            viz.drawFunction(function(x) {
                                return gTh + tangentSlope * (x - th);
                            }, th - 1.5, th + 1.5, viz.colors.orange, 2, 100);

                            viz.drawPoint(th, gTh, viz.colors.white, null, 6);

                            var sigma = 1;
                            var sd = sigma / Math.sqrt(n);
                            var nPts = 300;
                            for (var i = 0; i < nPts; i++) {
                                var u1 = Math.random(), u2 = Math.random();
                                var z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
                                var xSample = th + z * sd;
                                if (xSample > 0.05) {
                                    var ySample = g(xSample);
                                    ctx.fillStyle = viz.colors.teal + '55';
                                    var sp = viz.toScreen(xSample, ySample);
                                    ctx.beginPath();
                                    ctx.arc(sp[0], sp[1], 2, 0, Math.PI * 2);
                                    ctx.fill();
                                }
                            }

                            viz.drawText('g(x) = ln(x)', 3.5, g(3.5) + 0.3, viz.colors.blue, 12);
                            viz.drawText('tangent at theta', th + 0.8, gTh + tangentSlope * 0.8 + 0.2, viz.colors.orange, 11);

                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Delta method: g(Tn) approximated by linearization at theta = ' + th.toFixed(1), viz.width / 2, 18);
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.fillText('Asymptotic variance of g(Tn): [g\'(theta)]^2 / n = ' + (gPrime(th) * gPrime(th) / n).toFixed(4), viz.width / 2, 34);
                        }

                        draw(theta, nVal);

                        VizEngine.createSlider(controls, 'theta', 0.5, 4, 2, 0.1, function(v) {
                            theta = v;
                            draw(theta, nVal);
                        });

                        VizEngine.createSlider(controls, 'n', 5, 200, 20, 5, function(v) {
                            nVal = Math.round(v);
                            draw(theta, nVal);
                        });

                        return viz;
                    }
                },
                {
                    id: 'var-stabilize-viz',
                    title: 'Variance-Stabilizing Transformation for Poisson',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, originX: 60, originY: 350, scale: 1});
                        var nVal = 30;
                        var nSamples = 3000;

                        function draw(n) {
                            viz.clear();
                            var ctx = viz.ctx;
                            var halfW = (viz.width - 80) / 2;
                            var leftPad = 50, topPad = 40, botPad = 50;
                            var plotH = viz.height - topPad - botPad;

                            var lambdas = [1, 4, 9];
                            var colors = [viz.colors.blue, viz.colors.teal, viz.colors.orange];

                            for (var panel = 0; panel < 2; panel++) {
                                var ox = panel * (halfW + 30) + leftPad;

                                ctx.strokeStyle = viz.colors.axis;
                                ctx.lineWidth = 1;
                                ctx.beginPath();
                                ctx.moveTo(ox, topPad);
                                ctx.lineTo(ox, topPad + plotH);
                                ctx.lineTo(ox + halfW - 10, topPad + plotH);
                                ctx.stroke();

                                ctx.fillStyle = viz.colors.white;
                                ctx.font = 'bold 12px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                if (panel === 0) {
                                    ctx.fillText('sqrt(n)(Xbar - lambda)', ox + halfW / 2, topPad - 10);
                                } else {
                                    ctx.fillText('sqrt(n)(sqrt(Xbar) - sqrt(lambda))', ox + halfW / 2, topPad - 10);
                                }

                                for (var li = 0; li < lambdas.length; li++) {
                                    var lam = lambdas[li];
                                    var samples = [];
                                    for (var i = 0; i < nSamples; i++) {
                                        var sum = 0;
                                        for (var j = 0; j < n; j++) {
                                            var L = Math.exp(-lam);
                                            var k = 0;
                                            var pVal = 1;
                                            while (pVal > L) { k++; pVal *= Math.random(); }
                                            sum += (k - 1);
                                        }
                                        var xbar = sum / n;
                                        if (panel === 0) {
                                            samples.push(Math.sqrt(n) * (xbar - lam));
                                        } else {
                                            samples.push(Math.sqrt(n) * (Math.sqrt(Math.max(0, xbar)) - Math.sqrt(lam)));
                                        }
                                    }

                                    var nBins = 30;
                                    var range = panel === 0 ? 8 * Math.sqrt(lam) : 3;
                                    var binMin = -range, binMax = range;
                                    var binWidth = (binMax - binMin) / nBins;
                                    var bins = new Array(nBins).fill(0);
                                    for (var i = 0; i < samples.length; i++) {
                                        var idx = Math.floor((samples[i] - binMin) / binWidth);
                                        if (idx >= 0 && idx < nBins) bins[idx]++;
                                    }
                                    var maxBin = 1;
                                    for (var b = 0; b < nBins; b++) if (bins[b] > maxBin) maxBin = bins[b];
                                    var density = [];
                                    for (var b = 0; b < nBins; b++) {
                                        density.push(bins[b] / (nSamples * binWidth));
                                    }
                                    var maxD = 0;
                                    for (var b = 0; b < nBins; b++) if (density[b] > maxD) maxD = density[b];

                                    var yScale = plotH / (maxD > 0 ? maxD : 1) / 1.3;
                                    if (panel === 0) {
                                        yScale = plotH / (1 / Math.sqrt(2 * Math.PI * lam)) / 1.3;
                                    } else {
                                        yScale = plotH / (1 / Math.sqrt(2 * Math.PI * 0.25)) / 1.3;
                                    }

                                    ctx.fillStyle = colors[li] + '55';
                                    for (var b = 0; b < nBins; b++) {
                                        var bx = ox + (b / nBins) * (halfW - 10);
                                        var bh = density[b] * yScale;
                                        ctx.fillRect(bx, topPad + plotH - bh, (halfW - 10) / nBins - 1, bh);
                                    }

                                    var asymVar = panel === 0 ? lam : 0.25;
                                    ctx.strokeStyle = colors[li];
                                    ctx.lineWidth = 1.5;
                                    ctx.beginPath();
                                    for (var px = 0; px < halfW - 10; px++) {
                                        var xv = binMin + (px / (halfW - 10)) * (binMax - binMin);
                                        var yv = Math.exp(-xv * xv / (2 * asymVar)) / Math.sqrt(2 * Math.PI * asymVar);
                                        var sy = topPad + plotH - yv * yScale;
                                        if (px === 0) ctx.moveTo(ox + px, sy);
                                        else ctx.lineTo(ox + px, sy);
                                    }
                                    ctx.stroke();
                                }
                            }

                            ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            for (var li = 0; li < lambdas.length; li++) {
                                ctx.fillStyle = colors[li];
                                ctx.fillText('lambda=' + lambdas[li], viz.width - 90, topPad + 10 + li * 14);
                            }
                        }

                        draw(nVal);

                        VizEngine.createSlider(controls, 'n (sample size)', 5, 100, 30, 5, function(v) {
                            nVal = Math.round(v);
                            draw(nVal);
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch10-ex14',
                    type: 'computation',
                    difficulty: 2,
                    question: 'Let \\(X_1, \\ldots, X_n \\sim \\text{Bernoulli}(p)\\). Use the delta method with \\(g(p) = \\log(p/(1-p))\\) (the logit) to find the asymptotic distribution of \\(g(\\bar{X}_n)\\).',
                    hint: 'Compute \\(g\'(p) = 1/(p(1-p))\\) and apply the delta method with \\(\\sigma^2 = p(1-p)\\).',
                    solution: 'The CLT gives \\(\\sqrt{n}(\\bar{X}_n - p) \\xrightarrow{d} N(0, p(1-p))\\). With \\(g\'(p) = 1/(p(1-p))\\), the delta method gives \\(\\sqrt{n}(g(\\bar{X}_n) - g(p)) \\xrightarrow{d} N(0, [g\'(p)]^2 p(1-p)) = N(0, 1/(p(1-p)))\\).'
                },
                {
                    id: 'ch10-ex15',
                    type: 'proof',
                    difficulty: 3,
                    question: 'Derive the variance-stabilizing transformation for the Binomial. That is, find \\(g\\) such that \\([g\'(p)]^2 p(1-p) = c\\) (constant in \\(p\\)).',
                    hint: 'Solve \\(g\'(p) = 1/\\sqrt{p(1-p)}\\) and integrate.',
                    solution: 'We need \\(g\'(p) = c_0 / \\sqrt{p(1-p)}\\). Integrating: \\(g(p) = c_0 \\int (p(1-p))^{-1/2} dp = c_0 \\cdot 2\\arcsin(\\sqrt{p}) + C\\). With \\(c_0 = 1/2\\), we get \\(g(p) = \\arcsin(\\sqrt{p})\\), and the stabilized variance is \\([g\'(p)]^2 p(1-p) = 1/4\\).'
                },
                {
                    id: 'ch10-ex16',
                    type: 'computation',
                    difficulty: 2,
                    question: 'Let \\(X_1, \\ldots, X_n\\) be i.i.d. with mean \\(\\mu > 0\\) and variance \\(\\sigma^2\\). Use the delta method to find the asymptotic distribution of \\(1/\\bar{X}_n\\).',
                    hint: 'Apply the delta method with \\(g(x) = 1/x\\), so \\(g\'(\\mu) = -1/\\mu^2\\).',
                    solution: 'By the delta method, \\(\\sqrt{n}(1/\\bar{X}_n - 1/\\mu) \\xrightarrow{d} N(0, \\sigma^2/\\mu^4)\\). The asymptotic variance of \\(1/\\bar{X}_n\\) is \\(\\sigma^2/(n\\mu^4)\\).'
                },
                {
                    id: 'ch10-ex17',
                    type: 'proof',
                    difficulty: 3,
                    question: 'Prove the second-order delta method: if \\(\\sqrt{n}(T_n - \\theta) \\xrightarrow{d} N(0, \\sigma^2)\\) and \\(g\'(\\theta) = 0\\) with \\(g\'\'(\\theta) \\neq 0\\), show that \\(n(g(T_n) - g(\\theta)) \\xrightarrow{d} \\frac{g\'\'(\\theta)\\sigma^2}{2}\\chi_1^2\\).',
                    hint: 'Use the Taylor expansion \\(g(T_n) - g(\\theta) \\approx g\'\'(\\theta)(T_n - \\theta)^2/2\\) and the continuous mapping theorem.',
                    solution: 'Write \\(g(T_n) - g(\\theta) = \\frac{g\'\'(\\theta)}{2}(T_n - \\theta)^2 + o((T_n - \\theta)^2)\\). Then \\(n(g(T_n) - g(\\theta)) = \\frac{g\'\'(\\theta)}{2}[\\sqrt{n}(T_n - \\theta)]^2 + o_P(1)\\). Since \\(\\sqrt{n}(T_n - \\theta) \\xrightarrow{d} N(0,\\sigma^2)\\), by the continuous mapping theorem \\([\\sqrt{n}(T_n - \\theta)]^2 \\xrightarrow{d} \\sigma^2 \\chi_1^2\\). Hence \\(n(g(T_n) - g(\\theta)) \\xrightarrow{d} \\frac{g\'\'(\\theta)\\sigma^2}{2}\\chi_1^2\\).'
                }
            ]
        }
    ]
});
