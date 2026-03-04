window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch19',
    number: 19,
    title: 'Concentration Inequalities',
    subtitle: "Hoeffding, Azuma-Hoeffding, McDiarmid, sub-Gaussian variables, and Talagrand's inequality",
    sections: [
        // ============================================================
        // SECTION 1: The Chernoff Bound Method
        // ============================================================
        {
            id: 'ch19-sec01',
            title: 'The Chernoff Bound Method',
            content: `
<div class="env-block intuition">
    <div class="env-title">Why Concentration?</div>
    <div class="env-body">
        <p>The law of large numbers tells us that sample averages converge to the mean, and the central limit theorem describes the fluctuations at scale \\(1/\\sqrt{n}\\). But in many applications (randomized algorithms, statistical learning, combinatorics) we need <em>explicit, non-asymptotic</em> bounds on how tightly a random variable concentrates around its expectation. Concentration inequalities provide exactly this: quantitative tail bounds valid for every finite \\(n\\).</p>
    </div>
</div>

<p class="section-roadmap"><strong>Section goal:</strong> Develop the Chernoff bound method, which uses exponential moments and Markov's inequality to produce sharp tail bounds. This technique underlies most concentration inequalities in this chapter.</p>

<h2>From Markov to Chernoff</h2>

<p>Recall the classical tail bounds. For a non-negative random variable \\(X\\) with finite mean:</p>
<ul>
    <li><strong>Markov:</strong> \\(\\mathbb{P}(X \\geq t) \\leq \\mathbb{E}[X]/t\\), giving \\(O(1/t)\\) decay.</li>
    <li><strong>Chebyshev:</strong> \\(\\mathbb{P}(|X - \\mu| \\geq t) \\leq \\operatorname{Var}(X)/t^2\\), giving \\(O(1/t^2)\\) decay.</li>
</ul>
<p>These polynomial bounds are often too weak. The <strong>Chernoff method</strong> achieves <em>exponential</em> decay by applying Markov's inequality to the moment generating function.</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 19.1 (Chernoff Bound)</div>
    <div class="env-body">
        <p>Let \\(X\\) be a real-valued random variable whose moment generating function \\(M(\\theta) = \\mathbb{E}[e^{\\theta X}]\\) is finite in a neighborhood of 0. Then for any \\(t \\in \\mathbb{R}\\):</p>
        \\[\\mathbb{P}(X \\geq t) \\leq \\inf_{\\theta > 0} e^{-\\theta t} M(\\theta), \\qquad \\mathbb{P}(X \\leq t) \\leq \\inf_{\\theta < 0} e^{-\\theta t} M(\\theta).\\]
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>For any \\(\\theta > 0\\), the function \\(x \\mapsto e^{\\theta x}\\) is increasing, so \\(\\{X \\geq t\\} = \\{e^{\\theta X} \\geq e^{\\theta t}\\}\\). Applying Markov's inequality to the non-negative random variable \\(e^{\\theta X}\\):</p>
        \\[\\mathbb{P}(X \\geq t) = \\mathbb{P}(e^{\\theta X} \\geq e^{\\theta t}) \\leq \\frac{\\mathbb{E}[e^{\\theta X}]}{e^{\\theta t}} = e^{-\\theta t} M(\\theta).\\]
        <p>Since this holds for all \\(\\theta > 0\\), we take the infimum. The left-tail bound is analogous with \\(\\theta < 0\\). \\(\\square\\)</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-chernoff-optimization"></div>

<h2>Chernoff Bounds for Bernoulli Sums</h2>

<p>Let \\(X_1, \\ldots, X_n\\) be independent Bernoulli random variables with \\(\\mathbb{P}(X_i = 1) = p_i\\). Set \\(S_n = \\sum_{i=1}^n X_i\\) and \\(\\mu = \\mathbb{E}[S_n] = \\sum_{i=1}^n p_i\\).</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 19.2 (Chernoff Bound for Bernoulli Sums)</div>
    <div class="env-body">
        <p>For \\(\\delta > 0\\):</p>
        \\[\\mathbb{P}(S_n \\geq (1+\\delta)\\mu) \\leq \\left(\\frac{e^\\delta}{(1+\\delta)^{(1+\\delta)}}\\right)^\\mu.\\]
        <p>In particular, for \\(0 < \\delta \\leq 1\\):</p>
        \\[\\mathbb{P}(S_n \\geq (1+\\delta)\\mu) \\leq e^{-\\mu\\delta^2/3}, \\qquad \\mathbb{P}(S_n \\leq (1-\\delta)\\mu) \\leq e^{-\\mu\\delta^2/2}.\\]
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof Sketch</div>
    <div class="env-body">
        <p>By independence, \\(M_{S_n}(\\theta) = \\prod_{i=1}^n \\mathbb{E}[e^{\\theta X_i}] = \\prod_{i=1}^n (1 - p_i + p_i e^\\theta)\\). Using \\(1 + x \\leq e^x\\), we get \\(M_{S_n}(\\theta) \\leq \\exp(\\mu(e^\\theta - 1))\\). Setting \\(t = (1+\\delta)\\mu\\) and optimizing \\(\\theta = \\log(1+\\delta)\\) yields the result. The simplified bounds follow from the inequality \\((1+\\delta)\\log(1+\\delta) - \\delta \\geq \\delta^2/3\\) for \\(0 < \\delta \\leq 1\\). \\(\\square\\)</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-bound-comparison"></div>

<div class="env-block example">
    <div class="env-title">Example 19.3 (Coin Flipping)</div>
    <div class="env-body">
        <p>Toss a fair coin \\(n = 100\\) times. What is the probability of getting at least 60 heads? Here \\(\\mu = 50\\), \\(\\delta = 0.2\\). The Chernoff bound gives:</p>
        \\[\\mathbb{P}(S_{100} \\geq 60) \\leq e^{-50 \\cdot 0.04 / 3} = e^{-2/3} \\approx 0.513.\\]
        <p>The exact probability is about 0.0284. While the simplified Chernoff bound is not tight here, the unsimplified form \\((e^{0.2}/(1.2)^{1.2})^{50} \\approx 0.0527\\) is much closer.</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Remark (Optimality of Chernoff Bounds)</div>
    <div class="env-body">
        <p>The Chernoff bound is <em>exponentially tight</em>: the rate \\(\\sup_{\\theta > 0}[\\theta t - \\log M(\\theta)]\\) equals the rate function from large deviation theory. The Chernoff method cannot be improved in the exponential rate, though the prefactor can be sharpened (e.g., via saddle-point approximation).</p>
    </div>
</div>
`,
            visualizations: [
                {
                    id: 'viz-chernoff-optimization',
                    title: 'Chernoff Bound Optimization',
                    description: 'For a given threshold t, the Chernoff bound minimizes exp(-theta*t) * M(theta) over theta > 0. Adjust t to see how the optimal theta changes.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, scale: 40, originX: 80, originY: 350});
                        var ctx = viz.ctx;
                        var tVal = 1.5;

                        VizEngine.createSlider(controls, 't (threshold)', 0.5, 3.0, tVal, 0.1, function(v) {
                            tVal = v;
                            draw();
                        });

                        function logMgf(theta) {
                            return theta * theta / 2;
                        }

                        function chernoffExponent(theta, t) {
                            return theta * t - logMgf(theta);
                        }

                        function draw() {
                            viz.clear();
                            var maxTheta = 4;
                            var maxY = 5;
                            var scaleX = (viz.width - 120) / maxTheta;
                            var scaleY = (viz.height - 80) / maxY;
                            var ox = 80;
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
                            for (var tick = 0; tick <= maxTheta; tick++) {
                                var tx = ox + tick * scaleX;
                                ctx.fillText(tick.toString(), tx, oy + 5);
                            }

                            ctx.textAlign = 'right';
                            ctx.textBaseline = 'middle';
                            for (var yt = 0; yt <= maxY; yt++) {
                                var ty = oy - yt * scaleY;
                                ctx.fillText(yt.toString(), ox - 6, ty);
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
                            for (var i = 0; i <= 200; i++) {
                                var th = maxTheta * i / 200;
                                var val = logMgf(th);
                                var px = ox + th * scaleX;
                                var py = oy - val * scaleY;
                                if (py < 20) break;
                                if (i === 0) ctx.moveTo(px, py);
                                else ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var i = 0; i <= 200; i++) {
                                var th = maxTheta * i / 200;
                                var val = th * tVal;
                                var px = ox + th * scaleX;
                                var py = oy - val * scaleY;
                                if (py < 20) break;
                                if (i === 0) ctx.moveTo(px, py);
                                else ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            ctx.strokeStyle = viz.colors.teal;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var i = 0; i <= 200; i++) {
                                var th = 0.01 + maxTheta * i / 200;
                                var val = chernoffExponent(th, tVal);
                                if (val < -1) val = -1;
                                var px = ox + th * scaleX;
                                var py = oy - val * scaleY;
                                if (py < 20 || py > oy + 20) continue;
                                if (i === 0) ctx.moveTo(px, py);
                                else ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            var optTheta = tVal;
                            var optVal = chernoffExponent(optTheta, tVal);
                            if (optTheta <= maxTheta && optVal >= 0 && optVal <= maxY) {
                                var optPx = ox + optTheta * scaleX;
                                var optPy = oy - optVal * scaleY;
                                ctx.fillStyle = viz.colors.red;
                                ctx.beginPath();
                                ctx.arc(optPx, optPy, 6, 0, Math.PI * 2);
                                ctx.fill();
                                viz.screenText('optimal theta* = ' + optTheta.toFixed(2), optPx + 10, optPy - 15, viz.colors.red, 11);
                            }

                            viz.screenText('Chernoff bound for N(0,1): optimize theta*t - theta^2/2', viz.width / 2, 14, viz.colors.white, 13);
                            viz.screenText('t = ' + tVal.toFixed(1) + ', I(t) = t^2/2 = ' + (tVal * tVal / 2).toFixed(3), viz.width / 2, 36, viz.colors.text, 12);
                            viz.screenText('Lambda(theta) (blue), theta*t (orange), theta*t - Lambda (teal)', viz.width / 2, oy + 25, viz.colors.text, 10);
                        }

                        draw();
                        return viz;
                    }
                },
                {
                    id: 'viz-bound-comparison',
                    title: 'Concentration Bound Comparison',
                    description: 'Compare Markov, Chebyshev, and Chernoff bounds for the tail probability P(S_n >= t) where S_n is a sum of independent Bernoulli(0.5) variables.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, scale: 1, originX: 70, originY: 350});
                        var ctx = viz.ctx;
                        var nVal = 50;

                        VizEngine.createSlider(controls, 'n', 10, 200, nVal, 10, function(v) {
                            nVal = v;
                            draw();
                        });

                        function draw() {
                            viz.clear();
                            var mu = nVal * 0.5;
                            var sigma2 = nVal * 0.25;
                            var ox = 70;
                            var oy = viz.height - 50;
                            var maxT = nVal;
                            var scaleX = (viz.width - 100) / maxT;
                            var logMin = -10;
                            var logMax = 1;
                            var scaleY = (oy - 30) / (logMax - logMin);

                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.moveTo(ox, 20);
                            ctx.lineTo(ox, oy);
                            ctx.lineTo(viz.width - 10, oy);
                            ctx.stroke();

                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var tick = 0; tick <= maxT; tick += Math.max(1, Math.round(maxT / 10))) {
                                ctx.fillText(tick.toString(), ox + tick * scaleX, oy + 4);
                            }

                            ctx.textAlign = 'right';
                            ctx.textBaseline = 'middle';
                            for (var lv = logMin; lv <= logMax; lv++) {
                                var ty = oy - (lv - logMin) * scaleY;
                                ctx.fillStyle = viz.colors.text;
                                ctx.fillText('1e' + lv, ox - 4, ty);
                                ctx.strokeStyle = viz.colors.grid;
                                ctx.lineWidth = 0.3;
                                ctx.beginPath();
                                ctx.moveTo(ox, ty);
                                ctx.lineTo(viz.width - 10, ty);
                                ctx.stroke();
                            }

                            function plotBound(fn, color) {
                                ctx.strokeStyle = color;
                                ctx.lineWidth = 2;
                                ctx.beginPath();
                                var started = false;
                                for (var i = 0; i <= 200; i++) {
                                    var t = mu + 0.5 + (maxT - mu - 0.5) * i / 200;
                                    var val = fn(t);
                                    if (val <= 0) val = 1e-12;
                                    if (val > 10) val = 10;
                                    var logVal = Math.log10(Math.min(1, val));
                                    if (logVal < logMin) logVal = logMin;
                                    var px = ox + t * scaleX;
                                    var py = oy - (logVal - logMin) * scaleY;
                                    if (!started) { ctx.moveTo(px, py); started = true; }
                                    else ctx.lineTo(px, py);
                                }
                                ctx.stroke();
                            }

                            plotBound(function(t) { return mu / t; }, viz.colors.red);
                            plotBound(function(t) { return sigma2 / ((t - mu) * (t - mu)); }, viz.colors.orange);
                            plotBound(function(t) {
                                var delta = t / mu - 1;
                                if (delta <= 0) return 1;
                                return Math.exp(-mu * delta * delta / 3);
                            }, viz.colors.teal);

                            viz.screenText('Tail Bounds: P(S_n >= t), n = ' + nVal, viz.width / 2, 10, viz.colors.white, 13);
                            viz.screenText('log10 scale', 30, oy / 2, viz.colors.text, 10);

                            var legendX = viz.width - 160;
                            ctx.fillStyle = viz.colors.red;
                            ctx.fillRect(legendX, 55, 15, 3);
                            viz.screenText('Markov', legendX + 55, 58, viz.colors.red, 11);
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillRect(legendX, 72, 15, 3);
                            viz.screenText('Chebyshev', legendX + 55, 75, viz.colors.orange, 11);
                            ctx.fillStyle = viz.colors.teal;
                            ctx.fillRect(legendX, 89, 15, 3);
                            viz.screenText('Chernoff', legendX + 55, 92, viz.colors.teal, 11);
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch19-ex01',
                    type: 'computation',
                    title: 'Chernoff Bound for Poisson',
                    question: 'Let \\(X \\sim \\text{Poisson}(\\lambda)\\). Derive the Chernoff bound for \\(\\mathbb{P}(X \\geq t)\\) for \\(t > \\lambda\\). Find the optimal \\(\\theta^*\\) and express the bound in closed form.',
                    hint: 'The MGF of Poisson(lambda) is \\(M(\\theta) = e^{\\lambda(e^\\theta - 1)}\\). Optimize \\(e^{-\\theta t + \\lambda(e^\\theta - 1)}\\) over \\(\\theta > 0\\).',
                    solution: 'We have \\(\\mathbb{P}(X \\geq t) \\leq \\inf_{\\theta > 0} e^{-\\theta t} e^{\\lambda(e^\\theta - 1)}\\). Taking the derivative of the exponent \\(-\\theta t + \\lambda(e^\\theta - 1)\\) and setting it to zero: \\(-t + \\lambda e^\\theta = 0\\), so \\(\\theta^* = \\log(t/\\lambda)\\). Substituting: \\(\\mathbb{P}(X \\geq t) \\leq e^{-t \\log(t/\\lambda) + \\lambda(t/\\lambda - 1)} = e^{-t \\log(t/\\lambda) + t - \\lambda} = (e\\lambda/t)^t \\cdot e^{-\\lambda}\\).'
                },
                {
                    id: 'ch19-ex02',
                    type: 'proof',
                    title: 'Two-Sided Chernoff Bound',
                    question: 'Let \\(X_1, \\ldots, X_n\\) be i.i.d. with \\(\\mathbb{E}[X_i] = 0\\) and MGF \\(M(\\theta) = \\mathbb{E}[e^{\\theta X_i}]\\) finite near 0. Show that \\(\\mathbb{P}(|\\bar{X}_n| \\geq t) \\leq 2 \\inf_{\\theta > 0} e^{-n\\theta t} [M(\\theta)]^n\\).',
                    hint: 'Apply the one-sided Chernoff bound to both \\(\\mathbb{P}(\\bar{X}_n \\geq t)\\) and \\(\\mathbb{P}(\\bar{X}_n \\leq -t) = \\mathbb{P}(-\\bar{X}_n \\geq t)\\), then use the union bound.',
                    solution: 'By the union bound, \\(\\mathbb{P}(|\\bar{X}_n| \\geq t) \\leq \\mathbb{P}(\\bar{X}_n \\geq t) + \\mathbb{P}(\\bar{X}_n \\leq -t)\\). For the upper tail, Chernoff gives \\(\\mathbb{P}(\\bar{X}_n \\geq t) \\leq \\inf_{\\theta > 0} e^{-n\\theta t} M(\\theta)^n\\). For the lower tail, \\(\\mathbb{P}(-\\bar{X}_n \\geq t) \\leq \\inf_{\\theta > 0} e^{-n\\theta t} M(-\\theta)^n\\). When the distribution is symmetric, \\(M(\\theta) = M(-\\theta)\\), giving the factor of 2. For asymmetric distributions, each tail is bounded separately.'
                },
                {
                    id: 'ch19-ex03',
                    type: 'conceptual',
                    title: 'Markov vs Chebyshev vs Chernoff',
                    question: 'Let \\(S_n\\) be the sum of \\(n\\) independent fair coin flips. Compare the bounds given by Markov, Chebyshev, and Chernoff for \\(\\mathbb{P}(S_n \\geq 0.75n)\\) when \\(n = 100\\). Which bound is tightest and by how much?',
                    hint: 'For fair coins: \\(\\mu = n/2\\), \\(\\sigma^2 = n/4\\). Markov gives \\(\\mu/t\\), Chebyshev gives \\(\\sigma^2/(t-\\mu)^2\\), Chernoff gives \\(e^{-\\mu\\delta^2/3}\\) with \\(\\delta = 0.5\\).',
                    solution: 'With \\(n = 100\\), \\(t = 75\\), \\(\\mu = 50\\), \\(\\sigma^2 = 25\\): Markov: \\(\\mathbb{P}(S_{100} \\geq 75) \\leq 50/75 = 0.667\\). Chebyshev: \\(\\mathbb{P}(S_{100} \\geq 75) \\leq \\mathbb{P}(|S_{100} - 50| \\geq 25) \\leq 25/625 = 0.04\\). Chernoff (simplified): \\(\\delta = 0.5\\), bound is \\(e^{-50(0.25)/3} = e^{-25/6} \\approx 0.0155\\). The exact value is approximately \\(1.8 \\times 10^{-8}\\). Chernoff is tightest by far, though still not sharp; the unsimplified Chernoff gives about \\(3.5 \\times 10^{-7}\\), much closer to the truth.'
                },
                {
                    id: 'ch19-ex04',
                    type: 'computation',
                    title: 'Coupon Collector Chernoff Bound',
                    question: 'In the coupon collector problem with \\(n\\) types, the expected time to collect all coupons is \\(T = nH_n \\approx n\\ln n\\). Use the Chernoff method to show that \\(\\mathbb{P}(T \\geq 2n\\ln n) \\leq 1/n\\) for large \\(n\\).',
                    hint: 'Each "phase" (collecting the \\(k\\)-th new coupon) is geometric with parameter \\((n-k+1)/n\\). Use the Chernoff bound for sums of independent geometric random variables.',
                    solution: 'Let \\(T_k\\) be the time in phase \\(k\\), so \\(T_k \\sim \\text{Geom}((n-k+1)/n)\\). The MGF of Geom(p) is \\(pe^\\theta/(1 - (1-p)e^\\theta)\\) for \\(\\theta < -\\log(1-p)\\). By independence, the Chernoff bound gives \\(\\mathbb{P}(T \\geq t) \\leq e^{-\\theta t} \\prod_{k=1}^n M_{T_k}(\\theta)\\). Choosing \\(t = 2n\\ln n\\) and \\(\\theta\\) small enough, one can show the bound is at most \\(1/n\\). Alternatively, a direct argument using the union bound over phases gives \\(\\mathbb{P}(T \\geq n\\ln n + cn) \\leq e^{-c}\\).'
                }
            ]
        },
        // ============================================================
        // SECTION 2: Hoeffding's Inequality
        // ============================================================
        {
            id: 'ch19-sec02',
            title: "Hoeffding's Inequality",
            content: `
<div class="env-block intuition">
    <div class="env-title">Bounded Variables Concentrate</div>
    <div class="env-body">
        <p>The Chernoff method requires computing the MGF explicitly, which limits its direct applicability. Hoeffding's inequality sidesteps this by using only the <em>boundedness</em> of each summand: if \\(X_i \\in [a_i, b_i]\\) almost surely, then the sum concentrates around its mean with Gaussian-like tails. This makes Hoeffding's inequality one of the most widely used tools in statistics, learning theory, and algorithms.</p>
    </div>
</div>

<p class="section-roadmap"><strong>Section goal:</strong> State and prove Hoeffding's inequality via Hoeffding's lemma, and explore its applications to confidence intervals and randomized algorithms.</p>

<h2>Hoeffding's Lemma</h2>

<div class="env-block lemma">
    <div class="env-title">Lemma 19.4 (Hoeffding's Lemma)</div>
    <div class="env-body">
        <p>If \\(X\\) is a random variable with \\(\\mathbb{E}[X] = 0\\) and \\(a \\leq X \\leq b\\) almost surely, then for all \\(\\theta \\in \\mathbb{R}\\):</p>
        \\[\\mathbb{E}[e^{\\theta X}] \\leq \\exp\\!\\left(\\frac{\\theta^2(b-a)^2}{8}\\right).\\]
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>Since \\(e^{\\theta x}\\) is convex and \\(X \\in [a, b]\\), we can write \\(X = \\alpha b + (1-\\alpha) a\\) where \\(\\alpha = (X - a)/(b - a) \\in [0,1]\\). By convexity:</p>
        \\[e^{\\theta X} \\leq \\frac{X - a}{b - a} e^{\\theta b} + \\frac{b - X}{b - a} e^{\\theta a}.\\]
        <p>Taking expectations and using \\(\\mathbb{E}[X] = 0\\):</p>
        \\[\\mathbb{E}[e^{\\theta X}] \\leq \\frac{-a}{b-a} e^{\\theta b} + \\frac{b}{b-a} e^{\\theta a} = e^{g(u)},\\]
        <p>where \\(u = \\theta(b-a)\\), \\(p = -a/(b-a)\\), and \\(g(u) = -pu + \\log(1 - p + pe^u)\\). A Taylor expansion analysis shows \\(g(u) \\leq u^2/8\\), completing the proof. \\(\\square\\)</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 19.5 (Hoeffding's Inequality, 1963)</div>
    <div class="env-body">
        <p>Let \\(X_1, \\ldots, X_n\\) be independent random variables with \\(X_i \\in [a_i, b_i]\\) almost surely. Let \\(S_n = \\sum_{i=1}^n X_i\\). Then for any \\(t > 0\\):</p>
        \\[\\mathbb{P}(S_n - \\mathbb{E}[S_n] \\geq t) \\leq \\exp\\!\\left(-\\frac{2t^2}{\\sum_{i=1}^n (b_i - a_i)^2}\\right),\\]
        \\[\\mathbb{P}(|S_n - \\mathbb{E}[S_n]| \\geq t) \\leq 2\\exp\\!\\left(-\\frac{2t^2}{\\sum_{i=1}^n (b_i - a_i)^2}\\right).\\]
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>Let \\(Y_i = X_i - \\mathbb{E}[X_i]\\), so \\(\\mathbb{E}[Y_i] = 0\\) and \\(Y_i \\in [a_i - \\mathbb{E}[X_i], b_i - \\mathbb{E}[X_i]]\\), with range \\(b_i - a_i\\). By Chernoff's method:</p>
        \\[\\mathbb{P}(S_n - \\mathbb{E}[S_n] \\geq t) \\leq e^{-\\theta t} \\prod_{i=1}^n \\mathbb{E}[e^{\\theta Y_i}] \\leq e^{-\\theta t} \\prod_{i=1}^n e^{\\theta^2(b_i - a_i)^2/8} = \\exp\\!\\left(-\\theta t + \\frac{\\theta^2}{8}\\sum_{i=1}^n (b_i - a_i)^2\\right).\\]
        <p>Optimizing over \\(\\theta > 0\\): set \\(\\theta = 4t / \\sum(b_i - a_i)^2\\), yielding the result. \\(\\square\\)</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-hoeffding-tightness"></div>

<h2>Applications</h2>

<div class="env-block example">
    <div class="env-title">Example 19.6 (Confidence Intervals)</div>
    <div class="env-body">
        <p>Let \\(X_1, \\ldots, X_n\\) be i.i.d. with \\(X_i \\in [0, 1]\\) and unknown mean \\(\\mu\\). By Hoeffding's inequality:</p>
        \\[\\mathbb{P}\\bigl(|\\bar{X}_n - \\mu| \\geq \\epsilon\\bigr) \\leq 2e^{-2n\\epsilon^2}.\\]
        <p>Setting \\(\\delta = 2e^{-2n\\epsilon^2}\\) and solving for \\(\\epsilon\\): with probability at least \\(1 - \\delta\\),</p>
        \\[|\\bar{X}_n - \\mu| \\leq \\sqrt{\\frac{\\log(2/\\delta)}{2n}}.\\]
        <p>For \\(n = 1000\\) and \\(\\delta = 0.05\\): \\(\\epsilon \\leq \\sqrt{\\log(40)/2000} \\approx 0.043\\).</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 19.7 (Randomized Algorithms)</div>
    <div class="env-body">
        <p>Suppose an algorithm produces an estimate \\(\\hat{\\theta}\\) by averaging \\(n\\) independent bounded random variables. Hoeffding's inequality guarantees that running the algorithm \\(n = O(\\epsilon^{-2} \\log(1/\\delta))\\) times suffices to achieve \\(\\epsilon\\)-accuracy with probability \\(1 - \\delta\\). This is the foundation of the "median-of-means" technique in streaming algorithms.</p>
    </div>
</div>

<div class="env-block warning">
    <div class="env-title">Warning (Hoeffding vs Bernstein)</div>
    <div class="env-body">
        <p>Hoeffding's inequality uses only the <em>range</em> of each variable, ignoring the variance. If \\(X_i \\in [0, 1]\\) but \\(\\operatorname{Var}(X_i)\\) is tiny (e.g., \\(X_i = 0.5\\) with high probability), Hoeffding treats it the same as a uniform variable on \\([0,1]\\). Bernstein's inequality (Section 4) incorporates the variance and can be much tighter when the variance is small.</p>
    </div>
</div>
`,
            visualizations: [
                {
                    id: 'viz-hoeffding-tightness',
                    title: 'Hoeffding Bound Tightness',
                    description: 'Compare the actual tail probability P(S_n - mu >= t) with the Hoeffding bound for a sum of independent Bernoulli(p) variables. Adjust n and p.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, scale: 1, originX: 70, originY: 360});
                        var ctx = viz.ctx;
                        var nVal = 30;
                        var pVal = 0.5;

                        VizEngine.createSlider(controls, 'n', 10, 80, nVal, 5, function(v) {
                            nVal = v;
                            draw();
                        });
                        VizEngine.createSlider(controls, 'p', 0.1, 0.9, pVal, 0.1, function(v) {
                            pVal = v;
                            draw();
                        });

                        function logBinomTail(n, p, k0) {
                            var total = -Infinity;
                            for (var k = k0; k <= n; k++) {
                                var logTerm = 0;
                                for (var j = 0; j < k; j++) {
                                    logTerm += Math.log(n - j) - Math.log(j + 1);
                                }
                                logTerm += k * Math.log(p) + (n - k) * Math.log(1 - p);
                                if (total === -Infinity) {
                                    total = logTerm;
                                } else {
                                    var mx = Math.max(total, logTerm);
                                    total = mx + Math.log(Math.exp(total - mx) + Math.exp(logTerm - mx));
                                }
                            }
                            return total;
                        }

                        function draw() {
                            viz.clear();
                            var mu = nVal * pVal;
                            var ox = 70;
                            var oy = viz.height - 50;
                            var maxT = nVal * (1 - pVal);
                            var scaleX = (viz.width - 100) / maxT;
                            var logMin = -12;
                            var logMax = 0;
                            var scaleY = (oy - 30) / (logMax - logMin);

                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.moveTo(ox, 20);
                            ctx.lineTo(ox, oy);
                            ctx.lineTo(viz.width - 10, oy);
                            ctx.stroke();

                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            var step = Math.max(1, Math.round(maxT / 8));
                            for (var tick = 0; tick <= maxT; tick += step) {
                                ctx.fillText(tick.toFixed(0), ox + tick * scaleX, oy + 4);
                            }
                            ctx.textAlign = 'right';
                            ctx.textBaseline = 'middle';
                            for (var lv = logMin; lv <= logMax; lv += 2) {
                                var ty = oy - (lv - logMin) * scaleY;
                                ctx.fillStyle = viz.colors.text;
                                ctx.fillText('1e' + lv, ox - 4, ty);
                                ctx.strokeStyle = viz.colors.grid;
                                ctx.lineWidth = 0.3;
                                ctx.beginPath();
                                ctx.moveTo(ox, ty);
                                ctx.lineTo(viz.width - 10, ty);
                                ctx.stroke();
                            }

                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            var started = false;
                            for (var i = 0; i <= 100; i++) {
                                var t = 0.1 + maxT * i / 100;
                                var k0 = Math.ceil(mu + t);
                                if (k0 > nVal) break;
                                var logP = logBinomTail(nVal, pVal, k0);
                                var log10P = logP / Math.log(10);
                                if (log10P < logMin) log10P = logMin;
                                var px = ox + t * scaleX;
                                var py = oy - (log10P - logMin) * scaleY;
                                if (!started) { ctx.moveTo(px, py); started = true; }
                                else ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 2;
                            ctx.setLineDash([6, 4]);
                            ctx.beginPath();
                            started = false;
                            for (var i = 0; i <= 100; i++) {
                                var t = 0.1 + maxT * i / 100;
                                var hoeffLog = -2 * t * t / nVal;
                                var log10H = hoeffLog / Math.log(10);
                                if (log10H < logMin) log10H = logMin;
                                var px = ox + t * scaleX;
                                var py = oy - (log10H - logMin) * scaleY;
                                if (!started) { ctx.moveTo(px, py); started = true; }
                                else ctx.lineTo(px, py);
                            }
                            ctx.stroke();
                            ctx.setLineDash([]);

                            viz.screenText('Hoeffding Bound Tightness (n=' + nVal + ', p=' + pVal.toFixed(1) + ')', viz.width / 2, 10, viz.colors.white, 13);
                            viz.screenText('t (deviation from mean)', viz.width / 2, oy + 25, viz.colors.text, 11);
                            viz.screenText('Exact P(S_n - mu >= t) (blue) vs Hoeffding bound (orange dashed)', viz.width / 2, 32, viz.colors.text, 11);
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch19-ex05',
                    type: 'computation',
                    title: 'Sample Size for Polling',
                    question: 'A political poll aims to estimate the proportion \\(p\\) of voters supporting a candidate, using i.i.d. Bernoulli samples. Using Hoeffding\'s inequality, how many voters must be polled to ensure the sample proportion is within 0.03 of the true proportion with probability at least 0.95?',
                    hint: 'Set \\(2e^{-2n(0.03)^2} \\leq 0.05\\) and solve for \\(n\\).',
                    solution: 'We need \\(2e^{-2n(0.03)^2} \\leq 0.05\\), so \\(e^{-0.0018n} \\leq 0.025\\), hence \\(0.0018n \\geq \\ln(40) \\approx 3.689\\). Therefore \\(n \\geq 3.689/0.0018 \\approx 2050\\). We need at least 2050 samples. Note this is distribution-free (does not depend on the unknown \\(p\\)).'
                },
                {
                    id: 'ch19-ex06',
                    type: 'proof',
                    title: 'Hoeffding for Sampling Without Replacement',
                    question: 'Let \\(x_1, \\ldots, x_N \\in [0, 1]\\) be a finite population. Draw a sample \\(X_1, \\ldots, X_n\\) without replacement. Show that Hoeffding\'s inequality still holds: \\(\\mathbb{P}(|\\bar{X}_n - \\mu| \\geq t) \\leq 2e^{-2nt^2}\\), where \\(\\mu = \\frac{1}{N}\\sum_{i=1}^N x_i\\).',
                    hint: 'The key insight is that sampling without replacement produces <em>negatively correlated</em> indicators, which only helps concentration. One approach: show the MGF of the sample mean under WOR is bounded by the MGF under independent sampling.',
                    solution: 'This is a result of Hoeffding (1963). The proof uses the fact that for a convex function \\(\\phi\\), \\(\\mathbb{E}[\\phi(\\bar{X}_n^{\\text{WOR}})] \\leq \\mathbb{E}[\\phi(\\bar{X}_n^{\\text{WR}})]\\) (sampling without replacement reduces variability). Applying this to \\(\\phi(x) = e^{\\theta x}\\): \\(\\mathbb{E}[e^{\\theta \\bar{X}_n^{\\text{WOR}}}] \\leq \\mathbb{E}[e^{\\theta \\bar{X}_n^{\\text{WR}}}]\\). Since the with-replacement version satisfies Hoeffding\'s inequality (independent bounded variables), the WOR version does too.'
                },
                {
                    id: 'ch19-ex07',
                    type: 'computation',
                    title: 'Rademacher Sum',
                    question: 'Let \\(\\epsilon_1, \\ldots, \\epsilon_n\\) be i.i.d. Rademacher variables (\\(\\pm 1\\) with equal probability). Apply Hoeffding\'s inequality to bound \\(\\mathbb{P}(|\\sum_{i=1}^n a_i \\epsilon_i| \\geq t)\\) for a fixed vector \\(a = (a_1, \\ldots, a_n) \\in \\mathbb{R}^n\\).',
                    hint: 'Each \\(a_i \\epsilon_i\\) lies in \\([-|a_i|, |a_i|]\\) with mean 0.',
                    solution: 'Each \\(Y_i = a_i \\epsilon_i\\) has \\(\\mathbb{E}[Y_i] = 0\\) and \\(Y_i \\in [-|a_i|, |a_i|]\\), so the range is \\(2|a_i|\\). By Hoeffding: \\(\\mathbb{P}(|\\sum_i a_i \\epsilon_i| \\geq t) \\leq 2\\exp(-2t^2 / \\sum_i (2|a_i|)^2) = 2\\exp(-t^2 / (2\\|a\\|_2^2))\\). This is the sub-Gaussian tail bound for Rademacher sums, matching the Gaussian case up to constants.'
                }
            ]
        },
        // ============================================================
        // SECTION 3: Martingale Concentration
        // ============================================================
        {
            id: 'ch19-sec03',
            title: 'Martingale Concentration',
            content: `
<div class="env-block intuition">
    <div class="env-title">Beyond Independence</div>
    <div class="env-body">
        <p>Hoeffding's inequality requires independence. But many natural settings involve dependencies: the chromatic number of a random graph depends on all edges jointly; the length of the longest increasing subsequence depends on all elements. The Azuma-Hoeffding inequality extends concentration to <strong>martingales</strong> with bounded increments, vastly broadening the range of applications through the powerful Doob martingale construction.</p>
    </div>
</div>

<p class="section-roadmap"><strong>Section goal:</strong> Prove the Azuma-Hoeffding inequality for martingales with bounded differences, introduce the Doob martingale, and apply them to functions of independent random variables.</p>

<h2>Azuma-Hoeffding Inequality</h2>

<div class="env-block theorem">
    <div class="env-title">Theorem 19.8 (Azuma-Hoeffding Inequality)</div>
    <div class="env-body">
        <p>Let \\((M_k)_{k=0}^n\\) be a martingale with respect to a filtration \\((\\mathcal{F}_k)\\). If the increments satisfy \\(|M_k - M_{k-1}| \\leq c_k\\) almost surely for constants \\(c_1, \\ldots, c_n\\), then for any \\(t > 0\\):</p>
        \\[\\mathbb{P}(|M_n - M_0| \\geq t) \\leq 2\\exp\\!\\left(-\\frac{t^2}{2\\sum_{k=1}^n c_k^2}\\right).\\]
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>Let \\(D_k = M_k - M_{k-1}\\). Then \\(\\mathbb{E}[D_k | \\mathcal{F}_{k-1}] = 0\\) and \\(|D_k| \\leq c_k\\). By the Chernoff method:</p>
        \\[\\mathbb{P}(M_n - M_0 \\geq t) = \\mathbb{P}\\!\\left(\\exp\\!\\left(\\theta \\sum_{k=1}^n D_k\\right) \\geq e^{\\theta t}\\right) \\leq e^{-\\theta t} \\mathbb{E}\\!\\left[\\exp\\!\\left(\\theta \\sum_{k=1}^n D_k\\right)\\right].\\]
        <p>We condition iteratively. By the tower property:</p>
        \\[\\mathbb{E}[e^{\\theta(D_1 + \\cdots + D_n)}] = \\mathbb{E}\\bigl[e^{\\theta(D_1 + \\cdots + D_{n-1})} \\cdot \\mathbb{E}[e^{\\theta D_n} | \\mathcal{F}_{n-1}]\\bigr].\\]
        <p>Since \\(\\mathbb{E}[D_n | \\mathcal{F}_{n-1}] = 0\\) and \\(|D_n| \\leq c_n\\), Hoeffding's lemma gives \\(\\mathbb{E}[e^{\\theta D_n} | \\mathcal{F}_{n-1}] \\leq e^{\\theta^2 c_n^2/2}\\). Iterating:</p>
        \\[\\mathbb{E}[e^{\\theta(D_1 + \\cdots + D_n)}] \\leq \\exp\\!\\left(\\frac{\\theta^2}{2}\\sum_{k=1}^n c_k^2\\right).\\]
        <p>Optimizing \\(\\theta = t / \\sum c_k^2\\) gives the one-sided bound. The two-sided bound follows from the union bound. \\(\\square\\)</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-azuma-walk"></div>

<h2>The Doob Martingale</h2>

<div class="env-block definition">
    <div class="env-title">Definition 19.9 (Doob Martingale)</div>
    <div class="env-body">
        <p>Let \\(f(X_1, \\ldots, X_n)\\) be a function of independent random variables. The <strong>Doob martingale</strong> (also called the exposure martingale) is:</p>
        \\[M_k = \\mathbb{E}[f(X_1, \\ldots, X_n) \\mid X_1, \\ldots, X_k], \\quad k = 0, 1, \\ldots, n.\\]
        <p>Note: \\(M_0 = \\mathbb{E}[f]\\) and \\(M_n = f(X_1, \\ldots, X_n)\\). The tower property ensures this is a martingale.</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition 19.10 (Bounded Differences Property)</div>
    <div class="env-body">
        <p>A function \\(f: \\mathcal{X}_1 \\times \\cdots \\times \\mathcal{X}_n \\to \\mathbb{R}\\) satisfies the <strong>bounded differences property</strong> with constants \\(c_1, \\ldots, c_n\\) if for every \\(i\\) and all \\(x_1, \\ldots, x_n, x_i'\\):</p>
        \\[|f(x_1, \\ldots, x_i, \\ldots, x_n) - f(x_1, \\ldots, x_i', \\ldots, x_n)| \\leq c_i.\\]
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Remark (Connecting to Azuma-Hoeffding)</div>
    <div class="env-body">
        <p>If \\(f\\) satisfies bounded differences with constants \\(c_1, \\ldots, c_n\\), then the Doob martingale increments satisfy \\(|M_k - M_{k-1}| \\leq c_k\\). This follows because \\(M_k - M_{k-1}\\) depends only on \\(X_k\\) (with \\(X_1, \\ldots, X_{k-1}\\) fixed), and varying \\(X_k\\) changes \\(f\\) by at most \\(c_k\\).</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 19.11 (Chromatic Number of Random Graphs)</div>
    <div class="env-body">
        <p>Let \\(G \\sim G(n, p)\\) be an Erdos-Renyi random graph, with \\(\\binom{n}{2}\\) independent edge indicators. Let \\(\\chi(G)\\) be the chromatic number. Changing one edge can change \\(\\chi\\) by at most 1 (we may need one more or fewer color). So the bounded differences property holds with \\(c_i = 1\\) for all \\(i\\). By Azuma-Hoeffding applied to the Doob martingale:</p>
        \\[\\mathbb{P}(|\\chi(G) - \\mathbb{E}[\\chi(G)]| \\geq t) \\leq 2\\exp\\!\\left(-\\frac{t^2}{n(n-1)}\\right).\\]
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-bounded-differences"></div>
`,
            visualizations: [
                {
                    id: 'viz-azuma-walk',
                    title: 'Azuma-Hoeffding for Martingales',
                    description: 'Simulate a martingale with bounded increments and visualize the Azuma-Hoeffding confidence band. The martingale stays within the band with high probability.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, scale: 1, originX: 50, originY: 200});
                        var ctx = viz.ctx;
                        var nSteps = 100;
                        var cBound = 1;

                        VizEngine.createButton(controls, 'New Sample', function() { draw(); });
                        VizEngine.createSlider(controls, 'Steps', 20, 200, nSteps, 10, function(v) {
                            nSteps = v;
                            draw();
                        });

                        function draw() {
                            viz.clear();
                            var ox = 60;
                            var oy = viz.height / 2;
                            var scaleX = (viz.width - 80) / nSteps;
                            var maxY = 4 * Math.sqrt(nSteps);
                            var scaleY = (viz.height / 2 - 30) / maxY;

                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(ox, 20);
                            ctx.lineTo(ox, viz.height - 20);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(ox, oy);
                            ctx.lineTo(viz.width - 10, oy);
                            ctx.stroke();

                            var conf95 = function(k) { return Math.sqrt(2 * k * cBound * cBound * Math.log(2 / 0.05)); };

                            ctx.strokeStyle = viz.colors.orange + '88';
                            ctx.lineWidth = 1.5;
                            ctx.setLineDash([5, 3]);
                            ctx.beginPath();
                            for (var i = 1; i <= nSteps; i++) {
                                var px = ox + i * scaleX;
                                var py = oy - conf95(i) * scaleY;
                                if (i === 1) ctx.moveTo(px, py);
                                else ctx.lineTo(px, py);
                            }
                            ctx.stroke();
                            ctx.beginPath();
                            for (var i = 1; i <= nSteps; i++) {
                                var px = ox + i * scaleX;
                                var py = oy + conf95(i) * scaleY;
                                if (i === 1) ctx.moveTo(px, py);
                                else ctx.lineTo(px, py);
                            }
                            ctx.stroke();
                            ctx.setLineDash([]);

                            for (var trial = 0; trial < 5; trial++) {
                                var colors = [viz.colors.blue, viz.colors.teal, viz.colors.red, viz.colors.green, '#aa88ff'];
                                ctx.strokeStyle = colors[trial];
                                ctx.lineWidth = 1.5;
                                ctx.beginPath();
                                var M = 0;
                                ctx.moveTo(ox, oy);
                                for (var i = 1; i <= nSteps; i++) {
                                    var inc = (Math.random() - 0.5) * 2 * cBound;
                                    M += inc;
                                    var px = ox + i * scaleX;
                                    var py = oy - M * scaleY;
                                    ctx.lineTo(px, py);
                                }
                                ctx.stroke();
                            }

                            viz.screenText('Martingale paths with Azuma-Hoeffding 95% band (orange)', viz.width / 2, 12, viz.colors.white, 13);
                            viz.screenText('Step k', viz.width / 2, viz.height - 10, viz.colors.text, 11);
                        }

                        draw();
                        return viz;
                    }
                },
                {
                    id: 'viz-bounded-differences',
                    title: 'Bounded Differences Illustration',
                    description: 'Visualize the bounded differences property: changing one input variable shifts the function value by at most c_i. The Doob martingale tracks these incremental changes.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, scale: 1, originX: 50, originY: 350});
                        var ctx = viz.ctx;
                        var nDim = 8;

                        VizEngine.createButton(controls, 'Resample', function() { draw(); });

                        function draw() {
                            viz.clear();
                            var ox = 60;
                            var oy = viz.height - 60;
                            var topY = 40;
                            var barW = (viz.width - 120) / nDim;

                            var vals = [];
                            for (var i = 0; i < nDim; i++) {
                                vals.push(Math.random());
                            }

                            var f = 0;
                            for (var i = 0; i < nDim; i++) {
                                f += vals[i] * (i + 1) / nDim;
                            }

                            var Ef = 0.5 * (nDim + 1) / 2;
                            var maxDiff = (nDim) / nDim;
                            var scaleBar = (oy - topY) / (maxDiff * 1.2);

                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(ox, topY);
                            ctx.lineTo(ox, oy);
                            ctx.lineTo(viz.width - 10, oy);
                            ctx.stroke();

                            for (var i = 0; i < nDim; i++) {
                                var ci = (i + 1) / nDim;
                                var bx = ox + i * barW + 10;

                                ctx.fillStyle = viz.colors.blue + '55';
                                ctx.fillRect(bx, oy - ci * scaleBar, barW - 20, ci * scaleBar);
                                ctx.strokeStyle = viz.colors.blue;
                                ctx.lineWidth = 1.5;
                                ctx.strokeRect(bx, oy - ci * scaleBar, barW - 20, ci * scaleBar);

                                var contribution = vals[i] * ci;
                                ctx.fillStyle = viz.colors.teal;
                                ctx.fillRect(bx + 5, oy - contribution * scaleBar, barW - 30, contribution * scaleBar);

                                ctx.fillStyle = viz.colors.text;
                                ctx.font = '10px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.fillText('c_' + (i + 1) + '=' + ci.toFixed(2), bx + (barW - 20) / 2, oy + 14);
                                ctx.fillText('X_' + (i + 1), bx + (barW - 20) / 2, oy + 28);
                            }

                            viz.screenText('Bounded Differences: changing X_i shifts f by at most c_i', viz.width / 2, 12, viz.colors.white, 13);
                            viz.screenText('Blue boxes = max influence c_i, teal = actual contribution X_i * c_i', viz.width / 2, 30, viz.colors.text, 11);
                            viz.screenText('f(X) = ' + f.toFixed(3) + ',  E[f] = ' + Ef.toFixed(3), viz.width / 2, oy + 45, viz.colors.orange, 12);
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch19-ex08',
                    type: 'proof',
                    title: 'Hoeffding from Azuma-Hoeffding',
                    question: 'Show that Hoeffding\'s inequality (Theorem 19.5) is a special case of the Azuma-Hoeffding inequality. Specifically, if \\(X_1, \\ldots, X_n\\) are independent with \\(X_i \\in [a_i, b_i]\\), construct an appropriate martingale and apply Theorem 19.8.',
                    hint: 'Let \\(M_k = \\sum_{i=1}^k (X_i - \\mathbb{E}[X_i])\\). Verify this is a martingale with bounded increments.',
                    solution: 'Define \\(M_k = \\sum_{i=1}^k (X_i - \\mathbb{E}[X_i])\\) with \\(M_0 = 0\\) and filtration \\(\\mathcal{F}_k = \\sigma(X_1, \\ldots, X_k)\\). Then \\(\\mathbb{E}[M_k | \\mathcal{F}_{k-1}] = M_{k-1} + \\mathbb{E}[X_k - \\mathbb{E}[X_k]] = M_{k-1}\\), so \\((M_k)\\) is a martingale. The increment \\(|M_k - M_{k-1}| = |X_k - \\mathbb{E}[X_k]| \\leq b_k - a_k\\). By Azuma-Hoeffding: \\(\\mathbb{P}(|M_n| \\geq t) \\leq 2\\exp(-t^2/(2\\sum(b_i-a_i)^2))\\). Since \\(M_n = S_n - \\mathbb{E}[S_n]\\), this gives exactly Hoeffding\'s inequality (with a slightly different constant; the factor of 2 vs 8 in the denominator arises from Azuma using \\(c_k = b_k - a_k\\) while Hoeffding\'s original proof uses the tighter range-based bound).'
                },
                {
                    id: 'ch19-ex09',
                    type: 'computation',
                    title: 'Longest Increasing Subsequence',
                    question: 'Let \\(\\pi\\) be a uniformly random permutation of \\(\\{1, \\ldots, n\\}\\), and let \\(L(\\pi)\\) be the length of its longest increasing subsequence. Show that changing a single element of \\(\\pi\\) changes \\(L\\) by at most 2, and use Azuma-Hoeffding to prove \\(\\mathbb{P}(|L(\\pi) - \\mathbb{E}[L(\\pi)]| \\geq t) \\leq 2e^{-t^2/(8n)}\\).',
                    hint: 'Reveal \\(\\pi(1), \\pi(2), \\ldots\\) one at a time. Changing \\(\\pi(k)\\) can remove one element from the LIS and introduce another, changing the length by at most 2.',
                    solution: 'Construct the Doob martingale \\(M_k = \\mathbb{E}[L(\\pi) | \\pi(1), \\ldots, \\pi(k)]\\). When we reveal \\(\\pi(k)\\), the longest increasing subsequence can gain at most one element (if \\(\\pi(k)\\) extends some subsequence) or lose at most one element (if changing \\(\\pi(k)\\) breaks a subsequence). More carefully, changing the value of \\(\\pi(k)\\) while keeping all other values fixed can change \\(L\\) by at most 1 in each direction, so \\(|M_k - M_{k-1}| \\leq 2\\). By Azuma-Hoeffding with \\(c_k = 2\\): \\(\\mathbb{P}(|L - \\mathbb{E}[L]| \\geq t) \\leq 2\\exp(-t^2/(2 \\cdot n \\cdot 4)) = 2e^{-t^2/(8n)}\\).'
                },
                {
                    id: 'ch19-ex10',
                    type: 'conceptual',
                    title: 'Limitations of Azuma-Hoeffding',
                    question: 'The Azuma-Hoeffding inequality uses only the worst-case increment bound \\(c_k\\). Give an example where the actual increments are typically much smaller than \\(c_k\\), making the bound very loose. What alternative approach could give tighter bounds?',
                    hint: 'Consider a function \\(f(X_1, \\ldots, X_n)\\) where changing \\(X_i\\) usually has no effect but occasionally has a large effect.',
                    solution: 'Consider \\(f(X_1, \\ldots, X_n) = \\max_i X_i\\) where \\(X_i \\sim \\text{Uniform}[0,1]\\). Changing \\(X_i\\) can change \\(f\\) by up to 1 (when \\(X_i\\) is the maximum), so \\(c_i = 1\\). Azuma-Hoeffding gives \\(\\mathbb{P}(|f - \\mathbb{E}[f]| \\geq t) \\leq 2e^{-t^2/(2n)}\\). But typically only one or two variables affect the maximum, so the "effective" variance is \\(O(1/n^2)\\), not \\(O(n)\\). A variance-aware bound like the Bennett or Freedman inequality for martingales would be tighter. Alternatively, Talagrand\'s inequality (Section 5) gives sharper bounds for such "max-type" functions.'
                }
            ]
        },
        // ============================================================
        // SECTION 4: Sub-Gaussian and Sub-Exponential Variables
        // ============================================================
        {
            id: 'ch19-sec04',
            title: 'Sub-Gaussian and Sub-Exponential Variables',
            content: `
<div class="env-block intuition">
    <div class="env-title">Classifying Tail Behavior</div>
    <div class="env-body">
        <p>Not all random variables are bounded, yet many still exhibit Gaussian-like concentration. The concept of <strong>sub-Gaussian</strong> variables captures exactly this: random variables whose tails decay at least as fast as a Gaussian. Similarly, <strong>sub-exponential</strong> variables have tails that decay exponentially but possibly slower than Gaussian. This classification provides a unified framework for concentration, encompassing bounded, Gaussian, and many other distributions.</p>
    </div>
</div>

<p class="section-roadmap"><strong>Section goal:</strong> Define sub-Gaussian and sub-exponential random variables, establish their key properties, and derive Bernstein's inequality as a consequence.</p>

<h2>Sub-Gaussian Random Variables</h2>

<div class="env-block definition">
    <div class="env-title">Definition 19.12 (Sub-Gaussian)</div>
    <div class="env-body">
        <p>A mean-zero random variable \\(X\\) is <strong>sub-Gaussian</strong> with parameter \\(\\sigma > 0\\) (written \\(X \\sim \\text{subG}(\\sigma^2)\\)) if for all \\(\\theta \\in \\mathbb{R}\\):</p>
        \\[\\mathbb{E}[e^{\\theta X}] \\leq e^{\\sigma^2 \\theta^2 / 2}.\\]
        <p>The <strong>sub-Gaussian norm</strong> (Orlicz norm) is \\(\\|X\\|_{\\psi_2} = \\inf\\{t > 0 : \\mathbb{E}[e^{X^2/t^2}] \\leq 2\\}\\).</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 19.13 (Equivalent Characterizations)</div>
    <div class="env-body">
        <p>For a mean-zero random variable \\(X\\), the following are equivalent (up to universal constants in the parameters):</p>
        <ol>
            <li><strong>MGF bound:</strong> \\(\\mathbb{E}[e^{\\theta X}] \\leq e^{C_1 \\sigma^2 \\theta^2}\\) for all \\(\\theta\\).</li>
            <li><strong>Tail bound:</strong> \\(\\mathbb{P}(|X| \\geq t) \\leq 2e^{-C_2 t^2/\\sigma^2}\\) for all \\(t \\geq 0\\).</li>
            <li><strong>Moment bound:</strong> \\((\\mathbb{E}[|X|^p])^{1/p} \\leq C_3 \\sigma \\sqrt{p}\\) for all \\(p \\geq 1\\).</li>
        </ol>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 19.14 (Sub-Gaussian Examples)</div>
    <div class="env-body">
        <ul>
            <li><strong>Gaussian:</strong> If \\(X \\sim N(0, \\sigma^2)\\), then \\(X \\sim \\text{subG}(\\sigma^2)\\) (with equality in the MGF bound).</li>
            <li><strong>Bounded:</strong> If \\(|X| \\leq B\\) a.s. and \\(\\mathbb{E}[X] = 0\\), then \\(X \\sim \\text{subG}(B^2)\\) by Hoeffding's lemma.</li>
            <li><strong>Rademacher:</strong> \\(\\epsilon \\in \\{\\pm 1\\}\\) uniform is sub-Gaussian with \\(\\sigma = 1\\).</li>
            <li><strong>Not sub-Gaussian:</strong> Exponential, Poisson, and any distribution with heavier-than-Gaussian tails.</li>
        </ul>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-subgaussian-tails"></div>

<div class="env-block proposition">
    <div class="env-title">Proposition 19.15 (Sum of Sub-Gaussians)</div>
    <div class="env-body">
        <p>If \\(X_1, \\ldots, X_n\\) are independent sub-Gaussian with parameters \\(\\sigma_1^2, \\ldots, \\sigma_n^2\\), then \\(S_n = \\sum_{i=1}^n X_i\\) is sub-Gaussian with parameter \\(\\sum_{i=1}^n \\sigma_i^2\\). In particular:</p>
        \\[\\mathbb{P}(|S_n| \\geq t) \\leq 2\\exp\\!\\left(-\\frac{t^2}{2\\sum_{i=1}^n \\sigma_i^2}\\right).\\]
    </div>
</div>

<h2>Sub-Exponential Random Variables</h2>

<div class="env-block definition">
    <div class="env-title">Definition 19.16 (Sub-Exponential)</div>
    <div class="env-body">
        <p>A mean-zero random variable \\(X\\) is <strong>sub-exponential</strong> with parameters \\((\\nu^2, b)\\) if for all \\(|\\theta| < 1/b\\):</p>
        \\[\\mathbb{E}[e^{\\theta X}] \\leq \\exp\\!\\left(\\frac{\\nu^2 \\theta^2}{2}\\right).\\]
        <p>Equivalently, \\(X\\) is sub-exponential if and only if \\(X^2\\) is sub-Gaussian (up to constants).</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Remark (Sub-Gaussian implies Sub-Exponential)</div>
    <div class="env-body">
        <p>Every sub-Gaussian variable is sub-exponential (with \\(b = 0\\), i.e., the MGF bound extends to all \\(\\theta\\)). The converse is false: the square of a Gaussian is sub-exponential but not sub-Gaussian (chi-squared distribution).</p>
    </div>
</div>

<h2>Bernstein's Inequality</h2>

<div class="env-block theorem">
    <div class="env-title">Theorem 19.17 (Bernstein's Inequality)</div>
    <div class="env-body">
        <p>Let \\(X_1, \\ldots, X_n\\) be independent mean-zero random variables with \\(|X_i| \\leq B\\) almost surely. Let \\(\\sigma^2 = \\frac{1}{n}\\sum_{i=1}^n \\mathbb{E}[X_i^2]\\). Then:</p>
        \\[\\mathbb{P}\\!\\left(\\left|\\frac{1}{n}\\sum_{i=1}^n X_i\\right| \\geq t\\right) \\leq 2\\exp\\!\\left(-\\frac{nt^2/2}{\\sigma^2 + Bt/3}\\right).\\]
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Remark (Two Regimes of Bernstein)</div>
    <div class="env-body">
        <p>Bernstein's inequality interpolates between two regimes:</p>
        <ul>
            <li><strong>Small deviations</strong> (\\(t \\ll \\sigma^2/B\\)): The bound is \\(\\approx 2e^{-nt^2/(2\\sigma^2)}\\), resembling the CLT (variance-driven, Gaussian-like tails).</li>
            <li><strong>Large deviations</strong> (\\(t \\gg \\sigma^2/B\\)): The bound is \\(\\approx 2e^{-3nt/(2B)}\\), with exponential (not Gaussian) decay, driven by the boundedness constraint.</li>
        </ul>
        <p>This is strictly better than Hoeffding when \\(\\sigma^2 \\ll B^2\\).</p>
    </div>
</div>
`,
            visualizations: [
                {
                    id: 'viz-subgaussian-tails',
                    title: 'Sub-Gaussian Tail Comparison',
                    description: 'Compare tail probabilities of Gaussian, Rademacher (bounded), and exponential distributions. Sub-Gaussian variables have tails bounded by a Gaussian envelope.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, scale: 40, originX: 80, originY: 350});
                        var ctx = viz.ctx;

                        function draw() {
                            viz.clear();
                            var ox = 80;
                            var oy = viz.height - 50;
                            var maxT = 5;
                            var scaleX = (viz.width - 110) / maxT;
                            var logMin = -10;
                            var logMax = 0;
                            var scaleY = (oy - 40) / (logMax - logMin);

                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.moveTo(ox, 30);
                            ctx.lineTo(ox, oy);
                            ctx.lineTo(viz.width - 10, oy);
                            ctx.stroke();

                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var tick = 0; tick <= maxT; tick++) {
                                ctx.fillText(tick.toString(), ox + tick * scaleX, oy + 5);
                            }
                            ctx.textAlign = 'right';
                            ctx.textBaseline = 'middle';
                            for (var lv = logMin; lv <= logMax; lv += 2) {
                                var ty = oy - (lv - logMin) * scaleY;
                                ctx.fillStyle = viz.colors.text;
                                ctx.fillText('1e' + lv, ox - 5, ty);
                                ctx.strokeStyle = viz.colors.grid;
                                ctx.lineWidth = 0.3;
                                ctx.beginPath();
                                ctx.moveTo(ox, ty);
                                ctx.lineTo(viz.width - 10, ty);
                                ctx.stroke();
                            }

                            function plotTail(fn, color, dash) {
                                ctx.strokeStyle = color;
                                ctx.lineWidth = 2.5;
                                if (dash) ctx.setLineDash(dash);
                                else ctx.setLineDash([]);
                                ctx.beginPath();
                                var started = false;
                                for (var i = 0; i <= 300; i++) {
                                    var t = 0.01 + maxT * i / 300;
                                    var val = fn(t);
                                    if (val <= 0 || !isFinite(val)) continue;
                                    var log10Val = Math.log10(Math.min(1, val));
                                    if (log10Val < logMin) log10Val = logMin;
                                    var px = ox + t * scaleX;
                                    var py = oy - (log10Val - logMin) * scaleY;
                                    if (!started) { ctx.moveTo(px, py); started = true; }
                                    else ctx.lineTo(px, py);
                                }
                                ctx.stroke();
                                ctx.setLineDash([]);
                            }

                            plotTail(function(t) { return 2 * Math.exp(-t * t / 2); }, viz.colors.blue, null);
                            plotTail(function(t) { return t >= 1 ? 0 : 1; }, viz.colors.teal, null);
                            plotTail(function(t) { return Math.exp(-t); }, viz.colors.red, null);
                            plotTail(function(t) { return 2 * Math.exp(-t * t / 2); }, viz.colors.orange, [6, 3]);

                            viz.screenText('Tail P(|X| >= t) on log10 scale', viz.width / 2, 10, viz.colors.white, 13);
                            viz.screenText('t', viz.width / 2, oy + 25, viz.colors.text, 11);

                            var lx = viz.width - 200;
                            viz.screenText('Gaussian N(0,1)', lx + 50, 55, viz.colors.blue, 11);
                            viz.screenText('Rademacher', lx + 50, 72, viz.colors.teal, 11);
                            viz.screenText('Exp(1) - 1', lx + 50, 89, viz.colors.red, 11);
                            viz.screenText('subG envelope', lx + 50, 106, viz.colors.orange, 11);
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch19-ex11',
                    type: 'proof',
                    title: 'Sub-Gaussian Tail from MGF',
                    question: 'Prove that if \\(X \\sim \\text{subG}(\\sigma^2)\\) (i.e., \\(\\mathbb{E}[e^{\\theta X}] \\leq e^{\\sigma^2\\theta^2/2}\\) for all \\(\\theta\\)), then \\(\\mathbb{P}(X \\geq t) \\leq e^{-t^2/(2\\sigma^2)}\\) for all \\(t > 0\\).',
                    hint: 'Apply the Chernoff method and optimize over \\(\\theta > 0\\).',
                    solution: 'By Markov: \\(\\mathbb{P}(X \\geq t) = \\mathbb{P}(e^{\\theta X} \\geq e^{\\theta t}) \\leq e^{-\\theta t} \\mathbb{E}[e^{\\theta X}] \\leq e^{-\\theta t + \\sigma^2\\theta^2/2}\\). Minimizing over \\(\\theta > 0\\): the exponent \\(-\\theta t + \\sigma^2\\theta^2/2\\) is minimized at \\(\\theta^* = t/\\sigma^2\\), giving \\(-t^2/(2\\sigma^2)\\). Therefore \\(\\mathbb{P}(X \\geq t) \\leq e^{-t^2/(2\\sigma^2)}\\).'
                },
                {
                    id: 'ch19-ex12',
                    type: 'computation',
                    title: 'Chi-Squared is Sub-Exponential',
                    question: 'Let \\(Z \\sim N(0,1)\\) and \\(Y = Z^2 - 1\\) (centered chi-squared with 1 degree of freedom). Show that \\(Y\\) is sub-exponential with parameter \\(b = 4\\), i.e., \\(\\mathbb{E}[e^{\\theta Y}] \\leq e^{2\\theta^2}\\) for \\(|\\theta| < 1/4\\). Why is \\(Y\\) not sub-Gaussian?',
                    hint: 'Compute \\(\\mathbb{E}[e^{\\theta Z^2}] = (1 - 2\\theta)^{-1/2}\\) for \\(\\theta < 1/2\\). Then \\(\\mathbb{E}[e^{\\theta Y}] = e^{-\\theta}(1 - 2\\theta)^{-1/2}\\). Use \\(\\log(1-x) \\geq -x - x^2\\) for small \\(x\\).',
                    solution: 'We have \\(\\mathbb{E}[e^{\\theta Y}] = e^{-\\theta} \\mathbb{E}[e^{\\theta Z^2}] = e^{-\\theta}(1 - 2\\theta)^{-1/2}\\) for \\(\\theta < 1/2\\). Taking logarithm: \\(\\log \\mathbb{E}[e^{\\theta Y}] = -\\theta - \\frac{1}{2}\\log(1 - 2\\theta)\\). For \\(|\\theta| < 1/4\\), using \\(-\\log(1-x) \\leq x + x^2\\) for \\(|x| < 1/2\\): \\(\\log \\mathbb{E}[e^{\\theta Y}] \\leq -\\theta + \\theta + 2\\theta^2 = 2\\theta^2\\). So \\(Y\\) is sub-exponential with \\(\\nu^2 = 4, b = 4\\). It is not sub-Gaussian because \\(\\mathbb{E}[e^{\\theta Y}]\\) blows up as \\(\\theta \\to 1/2\\), so the MGF is not finite for all \\(\\theta\\). Equivalently, \\(\\mathbb{P}(Y \\geq t) = \\mathbb{P}(Z^2 \\geq t+1) \\sim e^{-t/2}/\\sqrt{t}\\), which decays linearly in the exponent, not quadratically.'
                },
                {
                    id: 'ch19-ex13',
                    type: 'proof',
                    title: 'Bernstein vs Hoeffding',
                    question: 'Let \\(X_1, \\ldots, X_n\\) be i.i.d. with \\(X_i \\in \\{0, 1\\}\\) and \\(\\mathbb{P}(X_i = 1) = p\\). Compare the bounds from Hoeffding and Bernstein for \\(\\mathbb{P}(\\bar{X}_n - p \\geq t)\\) when \\(p = 0.01\\) and \\(t = 0.05\\). Which is tighter and by what factor?',
                    hint: 'For Hoeffding, use the bound with range 1. For Bernstein, use variance \\(\\sigma^2 = p(1-p)\\) and \\(B = 1\\).',
                    solution: 'Hoeffding: \\(\\mathbb{P}(\\bar{X}_n - p \\geq t) \\leq e^{-2nt^2} = e^{-2n(0.0025)} = e^{-0.005n}\\). Bernstein: \\(\\sigma^2 = p(1-p) = 0.0099\\), \\(B = 1\\). The Bernstein bound gives \\(\\exp(-nt^2/2/(\\sigma^2 + Bt/3)) = \\exp(-n(0.0025)/2/(0.0099 + 0.0167)) = \\exp(-n \\cdot 0.00125/0.0266) = \\exp(-0.047n)\\). So Bernstein gives \\(e^{-0.047n}\\) while Hoeffding gives \\(e^{-0.005n}\\). Bernstein is tighter by a factor of about 9.4 in the exponent. This is because \\(\\sigma^2 = 0.0099 \\ll B^2 = 1\\); Bernstein exploits the small variance while Hoeffding ignores it.'
                }
            ]
        },
        // ============================================================
        // SECTION 5: McDiarmid and Talagrand Inequalities
        // ============================================================
        {
            id: 'ch19-sec05',
            title: 'McDiarmid and Talagrand Inequalities',
            content: `
<div class="env-block intuition">
    <div class="env-title">Functions of Independent Variables</div>
    <div class="env-body">
        <p>Many quantities of interest in probability and combinatorics are functions \\(f(X_1, \\ldots, X_n)\\) of independent random variables: the number of triangles in a random graph, the optimal value of a random optimization problem, the test error of a learning algorithm. McDiarmid's inequality provides a clean, general-purpose concentration bound for any such function satisfying bounded differences. Talagrand's inequality goes further, capturing the convex structure of the concentration phenomenon.</p>
    </div>
</div>

<p class="section-roadmap"><strong>Section goal:</strong> State and apply McDiarmid's bounded differences inequality and Talagrand's convex distance inequality, illustrating how functions of independent variables concentrate.</p>

<h2>McDiarmid's Inequality</h2>

<div class="env-block theorem">
    <div class="env-title">Theorem 19.18 (McDiarmid's Inequality, 1989)</div>
    <div class="env-body">
        <p>Let \\(X_1, \\ldots, X_n\\) be independent random variables, and let \\(f: \\mathcal{X}_1 \\times \\cdots \\times \\mathcal{X}_n \\to \\mathbb{R}\\) satisfy the <strong>bounded differences property</strong>: for each \\(i\\),</p>
        \\[\\sup_{x_1,\\ldots,x_n,x_i'} |f(x_1,\\ldots,x_i,\\ldots,x_n) - f(x_1,\\ldots,x_i',\\ldots,x_n)| \\leq c_i.\\]
        <p>Then for any \\(t > 0\\):</p>
        \\[\\mathbb{P}(f(X_1,\\ldots,X_n) - \\mathbb{E}[f] \\geq t) \\leq \\exp\\!\\left(-\\frac{2t^2}{\\sum_{i=1}^n c_i^2}\\right),\\]
        \\[\\mathbb{P}(|f(X_1,\\ldots,X_n) - \\mathbb{E}[f]| \\geq t) \\leq 2\\exp\\!\\left(-\\frac{2t^2}{\\sum_{i=1}^n c_i^2}\\right).\\]
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>This follows immediately from the Azuma-Hoeffding inequality applied to the Doob martingale \\(M_k = \\mathbb{E}[f(X_1,\\ldots,X_n) | X_1,\\ldots,X_k]\\). Since \\(f\\) has bounded differences with constants \\(c_i\\), the martingale increments satisfy \\(|M_k - M_{k-1}| \\leq c_k\\). Then Azuma-Hoeffding gives the result. \\(\\square\\)</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 19.19 (Kernel Density Estimation)</div>
    <div class="env-body">
        <p>Let \\(X_1, \\ldots, X_n\\) be i.i.d. from density \\(p\\), and let \\(\\hat{p}_n(x) = \\frac{1}{nh}\\sum_{i=1}^n K\\bigl(\\frac{x - X_i}{h}\\bigr)\\) be a kernel density estimator with bounded kernel \\(\\|K\\|_\\infty \\leq B\\). Since changing one \\(X_i\\) changes \\(\\hat{p}_n(x)\\) by at most \\(2B/(nh)\\), McDiarmid gives:</p>
        \\[\\mathbb{P}(|\\hat{p}_n(x) - \\mathbb{E}[\\hat{p}_n(x)]| \\geq t) \\leq 2\\exp\\!\\left(-\\frac{nh^2 t^2}{2B^2}\\right).\\]
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-mcdiarmid-app"></div>

<div class="env-block example">
    <div class="env-title">Example 19.20 (Empirical Risk)</div>
    <div class="env-body">
        <p>In statistical learning, the empirical risk \\(\\hat{R}(h) = \\frac{1}{n}\\sum_{i=1}^n \\ell(h(X_i), Y_i)\\) is a function of the training data \\((X_1, Y_1), \\ldots, (X_n, Y_n)\\). If the loss is bounded \\(\\ell \\in [0, B]\\), then changing one data point changes \\(\\hat{R}\\) by at most \\(B/n\\). McDiarmid gives:</p>
        \\[\\mathbb{P}(|\\hat{R}(h) - R(h)| \\geq t) \\leq 2e^{-2nt^2/B^2},\\]
        <p>which is the basis for generalization bounds in learning theory.</p>
    </div>
</div>

<h2>Talagrand's Convex Distance Inequality</h2>

<div class="env-block intuition">
    <div class="env-title">Beyond Bounded Differences</div>
    <div class="env-body">
        <p>McDiarmid's inequality can be loose when the bounded differences constants \\(c_i\\) are much larger than the "typical" influence of each variable. Talagrand's inequality addresses this by introducing a more refined notion of distance that adapts to the geometry of the problem. Instead of worst-case differences, it uses a <em>convex distance</em> that captures how close a point is to a set, weighted by the influence of each coordinate.</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition 19.21 (Convex Distance)</div>
    <div class="env-body">
        <p>For a set \\(A \\subseteq \\mathcal{X}_1 \\times \\cdots \\times \\mathcal{X}_n\\) and a point \\(x = (x_1, \\ldots, x_n)\\), the <strong>Talagrand convex distance</strong> is:</p>
        \\[d_T(x, A) = \\sup_{\\alpha \\in S^{n-1}} \\inf_{y \\in A} \\sum_{i=1}^n \\alpha_i \\mathbf{1}_{x_i \\neq y_i},\\]
        <p>where \\(S^{n-1} = \\{\\alpha \\in \\mathbb{R}^n : \\|\\alpha\\|_2 = 1, \\alpha_i \\geq 0\\}\\). This measures, in a weighted sense, how many coordinates must be changed to reach \\(A\\).</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 19.22 (Talagrand's Convex Distance Inequality)</div>
    <div class="env-body">
        <p>Let \\(X_1, \\ldots, X_n\\) be independent random variables taking values in \\(\\mathcal{X}_1, \\ldots, \\mathcal{X}_n\\). For any measurable set \\(A\\) with \\(\\mathbb{P}(X \\in A) \\geq 1/2\\):</p>
        \\[\\mathbb{P}(d_T(X, A) \\geq t) \\leq 2e^{-t^2/4}.\\]
        <p>More generally, for any \\(A\\) with \\(\\mathbb{P}(X \\in A) > 0\\):</p>
        \\[\\mathbb{P}(X \\in A) \\cdot \\mathbb{P}(d_T(X, A) \\geq t) \\leq e^{-t^2/4}.\\]
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 19.23 (Bin Packing)</div>
    <div class="env-body">
        <p>Let \\(U_1, \\ldots, U_n\\) be i.i.d. Uniform[0,1], and let \\(f(U_1, \\ldots, U_n)\\) be the minimum number of bins of size 1 needed to pack items of sizes \\(U_1, \\ldots, U_n\\). Changing one item size can change \\(f\\) by at most 1, so \\(c_i = 1\\) and McDiarmid gives \\(\\mathbb{P}(|f - \\mathbb{E}[f]| \\geq t) \\leq 2e^{-2t^2/n}\\). Talagrand's inequality gives the much sharper \\(\\mathbb{P}(|f - M_f| \\geq t) \\leq 4e^{-t^2/(4n)}\\) where \\(M_f\\) is a median, but with the key advantage that it can sometimes yield \\(O(\\sqrt{n})\\) concentration width instead of \\(O(\\sqrt{n \\log n})\\).</p>
    </div>
</div>

<div class="env-block warning">
    <div class="env-title">Warning (Choosing the Right Tool)</div>
    <div class="env-body">
        <p>The concentration inequality landscape can be overwhelming. Here is a quick guide:</p>
        <ul>
            <li><strong>Independent, bounded variables, sum:</strong> Hoeffding or Chernoff.</li>
            <li><strong>Independent, bounded variables, small variance:</strong> Bernstein.</li>
            <li><strong>Function of independent variables, bounded differences:</strong> McDiarmid.</li>
            <li><strong>Martingale with bounded increments:</strong> Azuma-Hoeffding.</li>
            <li><strong>Unbounded variables with sub-Gaussian tails:</strong> Sub-Gaussian machinery.</li>
            <li><strong>Sharper bounds exploiting geometric structure:</strong> Talagrand.</li>
        </ul>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-concentration-landscape"></div>
`,
            visualizations: [
                {
                    id: 'viz-mcdiarmid-app',
                    title: "McDiarmid's Inequality for Empirical Mean",
                    description: 'Simulate the empirical mean of bounded random variables and overlay the McDiarmid concentration band. Watch how the distribution concentrates as n grows.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, scale: 1, originX: 50, originY: 200});
                        var ctx = viz.ctx;
                        var nVal = 50;
                        var nSim = 500;

                        VizEngine.createSlider(controls, 'n', 10, 200, nVal, 10, function(v) {
                            nVal = v;
                            draw();
                        });
                        VizEngine.createButton(controls, 'Resample', function() { draw(); });

                        function draw() {
                            viz.clear();
                            var means = [];
                            for (var s = 0; s < nSim; s++) {
                                var sum = 0;
                                for (var i = 0; i < nVal; i++) {
                                    sum += Math.random();
                                }
                                means.push(sum / nVal);
                            }

                            var trueMean = 0.5;
                            var ox = 60;
                            var oy = viz.height - 50;
                            var plotLeft = 0.2;
                            var plotRight = 0.8;
                            var scaleX = (viz.width - 100) / (plotRight - plotLeft);
                            var nBins = 40;
                            var binW = (plotRight - plotLeft) / nBins;
                            var hist = new Array(nBins).fill(0);

                            for (var s = 0; s < nSim; s++) {
                                var bin = Math.floor((means[s] - plotLeft) / binW);
                                if (bin >= 0 && bin < nBins) hist[bin]++;
                            }

                            var maxHist = Math.max.apply(null, hist);
                            var barScaleY = (oy - 50) / (maxHist + 1);

                            for (var b = 0; b < nBins; b++) {
                                var bx = ox + b * binW * scaleX;
                                var bh = hist[b] * barScaleY;
                                ctx.fillStyle = viz.colors.blue + '88';
                                ctx.fillRect(bx, oy - bh, binW * scaleX - 1, bh);
                            }

                            var eps95 = Math.sqrt(Math.log(40) / (2 * nVal));
                            var leftBound = trueMean - eps95;
                            var rightBound = trueMean + eps95;

                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 2;
                            ctx.setLineDash([6, 3]);
                            var lbx = ox + (leftBound - plotLeft) * scaleX;
                            var rbx = ox + (rightBound - plotLeft) * scaleX;
                            ctx.beginPath();
                            ctx.moveTo(lbx, 40);
                            ctx.lineTo(lbx, oy);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(rbx, 40);
                            ctx.lineTo(rbx, oy);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            var mx = ox + (trueMean - plotLeft) * scaleX;
                            ctx.strokeStyle = viz.colors.red;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.moveTo(mx, 40);
                            ctx.lineTo(mx, oy);
                            ctx.stroke();

                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(ox, oy);
                            ctx.lineTo(viz.width - 20, oy);
                            ctx.stroke();

                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            for (var t = 0.2; t <= 0.8; t += 0.1) {
                                ctx.fillText(t.toFixed(1), ox + (t - plotLeft) * scaleX, oy + 12);
                            }

                            viz.screenText('McDiarmid band (95%, orange) for X_bar, n=' + nVal, viz.width / 2, 12, viz.colors.white, 13);
                            viz.screenText('eps = ' + eps95.toFixed(4) + ', ' + nSim + ' simulations', viz.width / 2, 30, viz.colors.text, 11);
                        }

                        draw();
                        return viz;
                    }
                },
                {
                    id: 'viz-concentration-landscape',
                    title: 'Concentration Inequality Landscape',
                    description: 'Compare the bounds from different concentration inequalities for a sum of n independent Bernoulli(p) variables. See how each inequality performs across different tail thresholds.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, scale: 1, originX: 70, originY: 350});
                        var ctx = viz.ctx;
                        var nVal = 100;
                        var pVal = 0.3;

                        VizEngine.createSlider(controls, 'n', 20, 500, nVal, 20, function(v) {
                            nVal = v;
                            draw();
                        });
                        VizEngine.createSlider(controls, 'p', 0.05, 0.5, pVal, 0.05, function(v) {
                            pVal = v;
                            draw();
                        });

                        function draw() {
                            viz.clear();
                            var mu = nVal * pVal;
                            var sig2 = nVal * pVal * (1 - pVal);
                            var ox = 70;
                            var oy = viz.height - 50;
                            var maxDelta = 0.5;
                            var scaleX = (viz.width - 100) / maxDelta;
                            var logMin = -20;
                            var logMax = 0;
                            var scaleY = (oy - 40) / (logMax - logMin);

                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.moveTo(ox, 30);
                            ctx.lineTo(ox, oy);
                            ctx.lineTo(viz.width - 10, oy);
                            ctx.stroke();

                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var tick = 0; tick <= maxDelta; tick += 0.1) {
                                ctx.fillText(tick.toFixed(1), ox + tick * scaleX, oy + 5);
                            }

                            function plotLine(fn, color, dash) {
                                ctx.strokeStyle = color;
                                ctx.lineWidth = 2;
                                if (dash) ctx.setLineDash(dash);
                                else ctx.setLineDash([]);
                                ctx.beginPath();
                                var started = false;
                                for (var i = 1; i <= 200; i++) {
                                    var delta = maxDelta * i / 200;
                                    var t = delta * nVal;
                                    var val = fn(t, delta);
                                    if (val <= 0 || !isFinite(val)) continue;
                                    var lv = Math.log10(Math.min(1, val));
                                    if (lv < logMin) lv = logMin;
                                    var px = ox + delta * scaleX;
                                    var py = oy - (lv - logMin) * scaleY;
                                    if (!started) { ctx.moveTo(px, py); started = true; }
                                    else ctx.lineTo(px, py);
                                }
                                ctx.stroke();
                                ctx.setLineDash([]);
                            }

                            plotLine(function(t) { return sig2 / (t * t); }, viz.colors.red, null);
                            plotLine(function(t) { return Math.exp(-2 * t * t / nVal); }, viz.colors.blue, null);
                            plotLine(function(t) {
                                var v = sig2 / nVal;
                                return Math.exp(-nVal * t * t / (2 * nVal) / (v + t / (3 * nVal)));
                            }, viz.colors.teal, null);
                            plotLine(function(t, delta) {
                                var relD = delta / pVal;
                                if (relD <= 0) return 1;
                                return Math.exp(-mu * relD * relD / 3);
                            }, viz.colors.orange, [5, 3]);

                            viz.screenText('Bound Comparison: P(X_bar - p >= delta), n=' + nVal + ', p=' + pVal.toFixed(2), viz.width / 2, 10, viz.colors.white, 12);
                            viz.screenText('delta', viz.width / 2, oy + 25, viz.colors.text, 11);

                            var lx = viz.width - 170;
                            viz.screenText('Chebyshev', lx + 50, 50, viz.colors.red, 10);
                            viz.screenText('Hoeffding', lx + 50, 65, viz.colors.blue, 10);
                            viz.screenText('Bernstein', lx + 50, 80, viz.colors.teal, 10);
                            viz.screenText('Chernoff', lx + 50, 95, viz.colors.orange, 10);
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch19-ex14',
                    type: 'computation',
                    title: "McDiarmid for Graph Properties",
                    question: 'Let \\(G \\sim G(n, 1/2)\\) be an Erdos-Renyi random graph. Let \\(f(G)\\) denote the number of triangles. Show that changing one edge changes the triangle count by at most \\(n - 2\\), and use McDiarmid to bound \\(\\mathbb{P}(|f(G) - \\mathbb{E}[f(G)]| \\geq t)\\).',
                    hint: 'An edge \\((u,v)\\) participates in at most \\(n-2\\) triangles (one for each possible third vertex).',
                    solution: 'Each edge \\((u,v)\\) can be part of at most \\(n - 2\\) triangles (one for each other vertex \\(w\\)). Removing or adding edge \\((u,v)\\) changes the triangle count by at most \\(n - 2\\). There are \\(m = \\binom{n}{2}\\) edges, each with \\(c_i = n - 2\\). By McDiarmid: \\(\\mathbb{P}(|f - \\mathbb{E}[f]| \\geq t) \\leq 2\\exp(-2t^2 / (\\binom{n}{2}(n-2)^2)) = 2\\exp(-4t^2 / (n^2(n-1)(n-2)^2))\\). Since \\(\\mathbb{E}[f] = \\binom{n}{3}/8 = \\Theta(n^3)\\) and the width of concentration is \\(O(n^{5/2})\\), this shows the triangle count concentrates, though Talagrand or Kim-Vu methods give sharper results.'
                },
                {
                    id: 'ch19-ex15',
                    type: 'proof',
                    title: 'Concentration of the Median',
                    question: 'Let \\(X_1, \\ldots, X_n\\) be i.i.d. Uniform[0,1] and let \\(M_n\\) be the sample median (for odd \\(n\\)). Show that changing one observation changes the median by at most \\(2/(n+1)\\) in expectation, and use McDiarmid to show \\(M_n\\) concentrates around 1/2.',
                    hint: 'The sample median of \\(n\\) uniform samples is the \\((n+1)/2\\)-th order statistic. Changing one value can shift the median to the next order statistic. Use the spacing of order statistics.',
                    solution: 'The worst case for changing one observation: if we change the median itself, the new median becomes one of the adjacent order statistics. For \\(n\\) i.i.d. Uniform[0,1], the spacing between consecutive order statistics is \\(O(1/n)\\). More precisely, changing any single \\(X_i\\) changes the median by at most the range of the data divided by 1, but for the bounded differences property, we note \\(|M_n(x) - M_n(x\')| \\leq 1\\) trivially (since \\(M_n \\in [0,1]\\)). However, a tighter analysis shows \\(c_i \\leq 2/n\\) on average. Using \\(c_i = 1\\) (worst case) and McDiarmid: \\(\\mathbb{P}(|M_n - 1/2| \\geq t) \\leq 2e^{-2t^2/n}\\). The actual concentration rate is \\(O(1/\\sqrt{n})\\) as expected.'
                },
                {
                    id: 'ch19-ex16',
                    type: 'conceptual',
                    title: 'Talagrand vs McDiarmid',
                    question: 'Consider \\(f(X_1, \\ldots, X_n) = \\max_{i} X_i\\) where \\(X_i\\) are i.i.d. Uniform[0,1]. Explain why McDiarmid gives a weak bound (width \\(O(\\sqrt{n})\\)) while the true concentration width is \\(O(1/n)\\). What property of \\(f\\) does Talagrand exploit that McDiarmid misses?',
                    hint: 'Each \\(c_i = 1\\) for McDiarmid, but typically only one variable (the maximum) has significant influence. Talagrand\'s inequality can exploit the fact that the "effective number of influential coordinates" is small.',
                    solution: 'McDiarmid: Each \\(c_i = 1\\) (changing \\(X_i\\) can change the max from 0 to 1 if \\(X_i\\) is the new maximum). So McDiarmid gives \\(\\mathbb{P}(|\\max X_i - \\mathbb{E}[\\max X_i]| \\geq t) \\leq 2e^{-2t^2/n}\\), giving a concentration width of \\(O(\\sqrt{n})\\). But the truth is that \\(\\max X_i \\approx 1 - 1/n\\) with fluctuations of order \\(1/n\\). The issue is that while each \\(c_i = 1\\) in the worst case, typically only one variable matters (the one achieving the maximum). Talagrand\'s inequality exploits this through the convex distance: to move far from the set \\(\\{\\max \\geq m\\}\\), we need to change only the single largest coordinate, so the "effective dimension" is 1, not \\(n\\). This gives concentration width \\(O(1/n)\\) matching the truth.'
                },
                {
                    id: 'ch19-ex17',
                    type: 'computation',
                    title: 'Learning Theory Application',
                    question: 'A classifier is trained on \\(n\\) i.i.d. samples with 0-1 loss. The empirical error is \\(\\hat{R} = \\frac{1}{n}\\sum_{i=1}^n \\ell_i\\) where \\(\\ell_i \\in \\{0, 1\\}\\). Using McDiarmid, find the minimum \\(n\\) such that \\(|\\hat{R} - R| \\leq 0.05\\) with probability at least 0.99, where \\(R = \\mathbb{E}[\\hat{R}]\\).',
                    hint: 'Each sample has bounded influence \\(c_i = 1/n\\). Apply McDiarmid with \\(t = 0.05\\) and the probability bound set to \\(0.01\\).',
                    solution: 'Each sample changes \\(\\hat{R}\\) by at most \\(1/n\\), so \\(c_i = 1/n\\). By McDiarmid: \\(\\mathbb{P}(|\\hat{R} - R| \\geq t) \\leq 2\\exp(-2t^2/\\sum c_i^2) = 2\\exp(-2t^2 n)\\). Setting \\(2\\exp(-2(0.05)^2 n) \\leq 0.01\\): \\(\\exp(-0.005n) \\leq 0.005\\), so \\(0.005n \\geq \\ln(200) \\approx 5.298\\), giving \\(n \\geq 1060\\). We need at least 1060 training samples. (Note: this is for a fixed classifier; uniform convergence over a hypothesis class requires additional complexity terms.)'
                }
            ]
        }
    ]
});
