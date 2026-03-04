window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch08',
    number: 8,
    title: 'Laws of Large Numbers',
    subtitle: 'Weak and strong laws, Kolmogorov\'s inequality, and Kronecker\'s lemma',
    sections: [
        // ================================================================
        // Section 1: The Weak Law of Large Numbers
        // ================================================================
        {
            id: 'ch08-sec01',
            title: 'The Weak Law of Large Numbers',
            content: `
<h2>The Weak Law of Large Numbers</h2>

<div class="env-block motivation">
    <div class="env-title">Chapter Overview</div>
    <div class="env-body">
        <p>The Laws of Large Numbers are among the most fundamental results in probability theory. They formalize the intuitive notion that averages of many independent observations should be close to the expected value. This chapter develops both the weak law (convergence in probability) and the strong law (almost sure convergence), along with the key technical tools that power their proofs: Kolmogorov's maximal inequality and Kronecker's lemma. We conclude with Kolmogorov's three-series theorem, which completely characterizes the convergence of random series.</p>
    </div>
</div>

<p>We begin with the Weak Law of Large Numbers (WLLN), which asserts that the sample average converges in probability to the mean. The simplest proof uses Chebyshev's inequality under a finite variance assumption, but the result actually holds under much weaker conditions.</p>

<div class="env-block definition">
    <div class="env-title">Definition 8.1 (Sample Average)</div>
    <div class="env-body">
        <p>Let \\(X_1, X_2, \\ldots\\) be a sequence of random variables. The <strong>sample average</strong> (or empirical mean) based on the first \\(n\\) observations is</p>
        \\[\\bar{X}_n = \\frac{1}{n}\\sum_{k=1}^{n} X_k.\\]
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 8.2 (WLLN, Chebyshev Version)</div>
    <div class="env-body">
        <p>Let \\(X_1, X_2, \\ldots\\) be pairwise uncorrelated random variables with common mean \\(\\mu = \\mathbb{E}[X_k]\\) and uniformly bounded variances, i.e., there exists \\(C > 0\\) such that \\(\\operatorname{Var}(X_k) \\leq C\\) for all \\(k\\). Then</p>
        \\[\\bar{X}_n \\xrightarrow{P} \\mu \\quad \\text{as } n \\to \\infty.\\]
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>We have \\(\\mathbb{E}[\\bar{X}_n] = \\mu\\). Since the \\(X_k\\) are pairwise uncorrelated,</p>
        \\[\\operatorname{Var}(\\bar{X}_n) = \\frac{1}{n^2}\\sum_{k=1}^{n}\\operatorname{Var}(X_k) \\leq \\frac{nC}{n^2} = \\frac{C}{n}.\\]
        <p>By Chebyshev's inequality, for any \\(\\varepsilon > 0\\),</p>
        \\[P(|\\bar{X}_n - \\mu| \\geq \\varepsilon) \\leq \\frac{\\operatorname{Var}(\\bar{X}_n)}{\\varepsilon^2} \\leq \\frac{C}{n\\varepsilon^2} \\to 0.\\]
        <div class="qed">&#8718;</div>
    </div>
</div>

<div class="env-block intuition">
    <div class="env-title">Intuition</div>
    <div class="env-body">
        <p>The variance of the sample average shrinks at rate \\(1/n\\). The Chebyshev bound then forces the probability of any fixed-size deviation from the mean to vanish. The key insight: averaging reduces fluctuations because independent noise tends to cancel out.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="wlln-viz"></div>

<p>The Chebyshev-based proof requires finite variance. A remarkable result shows that only a finite first moment is actually needed, using truncation.</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 8.3 (WLLN, Khintchine's Version)</div>
    <div class="env-body">
        <p>Let \\(X_1, X_2, \\ldots\\) be i.i.d. random variables with \\(\\mathbb{E}[|X_1|] < \\infty\\). Set \\(\\mu = \\mathbb{E}[X_1]\\). Then</p>
        \\[\\bar{X}_n \\xrightarrow{P} \\mu.\\]
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof Sketch (Truncation Method)</div>
    <div class="env-body">
        <p>Define the truncated variables \\(Y_k = X_k \\mathbf{1}_{\\{|X_k| \\leq n\\}}\\). Then:</p>
        <p><strong>Step 1</strong>. Show \\(P(\\bar{X}_n \\neq \\bar{Y}_n) \\to 0\\): By a union bound,</p>
        \\[P(\\bar{X}_n \\neq \\bar{Y}_n) \\leq \\sum_{k=1}^n P(|X_k| > n) = nP(|X_1| > n).\\]
        <p>Since \\(\\mathbb{E}[|X_1|] < \\infty\\), we have \\(nP(|X_1|>n) \\to 0\\) (a standard consequence of integrability).</p>
        <p><strong>Step 2</strong>. Show \\(\\mathbb{E}[Y_1] \\to \\mu\\): By dominated convergence, \\(\\mathbb{E}[X_1 \\mathbf{1}_{\\{|X_1| \\leq n\\}}] \\to \\mathbb{E}[X_1] = \\mu\\).</p>
        <p><strong>Step 3</strong>. Apply Chebyshev to \\(\\bar{Y}_n\\): Since \\(|Y_k| \\leq n\\), we have \\(\\operatorname{Var}(Y_k) \\leq \\mathbb{E}[Y_k^2] \\leq n\\mathbb{E}[|X_1|]\\), giving</p>
        \\[\\operatorname{Var}(\\bar{Y}_n) \\leq \\frac{\\mathbb{E}[|X_1|]}{n} \\to 0.\\]
        <p>Combining these three steps yields \\(\\bar{X}_n \\xrightarrow{P} \\mu\\).</p>
        <div class="qed">&#8718;</div>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Remark: The Truncation Technique</div>
    <div class="env-body">
        <p>Truncation is one of the most powerful ideas in probability. By "clipping" the random variables at a level that grows with \\(n\\), we can ensure bounded variance while introducing only a negligible error. This technique recurs throughout the proofs of limit theorems.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="truncation-viz"></div>

<div class="env-block example">
    <div class="env-title">Example 8.4 (WLLN Fails Without Integrability)</div>
    <div class="env-body">
        <p>Let \\(X_1, X_2, \\ldots\\) be i.i.d. Cauchy random variables with density \\(f(x) = \\frac{1}{\\pi(1+x^2)}\\). Since \\(\\mathbb{E}[|X_1|] = \\infty\\), the WLLN does not apply, and indeed \\(\\bar{X}_n\\) has the same Cauchy distribution for every \\(n\\). The sample average does not stabilize at all.</p>
    </div>
</div>
`,
            visualizations: [
                {
                    id: 'wlln-viz',
                    title: 'Weak Law: Sample Average Convergence',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, originX: 60, originY: 200, scale: 1});
                        var numPaths = 8;
                        var maxN = 500;
                        var dist = 'normal';

                        function generateSample(distribution) {
                            if (distribution === 'normal') {
                                var u1 = Math.random(), u2 = Math.random();
                                return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
                            } else if (distribution === 'uniform') {
                                return Math.random() * 2 - 1;
                            } else if (distribution === 'exponential') {
                                return -Math.log(Math.random()) - 1;
                            }
                            return Math.random() - 0.5;
                        }

                        var paths = [];
                        function regenerate() {
                            paths = [];
                            for (var p = 0; p < numPaths; p++) {
                                var sums = [0];
                                for (var i = 1; i <= maxN; i++) {
                                    sums.push(sums[i-1] + generateSample(dist));
                                }
                                paths.push(sums);
                            }
                        }
                        regenerate();

                        var colors = [viz.colors.blue, viz.colors.teal, viz.colors.orange, viz.colors.green,
                                      viz.colors.purple, viz.colors.red, viz.colors.yellow, viz.colors.pink];

                        function draw(nMax) {
                            viz.clear();
                            var ctx = viz.ctx;
                            var leftPad = 60;
                            var rightPad = 20;
                            var topPad = 30;
                            var botPad = 50;
                            var plotW = viz.width - leftPad - rightPad;
                            var plotH = viz.height - topPad - botPad;

                            // axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(leftPad, topPad);
                            ctx.lineTo(leftPad, topPad + plotH);
                            ctx.lineTo(leftPad + plotW, topPad + plotH);
                            ctx.stroke();

                            // y-axis labels
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'right';
                            ctx.textBaseline = 'middle';
                            var yVals = [-2, -1, 0, 1, 2];
                            for (var yi = 0; yi < yVals.length; yi++) {
                                var yy = yVals[yi];
                                var sy = topPad + plotH / 2 - yy * (plotH / 4);
                                ctx.fillText(yy.toFixed(0), leftPad - 6, sy);
                                ctx.strokeStyle = viz.colors.grid;
                                ctx.lineWidth = 0.5;
                                ctx.beginPath();
                                ctx.moveTo(leftPad, sy);
                                ctx.lineTo(leftPad + plotW, sy);
                                ctx.stroke();
                            }

                            // x-axis labels
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            var step = Math.max(50, Math.round(nMax / 5 / 50) * 50);
                            for (var x = step; x <= nMax; x += step) {
                                var sx = leftPad + (x / nMax) * plotW;
                                ctx.fillStyle = viz.colors.text;
                                ctx.fillText(x, sx, topPad + plotH + 6);
                            }

                            // zero line
                            ctx.strokeStyle = viz.colors.white + '44';
                            ctx.lineWidth = 1.5;
                            ctx.setLineDash([4, 4]);
                            var zeroY = topPad + plotH / 2;
                            ctx.beginPath();
                            ctx.moveTo(leftPad, zeroY);
                            ctx.lineTo(leftPad + plotW, zeroY);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // draw paths
                            for (var p = 0; p < numPaths; p++) {
                                ctx.strokeStyle = colors[p % colors.length];
                                ctx.lineWidth = 1.2;
                                ctx.beginPath();
                                for (var i = 1; i <= nMax; i++) {
                                    var avg = paths[p][i] / i;
                                    var px = leftPad + (i / nMax) * plotW;
                                    var py = topPad + plotH / 2 - avg * (plotH / 4);
                                    py = Math.max(topPad, Math.min(topPad + plotH, py));
                                    if (i === 1) ctx.moveTo(px, py);
                                    else ctx.lineTo(px, py);
                                }
                                ctx.stroke();
                            }

                            // title
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Sample averages converging to the mean (n = ' + nMax + ')', viz.width / 2, 16);
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.fillText('n', leftPad + plotW / 2, topPad + plotH + 30);
                        }

                        draw(maxN);

                        VizEngine.createSlider(controls, 'Max n', 20, 500, maxN, 10, function(v) {
                            maxN = Math.round(v);
                            draw(maxN);
                        });

                        VizEngine.createButton(controls, 'Regenerate Paths', function() {
                            regenerate();
                            draw(maxN);
                        });

                        return viz;
                    }
                },
                {
                    id: 'truncation-viz',
                    title: 'Truncation Method Visualization',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, originX: 350, originY: 320, scale: 40});
                        var level = 3;

                        function draw(c) {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            // Draw normal density
                            viz.drawFunction(function(x) {
                                return Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI) * 5;
                            }, -8, 8, viz.colors.blue, 2);

                            // Shade truncated region
                            var ctx = viz.ctx;
                            ctx.fillStyle = viz.colors.teal + '33';
                            ctx.beginPath();
                            var steps = 200;
                            var xMin = -c, xMax = c;
                            for (var i = 0; i <= steps; i++) {
                                var x = xMin + (xMax - xMin) * i / steps;
                                var y = Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI) * 5;
                                var pt = viz.toScreen(x, y);
                                if (i === 0) ctx.moveTo(pt[0], pt[1]);
                                else ctx.lineTo(pt[0], pt[1]);
                            }
                            var base = viz.toScreen(c, 0);
                            ctx.lineTo(base[0], base[1]);
                            base = viz.toScreen(-c, 0);
                            ctx.lineTo(base[0], base[1]);
                            ctx.closePath();
                            ctx.fill();

                            // Truncation lines
                            viz.drawSegment(-c, 0, -c, 2.5, viz.colors.red, 2, true);
                            viz.drawSegment(c, 0, c, 2.5, viz.colors.red, 2, true);

                            viz.drawText('Truncation at |x| = ' + c.toFixed(1), 0, 2.0, viz.colors.white, 13);
                            viz.drawText('Retained region (shaded)', 0, 1.6, viz.colors.teal, 11);

                            // Labels for tails
                            if (c < 5) {
                                viz.drawText('tail', -c - 1.5, 0.6, viz.colors.red, 11);
                                viz.drawText('tail', c + 1.5, 0.6, viz.colors.red, 11);
                            }
                        }

                        draw(level);

                        VizEngine.createSlider(controls, 'Truncation level c', 0.5, 6, level, 0.1, function(v) {
                            level = v;
                            draw(level);
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch08-ex01',
                    type: 'proof',
                    difficulty: 2,
                    question: 'Let \\(X_1, X_2, \\ldots\\) be i.i.d. with \\(\\mathbb{E}[X_1] = 0\\) and \\(\\mathbb{E}[X_1^4] < \\infty\\). Show that \\(\\bar{X}_n \\to 0\\) in \\(L^2\\).',
                    hint: 'Compute \\(\\mathbb{E}[\\bar{X}_n^2]\\) using pairwise uncorrelatedness.',
                    solution: 'Since the \\(X_k\\) are i.i.d. with mean 0, \\(\\mathbb{E}[\\bar{X}_n^2] = \\frac{1}{n^2}\\sum_{k=1}^n \\operatorname{Var}(X_k) = \\frac{\\sigma^2}{n} \\to 0\\).'
                },
                {
                    id: 'ch08-ex02',
                    type: 'computation',
                    difficulty: 2,
                    question: 'Let \\(X_1, X_2, \\ldots\\) be independent with \\(X_k \\sim \\text{Uniform}(0, k)\\). Does the WLLN apply to \\(\\bar{X}_n - \\mathbb{E}[\\bar{X}_n]\\)? Find conditions under which \\(\\operatorname{Var}(\\bar{X}_n) \\to 0\\).',
                    hint: 'Compute \\(\\operatorname{Var}(X_k) = k^2/12\\) and check whether \\(\\frac{1}{n^2}\\sum \\operatorname{Var}(X_k) \\to 0\\).',
                    solution: 'We have \\(\\operatorname{Var}(X_k) = k^2/12\\), so \\(\\operatorname{Var}(\\bar{X}_n) = \\frac{1}{n^2}\\sum_{k=1}^n \\frac{k^2}{12} \\approx \\frac{n}{36}\\), which diverges. The Chebyshev WLLN does not apply.'
                },
                {
                    id: 'ch08-ex03',
                    type: 'proof',
                    difficulty: 3,
                    question: 'Show that if \\(\\mathbb{E}[|X_1|] < \\infty\\), then \\(nP(|X_1| > n) \\to 0\\) as \\(n \\to \\infty\\).',
                    hint: 'Use the fact that \\(nP(|X_1|>n) \\leq \\mathbb{E}[|X_1|\\mathbf{1}_{\\{|X_1|>n\\}}]\\) and apply dominated convergence.',
                    solution: 'We have \\(nP(|X_1|>n) \\leq \\mathbb{E}[|X_1|\\mathbf{1}_{\\{|X_1|>n\\}}]\\). Since \\(|X_1|\\mathbf{1}_{\\{|X_1|>n\\}} \\leq |X_1| \\in L^1\\) and \\(|X_1|\\mathbf{1}_{\\{|X_1|>n\\}} \\to 0\\) a.s., dominated convergence gives the result.'
                },
                {
                    id: 'ch08-ex04',
                    type: 'conceptual',
                    difficulty: 1,
                    question: 'Explain intuitively why the sample mean of i.i.d. Cauchy random variables does not converge in probability to any constant.',
                    hint: 'Think about what happens when you average Cauchy variables. What distribution does the average have?',
                    solution: 'If \\(X_1,\\ldots,X_n\\) are i.i.d. standard Cauchy, then \\(\\bar{X}_n\\) is again standard Cauchy (a property of the Cauchy distribution via characteristic functions). The distribution does not concentrate, so no convergence to a constant is possible.'
                }
            ]
        },
        // ================================================================
        // Section 2: Kolmogorov's Inequality
        // ================================================================
        {
            id: 'ch08-sec02',
            title: 'Kolmogorov\'s Inequality',
            content: `
<h2>Kolmogorov's Inequality</h2>

<p>To prove the Strong Law of Large Numbers, we need a maximal inequality that controls the maximum of partial sums, not just a single partial sum. Kolmogorov's inequality is a significant strengthening of Chebyshev's inequality for independent summands.</p>

<div class="env-block definition">
    <div class="env-title">Definition 8.5 (Partial Sums)</div>
    <div class="env-body">
        <p>For random variables \\(X_1, \\ldots, X_n\\), define the partial sums</p>
        \\[S_k = \\sum_{i=1}^{k} X_i, \\quad k = 0, 1, \\ldots, n,\\]
        <p>with the convention \\(S_0 = 0\\).</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 8.6 (Kolmogorov's Maximal Inequality)</div>
    <div class="env-body">
        <p>Let \\(X_1, \\ldots, X_n\\) be independent random variables with \\(\\mathbb{E}[X_k] = 0\\) and \\(\\mathbb{E}[X_k^2] < \\infty\\) for each \\(k\\). Then for any \\(\\varepsilon > 0\\),</p>
        \\[P\\!\\left(\\max_{1 \\leq k \\leq n} |S_k| \\geq \\varepsilon\\right) \\leq \\frac{\\operatorname{Var}(S_n)}{\\varepsilon^2} = \\frac{\\sum_{k=1}^n \\operatorname{Var}(X_k)}{\\varepsilon^2}.\\]
    </div>
</div>

<div class="env-block intuition">
    <div class="env-title">Intuition</div>
    <div class="env-body">
        <p>Chebyshev's inequality bounds \\(P(|S_n| \\geq \\varepsilon)\\) by \\(\\operatorname{Var}(S_n)/\\varepsilon^2\\). Kolmogorov's inequality achieves the <em>same bound</em> for the much larger event \\(\\{\\max_{k \\leq n} |S_k| \\geq \\varepsilon\\}\\). This is possible because the independence structure prevents partial sums from consistently drifting far from zero; if \\(S_k\\) reaches \\(\\varepsilon\\), the future increments are centered, so \\(S_n\\) tends to remain large enough to "pay for" the earlier excursion.</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof of Kolmogorov's Inequality</div>
    <div class="env-body">
        <p>Define the stopping index: let \\(A_k = \\{|S_k| \\geq \\varepsilon\\} \\cap \\bigcap_{j=1}^{k-1}\\{|S_j| < \\varepsilon\\}\\) be the event that the partial sums first reach \\(\\varepsilon\\) at step \\(k\\). The sets \\(A_1, \\ldots, A_n\\) are disjoint and</p>
        \\[\\left\\{\\max_{1 \\leq k \\leq n}|S_k| \\geq \\varepsilon\\right\\} = \\bigcup_{k=1}^n A_k.\\]
        <p>Now observe that</p>
        \\[\\operatorname{Var}(S_n) = \\mathbb{E}[S_n^2] \\geq \\sum_{k=1}^n \\mathbb{E}[S_n^2 \\mathbf{1}_{A_k}].\\]
        <p>On the event \\(A_k\\), write \\(S_n = S_k + (S_n - S_k)\\). Then</p>
        \\[S_n^2 = S_k^2 + 2S_k(S_n - S_k) + (S_n - S_k)^2 \\geq S_k^2 + 2S_k(S_n - S_k).\\]
        <p>Taking expectations on \\(A_k\\):</p>
        \\[\\mathbb{E}[S_n^2 \\mathbf{1}_{A_k}] \\geq \\mathbb{E}[S_k^2 \\mathbf{1}_{A_k}] + 2\\mathbb{E}[S_k(S_n - S_k)\\mathbf{1}_{A_k}].\\]
        <p>The crucial step: \\(S_k \\mathbf{1}_{A_k}\\) is measurable with respect to \\(\\sigma(X_1, \\ldots, X_k)\\), and \\(S_n - S_k = X_{k+1} + \\cdots + X_n\\) is independent of this sigma-algebra. Since \\(\\mathbb{E}[S_n - S_k] = 0\\),</p>
        \\[\\mathbb{E}[S_k(S_n - S_k)\\mathbf{1}_{A_k}] = 0.\\]
        <p>Therefore \\(\\mathbb{E}[S_n^2 \\mathbf{1}_{A_k}] \\geq \\mathbb{E}[S_k^2 \\mathbf{1}_{A_k}] \\geq \\varepsilon^2 P(A_k)\\). Summing over \\(k\\):</p>
        \\[\\operatorname{Var}(S_n) \\geq \\varepsilon^2 \\sum_{k=1}^n P(A_k) = \\varepsilon^2 P\\!\\left(\\max_{1 \\leq k \\leq n}|S_k| \\geq \\varepsilon\\right).\\]
        <div class="qed">&#8718;</div>
    </div>
</div>

<div class="viz-placeholder" data-viz="kolmogorov-ineq-viz"></div>

<div class="env-block corollary">
    <div class="env-title">Corollary 8.7 (One-Sided Version)</div>
    <div class="env-body">
        <p>Under the same hypotheses,</p>
        \\[P\\!\\left(\\max_{1 \\leq k \\leq n} S_k \\geq \\varepsilon\\right) \\leq \\frac{\\operatorname{Var}(S_n)}{\\varepsilon^2}.\\]
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Remark: Comparison with Doob's Inequality</div>
    <div class="env-body">
        <p>Since \\((S_k)\\) is a martingale (when the \\(X_k\\) have mean zero), Kolmogorov's inequality can be seen as a special case of Doob's maximal inequality. In the martingale framework, the result generalizes beyond independent increments to any \\(L^2\\) martingale.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 8.8</div>
    <div class="env-body">
        <p>Let \\(X_1, \\ldots, X_{100}\\) be independent with \\(\\mathbb{E}[X_k] = 0\\) and \\(\\operatorname{Var}(X_k) = 1\\). Kolmogorov's inequality gives</p>
        \\[P\\!\\left(\\max_{1 \\leq k \\leq 100} |S_k| \\geq 20\\right) \\leq \\frac{100}{400} = 0.25.\\]
        <p>Chebyshev applied only to \\(S_{100}\\) would give \\(P(|S_{100}| \\geq 20) \\leq 0.25\\), but it says nothing about the maximum. Kolmogorov's bound simultaneously controls all 100 partial sums at the same cost.</p>
    </div>
</div>
`,
            visualizations: [
                {
                    id: 'kolmogorov-ineq-viz',
                    title: 'Kolmogorov\'s Maximal Inequality',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, originX: 60, originY: 200, scale: 1});
                        var n = 100;
                        var eps = 15;
                        var numPaths = 50;

                        function generatePath(nSteps) {
                            var sums = [0];
                            for (var i = 1; i <= nSteps; i++) {
                                var u1 = Math.random(), u2 = Math.random();
                                var z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
                                sums.push(sums[i-1] + z);
                            }
                            return sums;
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var leftPad = 60, rightPad = 20, topPad = 30, botPad = 50;
                            var plotW = viz.width - leftPad - rightPad;
                            var plotH = viz.height - topPad - botPad;
                            var yRange = eps * 2;

                            // axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(leftPad, topPad);
                            ctx.lineTo(leftPad, topPad + plotH);
                            ctx.lineTo(leftPad + plotW, topPad + plotH);
                            ctx.stroke();

                            // epsilon bands
                            var epsScreenTop = topPad + plotH / 2 - (eps / yRange) * plotH;
                            var epsScreenBot = topPad + plotH / 2 + (eps / yRange) * plotH;
                            ctx.fillStyle = viz.colors.red + '15';
                            ctx.fillRect(leftPad, topPad, plotW, epsScreenTop - topPad);
                            ctx.fillRect(leftPad, epsScreenBot, plotW, topPad + plotH - epsScreenBot);

                            ctx.strokeStyle = viz.colors.red;
                            ctx.lineWidth = 1;
                            ctx.setLineDash([5, 5]);
                            ctx.beginPath();
                            ctx.moveTo(leftPad, epsScreenTop);
                            ctx.lineTo(leftPad + plotW, epsScreenTop);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(leftPad, epsScreenBot);
                            ctx.lineTo(leftPad + plotW, epsScreenBot);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // zero line
                            var zeroY = topPad + plotH / 2;
                            ctx.strokeStyle = viz.colors.white + '33';
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(leftPad, zeroY);
                            ctx.lineTo(leftPad + plotW, zeroY);
                            ctx.stroke();

                            // generate and draw paths
                            var crossCount = 0;
                            for (var p = 0; p < numPaths; p++) {
                                var path = generatePath(n);
                                var maxVal = 0;
                                for (var i = 0; i <= n; i++) {
                                    if (Math.abs(path[i]) > maxVal) maxVal = Math.abs(path[i]);
                                }
                                var crossed = maxVal >= eps;
                                if (crossed) crossCount++;

                                ctx.strokeStyle = crossed ? (viz.colors.red + '88') : (viz.colors.blue + '44');
                                ctx.lineWidth = crossed ? 1.2 : 0.8;
                                ctx.beginPath();
                                for (var i = 0; i <= n; i++) {
                                    var px = leftPad + (i / n) * plotW;
                                    var py = topPad + plotH / 2 - (path[i] / yRange) * plotH;
                                    py = Math.max(topPad, Math.min(topPad + plotH, py));
                                    if (i === 0) ctx.moveTo(px, py);
                                    else ctx.lineTo(px, py);
                                }
                                ctx.stroke();
                            }

                            // labels
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Kolmogorov Maximal Inequality: max|S_k| vs threshold', viz.width / 2, 16);

                            ctx.font = '11px -apple-system,sans-serif';
                            var empirical = crossCount / numPaths;
                            var bound = n / (eps * eps);
                            ctx.fillStyle = viz.colors.teal;
                            ctx.textAlign = 'left';
                            ctx.fillText('Empirical P(max|S_k| >= ' + eps + ') = ' + empirical.toFixed(3), leftPad + 10, topPad + plotH + 20);
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText('Kolmogorov bound: Var(S_n)/eps^2 = ' + bound.toFixed(3), leftPad + 10, topPad + plotH + 36);

                            // legend
                            ctx.fillStyle = viz.colors.red;
                            ctx.textAlign = 'right';
                            ctx.fillText('+/- eps = ' + eps, leftPad + plotW - 5, epsScreenTop - 5);
                        }

                        draw();

                        VizEngine.createSlider(controls, 'Threshold eps', 5, 30, eps, 1, function(v) {
                            eps = Math.round(v);
                            draw();
                        });

                        VizEngine.createButton(controls, 'Resample', function() {
                            draw();
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch08-ex05',
                    type: 'proof',
                    difficulty: 3,
                    question: 'Prove Kolmogorov\'s inequality for the one-sided version: \\(P(\\max_{1 \\leq k \\leq n} S_k \\geq \\varepsilon) \\leq \\frac{\\operatorname{Var}(S_n)}{\\varepsilon^2 + \\operatorname{Var}(S_n)}\\) when the \\(X_k\\) are symmetric.',
                    hint: 'Use the two-sided Kolmogorov inequality and the symmetry of the partial sums.',
                    solution: 'By symmetry, \\(P(\\max S_k \\geq \\varepsilon) = P(\\max(-S_k) \\geq \\varepsilon) \\leq P(\\max|S_k| \\geq \\varepsilon) \\leq \\operatorname{Var}(S_n)/\\varepsilon^2\\). For the sharper bound, use Etemadi\'s approach with the reflection principle for symmetric walks.'
                },
                {
                    id: 'ch08-ex06',
                    type: 'computation',
                    difficulty: 2,
                    question: 'Let \\(X_1, \\ldots, X_{400}\\) be independent with mean 0 and variance 4. Use Kolmogorov\'s inequality to bound \\(P(\\max_{1 \\leq k \\leq 400} |S_k| \\geq 100)\\).',
                    hint: 'Compute \\(\\operatorname{Var}(S_{400})\\) and apply the inequality directly.',
                    solution: '\\(\\operatorname{Var}(S_{400}) = 400 \\times 4 = 1600\\). Kolmogorov: \\(P(\\max|S_k| \\geq 100) \\leq 1600/10000 = 0.16\\).'
                },
                {
                    id: 'ch08-ex07',
                    type: 'proof',
                    difficulty: 3,
                    question: 'Show that if \\(X_1, X_2, \\ldots\\) are independent with \\(\\mathbb{E}[X_k] = 0\\) and \\(\\sum_{k=1}^\\infty \\operatorname{Var}(X_k) < \\infty\\), then \\(S_n\\) converges a.s.',
                    hint: 'Apply Kolmogorov\'s inequality to the tail sum \\(S_n - S_m\\) for \\(n > m\\), and use the Cauchy criterion for a.s. convergence.',
                    solution: 'For \\(n > m\\), \\(P(\\max_{m < k \\leq n}|S_k - S_m| \\geq \\varepsilon) \\leq \\frac{1}{\\varepsilon^2}\\sum_{k=m+1}^n \\operatorname{Var}(X_k)\\). Letting \\(n \\to \\infty\\), the tail of the convergent series tends to 0, so \\((S_n)\\) is a.s. Cauchy, hence a.s. convergent.'
                }
            ]
        },
        // ================================================================
        // Section 3: The Strong Law of Large Numbers
        // ================================================================
        {
            id: 'ch08-sec03',
            title: 'The Strong Law of Large Numbers',
            content: `
<h2>The Strong Law of Large Numbers</h2>

<p>The Strong Law of Large Numbers (SLLN) strengthens the WLLN from convergence in probability to almost sure convergence. The sample average converges to the mean for almost every outcome, not merely in a probabilistic sense.</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 8.9 (SLLN, \\(L^4\\) Version)</div>
    <div class="env-body">
        <p>Let \\(X_1, X_2, \\ldots\\) be i.i.d. with \\(\\mathbb{E}[X_1] = 0\\) and \\(\\mathbb{E}[X_1^4] < \\infty\\). Then \\(\\bar{X}_n \\to 0\\) almost surely.</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof (\\(L^4\\) Method)</div>
    <div class="env-body">
        <p>Let \\(\\sigma^2 = \\operatorname{Var}(X_1)\\) and \\(\\mu_4 = \\mathbb{E}[X_1^4]\\). We compute \\(\\mathbb{E}[S_n^4]\\). Expanding:</p>
        \\[S_n^4 = \\Big(\\sum_{i=1}^n X_i\\Big)^4 = \\sum_{i,j,k,l} X_i X_j X_k X_l.\\]
        <p>By independence and zero mean, the only nonzero terms are: (a) \\(\\mathbb{E}[X_i^4]\\) contributing \\(n\\mu_4\\), and (b) \\(\\mathbb{E}[X_i^2 X_j^2]\\) (with \\(i \\neq j\\)) contributing \\(3n(n-1)\\sigma^4\\). Hence</p>
        \\[\\mathbb{E}[S_n^4] = n\\mu_4 + 3n(n-1)\\sigma^4 \\leq Cn^2\\]
        <p>for some constant \\(C\\). Therefore</p>
        \\[\\mathbb{E}[\\bar{X}_n^4] = \\frac{\\mathbb{E}[S_n^4]}{n^4} \\leq \\frac{C}{n^2}.\\]
        <p>Since \\(\\sum_{n=1}^\\infty \\mathbb{E}[\\bar{X}_n^4] \\leq C\\sum_{n=1}^\\infty n^{-2} < \\infty\\), by the Borel-Cantelli lemma (or directly: if \\(\\sum \\mathbb{E}[Y_n] < \\infty\\) then \\(Y_n \\to 0\\) a.s.), we get \\(\\bar{X}_n^4 \\to 0\\) a.s., hence \\(\\bar{X}_n \\to 0\\) a.s.</p>
        <div class="qed">&#8718;</div>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Remark</div>
    <div class="env-body">
        <p>The \\(L^4\\) method is elegant but requires a fourth moment. Kolmogorov's SLLN below needs only a first moment, at the cost of a more intricate proof using truncation and Kolmogorov's inequality.</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 8.10 (Kolmogorov's Strong Law of Large Numbers)</div>
    <div class="env-body">
        <p>Let \\(X_1, X_2, \\ldots\\) be i.i.d. random variables. Then</p>
        \\[\\bar{X}_n \\xrightarrow{a.s.} \\mu \\quad \\text{for some } \\mu \\in \\mathbb{R} \\quad \\iff \\quad \\mathbb{E}[|X_1|] < \\infty,\\]
        <p>in which case \\(\\mu = \\mathbb{E}[X_1]\\).</p>
    </div>
</div>

<div class="env-block intuition">
    <div class="env-title">Intuition: Why Does Almost Sure Convergence Hold?</div>
    <div class="env-body">
        <p>The WLLN says that for any fixed \\(\\varepsilon\\), the sample average is unlikely to be far from the mean. The SLLN strengthens this: the sample average path itself eventually stays within any \\(\\varepsilon\\)-band permanently. The key insight is that the "bad events" (deviations exceeding \\(\\varepsilon\\)) are not just improbable; they are summable, so Borel-Cantelli forces them to occur only finitely often.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="slln-viz"></div>

<div class="env-block proof">
    <div class="env-title">Proof Sketch of Kolmogorov's SLLN (Sufficiency)</div>
    <div class="env-body">
        <p>Assume \\(\\mathbb{E}[|X_1|] < \\infty\\) and WLOG \\(\\mathbb{E}[X_1] = 0\\).</p>
        <p><strong>Step 1 (Truncation)</strong>. Define \\(Y_k = X_k \\mathbf{1}_{\\{|X_k| \\leq k\\}}\\). Since \\(\\mathbb{E}[|X_1|] < \\infty\\),</p>
        \\[\\sum_{k=1}^\\infty P(X_k \\neq Y_k) = \\sum_{k=1}^\\infty P(|X_1| > k) \\leq \\mathbb{E}[|X_1|] < \\infty.\\]
        <p>By Borel-Cantelli, \\(X_k = Y_k\\) for all but finitely many \\(k\\) a.s., so it suffices to prove the SLLN for \\((Y_k)\\).</p>
        <p><strong>Step 2 (Variance control)</strong>. One shows \\(\\sum_{k=1}^\\infty \\frac{\\operatorname{Var}(Y_k)}{k^2} < \\infty\\) using the integrability of \\(X_1\\).</p>
        <p><strong>Step 3 (Kolmogorov's inequality + Kronecker)</strong>. By the result of Section 2, the series \\(\\sum_{k=1}^\\infty \\frac{Y_k - \\mathbb{E}[Y_k]}{k}\\) converges a.s. By Kronecker's lemma (Section 4),</p>
        \\[\\frac{1}{n}\\sum_{k=1}^n (Y_k - \\mathbb{E}[Y_k]) \\to 0 \\quad \\text{a.s.}\\]
        <p><strong>Step 4 (Centering correction)</strong>. Show \\(\\frac{1}{n}\\sum_{k=1}^n \\mathbb{E}[Y_k] \\to 0\\) using dominated convergence. Combining yields \\(\\bar{Y}_n \\to 0\\) a.s.</p>
        <div class="qed">&#8718;</div>
    </div>
</div>

<div class="viz-placeholder" data-viz="weak-vs-strong-viz"></div>

<div class="env-block example">
    <div class="env-title">Example 8.11 (Monte Carlo Integration)</div>
    <div class="env-body">
        <p>Let \\(U_1, U_2, \\ldots\\) be i.i.d. \\(\\text{Uniform}(0,1)\\). For a measurable function \\(g: [0,1] \\to \\mathbb{R}\\) with \\(\\mathbb{E}[|g(U_1)|] < \\infty\\), the SLLN gives</p>
        \\[\\frac{1}{n}\\sum_{k=1}^n g(U_k) \\xrightarrow{a.s.} \\mathbb{E}[g(U_1)] = \\int_0^1 g(x)\\,dx.\\]
        <p>This is the foundation of Monte Carlo methods: approximate integrals by averaging random function evaluations.</p>
    </div>
</div>
`,
            visualizations: [
                {
                    id: 'slln-viz',
                    title: 'Strong Law: Almost Sure Convergence',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, originX: 60, originY: 200, scale: 1});
                        var maxN = 2000;
                        var epsilon = 0.3;

                        var sums = [0];
                        function regenerate() {
                            sums = [0];
                            for (var i = 1; i <= maxN; i++) {
                                var u1 = Math.random(), u2 = Math.random();
                                var z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
                                sums.push(sums[i-1] + z);
                            }
                        }
                        regenerate();

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var leftPad = 60, rightPad = 20, topPad = 30, botPad = 50;
                            var plotW = viz.width - leftPad - rightPad;
                            var plotH = viz.height - topPad - botPad;

                            // axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(leftPad, topPad);
                            ctx.lineTo(leftPad, topPad + plotH);
                            ctx.lineTo(leftPad + plotW, topPad + plotH);
                            ctx.stroke();

                            // epsilon band around 0
                            var bandTop = topPad + plotH / 2 - epsilon * (plotH / 2);
                            var bandBot = topPad + plotH / 2 + epsilon * (plotH / 2);
                            ctx.fillStyle = viz.colors.green + '18';
                            ctx.fillRect(leftPad, bandTop, plotW, bandBot - bandTop);
                            ctx.strokeStyle = viz.colors.green;
                            ctx.lineWidth = 1;
                            ctx.setLineDash([4, 4]);
                            ctx.beginPath();
                            ctx.moveTo(leftPad, bandTop);
                            ctx.lineTo(leftPad + plotW, bandTop);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(leftPad, bandBot);
                            ctx.lineTo(leftPad + plotW, bandBot);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // zero line
                            var zeroY = topPad + plotH / 2;
                            ctx.strokeStyle = viz.colors.white + '44';
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(leftPad, zeroY);
                            ctx.lineTo(leftPad + plotW, zeroY);
                            ctx.stroke();

                            // draw sample average path
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            var lastOutside = 0;
                            for (var i = 1; i <= maxN; i++) {
                                var avg = sums[i] / i;
                                var px = leftPad + (i / maxN) * plotW;
                                var py = zeroY - avg * (plotH / 2);
                                py = Math.max(topPad, Math.min(topPad + plotH, py));
                                if (i === 1) ctx.moveTo(px, py);
                                else ctx.lineTo(px, py);
                                if (Math.abs(avg) > epsilon) lastOutside = i;
                            }
                            ctx.stroke();

                            // mark last exit point
                            if (lastOutside > 0 && lastOutside < maxN) {
                                var exitX = leftPad + (lastOutside / maxN) * plotW;
                                ctx.strokeStyle = viz.colors.orange;
                                ctx.lineWidth = 1;
                                ctx.setLineDash([3, 3]);
                                ctx.beginPath();
                                ctx.moveTo(exitX, topPad);
                                ctx.lineTo(exitX, topPad + plotH);
                                ctx.stroke();
                                ctx.setLineDash([]);
                                ctx.fillStyle = viz.colors.orange;
                                ctx.font = '10px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.fillText('last exit n=' + lastOutside, exitX, topPad + plotH + 20);
                            }

                            // title and labels
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('SLLN: sample path eventually stays in epsilon-band', viz.width / 2, 16);
                            ctx.fillStyle = viz.colors.green;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'right';
                            ctx.fillText('eps = ' + epsilon.toFixed(2), leftPad + plotW - 5, bandTop - 5);

                            // x-axis label
                            ctx.fillStyle = viz.colors.text;
                            ctx.textAlign = 'center';
                            ctx.fillText('n (up to ' + maxN + ')', leftPad + plotW / 2, topPad + plotH + 36);
                        }

                        draw();

                        VizEngine.createSlider(controls, 'Epsilon', 0.05, 1.0, epsilon, 0.05, function(v) {
                            epsilon = v;
                            draw();
                        });

                        VizEngine.createButton(controls, 'New Path', function() {
                            regenerate();
                            draw();
                        });

                        return viz;
                    }
                },
                {
                    id: 'weak-vs-strong-viz',
                    title: 'Weak vs Strong LLN Comparison',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, originX: 60, originY: 200, scale: 1});
                        var maxN = 500;
                        var numPaths = 20;

                        // typewriter-like sequence for WLLN but not SLLN
                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var leftPad = 60, rightPad = 20, topPad = 30, botPad = 50;
                            var plotW = viz.width - leftPad - rightPad;
                            var plotH = viz.height - topPad - botPad;
                            var halfW = plotW / 2 - 10;

                            // Left panel: WLLN (convergence in probability)
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 12px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('WLLN: P(|avg - mu| > eps) -> 0', leftPad + halfW / 2, 16);

                            // Right panel: SLLN (a.s. convergence)
                            ctx.fillText('SLLN: path stays in band (a.s.)', leftPad + halfW + 20 + halfW / 2, 16);

                            // Draw both panels
                            for (var panel = 0; panel < 2; panel++) {
                                var offsetX = panel === 0 ? leftPad : leftPad + halfW + 20;
                                var panelW = halfW;

                                // border
                                ctx.strokeStyle = viz.colors.axis;
                                ctx.lineWidth = 0.5;
                                ctx.strokeRect(offsetX, topPad, panelW, plotH);

                                // epsilon band
                                var eps = 0.3;
                                var bandTop = topPad + plotH / 2 - eps * (plotH / 2.5);
                                var bandBot = topPad + plotH / 2 + eps * (plotH / 2.5);
                                ctx.fillStyle = viz.colors.green + '15';
                                ctx.fillRect(offsetX, bandTop, panelW, bandBot - bandTop);

                                // zero line
                                ctx.strokeStyle = viz.colors.white + '33';
                                ctx.lineWidth = 1;
                                ctx.beginPath();
                                ctx.moveTo(offsetX, topPad + plotH / 2);
                                ctx.lineTo(offsetX + panelW, topPad + plotH / 2);
                                ctx.stroke();

                                // draw paths
                                for (var p = 0; p < numPaths; p++) {
                                    var sums = [0];
                                    for (var i = 1; i <= maxN; i++) {
                                        var u1 = Math.random(), u2 = Math.random();
                                        var z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
                                        sums.push(sums[i-1] + z);
                                    }
                                    var pathColors = [viz.colors.blue, viz.colors.teal, viz.colors.purple, viz.colors.orange, viz.colors.pink];
                                    ctx.strokeStyle = pathColors[p % pathColors.length] + '66';
                                    ctx.lineWidth = 0.8;
                                    ctx.beginPath();
                                    for (var i = 1; i <= maxN; i++) {
                                        var avg = sums[i] / i;
                                        var px = offsetX + (i / maxN) * panelW;
                                        var py = topPad + plotH / 2 - avg * (plotH / 2.5);
                                        py = Math.max(topPad, Math.min(topPad + plotH, py));
                                        if (i === 1) ctx.moveTo(px, py);
                                        else ctx.lineTo(px, py);
                                    }
                                    ctx.stroke();
                                }
                            }

                            // Annotations
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Fraction outside band decreases', leftPad + halfW / 2, topPad + plotH + 18);
                            ctx.fillText('Each path eventually stays inside', leftPad + halfW + 20 + halfW / 2, topPad + plotH + 18);
                        }

                        draw();

                        VizEngine.createButton(controls, 'Resample All Paths', function() {
                            draw();
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch08-ex08',
                    type: 'proof',
                    difficulty: 3,
                    question: 'Show that in the \\(L^4\\) proof, \\(\\mathbb{E}[S_n^4] = n\\mu_4 + 3n(n-1)\\sigma^4\\) when the \\(X_k\\) are i.i.d. with mean 0.',
                    hint: 'Expand \\(S_n^4 = \\sum_{i,j,k,l} X_i X_j X_k X_l\\). Use independence and \\(\\mathbb{E}[X_i] = 0\\) to identify which terms survive. Count the multinomial terms carefully.',
                    solution: 'The nonzero terms are: (1) \\(i=j=k=l\\): gives \\(n\\mu_4\\); (2) two pairs \\(\\{i=j, k=l, i \\neq k\\}\\): the number of such quadruples is \\(\\binom{4}{2}/2 = 3\\) ways to pair indices times \\(n(n-1)\\) choices, giving \\(3n(n-1)\\sigma^4\\). All other terms vanish by independence and zero mean.'
                },
                {
                    id: 'ch08-ex09',
                    type: 'proof',
                    difficulty: 4,
                    question: 'Show that the SLLN fails if \\(\\mathbb{E}[|X_1|] = \\infty\\) (the "only if" direction of Kolmogorov\'s SLLN). Specifically, show that if \\(X_1, X_2, \\ldots\\) are i.i.d. and \\(\\bar{X}_n \\to c\\) a.s. for some \\(c \\in \\mathbb{R}\\), then \\(\\mathbb{E}[|X_1|] < \\infty\\).',
                    hint: 'If \\(\\bar{X}_n \\to c\\) a.s., then \\(X_n/n = \\bar{X}_n - \\frac{n-1}{n}\\bar{X}_{n-1} \\to 0\\) a.s. Use this to show \\(P(|X_1| > n \\text{ i.o.}) = 0\\), then invoke Borel-Cantelli (second direction) and the i.i.d. assumption.',
                    solution: 'If \\(\\bar{X}_n \\to c\\) a.s., then \\(X_n/n \\to 0\\) a.s. So \\(P(|X_n| > n \\text{ i.o.}) = 0\\). Since the \\(X_k\\) are i.i.d., \\(P(|X_1| > n) = P(|X_n| > n)\\) and \\(\\sum P(|X_1| > n) < \\infty\\) by Borel-Cantelli. This is equivalent to \\(\\mathbb{E}[|X_1|] < \\infty\\).'
                },
                {
                    id: 'ch08-ex10',
                    type: 'computation',
                    difficulty: 2,
                    question: 'Use the SLLN to show that if \\(U_1, U_2, \\ldots\\) are i.i.d. \\(\\text{Uniform}(0,1)\\), then \\(\\frac{1}{n}\\sum_{k=1}^n \\sin(2\\pi U_k) \\to 0\\) a.s. and \\((\\prod_{k=1}^n U_k)^{1/n} \\to e^{-1}\\) a.s.',
                    hint: 'For the first, compute \\(\\mathbb{E}[\\sin(2\\pi U)]\\). For the second, take logarithms and apply SLLN to \\(\\log U_k\\).',
                    solution: '(1) \\(\\mathbb{E}[\\sin(2\\pi U)] = \\int_0^1 \\sin(2\\pi u)du = 0\\), so SLLN gives a.s. convergence to 0. (2) \\(\\log(\\prod U_k)^{1/n} = \\frac{1}{n}\\sum \\log U_k\\). Since \\(\\mathbb{E}[\\log U_1] = -1\\), SLLN gives convergence to \\(-1\\), so \\((\\prod U_k)^{1/n} \\to e^{-1}\\) a.s.'
                }
            ]
        },
        // ================================================================
        // Section 4: Kronecker's Lemma and Applications
        // ================================================================
        {
            id: 'ch08-sec04',
            title: 'Kronecker\'s Lemma and Applications',
            content: `
<h2>Kronecker's Lemma and Applications</h2>

<p>Kronecker's lemma is a purely analytic result about sequences and series, but it plays a crucial role in the proof of the Strong Law of Large Numbers. It bridges the gap between convergence of a series (which we establish via Kolmogorov's inequality) and convergence of an average (which is what the SLLN asserts).</p>

<div class="env-block lemma">
    <div class="env-title">Lemma 8.12 (Kronecker's Lemma)</div>
    <div class="env-body">
        <p>Let \\((b_n)\\) be a sequence of positive reals with \\(b_n \\uparrow \\infty\\), and let \\((x_n)\\) be a sequence of reals. If the series \\(\\sum_{k=1}^\\infty \\frac{x_k}{b_k}\\) converges, then</p>
        \\[\\frac{1}{b_n}\\sum_{k=1}^n x_k \\to 0 \\quad \\text{as } n \\to \\infty.\\]
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>Let \\(s_k = \\sum_{i=1}^k \\frac{x_i}{b_i}\\) and \\(s_0 = 0\\). Then \\(x_k = b_k(s_k - s_{k-1})\\) and by Abel summation (summation by parts):</p>
        \\[\\sum_{k=1}^n x_k = \\sum_{k=1}^n b_k(s_k - s_{k-1}) = b_n s_n - \\sum_{k=1}^{n-1}(b_{k+1} - b_k)s_k.\\]
        <p>Dividing by \\(b_n\\):</p>
        \\[\\frac{1}{b_n}\\sum_{k=1}^n x_k = s_n - \\frac{1}{b_n}\\sum_{k=1}^{n-1}(b_{k+1} - b_k)s_k.\\]
        <p>Since \\(s_n \\to s\\) (the series converges), we need to show that the weighted average of \\(s_k\\) also converges to \\(s\\). The weights \\(w_k = (b_{k+1} - b_k)/b_n\\) satisfy \\(\\sum_{k=1}^{n-1} w_k = (b_n - b_1)/b_n \\to 1\\) and are non-negative. By the Toeplitz/Cesaro-type argument (since \\(b_n \\to \\infty\\) and the weights form a summability kernel), the weighted average converges to \\(s\\). Therefore the difference converges to \\(s - s = 0\\).</p>
        <div class="qed">&#8718;</div>
    </div>
</div>

<div class="env-block intuition">
    <div class="env-title">Intuition</div>
    <div class="env-body">
        <p>If the series \\(\\sum x_k/b_k\\) converges, then the "contributions" \\(x_k/b_k\\) are eventually small. Kronecker's lemma translates this into a statement about the Cesaro-type average \\(\\sum x_k / b_n\\). The growing denominator \\(b_n\\) washes out the earlier large terms, while the later terms are already small because the series converges.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="kronecker-viz"></div>

<div class="env-block example">
    <div class="env-title">Example 8.13 (Kronecker Applied to SLLN)</div>
    <div class="env-body">
        <p>In the proof of the SLLN, we set \\(b_k = k\\) and \\(x_k = Y_k - \\mathbb{E}[Y_k]\\) (the centered truncated variables). If \\(\\sum_{k=1}^\\infty \\frac{Y_k - \\mathbb{E}[Y_k]}{k}\\) converges (which we prove using Kolmogorov's inequality and the variance bound), then Kronecker's lemma immediately gives</p>
        \\[\\frac{1}{n}\\sum_{k=1}^n (Y_k - \\mathbb{E}[Y_k]) \\to 0.\\]
        <p>This is exactly the step needed to complete the SLLN proof.</p>
    </div>
</div>

<div class="env-block proposition">
    <div class="env-title">Proposition 8.14 (Generalized Kronecker)</div>
    <div class="env-body">
        <p>More generally, if \\(0 < b_n \\uparrow \\infty\\) and \\(\\sum_{k=1}^\\infty \\frac{x_k}{b_k}\\) converges, then for any \\(\\alpha > 0\\),</p>
        \\[\\frac{1}{b_n^\\alpha}\\sum_{k=1}^n |x_k|^\\alpha \\to 0\\]
        <p>does <em>not</em> follow in general. Kronecker's lemma is specific to the linear relationship between numerator and denominator.</p>
    </div>
</div>

<div class="env-block warning">
    <div class="env-title">Warning: Kronecker's Lemma Is Not Reversible</div>
    <div class="env-body">
        <p>The converse of Kronecker's lemma is false. The Cesaro average \\(\\frac{1}{b_n}\\sum x_k\\) can converge to zero without the series \\(\\sum x_k/b_k\\) converging. For example, take \\(b_n = n\\) and \\(x_k = (-1)^k k^{1/2}\\). The average tends to zero, but \\(\\sum (-1)^k k^{-1/2}\\) converges only conditionally, and the argument structure differs.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 8.15</div>
    <div class="env-body">
        <p>Let \\(x_k = (-1)^k / \\sqrt{k}\\) and \\(b_k = k\\). Then \\(\\sum_{k=1}^\\infty \\frac{x_k}{b_k} = \\sum_{k=1}^\\infty \\frac{(-1)^k}{k^{3/2}}\\) converges absolutely. By Kronecker's lemma,</p>
        \\[\\frac{1}{n}\\sum_{k=1}^n \\frac{(-1)^k}{\\sqrt{k}} \\to 0.\\]
        <p>This can be verified directly: the partial sums are \\(O(1/\\sqrt{n})\\), so dividing by \\(n\\) gives \\(O(n^{-3/2})\\).</p>
    </div>
</div>
`,
            visualizations: [
                {
                    id: 'kronecker-viz',
                    title: 'Kronecker\'s Lemma Illustration',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, originX: 60, originY: 340, scale: 1});
                        var alpha = 1.5;

                        function draw(a) {
                            viz.clear();
                            var ctx = viz.ctx;
                            var leftPad = 60, rightPad = 20, topPad = 30, botPad = 60;
                            var plotW = viz.width - leftPad - rightPad;
                            var plotH = viz.height - topPad - botPad;
                            var maxK = 100;

                            // axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(leftPad, topPad);
                            ctx.lineTo(leftPad, topPad + plotH);
                            ctx.lineTo(leftPad + plotW, topPad + plotH);
                            ctx.stroke();

                            // series x_k = (-1)^k / k^(alpha/2), b_k = k
                            // partial sums of x_k/b_k and Kronecker average
                            var seriesPartial = [];
                            var cumSum = 0;
                            var kroneckerAvg = [];
                            var xSum = 0;
                            for (var k = 1; k <= maxK; k++) {
                                var xk = Math.pow(-1, k) / Math.pow(k, a / 2);
                                xSum += xk;
                                cumSum += xk / k;
                                seriesPartial.push(cumSum);
                                kroneckerAvg.push(xSum / k);
                            }

                            // find y range
                            var yMin = Infinity, yMax = -Infinity;
                            for (var i = 0; i < maxK; i++) {
                                yMin = Math.min(yMin, seriesPartial[i], kroneckerAvg[i]);
                                yMax = Math.max(yMax, seriesPartial[i], kroneckerAvg[i]);
                            }
                            var yPad = (yMax - yMin) * 0.15 || 0.5;
                            yMin -= yPad;
                            yMax += yPad;

                            // zero line
                            var zeroScreenY = topPad + plotH - ((0 - yMin) / (yMax - yMin)) * plotH;
                            ctx.strokeStyle = viz.colors.white + '33';
                            ctx.lineWidth = 1;
                            ctx.setLineDash([4, 4]);
                            ctx.beginPath();
                            ctx.moveTo(leftPad, zeroScreenY);
                            ctx.lineTo(leftPad + plotW, zeroScreenY);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // draw series partial sums
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            for (var i = 0; i < maxK; i++) {
                                var px = leftPad + ((i + 1) / maxK) * plotW;
                                var py = topPad + plotH - ((seriesPartial[i] - yMin) / (yMax - yMin)) * plotH;
                                if (i === 0) ctx.moveTo(px, py);
                                else ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            // draw Kronecker average
                            ctx.strokeStyle = viz.colors.teal;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var i = 0; i < maxK; i++) {
                                var px = leftPad + ((i + 1) / maxK) * plotW;
                                var py = topPad + plotH - ((kroneckerAvg[i] - yMin) / (yMax - yMin)) * plotH;
                                if (i === 0) ctx.moveTo(px, py);
                                else ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            // labels
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Kronecker Lemma: series convergence implies average convergence', viz.width / 2, 16);

                            // legend
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.fillStyle = viz.colors.orange;
                            ctx.textAlign = 'left';
                            ctx.fillText('Partial sum of x_k/b_k (converges to limit)', leftPad + 10, topPad + 15);
                            ctx.fillStyle = viz.colors.teal;
                            ctx.fillText('(1/b_n) * sum(x_k) -> 0 (Kronecker)', leftPad + 10, topPad + 30);

                            ctx.fillStyle = viz.colors.text;
                            ctx.textAlign = 'center';
                            ctx.fillText('k', leftPad + plotW / 2, topPad + plotH + 20);
                            ctx.fillText('alpha = ' + a.toFixed(1) + ', x_k = (-1)^k / k^(alpha/2), b_k = k', leftPad + plotW / 2, topPad + plotH + 40);
                        }

                        draw(alpha);

                        VizEngine.createSlider(controls, 'alpha', 0.5, 3.0, alpha, 0.1, function(v) {
                            alpha = v;
                            draw(alpha);
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch08-ex11',
                    type: 'proof',
                    difficulty: 3,
                    question: 'Prove Kronecker\'s lemma using Abel summation (summation by parts). Specifically, verify that \\(\\sum_{k=1}^n x_k = b_n s_n - \\sum_{k=1}^{n-1}(b_{k+1}-b_k)s_k\\) where \\(s_k = \\sum_{i=1}^k x_i/b_i\\).',
                    hint: 'Write \\(x_k = b_k(s_k - s_{k-1})\\) and expand. Then group terms involving \\(s_k\\) for each \\(k\\).',
                    solution: '\\(\\sum_{k=1}^n x_k = \\sum_{k=1}^n b_k(s_k - s_{k-1}) = b_n s_n - b_1 s_0 - \\sum_{k=1}^{n-1}(b_{k+1}-b_k)s_k\\). Since \\(s_0 = 0\\), we get the result. Dividing by \\(b_n\\) and using that the weighted average of \\(s_k\\) converges to \\(s = \\lim s_k\\) (by the Toeplitz lemma since \\(b_n \\to \\infty\\)) gives the conclusion.'
                },
                {
                    id: 'ch08-ex12',
                    type: 'conceptual',
                    difficulty: 2,
                    question: 'Give an example showing that the converse of Kronecker\'s lemma fails: find \\((x_k)\\) and \\(b_k = k\\) such that \\(\\frac{1}{n}\\sum_{k=1}^n x_k \\to 0\\) but \\(\\sum x_k/k\\) diverges.',
                    hint: 'Try \\(x_k = (-1)^k\\). The Cesaro average is bounded, and check whether \\(\\sum (-1)^k/k\\) converges.',
                    solution: 'Take \\(x_k = (-1)^k\\). Then \\(\\frac{1}{n}\\sum_{k=1}^n (-1)^k\\) alternates between \\(-1/n\\) and \\(0\\), so it converges to 0. However, \\(\\sum_{k=1}^\\infty (-1)^k/k = -\\ln 2\\), which actually converges. A better counterexample: let \\(x_k = k\\sin(k)\\). Then \\(\\sum x_k/k = \\sum \\sin(k)\\) diverges, but \\(\\frac{1}{n}\\sum_{k=1}^n k\\sin(k)\\) can still converge to 0 by cancellation. Alternatively, set \\(x_k = b_k - b_{k-1}\\) for a slowly varying \\(b_k\\) to construct a direct counterexample.'
                },
                {
                    id: 'ch08-ex13',
                    type: 'proof',
                    difficulty: 3,
                    question: 'State and prove the Toeplitz lemma: if \\((s_n)\\) converges to \\(s\\) and \\((w_{n,k})_{1 \\leq k \\leq n}\\) is a triangular array of non-negative weights with \\(\\sum_{k=1}^n w_{n,k} = 1\\) and \\(\\max_{k} w_{n,k} \\to 0\\), then \\(\\sum_{k=1}^n w_{n,k} s_k \\to s\\).',
                    hint: 'Write \\(\\sum w_{n,k}s_k - s = \\sum w_{n,k}(s_k - s)\\). Split the sum at a threshold where \\(|s_k - s| < \\varepsilon\\).',
                    solution: 'For \\(\\varepsilon > 0\\), choose \\(N\\) such that \\(|s_k - s| < \\varepsilon\\) for \\(k > N\\). Then \\(|\\sum w_{n,k}(s_k - s)| \\leq \\sum_{k \\leq N} w_{n,k}|s_k - s| + \\varepsilon \\sum_{k > N} w_{n,k}\\). The first term \\(\\leq M \\sum_{k=1}^N w_{n,k} \\to 0\\) since \\(\\max w_{n,k} \\to 0\\) and \\(N\\) is fixed. The second term is at most \\(\\varepsilon\\). So the limsup is at most \\(\\varepsilon\\), and since \\(\\varepsilon\\) is arbitrary, convergence follows.'
                }
            ]
        },
        // ================================================================
        // Section 5: Convergence of Random Series
        // ================================================================
        {
            id: 'ch08-sec05',
            title: 'Convergence of Random Series',
            content: `
<h2>Convergence of Random Series</h2>

<p>Kolmogorov's three-series theorem provides a complete characterization of the almost sure convergence of series of independent random variables. This is one of the deepest results in classical probability, connecting convergence to three natural conditions involving truncation, centering, and variance.</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 8.16 (Kolmogorov's Three-Series Theorem)</div>
    <div class="env-body">
        <p>Let \\(X_1, X_2, \\ldots\\) be independent random variables. For any fixed \\(c > 0\\), define \\(Y_k = X_k \\mathbf{1}_{\\{|X_k| \\leq c\\}}\\). Then \\(\\sum_{k=1}^\\infty X_k\\) converges a.s. if and only if all three of the following series converge:</p>
        <ol>
            <li>\\(\\displaystyle\\sum_{k=1}^\\infty P(|X_k| > c)\\) &nbsp; (truncation series),</li>
            <li>\\(\\displaystyle\\sum_{k=1}^\\infty \\mathbb{E}[Y_k]\\) &nbsp; (centering series),</li>
            <li>\\(\\displaystyle\\sum_{k=1}^\\infty \\operatorname{Var}(Y_k)\\) &nbsp; (variance series).</li>
        </ol>
        <p>Moreover, the choice of \\(c > 0\\) does not affect the conclusion: if the three series converge for one \\(c\\), they converge for all \\(c > 0\\).</p>
    </div>
</div>

<div class="env-block intuition">
    <div class="env-title">Intuition: The Three Conditions</div>
    <div class="env-body">
        <p>For a series of independent terms to converge a.s., three things must happen:</p>
        <ul>
            <li><strong>Condition 1</strong>: Large jumps (\\(|X_k| > c\\)) must be rare. If they happen infinitely often, the partial sums cannot stabilize.</li>
            <li><strong>Condition 2</strong>: After truncation, the "drift" (expected values of truncated terms) must be summable. Otherwise the partial sums drift to \\(\\pm\\infty\\).</li>
            <li><strong>Condition 3</strong>: The variability (variance of truncated terms) must be summable. Too much fluctuation prevents convergence even if the drift is controlled.</li>
        </ul>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof Sketch</div>
    <div class="env-body">
        <p><strong>Sufficiency</strong>. By Condition 1 and Borel-Cantelli, \\(X_k = Y_k\\) for all large \\(k\\) a.s. By Condition 2, \\(\\sum \\mathbb{E}[Y_k]\\) converges, so it suffices to show \\(\\sum(Y_k - \\mathbb{E}[Y_k])\\) converges a.s. By Condition 3 and Kolmogorov's inequality (applied as in Exercise 8.7), the series of centered, bounded, independent terms converges a.s.</p>
        <p><strong>Necessity</strong>. If \\(\\sum X_k\\) converges a.s., then \\(X_k \\to 0\\) a.s., so \\(P(|X_k| > c \\text{ i.o.}) = 0\\). By Borel-Cantelli (for independent events), Condition 1 holds. The convergence of \\(\\sum Y_k\\) a.s. then implies Conditions 2 and 3 by Kolmogorov's two-series theorem (which states that for bounded, independent, centered random variables, a.s. convergence of the sum is equivalent to convergence of the variance series).</p>
        <div class="qed">&#8718;</div>
    </div>
</div>

<div class="viz-placeholder" data-viz="three-series-viz"></div>

<div class="env-block example">
    <div class="env-title">Example 8.17 (Convergence of \\(\\sum X_k/k\\))</div>
    <div class="env-body">
        <p>Let \\(X_1, X_2, \\ldots\\) be i.i.d. with \\(P(X_k = 1) = P(X_k = -1) = 1/2\\). Does \\(\\sum_{k=1}^\\infty X_k/k\\) converge a.s.?</p>
        <p>Apply the three-series theorem with \\(c = 2\\) and \\(Z_k = X_k/k\\):</p>
        <ol>
            <li>\\(P(|Z_k| > 2) = 0\\) for all \\(k\\), so \\(\\sum P(|Z_k|>2) = 0 < \\infty\\). &#10003;</li>
            <li>\\(\\mathbb{E}[Z_k] = 0\\), so \\(\\sum \\mathbb{E}[Z_k] = 0\\). &#10003;</li>
            <li>\\(\\operatorname{Var}(Z_k) = 1/k^2\\), and \\(\\sum 1/k^2 = \\pi^2/6 < \\infty\\). &#10003;</li>
        </ol>
        <p>All three conditions hold, so \\(\\sum X_k/k\\) converges almost surely.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 8.18 (Divergence of \\(\\sum X_k/\\sqrt{k}\\))</div>
    <div class="env-body">
        <p>With the same \\(X_k\\) as above, consider \\(Z_k = X_k/\\sqrt{k}\\). Now \\(\\operatorname{Var}(Z_k) = 1/k\\), and \\(\\sum 1/k = \\infty\\). The variance series diverges, so \\(\\sum X_k/\\sqrt{k}\\) diverges a.s. (despite having mean zero).</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="random-series-viz"></div>

<div class="env-block theorem">
    <div class="env-title">Theorem 8.19 (Kolmogorov's Zero-One Law for Series)</div>
    <div class="env-body">
        <p>If \\(X_1, X_2, \\ldots\\) are independent, then the event \\(\\{\\sum_{k=1}^\\infty X_k \\text{ converges}\\}\\) has probability 0 or 1.</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>The event \\(\\{\\sum X_k \\text{ converges}\\}\\) is a tail event: it does not depend on any finite collection \\(X_1, \\ldots, X_n\\) (since removing finitely many terms from a series does not affect convergence). By Kolmogorov's zero-one law, every tail event has probability 0 or 1.</p>
        <div class="qed">&#8718;</div>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Remark: Connection to the SLLN</div>
    <div class="env-body">
        <p>The machinery developed in this chapter fits together as follows:</p>
        <ol>
            <li><strong>Truncation</strong> reduces the problem to bounded random variables.</li>
            <li><strong>Kolmogorov's inequality</strong> gives a.s. convergence of the series \\(\\sum (Y_k - \\mathbb{E}[Y_k])/k\\) when the variance series converges.</li>
            <li><strong>Kronecker's lemma</strong> converts series convergence to Cesaro-average convergence.</li>
            <li>The <strong>three-series theorem</strong> provides the definitive criterion for random series.</li>
        </ol>
        <p>Together, these tools yield the most general forms of the law of large numbers and characterize convergence of random series completely.</p>
    </div>
</div>
`,
            visualizations: [
                {
                    id: 'three-series-viz',
                    title: 'Three-Series Theorem Conditions',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, originX: 60, originY: 200, scale: 1});
                        var c = 2.0;
                        var maxK = 80;

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var leftPad = 60, rightPad = 20, topPad = 30, botPad = 50;
                            var plotW = viz.width - leftPad - rightPad;
                            var plotH = viz.height - topPad - botPad;
                            var thirdH = plotH / 3 - 5;

                            // Generate X_k ~ t-distribution with df=2 (heavy tails)
                            // Using ratio of normals approximation
                            function sampleT() {
                                var u1 = Math.random(), u2 = Math.random();
                                var z1 = Math.sqrt(-2*Math.log(u1))*Math.cos(2*Math.PI*u2);
                                var z2 = Math.sqrt(-2*Math.log(u1))*Math.sin(2*Math.PI*u2);
                                var chi2 = z2*z2;
                                if (chi2 < 0.001) chi2 = 0.001;
                                return z1 / Math.sqrt(chi2 / 1);
                            }

                            var samples = [];
                            for (var k = 0; k < maxK; k++) {
                                samples.push(sampleT() / Math.pow(k + 1, 0.6));
                            }

                            // Three panels stacked
                            var panels = [
                                {title: 'Series 1: sum P(|X_k| > c)', color: viz.colors.red},
                                {title: 'Series 2: sum E[Y_k]', color: viz.colors.orange},
                                {title: 'Series 3: sum Var(Y_k)', color: viz.colors.teal}
                            ];

                            for (var p = 0; p < 3; p++) {
                                var panelTop = topPad + p * (thirdH + 15);

                                // border
                                ctx.strokeStyle = viz.colors.axis;
                                ctx.lineWidth = 0.5;
                                ctx.strokeRect(leftPad, panelTop, plotW, thirdH);

                                // compute cumulative series values
                                var cumVals = [];
                                var cumVal = 0;
                                for (var k = 0; k < maxK; k++) {
                                    var xk = samples[k];
                                    var yk = Math.abs(xk) <= c ? xk : 0;
                                    if (p === 0) {
                                        cumVal += (Math.abs(xk) > c ? 1 : 0);
                                    } else if (p === 1) {
                                        cumVal += yk;
                                    } else {
                                        cumVal += yk * yk;
                                    }
                                    cumVals.push(cumVal);
                                }

                                // find range
                                var yMax = Math.max.apply(null, cumVals);
                                var yMin = Math.min.apply(null, cumVals);
                                if (yMax === yMin) { yMax = yMin + 1; }
                                var range = yMax - yMin;

                                // draw
                                ctx.strokeStyle = panels[p].color;
                                ctx.lineWidth = 1.5;
                                ctx.beginPath();
                                for (var k = 0; k < maxK; k++) {
                                    var px = leftPad + ((k + 1) / maxK) * plotW;
                                    var py = panelTop + thirdH - ((cumVals[k] - yMin) / range) * (thirdH - 10) - 5;
                                    if (k === 0) ctx.moveTo(px, py);
                                    else ctx.lineTo(px, py);
                                }
                                ctx.stroke();

                                // label
                                ctx.fillStyle = panels[p].color;
                                ctx.font = '10px -apple-system,sans-serif';
                                ctx.textAlign = 'left';
                                ctx.fillText(panels[p].title, leftPad + 5, panelTop + 12);

                                // final value
                                ctx.textAlign = 'right';
                                ctx.fillText('= ' + cumVals[maxK-1].toFixed(2), leftPad + plotW - 5, panelTop + 12);
                            }

                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Three-Series Theorem: cumulative sums for truncation level c = ' + c.toFixed(1), viz.width / 2, 16);
                        }

                        draw();

                        VizEngine.createSlider(controls, 'Truncation c', 0.5, 5, c, 0.1, function(v) {
                            c = v;
                            draw();
                        });

                        VizEngine.createButton(controls, 'New Samples', function() {
                            draw();
                        });

                        return viz;
                    }
                },
                {
                    id: 'random-series-viz',
                    title: 'Random Series: Convergence vs Divergence',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, originX: 60, originY: 200, scale: 1});
                        var alpha = 1.0;
                        var numPaths = 6;
                        var maxK = 200;

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var leftPad = 60, rightPad = 20, topPad = 30, botPad = 50;
                            var plotW = viz.width - leftPad - rightPad;
                            var plotH = viz.height - topPad - botPad;

                            // axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(leftPad, topPad);
                            ctx.lineTo(leftPad, topPad + plotH);
                            ctx.lineTo(leftPad + plotW, topPad + plotH);
                            ctx.stroke();

                            // zero line
                            ctx.strokeStyle = viz.colors.white + '33';
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(leftPad, topPad + plotH / 2);
                            ctx.lineTo(leftPad + plotW, topPad + plotH / 2);
                            ctx.stroke();

                            var pathColors = [viz.colors.blue, viz.colors.teal, viz.colors.orange, viz.colors.green, viz.colors.purple, viz.colors.pink];

                            // Generate sum of X_k/k^alpha where X_k = +/-1
                            var allPaths = [];
                            var globalMax = 0;
                            for (var p = 0; p < numPaths; p++) {
                                var path = [0];
                                for (var k = 1; k <= maxK; k++) {
                                    var xk = (Math.random() < 0.5 ? 1 : -1) / Math.pow(k, alpha);
                                    path.push(path[k-1] + xk);
                                }
                                allPaths.push(path);
                                for (var k = 0; k <= maxK; k++) {
                                    if (Math.abs(path[k]) > globalMax) globalMax = Math.abs(path[k]);
                                }
                            }
                            if (globalMax < 0.1) globalMax = 1;

                            // draw paths
                            for (var p = 0; p < numPaths; p++) {
                                ctx.strokeStyle = pathColors[p % pathColors.length];
                                ctx.lineWidth = 1.2;
                                ctx.beginPath();
                                for (var k = 0; k <= maxK; k++) {
                                    var px = leftPad + (k / maxK) * plotW;
                                    var py = topPad + plotH / 2 - (allPaths[p][k] / (globalMax * 1.2)) * (plotH / 2);
                                    if (k === 0) ctx.moveTo(px, py);
                                    else ctx.lineTo(px, py);
                                }
                                ctx.stroke();
                            }

                            // title and info
                            var converges = alpha > 0.5;
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Random series: sum of X_k / k^alpha, alpha = ' + alpha.toFixed(2), viz.width / 2, 16);

                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.fillStyle = converges ? viz.colors.green : viz.colors.red;
                            var status = converges ? 'Var series converges (sum 1/k^(2*alpha) < inf) => a.s. convergence' :
                                                     'Var series diverges (sum 1/k^(2*alpha) = inf) => a.s. divergence';
                            ctx.fillText(status, viz.width / 2, topPad + plotH + 20);

                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.fillText('k', leftPad + plotW / 2, topPad + plotH + 38);
                        }

                        draw();

                        VizEngine.createSlider(controls, 'alpha', 0.1, 2.0, alpha, 0.05, function(v) {
                            alpha = v;
                            draw();
                        });

                        VizEngine.createButton(controls, 'Resample', function() {
                            draw();
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch08-ex14',
                    type: 'computation',
                    difficulty: 3,
                    question: 'Use the three-series theorem to determine for which values of \\(p > 0\\) the series \\(\\sum_{k=1}^\\infty X_k / k^p\\) converges a.s., where the \\(X_k\\) are i.i.d. standard normal.',
                    hint: 'Check the three conditions with \\(c = 1\\). The truncation probability \\(P(|X_k|/k^p > 1) = P(|X_1| > k^p)\\) decays very fast for normal tails. The critical condition is the variance series: \\(\\sum \\operatorname{Var}(Y_k)\\).',
                    solution: 'For standard normals, \\(P(|X_1| > k^p)\\) decays super-polynomially, so Condition 1 holds for all \\(p > 0\\). Condition 2: \\(\\mathbb{E}[Y_k] = 0\\) by symmetry. Condition 3: \\(\\operatorname{Var}(Y_k) \\approx 1/k^{2p}\\) for large \\(k\\), so the series converges iff \\(2p > 1\\), i.e., \\(p > 1/2\\). Thus \\(\\sum X_k/k^p\\) converges a.s. iff \\(p > 1/2\\).'
                },
                {
                    id: 'ch08-ex15',
                    type: 'proof',
                    difficulty: 4,
                    question: 'Prove that if \\(X_1, X_2, \\ldots\\) are independent symmetric random variables (i.e., \\(X_k\\) and \\(-X_k\\) have the same distribution), then \\(\\sum X_k\\) converges a.s. if and only if \\(\\sum \\operatorname{Var}(X_k \\mathbf{1}_{\\{|X_k| \\leq c\\}}) < \\infty\\) and \\(\\sum P(|X_k| > c) < \\infty\\) for some (equivalently, all) \\(c > 0\\).',
                    hint: 'By symmetry, \\(\\mathbb{E}[X_k \\mathbf{1}_{\\{|X_k| \\leq c\\}}] = 0\\) for all \\(c\\) and \\(k\\). This eliminates Condition 2 automatically.',
                    solution: 'Since \\(X_k\\) is symmetric, \\(Y_k = X_k\\mathbf{1}_{\\{|X_k| \\leq c\\}}\\) is also symmetric, so \\(\\mathbb{E}[Y_k] = 0\\). Condition 2 of the three-series theorem is automatically satisfied. Thus convergence reduces to Conditions 1 and 3: \\(\\sum P(|X_k|>c) < \\infty\\) and \\(\\sum \\operatorname{Var}(Y_k) < \\infty\\).'
                },
                {
                    id: 'ch08-ex16',
                    type: 'computation',
                    difficulty: 2,
                    question: 'Let \\(X_k\\) be independent with \\(P(X_k = k) = 1/k^2\\) and \\(P(X_k = 0) = 1 - 1/k^2\\). Does \\(\\sum_{k=1}^\\infty (X_k - \\mathbb{E}[X_k])\\) converge a.s.?',
                    hint: 'Compute \\(\\mathbb{E}[X_k] = 1/k\\) and \\(\\operatorname{Var}(X_k)\\). Check whether the variance sum converges.',
                    solution: '\\(\\mathbb{E}[X_k] = k \\cdot 1/k^2 = 1/k\\). \\(\\mathbb{E}[X_k^2] = k^2/k^2 = 1\\). So \\(\\operatorname{Var}(X_k) = 1 - 1/k^2\\). The sum \\(\\sum \\operatorname{Var}(X_k) = \\sum(1-1/k^2) = \\infty\\). We cannot directly apply the simple criterion. Using the three-series theorem with \\(c=1\\): \\(P(|X_k - 1/k|>1) \\leq P(X_k = k) = 1/k^2\\), so Condition 1 holds. But the variance of the truncated variable still diverges, so the centered series diverges a.s.'
                },
                {
                    id: 'ch08-ex17',
                    type: 'proof',
                    difficulty: 3,
                    question: 'Show that if \\(X_1, X_2, \\ldots\\) are independent with \\(\\sum \\mathbb{E}[X_k^2] < \\infty\\), then \\(\\sum (X_k - \\mathbb{E}[X_k])\\) converges a.s.',
                    hint: 'Use Kolmogorov\'s inequality directly. The condition \\(\\sum \\mathbb{E}[X_k^2] < \\infty\\) implies \\(\\sum \\operatorname{Var}(X_k) < \\infty\\) (why?).',
                    solution: 'Since \\(\\operatorname{Var}(X_k) \\leq \\mathbb{E}[X_k^2]\\), we have \\(\\sum \\operatorname{Var}(X_k) < \\infty\\). By Kolmogorov\'s inequality applied to the Cauchy criterion (as in Exercise 8.7), the partial sums of \\(X_k - \\mathbb{E}[X_k]\\) form an a.s. Cauchy sequence, hence converge a.s.'
                }
            ]
        }
    ]
});
