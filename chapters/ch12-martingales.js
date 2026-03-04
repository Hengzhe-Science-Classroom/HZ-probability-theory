window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch12',
    number: 12,
    title: 'Discrete-Time Martingales',
    subtitle: 'Definition, examples, submartingales and supermartingales, and the Doob decomposition',
    sections: [
        // ===== Section 1: Definition and First Examples =====
        {
            id: 'ch12-sec01',
            title: 'Definition and First Examples',
            content: `
<h2>Definition and First Examples</h2>

<div class="env-block intuition">
    <div class="env-title">Motivation</div>
    <div class="env-body">
        <p>Martingales formalize the idea of a "fair game." Imagine a gambler whose expected future fortune, given everything observed so far, equals the current fortune. This concept, rooted in gambling theory, turns out to be one of the most powerful tools in modern probability. In this chapter we develop the theory in discrete time; continuous-time analogues appear later in the course.</p>
        <p>The key ingredients are: (1) a filtration that models the flow of information over time, (2) an adapted process whose values depend only on the information available, and (3) the martingale property that connects conditional expectation to the current value.</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition 12.1 (Filtration)</div>
    <div class="env-body">
        <p>Let \\((\\Omega, \\mathcal{F}, P)\\) be a probability space. A <strong>filtration</strong> is a sequence \\(\\{\\mathcal{F}_n\\}_{n \\geq 0}\\) of sub-\\(\\sigma\\)-algebras of \\(\\mathcal{F}\\) such that</p>
        \\[\\mathcal{F}_0 \\subseteq \\mathcal{F}_1 \\subseteq \\mathcal{F}_2 \\subseteq \\cdots \\subseteq \\mathcal{F}.\\]
        <p>The filtration represents the accumulation of information over time: \\(\\mathcal{F}_n\\) contains all events observable by time \\(n\\).</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition 12.2 (Adapted Process)</div>
    <div class="env-body">
        <p>A stochastic process \\(\\{X_n\\}_{n \\geq 0}\\) is <strong>adapted</strong> to the filtration \\(\\{\\mathcal{F}_n\\}\\) if \\(X_n\\) is \\(\\mathcal{F}_n\\)-measurable for each \\(n \\geq 0\\). This means the value \\(X_n\\) is determined by information available at time \\(n\\).</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Remark</div>
    <div class="env-body">
        <p>Given a process \\(\\{X_n\\}\\), the <strong>natural filtration</strong> is \\(\\mathcal{F}_n = \\sigma(X_0, X_1, \\ldots, X_n)\\), the smallest \\(\\sigma\\)-algebra making \\(X_0, \\ldots, X_n\\) measurable. Every process is adapted to its natural filtration, but we often work with larger filtrations that carry additional information.</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition 12.3 (Martingale)</div>
    <div class="env-body">
        <p>Let \\(\\{X_n\\}_{n \\geq 0}\\) be a process adapted to a filtration \\(\\{\\mathcal{F}_n\\}\\). We say \\(\\{X_n\\}\\) is a <strong>martingale</strong> with respect to \\(\\{\\mathcal{F}_n\\}\\) if:</p>
        <ol>
            <li>\\(E[|X_n|] < \\infty\\) for all \\(n \\geq 0\\) (integrability);</li>
            <li>\\(E[X_{n+1} \\mid \\mathcal{F}_n] = X_n\\) a.s. for all \\(n \\geq 0\\) (martingale property).</li>
        </ol>
        <p>Equivalently, condition (2) can be written as \\(E[X_{n+1} - X_n \\mid \\mathcal{F}_n] = 0\\) a.s., meaning the expected increment given current information is zero.</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Remark</div>
    <div class="env-body">
        <p>By the tower property of conditional expectation, the martingale property extends: for \\(m \\leq n\\),</p>
        \\[E[X_n \\mid \\mathcal{F}_m] = X_m \\quad \\text{a.s.}\\]
        <p>Taking expectations on both sides yields \\(E[X_n] = E[X_0]\\) for all \\(n\\). That is, a martingale has constant mean.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 12.4 (Simple Random Walk)</div>
    <div class="env-body">
        <p>Let \\(\\xi_1, \\xi_2, \\ldots\\) be i.i.d. with \\(P(\\xi_i = +1) = P(\\xi_i = -1) = 1/2\\). Define</p>
        \\[S_n = S_0 + \\sum_{i=1}^n \\xi_i, \\quad S_0 = 0.\\]
        <p>Then \\(\\{S_n\\}\\) is a martingale with respect to \\(\\mathcal{F}_n = \\sigma(\\xi_1, \\ldots, \\xi_n)\\):</p>
        \\[E[S_{n+1} \\mid \\mathcal{F}_n] = E[S_n + \\xi_{n+1} \\mid \\mathcal{F}_n] = S_n + E[\\xi_{n+1}] = S_n.\\]
    </div>
</div>

<div class="viz-placeholder" data-viz="ch12-random-walk-martingale"></div>

<div class="env-block example">
    <div class="env-title">Example 12.5 (Exponential Martingale)</div>
    <div class="env-body">
        <p>Let \\(\\xi_1, \\xi_2, \\ldots\\) be i.i.d. with moment generating function \\(M(\\theta) = E[e^{\\theta \\xi_i}] < \\infty\\). Define</p>
        \\[Z_n = \\frac{\\exp\\!\\left(\\theta \\sum_{i=1}^n \\xi_i\\right)}{M(\\theta)^n}.\\]
        <p>Then \\(\\{Z_n\\}\\) is a martingale (verify by computing \\(E[Z_{n+1} \\mid \\mathcal{F}_n]\\)). This is the prototype of a likelihood ratio martingale and is fundamental to large deviations theory.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 12.6 (Partial Sums of Zero-Mean Increments)</div>
    <div class="env-body">
        <p>More generally, if \\(\\{D_n\\}\\) is any sequence with \\(E[|D_n|] < \\infty\\) and \\(E[D_{n+1} \\mid \\mathcal{F}_n] = 0\\) a.s. for all \\(n\\), then \\(X_n = X_0 + \\sum_{i=1}^n D_i\\) is a martingale. The increments \\(D_i = X_i - X_{i-1}\\) form a <strong>martingale difference sequence</strong>.</p>
    </div>
</div>

<div class="env-block proposition">
    <div class="env-title">Proposition 12.7 (Product Martingale)</div>
    <div class="env-body">
        <p>Let \\(\\xi_1, \\xi_2, \\ldots\\) be independent with \\(E[\\xi_i] = 1\\) and \\(E[|\\xi_i|] < \\infty\\). Define \\(M_n = \\prod_{i=1}^n \\xi_i\\) with \\(M_0 = 1\\). Then \\(\\{M_n\\}\\) is a martingale with respect to the natural filtration.</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>We have \\(E[|M_n|] \\leq \\prod_{i=1}^n E[|\\xi_i|] < \\infty\\). For the martingale property,</p>
        \\[E[M_{n+1} \\mid \\mathcal{F}_n] = E[M_n \\cdot \\xi_{n+1} \\mid \\mathcal{F}_n] = M_n \\cdot E[\\xi_{n+1}] = M_n \\cdot 1 = M_n,\\]
        <p>where we used the fact that \\(M_n\\) is \\(\\mathcal{F}_n\\)-measurable and \\(\\xi_{n+1}\\) is independent of \\(\\mathcal{F}_n\\).</p>
        <div class="qed">&#8718;</div>
    </div>
</div>

<div class="viz-placeholder" data-viz="ch12-fair-game-viz"></div>
            `,
            visualizations: [
                {
                    id: 'ch12-random-walk-martingale',
                    title: 'Simple Random Walk as a Martingale',
                    description: 'Each path is a symmetric random walk. Observe that the paths spread out but are centered at zero (constant mean). Click "New Paths" to generate fresh samples.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, scale: 12, originX: 60, originY: 200});
                        var numPaths = 5;
                        var numSteps = 50;
                        var paths = [];
                        var colors = [viz.colors.blue, viz.colors.teal, viz.colors.orange, viz.colors.purple, viz.colors.pink];

                        function generatePaths() {
                            paths = [];
                            for (var p = 0; p < numPaths; p++) {
                                var path = [0];
                                for (var i = 1; i <= numSteps; i++) {
                                    path.push(path[i - 1] + (Math.random() < 0.5 ? 1 : -1));
                                }
                                paths.push(path);
                            }
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            // Draw grid lines
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.lineWidth = 0.5;
                            for (var y = -15; y <= 15; y += 5) {
                                var sy = viz.originY - y * viz.scale;
                                ctx.beginPath(); ctx.moveTo(60, sy); ctx.lineTo(viz.width, sy); ctx.stroke();
                            }
                            for (var x = 0; x <= numSteps; x += 10) {
                                var sx = viz.originX + x * viz.scale;
                                ctx.beginPath(); ctx.moveTo(sx, 0); ctx.lineTo(sx, viz.height); ctx.stroke();
                            }

                            // Zero line
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.moveTo(60, viz.originY);
                            ctx.lineTo(viz.width, viz.originY);
                            ctx.stroke();

                            // Axis labels
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var x = 0; x <= numSteps; x += 10) {
                                ctx.fillText(x, viz.originX + x * viz.scale, viz.originY + 5);
                            }
                            ctx.textAlign = 'right';
                            ctx.textBaseline = 'middle';
                            for (var y = -15; y <= 15; y += 5) {
                                ctx.fillText(y, 55, viz.originY - y * viz.scale);
                            }

                            // Draw paths
                            for (var p = 0; p < paths.length; p++) {
                                ctx.strokeStyle = colors[p % colors.length];
                                ctx.lineWidth = 1.8;
                                ctx.globalAlpha = 0.85;
                                ctx.beginPath();
                                for (var i = 0; i <= numSteps; i++) {
                                    var px = viz.originX + i * viz.scale;
                                    var py = viz.originY - paths[p][i] * viz.scale;
                                    if (i === 0) ctx.moveTo(px, py);
                                    else ctx.lineTo(px, py);
                                }
                                ctx.stroke();
                                ctx.globalAlpha = 1.0;
                            }

                            // Mean line at 0
                            ctx.strokeStyle = viz.colors.white;
                            ctx.lineWidth = 2;
                            ctx.setLineDash([6, 4]);
                            ctx.beginPath();
                            ctx.moveTo(60, viz.originY);
                            ctx.lineTo(viz.width, viz.originY);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Labels
                            viz.screenText('E[Sn] = 0', viz.width - 80, viz.originY - 14, viz.colors.white, 12);
                            viz.screenText('n (time)', viz.width / 2 + 30, viz.height - 8, viz.colors.text, 11);
                            viz.screenText('Sn', 20, viz.height / 2, viz.colors.text, 12);
                        }

                        generatePaths();
                        draw();

                        VizEngine.createButton(controls, 'New Paths', function() {
                            generatePaths();
                            draw();
                        });

                        VizEngine.createSlider(controls, 'Paths', 1, 10, numPaths, 1, function(v) {
                            numPaths = Math.round(v);
                            generatePaths();
                            draw();
                        });

                        return viz;
                    }
                },
                {
                    id: 'ch12-fair-game-viz',
                    title: 'Fair Game: Constant Expected Value',
                    description: 'Simulate many random walks and plot the sample mean at each time step. As the number of paths grows, the sample average converges to 0, confirming E[Sn] = S0 for all n.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, scale: 1, originX: 60, originY: 200});
                        var numPaths = 200;
                        var numSteps = 80;

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            // Generate paths and compute means
                            var means = new Array(numSteps + 1).fill(0);
                            var allPaths = [];
                            for (var p = 0; p < numPaths; p++) {
                                var path = [0];
                                for (var i = 1; i <= numSteps; i++) {
                                    path.push(path[i - 1] + (Math.random() < 0.5 ? 1 : -1));
                                }
                                allPaths.push(path);
                                for (var i = 0; i <= numSteps; i++) {
                                    means[i] += path[i];
                                }
                            }
                            for (var i = 0; i <= numSteps; i++) {
                                means[i] /= numPaths;
                            }

                            var xScale = (viz.width - 80) / numSteps;
                            var yScale = 6;

                            // Grid
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.lineWidth = 0.5;
                            for (var y = -30; y <= 30; y += 10) {
                                var sy = viz.originY - y * yScale;
                                if (sy > 0 && sy < viz.height) {
                                    ctx.beginPath(); ctx.moveTo(60, sy); ctx.lineTo(viz.width, sy); ctx.stroke();
                                }
                            }

                            // Zero line
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.moveTo(60, viz.originY);
                            ctx.lineTo(viz.width, viz.originY);
                            ctx.stroke();

                            // Individual paths (faint)
                            ctx.globalAlpha = 0.06;
                            for (var p = 0; p < Math.min(numPaths, 100); p++) {
                                ctx.strokeStyle = viz.colors.blue;
                                ctx.lineWidth = 1;
                                ctx.beginPath();
                                for (var i = 0; i <= numSteps; i++) {
                                    var px = 60 + i * xScale;
                                    var py = viz.originY - allPaths[p][i] * yScale;
                                    if (i === 0) ctx.moveTo(px, py);
                                    else ctx.lineTo(px, py);
                                }
                                ctx.stroke();
                            }
                            ctx.globalAlpha = 1.0;

                            // Mean path
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 3;
                            ctx.beginPath();
                            for (var i = 0; i <= numSteps; i++) {
                                var px = 60 + i * xScale;
                                var py = viz.originY - means[i] * yScale;
                                if (i === 0) ctx.moveTo(px, py);
                                else ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            // Labels
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var x = 0; x <= numSteps; x += 20) {
                                ctx.fillText(x, 60 + x * xScale, viz.originY + 5);
                            }

                            viz.screenText('Sample mean (orange) stays near 0', viz.width / 2, 20, viz.colors.orange, 13);
                            viz.screenText(numPaths + ' paths', viz.width - 60, 40, viz.colors.text, 11);
                        }

                        draw();

                        VizEngine.createButton(controls, 'Resample', function() { draw(); });

                        VizEngine.createSlider(controls, 'Paths', 10, 500, numPaths, 10, function(v) {
                            numPaths = Math.round(v);
                            draw();
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Let \\(\\xi_1, \\xi_2, \\ldots\\) be i.i.d. with \\(P(\\xi_i = +1) = p\\) and \\(P(\\xi_i = -1) = 1-p\\) for some \\(p \\in (0,1)\\). Define \\(S_n = \\sum_{i=1}^n \\xi_i\\). For what value of \\(p\\) is \\(\\{S_n\\}\\) a martingale with respect to its natural filtration?',
                    hint: 'Compute \\(E[\\xi_i]\\) and determine when the expected increment is zero.',
                    solution: 'We need \\(E[S_{n+1} \\mid \\mathcal{F}_n] = S_n\\), i.e., \\(E[\\xi_{n+1}] = 0\\). Since \\(E[\\xi_{n+1}] = p \\cdot 1 + (1-p)(-1) = 2p - 1\\), this equals zero iff \\(p = 1/2\\). So \\(\\{S_n\\}\\) is a martingale only when the walk is symmetric.'
                },
                {
                    question: 'Show that if \\(\\{X_n\\}\\) is a martingale with respect to \\(\\{\\mathcal{F}_n\\}\\), then \\(E[X_n] = E[X_0]\\) for all \\(n \\geq 0\\).',
                    hint: 'Use the tower property: \\(E[X_{n+1}] = E[E[X_{n+1} \\mid \\mathcal{F}_n]]\\).',
                    solution: 'By induction. The base case \\(n=0\\) is trivial. For the inductive step, assume \\(E[X_n] = E[X_0]\\). Then \\(E[X_{n+1}] = E[E[X_{n+1} \\mid \\mathcal{F}_n]] = E[X_n] = E[X_0]\\) by the tower property and the martingale property.'
                },
                {
                    question: 'Let \\(S_n\\) be a simple symmetric random walk with \\(S_0 = 0\\). Show that \\(M_n = S_n^2 - n\\) is a martingale.',
                    hint: 'Expand \\(S_{n+1}^2 = (S_n + \\xi_{n+1})^2\\) and use \\(E[\\xi_{n+1}^2] = 1\\), \\(E[\\xi_{n+1}] = 0\\).',
                    solution: 'We have \\(S_{n+1}^2 = S_n^2 + 2S_n \\xi_{n+1} + \\xi_{n+1}^2\\). Taking conditional expectations: \\(E[S_{n+1}^2 \\mid \\mathcal{F}_n] = S_n^2 + 2S_n \\cdot 0 + 1 = S_n^2 + 1\\). Therefore \\(E[M_{n+1} \\mid \\mathcal{F}_n] = E[S_{n+1}^2 - (n+1) \\mid \\mathcal{F}_n] = S_n^2 + 1 - n - 1 = S_n^2 - n = M_n\\).'
                },
                {
                    question: 'Let \\(X\\) be an integrable random variable on \\((\\Omega, \\mathcal{F}, P)\\), and let \\(\\{\\mathcal{F}_n\\}\\) be a filtration with \\(\\mathcal{F}_n \\subseteq \\mathcal{F}\\). Define \\(M_n = E[X \\mid \\mathcal{F}_n]\\). Show that \\(\\{M_n\\}\\) is a martingale.',
                    hint: 'Apply the tower property of conditional expectation.',
                    solution: 'We have \\(E[|M_n|] = E[|E[X \\mid \\mathcal{F}_n]|] \\leq E[E[|X| \\mid \\mathcal{F}_n]] = E[|X|] < \\infty\\). For the martingale property: \\(E[M_{n+1} \\mid \\mathcal{F}_n] = E[E[X \\mid \\mathcal{F}_{n+1}] \\mid \\mathcal{F}_n] = E[X \\mid \\mathcal{F}_n] = M_n\\) by the tower property (since \\(\\mathcal{F}_n \\subseteq \\mathcal{F}_{n+1}\\)). This is called the <strong>Levy martingale</strong> or the <strong>closed martingale</strong>.'
                }
            ]
        },

        // ===== Section 2: Submartingales and Supermartingales =====
        {
            id: 'ch12-sec02',
            title: 'Submartingales and Supermartingales',
            content: `
<h2>Submartingales and Supermartingales</h2>

<div class="env-block intuition">
    <div class="env-title">Intuition</div>
    <div class="env-body">
        <p>While a martingale models a fair game, many real processes have a systematic drift. A submartingale tends to increase on average (a "favorable" game for the player), and a supermartingale tends to decrease on average (an "unfavorable" game). The naming convention may seem counterintuitive: "sub" means below the future, since \\(X_n \\leq E[X_{n+1} \\mid \\mathcal{F}_n]\\).</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition 12.8 (Submartingale, Supermartingale)</div>
    <div class="env-body">
        <p>Let \\(\\{X_n\\}\\) be adapted to \\(\\{\\mathcal{F}_n\\}\\) with \\(E[|X_n|] < \\infty\\) for all \\(n\\).</p>
        <ul>
            <li>\\(\\{X_n\\}\\) is a <strong>submartingale</strong> if \\(E[X_{n+1} \\mid \\mathcal{F}_n] \\geq X_n\\) a.s. for all \\(n\\).</li>
            <li>\\(\\{X_n\\}\\) is a <strong>supermartingale</strong> if \\(E[X_{n+1} \\mid \\mathcal{F}_n] \\leq X_n\\) a.s. for all \\(n\\).</li>
        </ul>
        <p>A process is a martingale if and only if it is both a submartingale and a supermartingale.</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Remark (Sign Convention)</div>
    <div class="env-body">
        <p>If \\(\\{X_n\\}\\) is a submartingale, then \\(\\{-X_n\\}\\) is a supermartingale, and vice versa. For submartingales, the sequence of means \\(E[X_n]\\) is nondecreasing; for supermartingales, it is nonincreasing.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 12.9 (Biased Random Walk)</div>
    <div class="env-body">
        <p>Let \\(S_n = \\sum_{i=1}^n \\xi_i\\) where \\(P(\\xi_i = +1) = p > 1/2\\). Then \\(E[S_{n+1} \\mid \\mathcal{F}_n] = S_n + (2p - 1) > S_n\\), so \\(\\{S_n\\}\\) is a submartingale. For \\(p < 1/2\\), it is a supermartingale.</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 12.10 (Jensen's Inequality for Conditional Expectation)</div>
    <div class="env-body">
        <p>If \\(\\{X_n\\}\\) is a martingale and \\(\\varphi\\) is a convex function with \\(E[|\\varphi(X_n)|] < \\infty\\) for all \\(n\\), then \\(\\{\\varphi(X_n)\\}\\) is a submartingale.</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>By Jensen's inequality for conditional expectation,</p>
        \\[E[\\varphi(X_{n+1}) \\mid \\mathcal{F}_n] \\geq \\varphi(E[X_{n+1} \\mid \\mathcal{F}_n]) = \\varphi(X_n).\\]
        <p>Since \\(\\varphi(X_n)\\) is \\(\\mathcal{F}_n\\)-measurable (as a measurable function of \\(X_n\\)), and \\(E[|\\varphi(X_n)|] < \\infty\\) by assumption, we conclude that \\(\\{\\varphi(X_n)\\}\\) is a submartingale.</p>
        <div class="qed">&#8718;</div>
    </div>
</div>

<div class="env-block corollary">
    <div class="env-title">Corollary 12.11</div>
    <div class="env-body">
        <p>If \\(\\{X_n\\}\\) is a martingale, then:</p>
        <ul>
            <li>\\(\\{|X_n|\\}\\) is a submartingale (take \\(\\varphi(x) = |x|\\));</li>
            <li>\\(\\{X_n^2\\}\\) is a submartingale (take \\(\\varphi(x) = x^2\\)), provided \\(E[X_n^2] < \\infty\\);</li>
            <li>\\(\\{(X_n)^+\\}\\) is a submartingale (take \\(\\varphi(x) = \\max(x, 0)\\)).</li>
        </ul>
    </div>
</div>

<div class="viz-placeholder" data-viz="ch12-sub-super-paths"></div>

<div class="env-block example">
    <div class="env-title">Example 12.12 (Running Maximum)</div>
    <div class="env-body">
        <p>If \\(\\{X_n\\}\\) is a submartingale, define \\(X_n^* = \\max_{0 \\leq k \\leq n} X_k\\). Then \\(\\{X_n^*\\}\\) is also a submartingale (a nondecreasing sequence is trivially a submartingale).</p>
    </div>
</div>

<div class="env-block warning">
    <div class="env-title">Warning</div>
    <div class="env-body">
        <p>A concave function of a martingale is a supermartingale (not a submartingale). For example, if \\(\\{X_n\\}\\) is a nonnegative martingale, then \\(\\{\\sqrt{X_n}\\}\\) is a supermartingale since \\(\\varphi(x) = \\sqrt{x}\\) is concave.</p>
    </div>
</div>
            `,
            visualizations: [
                {
                    id: 'ch12-sub-super-paths',
                    title: 'Submartingale vs Supermartingale Paths',
                    description: 'Compare paths of a submartingale (p > 1/2, upward drift), martingale (p = 1/2, no drift), and supermartingale (p < 1/2, downward drift). Adjust p to see the transition.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, scale: 6, originX: 60, originY: 200});
                        var prob = 0.6;
                        var numSteps = 60;
                        var numPaths = 8;

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            var xScale = (viz.width - 80) / numSteps;
                            var yScale = 4;

                            // Grid
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.lineWidth = 0.5;
                            for (var y = -40; y <= 60; y += 10) {
                                var sy = viz.originY - y * yScale;
                                if (sy > 0 && sy < viz.height) {
                                    ctx.beginPath(); ctx.moveTo(60, sy); ctx.lineTo(viz.width, sy); ctx.stroke();
                                }
                            }

                            // Zero line
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.moveTo(60, viz.originY);
                            ctx.lineTo(viz.width, viz.originY);
                            ctx.stroke();

                            // Expected drift line
                            var drift = 2 * prob - 1;
                            ctx.strokeStyle = viz.colors.yellow;
                            ctx.lineWidth = 2;
                            ctx.setLineDash([8, 4]);
                            ctx.beginPath();
                            ctx.moveTo(60, viz.originY);
                            ctx.lineTo(60 + numSteps * xScale, viz.originY - numSteps * drift * yScale);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Sample paths
                            var colors = [viz.colors.blue, viz.colors.teal, viz.colors.orange, viz.colors.purple, viz.colors.pink, viz.colors.green, viz.colors.red, viz.colors.white];
                            for (var p = 0; p < numPaths; p++) {
                                ctx.strokeStyle = colors[p % colors.length];
                                ctx.lineWidth = 1.5;
                                ctx.globalAlpha = 0.7;
                                ctx.beginPath();
                                var val = 0;
                                ctx.moveTo(60, viz.originY);
                                for (var i = 1; i <= numSteps; i++) {
                                    val += (Math.random() < prob ? 1 : -1);
                                    ctx.lineTo(60 + i * xScale, viz.originY - val * yScale);
                                }
                                ctx.stroke();
                                ctx.globalAlpha = 1.0;
                            }

                            // Labels
                            var label = prob > 0.501 ? 'Submartingale (p = ' + prob.toFixed(2) + ')' :
                                        prob < 0.499 ? 'Supermartingale (p = ' + prob.toFixed(2) + ')' :
                                        'Martingale (p = 0.50)';
                            var labelColor = prob > 0.501 ? viz.colors.green : prob < 0.499 ? viz.colors.red : viz.colors.blue;
                            viz.screenText(label, viz.width / 2, 20, labelColor, 14);
                            viz.screenText('E[Sn] = n(2p-1) (dashed)', viz.width / 2, 38, viz.colors.yellow, 11);

                            // Axis labels
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var x = 0; x <= numSteps; x += 10) {
                                ctx.fillText(x, 60 + x * xScale, viz.originY + 5);
                            }
                        }

                        draw();

                        VizEngine.createSlider(controls, 'p', 0.1, 0.9, prob, 0.01, function(v) {
                            prob = v;
                            draw();
                        });

                        VizEngine.createButton(controls, 'New Paths', function() { draw(); });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Let \\(\\{X_n\\}\\) be a martingale. Prove that \\(\\{|X_n|^p\\}\\) is a submartingale for any \\(p \\geq 1\\), provided \\(E[|X_n|^p] < \\infty\\) for all \\(n\\).',
                    hint: 'The function \\(\\varphi(x) = |x|^p\\) is convex for \\(p \\geq 1\\). Apply Jensen.',
                    solution: 'Since \\(\\varphi(x) = |x|^p\\) is convex for \\(p \\geq 1\\), by conditional Jensen: \\(E[|X_{n+1}|^p \\mid \\mathcal{F}_n] \\geq |E[X_{n+1} \\mid \\mathcal{F}_n]|^p = |X_n|^p\\). The integrability condition holds by assumption.'
                },
                {
                    question: 'Show that a nonnegative supermartingale \\(\\{X_n\\}\\) satisfies \\(P(\\sup_n X_n \\geq \\lambda) \\leq E[X_0]/\\lambda\\) for all \\(\\lambda > 0\\). (This is Doob\'s maximal inequality for supermartingales.)',
                    hint: 'Apply Markov\'s inequality to \\(X_0\\), using the fact that \\(E[X_0] \\geq E[X_n]\\) for all \\(n\\).',
                    solution: 'For any fixed \\(N\\), by Doob\'s submartingale inequality applied to \\(-X_n\\) (which is a submartingale), or directly: define \\(\\tau = \\min\\{n : X_n \\geq \\lambda\\} \\wedge N\\). Since \\(X_{n \\wedge \\tau}\\) is a supermartingale, \\(E[X_0] \\geq E[X_\\tau] \\geq \\lambda \\cdot P(\\sup_{n \\leq N} X_n \\geq \\lambda)\\). Letting \\(N \\to \\infty\\) gives the result.'
                },
                {
                    question: 'Give an example of a submartingale that is not a martingale, and verify the submartingale property directly.',
                    hint: 'Consider \\(X_n = S_n^2\\) where \\(S_n\\) is a symmetric random walk.',
                    solution: 'Let \\(S_n\\) be a symmetric random walk with \\(S_0 = 0\\). Then \\(X_n = S_n^2\\) is a submartingale since \\(E[S_{n+1}^2 \\mid \\mathcal{F}_n] = S_n^2 + 2S_n E[\\xi_{n+1}] + E[\\xi_{n+1}^2] = S_n^2 + 1 > S_n^2\\) for all \\(n \\geq 0\\). It is not a martingale because \\(E[X_n] = n\\) is strictly increasing.'
                }
            ]
        },

        // ===== Section 3: Martingale Transforms =====
        {
            id: 'ch12-sec03',
            title: 'Martingale Transforms',
            content: `
<h2>Martingale Transforms</h2>

<div class="env-block intuition">
    <div class="env-title">Intuition</div>
    <div class="env-body">
        <p>A martingale transform is the discrete-time analogue of the stochastic integral. It formalizes the idea of a gambler who decides, based on current information, how much to bet on the next round. The key result is that if the underlying game is fair (a martingale), then no betting strategy can create an advantage. This is a mathematical version of the adage: "You can't beat a fair game."</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition 12.13 (Predictable Process)</div>
    <div class="env-body">
        <p>A process \\(\\{H_n\\}_{n \\geq 1}\\) is <strong>predictable</strong> with respect to the filtration \\(\\{\\mathcal{F}_n\\}\\) if \\(H_n\\) is \\(\\mathcal{F}_{n-1}\\)-measurable for each \\(n \\geq 1\\).</p>
        <p>In the gambling interpretation, \\(H_n\\) represents the bet placed before observing the outcome at time \\(n\\). Being \\(\\mathcal{F}_{n-1}\\)-measurable means the bet is determined by information available at time \\(n-1\\) (no peeking into the future).</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition 12.14 (Martingale Transform)</div>
    <div class="env-body">
        <p>Given a process \\(\\{X_n\\}_{n \\geq 0}\\) and a predictable process \\(\\{H_n\\}_{n \\geq 1}\\), the <strong>martingale transform</strong> (or discrete stochastic integral) of \\(X\\) by \\(H\\) is</p>
        \\[(H \\cdot X)_n = \\sum_{k=1}^n H_k (X_k - X_{k-1}), \\quad (H \\cdot X)_0 = 0.\\]
        <p>Each term \\(H_k (X_k - X_{k-1})\\) represents the gain (or loss) from betting \\(H_k\\) units on the \\(k\\)-th increment.</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 12.15 (Martingale Transform Preserves Martingale Property)</div>
    <div class="env-body">
        <p>If \\(\\{X_n\\}\\) is a martingale with respect to \\(\\{\\mathcal{F}_n\\}\\), and \\(\\{H_n\\}\\) is predictable and bounded (\\(|H_n| \\leq C\\) for some constant \\(C\\)), then \\(\\{(H \\cdot X)_n\\}\\) is also a martingale.</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>Note that \\((H \\cdot X)_{n+1} - (H \\cdot X)_n = H_{n+1}(X_{n+1} - X_n)\\). We need to verify two conditions.</p>
        <p><strong>Integrability:</strong> \\(E[|(H \\cdot X)_n|] \\leq C \\sum_{k=1}^n E[|X_k - X_{k-1}|] \\leq C \\sum_{k=1}^n (E[|X_k|] + E[|X_{k-1}|]) < \\infty\\).</p>
        <p><strong>Martingale property:</strong></p>
        \\[E[(H \\cdot X)_{n+1} - (H \\cdot X)_n \\mid \\mathcal{F}_n] = E[H_{n+1}(X_{n+1} - X_n) \\mid \\mathcal{F}_n].\\]
        <p>Since \\(H_{n+1}\\) is \\(\\mathcal{F}_n\\)-measurable (predictability), we can factor it out:</p>
        \\[= H_{n+1} \\cdot E[X_{n+1} - X_n \\mid \\mathcal{F}_n] = H_{n+1} \\cdot 0 = 0.\\]
        <div class="qed">&#8718;</div>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Remark (Gambling Interpretation)</div>
    <div class="env-body">
        <p>Theorem 12.15 says: "You cannot beat a fair game with any non-anticipating betting strategy." The boundedness condition prevents the gambler from using a doubling strategy (which would require infinite capital). If we drop boundedness, the transform may fail to be a martingale; the doubling strategy provides a famous counterexample.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="ch12-gambling-strategy"></div>

<div class="env-block example">
    <div class="env-title">Example 12.16 (Doubling Strategy)</div>
    <div class="env-body">
        <p>Consider a fair coin toss game. The gambler bets 1, and if they lose, they double the bet: \\(H_n = 2^{n-1}\\) until the first win. At the first win (which occurs at some finite time \\(\\tau\\) a.s.), the net gain is exactly 1. However, \\(H_n\\) is not bounded, and indeed \\(E[(H \\cdot X)_\\tau] = 1 \\neq 0 = (H \\cdot X)_0\\). The boundedness assumption in Theorem 12.15 is essential.</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 12.17 (Transform and Sub/Supermartingales)</div>
    <div class="env-body">
        <p>If \\(\\{X_n\\}\\) is a submartingale and \\(\\{H_n\\}\\) is predictable, bounded, and <strong>nonnegative</strong>, then \\(\\{(H \\cdot X)_n\\}\\) is a submartingale. Similarly, if \\(\\{X_n\\}\\) is a supermartingale and \\(H_n \\geq 0\\) is predictable and bounded, then \\(\\{(H \\cdot X)_n\\}\\) is a supermartingale.</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>The increment of the transform is \\(H_{n+1}(X_{n+1} - X_n)\\). Taking conditional expectations:</p>
        \\[E[H_{n+1}(X_{n+1} - X_n) \\mid \\mathcal{F}_n] = H_{n+1} \\cdot E[X_{n+1} - X_n \\mid \\mathcal{F}_n] \\geq 0,\\]
        <p>since \\(H_{n+1} \\geq 0\\) and \\(E[X_{n+1} - X_n \\mid \\mathcal{F}_n] \\geq 0\\) (submartingale property). The supermartingale case is analogous.</p>
        <div class="qed">&#8718;</div>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Remark (Discrete Stochastic Integral Notation)</div>
    <div class="env-body">
        <p>The martingale transform \\((H \\cdot X)_n = \\sum_{k=1}^n H_k \\Delta X_k\\) where \\(\\Delta X_k = X_k - X_{k-1}\\) is the discrete analogue of the Ito stochastic integral \\(\\int_0^t H_s \\, dX_s\\). Much of the theory of continuous-time stochastic calculus can be motivated from this discrete version.</p>
    </div>
</div>
            `,
            visualizations: [
                {
                    id: 'ch12-gambling-strategy',
                    title: 'Gambling Strategy on a Fair Game',
                    description: 'A gambler plays a fair coin-toss game. Compare flat betting (H=1) vs a variable strategy. The underlying game is fair (martingale), so no strategy changes the expected gain.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, scale: 1, originX: 60, originY: 200});
                        var numSteps = 50;
                        var strategyType = 0; // 0 = flat, 1 = proportional, 2 = anti

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            var xScale = (viz.width - 80) / numSteps;
                            var yScale = 8;

                            // Generate fair game increments
                            var increments = [];
                            for (var i = 0; i < numSteps; i++) {
                                increments.push(Math.random() < 0.5 ? 1 : -1);
                            }

                            // Path 1: underlying random walk (flat bet H=1)
                            var walk = [0];
                            for (var i = 0; i < numSteps; i++) {
                                walk.push(walk[i] + increments[i]);
                            }

                            // Path 2: strategy transform
                            var transform = [0];
                            for (var i = 0; i < numSteps; i++) {
                                var H;
                                if (strategyType === 0) {
                                    H = 1; // flat
                                } else if (strategyType === 1) {
                                    // bet more after losses (anti-momentum)
                                    H = Math.max(1, 1 + Math.floor(-walk[i] / 3));
                                    H = Math.min(H, 5);
                                } else {
                                    // bet more after wins (momentum)
                                    H = Math.max(1, 1 + Math.floor(walk[i] / 3));
                                    H = Math.min(H, 5);
                                }
                                transform.push(transform[i] + H * increments[i]);
                            }

                            // Zero line
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(60, viz.originY);
                            ctx.lineTo(viz.width, viz.originY);
                            ctx.stroke();

                            // Grid
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.lineWidth = 0.5;
                            for (var y = -20; y <= 20; y += 5) {
                                var sy = viz.originY - y * yScale;
                                if (sy > 10 && sy < viz.height - 10) {
                                    ctx.beginPath(); ctx.moveTo(60, sy); ctx.lineTo(viz.width, sy); ctx.stroke();
                                }
                            }

                            // Draw walk
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var i = 0; i <= numSteps; i++) {
                                var px = 60 + i * xScale;
                                var py = viz.originY - walk[i] * yScale;
                                if (i === 0) ctx.moveTo(px, py);
                                else ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            // Draw transform
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var i = 0; i <= numSteps; i++) {
                                var px = 60 + i * xScale;
                                var py = viz.originY - transform[i] * yScale;
                                if (i === 0) ctx.moveTo(px, py);
                                else ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            // Legend
                            viz.screenText('Underlying walk (H=1)', 200, 20, viz.colors.blue, 12, 'center');
                            var stratLabel = strategyType === 0 ? 'Flat bet (H=1)' :
                                             strategyType === 1 ? 'Anti-momentum bet' : 'Momentum bet';
                            viz.screenText('Strategy: ' + stratLabel, 500, 20, viz.colors.orange, 12, 'center');
                            viz.screenText('Both have E[gain] = 0', viz.width / 2, viz.height - 12, viz.colors.text, 11);

                            // Axis labels
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var x = 0; x <= numSteps; x += 10) {
                                ctx.fillText(x, 60 + x * xScale, viz.originY + 5);
                            }
                        }

                        draw();

                        VizEngine.createButton(controls, 'New Game', function() { draw(); });
                        VizEngine.createButton(controls, 'Flat Bet', function() { strategyType = 0; draw(); });
                        VizEngine.createButton(controls, 'Anti-Momentum', function() { strategyType = 1; draw(); });
                        VizEngine.createButton(controls, 'Momentum', function() { strategyType = 2; draw(); });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Let \\(\\{X_n\\}\\) be a martingale and \\(H_n = \\mathbf{1}_{\\{X_{n-1} > 0\\}}\\) (bet only when the current value is positive). Is \\(\\{H_n\\}\\) predictable? Is \\((H \\cdot X)_n\\) a martingale?',
                    hint: '\\(H_n\\) depends on \\(X_{n-1}\\), which is \\(\\mathcal{F}_{n-1}\\)-measurable.',
                    solution: 'Yes, \\(H_n = \\mathbf{1}_{\\{X_{n-1} > 0\\}}\\) is \\(\\mathcal{F}_{n-1}\\)-measurable, so \\(\\{H_n\\}\\) is predictable. Since \\(|H_n| \\leq 1\\), the boundedness condition holds, and by Theorem 12.15, \\((H \\cdot X)_n\\) is a martingale.'
                },
                {
                    question: 'Explain why the doubling strategy fails to contradict the martingale transform theorem. Identify which hypothesis is violated.',
                    hint: 'The bets in the doubling strategy are \\(H_n = 2^{n-1}\\). Are they bounded?',
                    solution: 'The doubling strategy uses bets \\(H_n = 2^{n-1}\\), which are unbounded. Theorem 12.15 requires \\(|H_n| \\leq C\\) for some constant \\(C\\). Since this condition fails, the theorem does not apply. Indeed, the doubling strategy yields a net gain of 1 with probability 1 (at a random stopping time), showing that the boundedness condition is essential and cannot be removed.'
                },
                {
                    question: 'Let \\(\\{X_n\\}\\) be a submartingale and \\(\\{H_n\\}\\) be predictable, bounded, and nonnegative. Show directly that \\(E[(H \\cdot X)_n] \\geq 0\\) for all \\(n\\).',
                    hint: 'Write \\(E[(H \\cdot X)_n] = \\sum_{k=1}^n E[H_k(X_k - X_{k-1})]\\) and use the tower property.',
                    solution: 'We have \\(E[(H \\cdot X)_n] = \\sum_{k=1}^n E[H_k(X_k - X_{k-1})]\\). By the tower property, \\(E[H_k(X_k - X_{k-1})] = E[E[H_k(X_k - X_{k-1}) \\mid \\mathcal{F}_{k-1}]] = E[H_k \\cdot E[X_k - X_{k-1} \\mid \\mathcal{F}_{k-1}]]\\). Since \\(\\{X_n\\}\\) is a submartingale, \\(E[X_k - X_{k-1} \\mid \\mathcal{F}_{k-1}] \\geq 0\\), and since \\(H_k \\geq 0\\), each term is nonnegative. Summing gives \\(E[(H \\cdot X)_n] \\geq 0\\).'
                },
                {
                    question: 'Let \\(\\{M_n\\}\\) be a martingale with \\(M_0 = 0\\). Define \\(A_n = \\sum_{k=1}^n (M_k - M_{k-1})^2\\) (the quadratic variation process). Show that \\(M_n^2 - A_n\\) is a martingale.',
                    hint: 'Compute \\(E[M_{n+1}^2 - A_{n+1} \\mid \\mathcal{F}_n]\\) by expanding \\(M_{n+1}^2 = (M_n + D_{n+1})^2\\) where \\(D_{n+1} = M_{n+1} - M_n\\).',
                    solution: 'Let \\(D_{n+1} = M_{n+1} - M_n\\). Then \\(M_{n+1}^2 = M_n^2 + 2M_n D_{n+1} + D_{n+1}^2\\) and \\(A_{n+1} = A_n + D_{n+1}^2\\). So \\(M_{n+1}^2 - A_{n+1} = M_n^2 - A_n + 2M_n D_{n+1}\\). Taking conditional expectations: \\(E[M_{n+1}^2 - A_{n+1} \\mid \\mathcal{F}_n] = M_n^2 - A_n + 2M_n E[D_{n+1} \\mid \\mathcal{F}_n] = M_n^2 - A_n\\), since \\(E[D_{n+1} \\mid \\mathcal{F}_n] = 0\\).'
                }
            ]
        },

        // ===== Section 4: Doob Decomposition =====
        {
            id: 'ch12-sec04',
            title: 'Doob Decomposition',
            content: `
<h2>Doob Decomposition</h2>

<div class="env-block intuition">
    <div class="env-title">Intuition</div>
    <div class="env-body">
        <p>Any adapted integrable process can be uniquely decomposed into a martingale part (the "unpredictable noise") and a predictable part (the "systematic drift"). This is the Doob decomposition, which cleanly separates what is foreseeable from what is random. It is the discrete-time precursor of the Doob-Meyer decomposition in continuous time.</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 12.18 (Doob Decomposition)</div>
    <div class="env-body">
        <p>Let \\(\\{X_n\\}_{n \\geq 0}\\) be an adapted, integrable process with respect to \\(\\{\\mathcal{F}_n\\}\\). Then there exist a martingale \\(\\{M_n\\}\\) and a predictable process \\(\\{A_n\\}\\) with \\(A_0 = 0\\) such that</p>
        \\[X_n = M_n + A_n \\quad \\text{for all } n \\geq 0.\\]
        <p>Moreover, this decomposition is unique (a.s.).</p>
        <ul>
            <li>If \\(\\{X_n\\}\\) is a submartingale, then \\(\\{A_n\\}\\) is nondecreasing (i.e., \\(A_n - A_{n-1} \\geq 0\\) a.s.).</li>
            <li>If \\(\\{X_n\\}\\) is a supermartingale, then \\(\\{A_n\\}\\) is nonincreasing.</li>
            <li>If \\(\\{X_n\\}\\) is a martingale, then \\(A_n = 0\\) for all \\(n\\).</li>
        </ul>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p><strong>Existence.</strong> Define the predictable increments</p>
        \\[\\Delta A_n = E[X_n - X_{n-1} \\mid \\mathcal{F}_{n-1}], \\quad n \\geq 1,\\]
        <p>and set \\(A_0 = 0\\), \\(A_n = \\sum_{k=1}^n \\Delta A_k\\). Since \\(\\Delta A_n\\) is \\(\\mathcal{F}_{n-1}\\)-measurable, the process \\(\\{A_n\\}\\) is predictable.</p>
        <p>Now define \\(M_n = X_n - A_n\\). We verify the martingale property:</p>
        \\[E[M_{n+1} - M_n \\mid \\mathcal{F}_n] = E[(X_{n+1} - A_{n+1}) - (X_n - A_n) \\mid \\mathcal{F}_n]\\]
        \\[= E[X_{n+1} - X_n \\mid \\mathcal{F}_n] - \\Delta A_{n+1}\\]
        \\[= E[X_{n+1} - X_n \\mid \\mathcal{F}_n] - E[X_{n+1} - X_n \\mid \\mathcal{F}_n] = 0.\\]

        <p><strong>Uniqueness.</strong> Suppose \\(X_n = M_n + A_n = M_n' + A_n'\\) are two decompositions. Then \\(M_n - M_n' = A_n' - A_n\\) is both a martingale (difference of martingales) and a predictable process. A predictable martingale \\(\\{Y_n\\}\\) satisfies \\(E[Y_{n+1} \\mid \\mathcal{F}_n] = Y_{n+1}\\) (since \\(Y_{n+1}\\) is \\(\\mathcal{F}_n\\)-measurable) and \\(E[Y_{n+1} \\mid \\mathcal{F}_n] = Y_n\\) (martingale). So \\(Y_{n+1} = Y_n\\) a.s. for all \\(n\\), meaning \\(Y_n = Y_0\\) a.s. Since \\(A_0 = A_0' = 0\\), we get \\(A_n = A_n'\\) and \\(M_n = M_n'\\) a.s.</p>
        <div class="qed">&#8718;</div>
    </div>
</div>

<div class="viz-placeholder" data-viz="ch12-doob-decomposition"></div>

<div class="env-block example">
    <div class="env-title">Example 12.19 (Doob Decomposition of \\(S_n^2\\))</div>
    <div class="env-body">
        <p>Let \\(S_n\\) be a symmetric random walk. We showed that \\(M_n = S_n^2 - n\\) is a martingale. Thus the Doob decomposition of \\(X_n = S_n^2\\) is</p>
        \\[S_n^2 = \\underbrace{(S_n^2 - n)}_{\\text{martingale } M_n} + \\underbrace{n}_{\\text{predictable } A_n}.\\]
        <p>The predictable part \\(A_n = n\\) captures the deterministic growth of the variance, while \\(M_n = S_n^2 - n\\) captures the random fluctuations.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 12.20 (Doob Decomposition of a Biased Walk)</div>
    <div class="env-body">
        <p>Let \\(S_n = \\sum_{k=1}^n \\xi_k\\) with \\(P(\\xi_k = 1) = p\\), \\(P(\\xi_k = -1) = 1-p\\), and \\(\\mu = 2p - 1\\). The Doob decomposition is</p>
        \\[S_n = \\underbrace{(S_n - n\\mu)}_{M_n} + \\underbrace{n\\mu}_{A_n}.\\]
        <p>Here \\(\\Delta A_n = E[\\xi_n \\mid \\mathcal{F}_{n-1}] = \\mu\\) is the constant drift, and \\(M_n = S_n - n\\mu\\) is the centered (martingale) part.</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Remark (Connection to the Doob-Meyer Decomposition)</div>
    <div class="env-body">
        <p>In continuous time, the analogous result states that a submartingale \\(X_t\\) of class (D) can be decomposed as \\(X_t = M_t + A_t\\) where \\(M\\) is a continuous martingale and \\(A\\) is a continuous, nondecreasing, predictable process. The proof is considerably harder and requires the machinery of stopping times and uniform integrability.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="ch12-doob-interactive"></div>
            `,
            visualizations: [
                {
                    id: 'ch12-doob-decomposition',
                    title: 'Doob Decomposition: Separating Drift from Noise',
                    description: 'A biased random walk (submartingale) is decomposed into its martingale part (noise) and predictable part (drift). Adjust the bias parameter p to see how the decomposition changes.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, scale: 1, originX: 60, originY: 280});
                        var prob = 0.6;
                        var numSteps = 60;

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            var mu = 2 * prob - 1;
                            var xScale = (viz.width - 80) / numSteps;
                            var yScale = 5;

                            // Generate walk
                            var S = [0];
                            for (var i = 1; i <= numSteps; i++) {
                                S.push(S[i - 1] + (Math.random() < prob ? 1 : -1));
                            }

                            // Decomposition
                            var A = []; // predictable part
                            var M = []; // martingale part
                            for (var i = 0; i <= numSteps; i++) {
                                A.push(i * mu);
                                M.push(S[i] - i * mu);
                            }

                            // Find range for scaling
                            var allVals = S.concat(A).concat(M);
                            var minV = Math.min.apply(null, allVals);
                            var maxV = Math.max.apply(null, allVals);
                            var range = Math.max(maxV - minV, 10);
                            yScale = (viz.height - 80) / range;
                            var yOffset = viz.height - 40 - (-minV + 2) * yScale;

                            function toY(v) { return yOffset + (-v + maxV + 2) * yScale * 0.7; }

                            // Grid
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.lineWidth = 0.5;
                            var zeroY = toY(0);
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(60, zeroY);
                            ctx.lineTo(viz.width, zeroY);
                            ctx.stroke();

                            // Draw predictable part A (dashed)
                            ctx.strokeStyle = viz.colors.yellow;
                            ctx.lineWidth = 2.5;
                            ctx.setLineDash([6, 3]);
                            ctx.beginPath();
                            for (var i = 0; i <= numSteps; i++) {
                                var px = 60 + i * xScale;
                                var py = toY(A[i]);
                                if (i === 0) ctx.moveTo(px, py);
                                else ctx.lineTo(px, py);
                            }
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Draw martingale part M
                            ctx.strokeStyle = viz.colors.teal;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var i = 0; i <= numSteps; i++) {
                                var px = 60 + i * xScale;
                                var py = toY(M[i]);
                                if (i === 0) ctx.moveTo(px, py);
                                else ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            // Draw original process X = S
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var i = 0; i <= numSteps; i++) {
                                var px = 60 + i * xScale;
                                var py = toY(S[i]);
                                if (i === 0) ctx.moveTo(px, py);
                                else ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            // Legend
                            viz.screenText('Xn = Sn (original)', 150, 16, viz.colors.blue, 12);
                            viz.screenText('An = n(2p-1) (predictable drift)', 380, 16, viz.colors.yellow, 12);
                            viz.screenText('Mn = Sn - An (martingale noise)', 280, 34, viz.colors.teal, 12);
                            viz.screenText('p = ' + prob.toFixed(2), viz.width - 50, viz.height - 12, viz.colors.text, 11);
                        }

                        draw();

                        VizEngine.createSlider(controls, 'p', 0.1, 0.9, prob, 0.01, function(v) {
                            prob = v;
                            draw();
                        });

                        VizEngine.createButton(controls, 'New Path', function() { draw(); });

                        return viz;
                    }
                },
                {
                    id: 'ch12-doob-interactive',
                    title: 'Doob Decomposition of Sn^2',
                    description: 'For the symmetric random walk, Sn^2 = (Sn^2 - n) + n. The quadratic growth (predictable part An = n) is separated from the martingale fluctuations Mn = Sn^2 - n.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, scale: 1, originX: 60, originY: 350});
                        var numSteps = 80;

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            var xScale = (viz.width - 80) / numSteps;

                            // Generate symmetric walk
                            var S = [0];
                            for (var i = 1; i <= numSteps; i++) {
                                S.push(S[i - 1] + (Math.random() < 0.5 ? 1 : -1));
                            }

                            // X = S^2, A = n, M = S^2 - n
                            var X = [], An = [], Mn = [];
                            for (var i = 0; i <= numSteps; i++) {
                                X.push(S[i] * S[i]);
                                An.push(i);
                                Mn.push(S[i] * S[i] - i);
                            }

                            var maxVal = Math.max.apply(null, X) + 5;
                            var minVal = Math.min.apply(null, Mn) - 5;
                            var range = maxVal - minVal;
                            var yScale = (viz.height - 60) / range;

                            function toY(v) { return viz.height - 30 - (v - minVal) * yScale; }

                            // Zero line
                            if (minVal < 0 && maxVal > 0) {
                                ctx.strokeStyle = viz.colors.axis;
                                ctx.lineWidth = 1;
                                ctx.beginPath();
                                ctx.moveTo(60, toY(0));
                                ctx.lineTo(viz.width, toY(0));
                                ctx.stroke();
                            }

                            // Draw A_n = n (predictable)
                            ctx.strokeStyle = viz.colors.yellow;
                            ctx.lineWidth = 2.5;
                            ctx.setLineDash([6, 3]);
                            ctx.beginPath();
                            for (var i = 0; i <= numSteps; i++) {
                                var px = 60 + i * xScale;
                                if (i === 0) ctx.moveTo(px, toY(An[i]));
                                else ctx.lineTo(px, toY(An[i]));
                            }
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Draw M_n = S^2 - n (martingale)
                            ctx.strokeStyle = viz.colors.teal;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var i = 0; i <= numSteps; i++) {
                                var px = 60 + i * xScale;
                                if (i === 0) ctx.moveTo(px, toY(Mn[i]));
                                else ctx.lineTo(px, toY(Mn[i]));
                            }
                            ctx.stroke();

                            // Draw X_n = S^2 (original)
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var i = 0; i <= numSteps; i++) {
                                var px = 60 + i * xScale;
                                if (i === 0) ctx.moveTo(px, toY(X[i]));
                                else ctx.lineTo(px, toY(X[i]));
                            }
                            ctx.stroke();

                            // Legend
                            viz.screenText('Xn = Sn^2 (submartingale)', 170, 16, viz.colors.blue, 12);
                            viz.screenText('An = n (predictable)', 400, 16, viz.colors.yellow, 12);
                            viz.screenText('Mn = Sn^2 - n (martingale)', 280, 34, viz.colors.teal, 12);
                        }

                        draw();
                        VizEngine.createButton(controls, 'New Path', function() { draw(); });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Find the Doob decomposition of \\(X_n = \\sum_{k=1}^n Y_k\\) where \\(Y_1, Y_2, \\ldots\\) are independent with \\(E[Y_k] = \\mu_k\\) (possibly different means).',
                    hint: 'The predictable increment is \\(\\Delta A_n = E[X_n - X_{n-1} \\mid \\mathcal{F}_{n-1}] = E[Y_n]\\).',
                    solution: 'We have \\(\\Delta A_n = E[Y_n \\mid \\mathcal{F}_{n-1}] = E[Y_n] = \\mu_n\\) (by independence). So \\(A_n = \\sum_{k=1}^n \\mu_k\\) and \\(M_n = X_n - A_n = \\sum_{k=1}^n (Y_k - \\mu_k)\\). The martingale part consists of the centered increments.'
                },
                {
                    question: 'Prove that the Doob decomposition is unique: if \\(X_n = M_n + A_n = M_n\' + A_n\'\\) where \\(M, M\'\\) are martingales and \\(A, A\'\\) are predictable with \\(A_0 = A_0\' = 0\\), then \\(M_n = M_n\'\\) and \\(A_n = A_n\'\\) a.s.',
                    hint: 'Show that a process that is both a martingale and predictable must be constant.',
                    solution: 'Let \\(Y_n = M_n - M_n\' = A_n\' - A_n\\). Then \\(Y\\) is the difference of two martingales (hence a martingale) and also the difference of two predictable processes (hence predictable). Being predictable means \\(Y_n\\) is \\(\\mathcal{F}_{n-1}\\)-measurable. Being a martingale means \\(E[Y_n \\mid \\mathcal{F}_{n-1}] = Y_{n-1}\\). But since \\(Y_n\\) is \\(\\mathcal{F}_{n-1}\\)-measurable, \\(E[Y_n \\mid \\mathcal{F}_{n-1}] = Y_n\\). So \\(Y_n = Y_{n-1}\\) a.s. for all \\(n\\), giving \\(Y_n = Y_0 = M_0 - M_0\' = X_0 - A_0 - X_0 + A_0\' = 0\\).'
                },
                {
                    question: 'Let \\(\\{X_n\\}\\) be a submartingale with Doob decomposition \\(X_n = M_n + A_n\\). Show that \\(\\text{Var}(X_n) \\geq \\text{Var}(A_n)\\) is NOT necessarily true. (Provide a counterexample or prove the correct inequality.)',
                    hint: 'Consider the variance decomposition. \\(\\text{Var}(X_n) = \\text{Var}(M_n) + \\text{Var}(A_n) + 2\\text{Cov}(M_n, A_n)\\). The covariance may have either sign.',
                    solution: 'In general, \\(\\text{Var}(X_n) = \\text{Var}(M_n + A_n) = \\text{Var}(M_n) + \\text{Var}(A_n) + 2\\text{Cov}(M_n, A_n)\\). The covariance need not be zero (\\(M_n\\) and \\(A_n\\) are generally not independent), so neither inequality \\(\\text{Var}(X_n) \\geq \\text{Var}(A_n)\\) nor \\(\\text{Var}(X_n) \\geq \\text{Var}(M_n)\\) is guaranteed. However, if the increments \\(Y_k\\) are independent, then \\(M_n\\) and \\(A_n\\) are independent (since \\(A_n\\) is deterministic), and \\(\\text{Var}(X_n) = \\text{Var}(M_n) + \\text{Var}(A_n)\\) does hold.'
                }
            ]
        },

        // ===== Section 5: Examples and Applications =====
        {
            id: 'ch12-sec05',
            title: 'Examples and Applications',
            content: `
<h2>Examples and Applications</h2>

<div class="env-block intuition">
    <div class="env-title">Motivation</div>
    <div class="env-body">
        <p>Martingales arise naturally in many probabilistic models. In this section we examine three important applications: the Polya urn model (where the proportion of balls is a martingale), branching processes (where normalized population size is a martingale), and a preview of Wald's equation (connecting martingales to stopping times). These examples showcase the versatility of martingale theory and motivate the convergence theorems of the next chapter.</p>
    </div>
</div>

<h3>The Polya Urn Model</h3>

<div class="env-block example">
    <div class="env-title">Example 12.21 (Polya Urn)</div>
    <div class="env-body">
        <p>An urn initially contains \\(r\\) red balls and \\(b\\) blue balls (\\(r + b = N\\)). At each step, draw a ball uniformly at random, then replace it along with one additional ball of the same color. Let \\(R_n\\) be the number of red balls after \\(n\\) draws, so \\(R_0 = r\\) and the total number of balls at time \\(n\\) is \\(N + n\\).</p>
        <p>Define \\(X_n = R_n / (N + n)\\), the proportion of red balls. Then \\(\\{X_n\\}\\) is a martingale with respect to the natural filtration.</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Verification</div>
    <div class="env-body">
        <p>Given \\(\\mathcal{F}_n\\), the probability of drawing red is \\(R_n / (N+n) = X_n\\). In this case \\(R_{n+1} = R_n + 1\\), and with probability \\(1 - X_n\\), \\(R_{n+1} = R_n\\). Therefore:</p>
        \\[E[R_{n+1} \\mid \\mathcal{F}_n] = R_n + X_n = R_n + \\frac{R_n}{N+n} = R_n \\cdot \\frac{N+n+1}{N+n}.\\]
        <p>Hence:</p>
        \\[E[X_{n+1} \\mid \\mathcal{F}_n] = \\frac{E[R_{n+1} \\mid \\mathcal{F}_n]}{N+n+1} = \\frac{R_n}{N+n} = X_n.\\]
        <div class="qed">&#8718;</div>
    </div>
</div>

<div class="viz-placeholder" data-viz="ch12-polya-urn"></div>

<div class="env-block remark">
    <div class="env-title">Remark</div>
    <div class="env-body">
        <p>By the martingale convergence theorem (Chapter 13), since \\(X_n\\) is bounded in \\([0,1]\\), it converges a.s. to a limit \\(X_\\infty\\). Remarkably, \\(X_\\infty \\sim \\text{Beta}(r, b)\\). This connects the Polya urn to Bayesian statistics: the limiting proportion has the same distribution as the Beta prior.</p>
    </div>
</div>

<h3>Branching Processes</h3>

<div class="env-block example">
    <div class="env-title">Example 12.22 (Galton-Watson Branching Process)</div>
    <div class="env-body">
        <p>In a Galton-Watson branching process, \\(Z_0 = 1\\) (one ancestor), and each individual in generation \\(n\\) independently produces a random number of offspring with distribution \\(\\{p_k\\}_{k \\geq 0}\\). Let \\(\\mu = \\sum_{k=0}^\\infty k \\, p_k\\) be the mean offspring per individual, so \\(E[Z_{n+1} \\mid Z_n] = \\mu Z_n\\).</p>
        <p>Define \\(W_n = Z_n / \\mu^n\\). Then \\(\\{W_n\\}\\) is a nonnegative martingale:</p>
        \\[E[W_{n+1} \\mid \\mathcal{F}_n] = \\frac{E[Z_{n+1} \\mid \\mathcal{F}_n]}{\\mu^{n+1}} = \\frac{\\mu Z_n}{\\mu^{n+1}} = \\frac{Z_n}{\\mu^n} = W_n.\\]
    </div>
</div>

<div class="viz-placeholder" data-viz="ch12-branching-process"></div>

<div class="env-block remark">
    <div class="env-title">Remark</div>
    <div class="env-body">
        <p>Since \\(W_n \\geq 0\\) is a martingale, by the martingale convergence theorem, \\(W_n \\to W_\\infty\\) a.s. for some random variable \\(W_\\infty \\geq 0\\). Whether \\(W_\\infty\\) is degenerate (identically zero) or not depends on whether \\(\\mu \\leq 1\\) (subcritical/critical: \\(W_\\infty = 0\\) a.s.) or \\(\\mu > 1\\) (supercritical: \\(P(W_\\infty > 0) > 0\\) under suitable conditions).</p>
    </div>
</div>

<h3>Wald's Equation Preview</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem 12.23 (Wald's First Equation, Simple Version)</div>
    <div class="env-body">
        <p>Let \\(X_1, X_2, \\ldots\\) be i.i.d. with \\(E[|X_i|] < \\infty\\) and \\(E[X_i] = \\mu\\). Let \\(\\tau\\) be a stopping time with respect to the natural filtration with \\(E[\\tau] < \\infty\\). Then</p>
        \\[E\\!\\left[\\sum_{i=1}^\\tau X_i\\right] = \\mu \\cdot E[\\tau].\\]
    </div>
</div>

<div class="env-block intuition">
    <div class="env-title">Martingale Proof Sketch</div>
    <div class="env-body">
        <p>Define \\(S_n = \\sum_{i=1}^n (X_i - \\mu)\\), which is a martingale. The stopped process \\(S_{n \\wedge \\tau}\\) is also a martingale (by the optional stopping theorem, which we prove in Chapter 13). Under appropriate integrability conditions, \\(E[S_\\tau] = E[S_0] = 0\\), which gives \\(E[\\sum_{i=1}^\\tau X_i] = \\mu \\cdot E[\\tau]\\).</p>
        <p>We will make this argument rigorous in the next chapter using the optional stopping theorem.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 12.24 (Coupon Collector)</div>
    <div class="env-body">
        <p>In the coupon collector problem with \\(n\\) coupon types, Wald's equation can be used to compute the expected number of coupons needed. After collecting \\(k\\) distinct types, the waiting time for the next new type is geometric with parameter \\((n-k)/n\\). The total expected time is \\(\\sum_{k=0}^{n-1} n/(n-k) = n H_n\\), where \\(H_n\\) is the \\(n\\)-th harmonic number.</p>
    </div>
</div>

<h3>Summary and Looking Ahead</h3>

<div class="env-block remark">
    <div class="env-title">Chapter Summary</div>
    <div class="env-body">
        <p>In this chapter, we have established the fundamental definitions and properties of discrete-time martingales:</p>
        <ul>
            <li><strong>Martingale:</strong> \\(E[X_{n+1} \\mid \\mathcal{F}_n] = X_n\\) (fair game)</li>
            <li><strong>Submartingale / Supermartingale:</strong> systematic upward / downward drift</li>
            <li><strong>Martingale Transform:</strong> no betting strategy beats a fair game (with bounded bets)</li>
            <li><strong>Doob Decomposition:</strong> unique split into martingale + predictable parts</li>
        </ul>
        <p>In Chapter 13, we turn to the deeper results: the martingale convergence theorem, Doob's maximal inequalities, the optional stopping theorem, and \\(L^p\\) convergence. These results transform martingale theory from a descriptive framework into a powerful analytical tool.</p>
    </div>
</div>
            `,
            visualizations: [
                {
                    id: 'ch12-polya-urn',
                    title: 'Polya Urn: Proportion of Red Balls',
                    description: 'Start with r red and b blue balls. At each step, draw a ball and add one more of the same color. The proportion of red balls is a martingale. Different runs converge to different limits, illustrating the Beta(r,b) limiting distribution.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, scale: 1, originX: 60, originY: 20});
                        var initR = 3;
                        var initB = 3;
                        var numSteps = 200;
                        var numPaths = 8;

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            var plotW = viz.width - 80;
                            var plotH = viz.height - 60;
                            var xScale = plotW / numSteps;
                            var top = 40;

                            // Grid
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.lineWidth = 0.5;
                            for (var y = 0; y <= 1; y += 0.2) {
                                var sy = top + plotH * (1 - y);
                                ctx.beginPath(); ctx.moveTo(60, sy); ctx.lineTo(viz.width - 10, sy); ctx.stroke();
                            }

                            // Axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(60, top); ctx.lineTo(60, top + plotH); ctx.lineTo(viz.width - 10, top + plotH); ctx.stroke();

                            // Labels
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'right';
                            ctx.textBaseline = 'middle';
                            for (var y = 0; y <= 1; y += 0.2) {
                                ctx.fillText(y.toFixed(1), 55, top + plotH * (1 - y));
                            }
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var x = 0; x <= numSteps; x += 50) {
                                ctx.fillText(x, 60 + x * xScale, top + plotH + 5);
                            }

                            // Initial proportion line
                            var p0 = initR / (initR + initB);
                            ctx.strokeStyle = viz.colors.white;
                            ctx.lineWidth = 1;
                            ctx.setLineDash([4, 4]);
                            ctx.beginPath();
                            var yp0 = top + plotH * (1 - p0);
                            ctx.moveTo(60, yp0);
                            ctx.lineTo(viz.width - 10, yp0);
                            ctx.stroke();
                            ctx.setLineDash([]);
                            viz.screenText('E[Xn] = ' + p0.toFixed(2), viz.width - 60, yp0 - 12, viz.colors.white, 11);

                            // Paths
                            var colors = [viz.colors.blue, viz.colors.teal, viz.colors.orange, viz.colors.purple, viz.colors.pink, viz.colors.green, viz.colors.red, viz.colors.yellow];
                            for (var p = 0; p < numPaths; p++) {
                                var red = initR;
                                var total = initR + initB;

                                ctx.strokeStyle = colors[p % colors.length];
                                ctx.lineWidth = 1.5;
                                ctx.globalAlpha = 0.8;
                                ctx.beginPath();
                                ctx.moveTo(60, top + plotH * (1 - red / total));

                                for (var i = 1; i <= numSteps; i++) {
                                    if (Math.random() < red / total) {
                                        red++;
                                    }
                                    total++;
                                    var px = 60 + i * xScale;
                                    var py = top + plotH * (1 - red / total);
                                    ctx.lineTo(px, py);
                                }
                                ctx.stroke();
                                ctx.globalAlpha = 1.0;
                            }

                            viz.screenText('Polya Urn: r=' + initR + ', b=' + initB, viz.width / 2, 14, viz.colors.white, 13);
                            viz.screenText('n (draws)', viz.width / 2, viz.height - 8, viz.colors.text, 11);
                        }

                        draw();

                        VizEngine.createSlider(controls, 'Red (r)', 1, 10, initR, 1, function(v) {
                            initR = Math.round(v);
                            draw();
                        });
                        VizEngine.createSlider(controls, 'Blue (b)', 1, 10, initB, 1, function(v) {
                            initB = Math.round(v);
                            draw();
                        });
                        VizEngine.createButton(controls, 'New Paths', function() { draw(); });

                        return viz;
                    }
                },
                {
                    id: 'ch12-branching-process',
                    title: 'Branching Process: Normalized Population Wn = Zn / mu^n',
                    description: 'Each individual produces Poisson(mu) offspring. The normalized population Wn = Zn/mu^n is a martingale. For mu > 1 (supercritical), paths may survive; for mu <= 1, extinction is certain.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, scale: 1, originX: 60, originY: 20});
                        var mu = 1.5;
                        var numGens = 20;
                        var numPaths = 6;

                        function poissonSample(lambda) {
                            var L = Math.exp(-lambda);
                            var k = 0;
                            var p = 1;
                            do {
                                k++;
                                p *= Math.random();
                            } while (p > L);
                            return k - 1;
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            var plotW = viz.width - 80;
                            var plotH = viz.height - 60;
                            var xScale = plotW / numGens;
                            var top = 40;

                            // Generate paths: Wn = Zn / mu^n
                            var allPaths = [];
                            var maxW = 3;
                            for (var p = 0; p < numPaths; p++) {
                                var Z = 1;
                                var path = [1]; // W_0 = 1
                                for (var g = 1; g <= numGens; g++) {
                                    var newZ = 0;
                                    for (var ind = 0; ind < Math.min(Z, 10000); ind++) {
                                        newZ += poissonSample(mu);
                                    }
                                    Z = newZ;
                                    var W = Z / Math.pow(mu, g);
                                    path.push(W);
                                    if (W > maxW) maxW = W;
                                    if (Z === 0) {
                                        for (var gg = g + 1; gg <= numGens; gg++) path.push(0);
                                        break;
                                    }
                                }
                                allPaths.push(path);
                            }

                            maxW = Math.min(maxW, 10);
                            var yScale = plotH / maxW;

                            // Grid
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.lineWidth = 0.5;
                            for (var y = 0; y <= maxW; y += Math.max(1, Math.floor(maxW / 5))) {
                                var sy = top + plotH - y * yScale;
                                if (sy >= top) {
                                    ctx.beginPath(); ctx.moveTo(60, sy); ctx.lineTo(viz.width - 10, sy); ctx.stroke();
                                }
                            }

                            // Axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(60, top);
                            ctx.lineTo(60, top + plotH);
                            ctx.lineTo(viz.width - 10, top + plotH);
                            ctx.stroke();

                            // E[Wn] = 1 line
                            var y1 = top + plotH - 1 * yScale;
                            if (y1 >= top) {
                                ctx.strokeStyle = viz.colors.white;
                                ctx.lineWidth = 1.5;
                                ctx.setLineDash([6, 4]);
                                ctx.beginPath();
                                ctx.moveTo(60, y1);
                                ctx.lineTo(viz.width - 10, y1);
                                ctx.stroke();
                                ctx.setLineDash([]);
                                viz.screenText('E[Wn] = 1', viz.width - 55, y1 - 12, viz.colors.white, 11);
                            }

                            // Draw paths
                            var colors = [viz.colors.blue, viz.colors.teal, viz.colors.orange, viz.colors.purple, viz.colors.green, viz.colors.pink];
                            for (var p = 0; p < allPaths.length; p++) {
                                ctx.strokeStyle = colors[p % colors.length];
                                ctx.lineWidth = 2;
                                ctx.globalAlpha = 0.8;
                                ctx.beginPath();
                                for (var g = 0; g < allPaths[p].length; g++) {
                                    var px = 60 + g * xScale;
                                    var py = top + plotH - Math.min(allPaths[p][g], maxW) * yScale;
                                    if (g === 0) ctx.moveTo(px, py);
                                    else ctx.lineTo(px, py);
                                }
                                ctx.stroke();
                                ctx.globalAlpha = 1.0;
                            }

                            // Labels
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var g = 0; g <= numGens; g += 5) {
                                ctx.fillText(g, 60 + g * xScale, top + plotH + 5);
                            }

                            var label = mu > 1.01 ? 'Supercritical (mu=' + mu.toFixed(1) + ')' :
                                        mu < 0.99 ? 'Subcritical (mu=' + mu.toFixed(1) + ')' : 'Critical (mu=1.0)';
                            viz.screenText('Wn = Zn / mu^n,  ' + label, viz.width / 2, 14, viz.colors.white, 13);
                            viz.screenText('Generation', viz.width / 2, viz.height - 8, viz.colors.text, 11);
                        }

                        draw();

                        VizEngine.createSlider(controls, 'mu', 0.5, 3.0, mu, 0.1, function(v) {
                            mu = v;
                            draw();
                        });
                        VizEngine.createButton(controls, 'New Paths', function() { draw(); });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'In the Polya urn with \\(r = 1\\) red and \\(b = 1\\) blue ball initially, compute \\(E[X_n]\\), \\(\\text{Var}(X_1)\\), and \\(\\text{Var}(X_2)\\).',
                    hint: 'Since \\(X_n\\) is a martingale, \\(E[X_n] = X_0 = 1/2\\). For the variance, compute \\(E[X_1^2]\\) directly.',
                    solution: 'Since \\(X_n\\) is a martingale, \\(E[X_n] = E[X_0] = 1/2\\) for all \\(n\\). For \\(X_1\\): with probability 1/2, we draw red, getting \\(X_1 = 2/3\\); with probability 1/2, we draw blue, getting \\(X_1 = 1/3\\). So \\(E[X_1^2] = (1/2)(4/9) + (1/2)(1/9) = 5/18\\), and \\(\\text{Var}(X_1) = 5/18 - 1/4 = 1/36\\). For \\(X_2\\), a similar (longer) calculation gives \\(\\text{Var}(X_2) = 1/20\\). The variance increases (consistent with \\(X_n^2\\) being a submartingale).'
                },
                {
                    question: 'In a Galton-Watson process with offspring distribution \\(P(\\xi = 0) = 1/4\\), \\(P(\\xi = 1) = 1/2\\), \\(P(\\xi = 2) = 1/4\\), verify that \\(W_n = Z_n / \\mu^n\\) is a martingale and compute \\(\\mu\\).',
                    hint: 'Compute \\(\\mu = E[\\xi]\\) and verify \\(E[Z_{n+1} \\mid \\mathcal{F}_n] = \\mu Z_n\\).',
                    solution: '\\(\\mu = 0 \\cdot 1/4 + 1 \\cdot 1/2 + 2 \\cdot 1/4 = 1\\). So this is a critical branching process with \\(\\mu = 1\\). Then \\(W_n = Z_n / 1^n = Z_n\\) itself is a martingale. Indeed, \\(E[Z_{n+1} \\mid \\mathcal{F}_n] = \\mu Z_n = Z_n\\). By the martingale convergence theorem, \\(Z_n\\) converges a.s. Since \\(Z_n\\) is integer-valued and \\(P(\\text{extinction}) = 1\\) when \\(\\mu \\leq 1\\), we get \\(Z_n \\to 0\\) a.s.'
                },
                {
                    question: 'Let \\(S_n\\) be a simple symmetric random walk starting at \\(S_0 = a > 0\\). Define \\(\\tau = \\inf\\{n : S_n = 0\\}\\). Using the martingale property of \\(S_n\\), argue informally why \\(E[\\tau]\\) cannot be finite if \\(a > 0\\). (Rigorous proof requires the optional stopping theorem from Chapter 13.)',
                    hint: 'If \\(E[\\tau] < \\infty\\), one could apply optional stopping to get \\(E[S_\\tau] = E[S_0] = a\\). But \\(S_\\tau = 0\\).',
                    solution: 'If we could apply the optional stopping theorem, we would get \\(E[S_\\tau] = E[S_0] = a > 0\\). But \\(S_\\tau = 0\\) by definition, so \\(E[S_\\tau] = 0\\). This contradiction suggests that the hypotheses of the optional stopping theorem are not met. Indeed, \\(E[\\tau] = \\infty\\) for the symmetric random walk starting at \\(a > 0\\), which is why the stopped martingale \\(S_{n \\wedge \\tau}\\) converges but \\(E[S_\\tau] \\neq E[S_0]\\).'
                },
                {
                    question: 'Let \\(\\{M_n\\}\\) be a martingale with \\(M_0 = 0\\) and bounded increments \\(|M_n - M_{n-1}| \\leq c\\). Show that \\(\\exp(\\theta M_n - n \\psi(\\theta))\\) is a supermartingale, where \\(\\psi(\\theta) = \\log \\cosh(c\\theta)\\). (This is the starting point for the Azuma-Hoeffding inequality.)',
                    hint: 'Use the fact that for \\(|X| \\leq c\\), \\(E[e^{\\theta X}] \\leq \\cosh(c\\theta)\\), since \\(e^{\\theta x} \\leq \\cosh(c\\theta) + (x/c)\\sinh(c\\theta)\\) for \\(|x| \\leq c\\), and taking expectation when \\(E[X \\mid \\mathcal{F}_{n-1}] = 0\\).',
                    solution: 'Let \\(D_n = M_n - M_{n-1}\\) with \\(|D_n| \\leq c\\) and \\(E[D_n \\mid \\mathcal{F}_{n-1}] = 0\\). Define \\(Z_n = \\exp(\\theta M_n - n\\psi(\\theta))\\). Then \\(Z_n = Z_{n-1} \\cdot \\exp(\\theta D_n - \\psi(\\theta))\\). So \\(E[Z_n \\mid \\mathcal{F}_{n-1}] = Z_{n-1} \\cdot E[\\exp(\\theta D_n - \\psi(\\theta)) \\mid \\mathcal{F}_{n-1}]\\). By Hoeffding\'s lemma, for a bounded zero-mean random variable \\(D_n\\) with \\(|D_n| \\leq c\\), \\(E[e^{\\theta D_n} \\mid \\mathcal{F}_{n-1}] \\leq e^{\\theta^2 c^2/2} \\leq \\cosh(c\\theta) = e^{\\psi(\\theta)}\\). Therefore \\(E[Z_n \\mid \\mathcal{F}_{n-1}] \\leq Z_{n-1}\\), confirming \\(\\{Z_n\\}\\) is a supermartingale.'
                },
                {
                    question: '(Levy\'s upward theorem preview) Let \\(\\{\\mathcal{F}_n\\}\\) be a filtration with \\(\\mathcal{F}_\\infty = \\sigma(\\bigcup_n \\mathcal{F}_n)\\), and let \\(X \\in L^1\\). Define \\(M_n = E[X \\mid \\mathcal{F}_n]\\). Show that \\(\\{M_n\\}\\) is a uniformly integrable martingale. (You may assume the definition of uniform integrability.)',
                    hint: 'Use the tower property for the martingale property. For uniform integrability, use the fact that conditional expectations of a single integrable random variable form a uniformly integrable family.',
                    solution: 'Martingale property: \\(E[M_{n+1} \\mid \\mathcal{F}_n] = E[E[X \\mid \\mathcal{F}_{n+1}] \\mid \\mathcal{F}_n] = E[X \\mid \\mathcal{F}_n] = M_n\\) by the tower property. Uniform integrability: the family \\(\\{E[X \\mid \\mathcal{G}] : \\mathcal{G} \\text{ is a sub-}\\sigma\\text{-algebra}\\}\\) is uniformly integrable for any \\(X \\in L^1\\). This follows from the conditional version of de la Vallee-Poussin\'s criterion: \\(E[|M_n| \\cdot \\mathbf{1}_{|M_n| > K}] \\leq E[E[|X| \\mid \\mathcal{F}_n] \\cdot \\mathbf{1}_{E[|X| \\mid \\mathcal{F}_n] > K}] \\to 0\\) as \\(K \\to \\infty\\), uniformly in \\(n\\).'
                },
                {
                    question: 'Consider a Polya urn starting with \\(r\\) red and \\(b\\) blue balls. Show that the process \\(Y_n = R_n(R_n - 1) / ((N+n)(N+n-1))\\), where \\(N = r+b\\), is not a martingale in general. Compute \\(E[Y_1 \\mid \\mathcal{F}_0]\\) and compare it to \\(Y_0\\).',
                    hint: 'Consider what happens when you draw a red ball vs a blue ball, and compute the conditional expectation of \\(R_1(R_1-1)/((N+1)N)\\).',
                    solution: 'Let \\(N = r + b\\). With probability \\(r/N\\) (draw red), \\(R_1 = r+1\\), so \\(Y_1 = (r+1)r / ((N+1)N)\\). With probability \\(b/N\\) (draw blue), \\(R_1 = r\\), so \\(Y_1 = r(r-1)/((N+1)N)\\). Then \\(E[Y_1 \\mid \\mathcal{F}_0] = \\frac{r}{N} \\cdot \\frac{(r+1)r}{(N+1)N} + \\frac{b}{N} \\cdot \\frac{r(r-1)}{(N+1)N} = \\frac{r}{N(N+1)N}[r(r+1) + b(r-1)] = \\frac{r(r^2 + r + br - b)}{N^2(N+1)} = \\frac{r(r(N) + r - b)}{N^2(N+1)}\\). Meanwhile \\(Y_0 = r(r-1)/(N(N-1))\\). These are equal only when \\(r = 0\\) or \\(r = 1\\) or \\(b = 0\\), so in general \\(Y_n\\) is not a martingale.'
                }
            ]
        }
    ]
});
