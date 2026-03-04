// === Chapter 13: Martingale Convergence & Optional Stopping ===
window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch13',
    number: 13,
    title: 'Martingale Convergence & Optional Stopping',
    subtitle: 'Upcrossing inequality, convergence theorems, optional stopping, and uniform integrability',
    sections: [
        // ========== SECTION 1: Doob's Upcrossing Inequality ==========
        {
            id: 'ch13-sec01',
            title: "Doob's Upcrossing Inequality",
            content: `

<div class="env-block intuition">
    <div class="env-title">Why Count Upcrossings?</div>
    <div class="env-body">
        <p>How can we show that a martingale converges? If a sequence oscillates indefinitely between two levels \\(a\\) and \\(b\\), it cannot converge. Doob's key insight was to count the number of <em>upcrossings</em>, that is, complete trips the process makes from below \\(a\\) to above \\(b\\). If the expected number of upcrossings remains bounded as the time horizon grows, then the process cannot oscillate infinitely often, and convergence follows.</p>
    </div>
</div>

<p class="section-roadmap"><strong>Section goal:</strong> Define upcrossings precisely, state and prove Doob's upcrossing inequality, and understand why it is the key technical tool for martingale convergence.</p>

<h2>13.1 Upcrossings</h2>

<p>Let \\((M_n)_{n \\ge 0}\\) be a real-valued stochastic process adapted to a filtration \\((\\mathcal{F}_n)\\), and fix real numbers \\(a < b\\).</p>

<div class="env-block definition">
<strong>Definition 13.1.1 (Upcrossing).</strong> An <em>upcrossing</em> of the interval \\([a, b]\\) by the sequence \\(M_0, M_1, \\ldots, M_N\\) is a pair of times \\(s < t \\le N\\) such that \\(M_s \\le a\\) and \\(M_t \\ge b\\), with \\(s\\) and \\(t\\) chosen in the natural sequential manner. More precisely, define:
\\[
\\sigma_1 = \\min\\{n : M_n \\le a\\}, \\quad \\tau_1 = \\min\\{n > \\sigma_1 : M_n \\ge b\\},
\\]
and inductively,
\\[
\\sigma_{k+1} = \\min\\{n > \\tau_k : M_n \\le a\\}, \\quad \\tau_{k+1} = \\min\\{n > \\sigma_{k+1} : M_n \\ge b\\}.
\\]
The number of upcrossings of \\([a, b]\\) up to time \\(N\\) is \\(U_N([a,b]) = \\max\\{k : \\tau_k \\le N\\}\\).
</div>

<div class="env-block remark">
<strong>Remark 13.1.2.</strong> Each upcrossing corresponds to a "profit" of at least \\(b - a\\) if one imagines buying the process when it drops to \\(a\\) and selling when it rises to \\(b\\). This betting interpretation is the heart of the proof.
</div>

<div class="viz-placeholder" data-viz="viz-upcrossing-count"></div>

<h3>The Upcrossing Inequality</h3>

<div class="env-block theorem">
<strong>Theorem 13.1.3 (Doob's Upcrossing Inequality).</strong> Let \\((M_n)_{n=0}^N\\) be a submartingale with respect to \\((\\mathcal{F}_n)\\). For any \\(a < b\\),
\\[
(b - a) \\, \\mathbb{E}[U_N([a,b])] \\le \\mathbb{E}[(M_N - a)^+].
\\]
In particular, for a martingale with \\(\\sup_n \\mathbb{E}[|M_n|] < \\infty\\), the expected number of upcrossings is uniformly bounded.
</div>

<div class="env-block proof">
<strong>Proof.</strong>
Define the shifted process \\(X_n = (M_n - a)^+ \\ge 0\\). Since \\(x \\mapsto (x - a)^+\\) is convex and increasing on \\([a, \\infty)\\), and \\((M_n)\\) is a submartingale, \\((X_n)\\) is also a submartingale (by Jensen's inequality for conditional expectations).

<p>Now define a <em>betting strategy</em> \\(H_n\\): set \\(H_n = 1\\) during upcrossings (between \\(\\sigma_k\\) and \\(\\tau_k\\)) and \\(H_n = 0\\) otherwise. The gains from this strategy are</p>
\\[
(H \\cdot X)_N = \\sum_{n=1}^{N} H_n (X_n - X_{n-1}).
\\]
<p>Each completed upcrossing contributes at least \\(b - a\\) to the gains (since \\(X\\) must rise from \\(0\\) to at least \\(b - a\\)), so</p>
\\[
(b - a) \\cdot U_N([a,b]) \\le (H \\cdot X)_N.
\\]
<p>Since \\((X_n)\\) is a non-negative submartingale and \\(H_n\\) is predictable with values in \\(\\{0, 1\\}\\), the gains from an incomplete final upcrossing can only decrease the total, so</p>
\\[
(H \\cdot X)_N \\le X_N - X_0 + (\\text{non-negative correction terms}).
\\]
<p>A careful accounting (using the submartingale property to bound the "lost" increments during periods when \\(H_n = 0\\)) gives</p>
\\[
(b - a) \\, \\mathbb{E}[U_N([a,b])] \\le \\mathbb{E}[X_N] = \\mathbb{E}[(M_N - a)^+]. \\quad \\square
\\]
</div>

<div class="env-block example">
<strong>Example 13.1.4.</strong> Consider a simple random walk \\(S_n = X_1 + \\cdots + X_n\\) where \\(X_i = \\pm 1\\) with equal probability. This is a martingale with \\(\\mathbb{E}[|S_n|] \\le \\sqrt{n}\\). For any interval \\([a, b]\\), the expected number of upcrossings up to time \\(N\\) satisfies
\\[
\\mathbb{E}[U_N([a,b])] \\le \\frac{\\mathbb{E}[(S_N - a)^+]}{b - a} \\le \\frac{\\sqrt{N} + |a|}{b - a}.
\\]
This grows as \\(\\sqrt{N}\\), reflecting the fact that random walk oscillates (and indeed does not converge).
</div>

<div class="env-block corollary">
<strong>Corollary 13.1.5.</strong> If \\((M_n)\\) is a submartingale with \\(\\sup_n \\mathbb{E}[M_n^+] < \\infty\\), then for every \\(a < b\\),
\\[
\\mathbb{E}[U_\\infty([a,b])] = \\lim_{N \\to \\infty} \\mathbb{E}[U_N([a,b])] \\le \\frac{\\sup_n \\mathbb{E}[(M_n - a)^+]}{b - a} < \\infty.
\\]
Hence \\(U_\\infty([a,b]) < \\infty\\) almost surely.
</div>
`,
            visualizations: [
                {
                    id: 'viz-upcrossing-count',
                    title: 'Counting Upcrossings of [a, b]',
                    setup(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 700,
                            height: 400,
                            scale: 14,
                            originX: 40,
                            originY: 250
                        });

                        var numSteps = 80;
                        var a = -1.0;
                        var b = 1.0;
                        var pathData = [];

                        function generatePath() {
                            pathData = [0];
                            for (var i = 1; i <= numSteps; i++) {
                                pathData.push(pathData[i - 1] + (Math.random() < 0.5 ? 0.4 : -0.4));
                            }
                        }

                        function countUpcrossings(data, aVal, bVal) {
                            var crossings = [];
                            var i = 0;
                            while (i < data.length) {
                                while (i < data.length && data[i] > aVal) i++;
                                if (i >= data.length) break;
                                var start = i;
                                while (i < data.length && data[i] < bVal) i++;
                                if (i < data.length && data[i] >= bVal) {
                                    crossings.push({ start: start, end: i });
                                }
                            }
                            return crossings;
                        }

                        generatePath();

                        VizEngine.createSlider(controls, 'a', -4, 0, a, 0.5, function(v) { a = v; draw(); });
                        VizEngine.createSlider(controls, 'b', 0, 4, b, 0.5, function(v) { b = v; draw(); });
                        VizEngine.createButton(controls, 'New Path', function() { generatePath(); draw(); });

                        function draw() {
                            viz.clear();

                            var ctx = viz.ctx;
                            // Draw horizontal bands for a and b
                            var syA = viz.toScreen(0, a)[1];
                            var syB = viz.toScreen(0, b)[1];
                            ctx.fillStyle = viz.colors.teal + '15';
                            ctx.fillRect(40, Math.min(syA, syB), 650, Math.abs(syB - syA));

                            // Draw a and b lines
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 1;
                            ctx.setLineDash([6, 4]);
                            ctx.beginPath(); ctx.moveTo(40, syA); ctx.lineTo(690, syA); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(40, syB); ctx.lineTo(690, syB); ctx.stroke();
                            ctx.setLineDash([]);

                            viz.screenText('a = ' + a.toFixed(1), 690, syA + 14, viz.colors.orange, 12, 'right');
                            viz.screenText('b = ' + b.toFixed(1), 690, syB - 8, viz.colors.orange, 12, 'right');

                            // Draw the path
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var i = 0; i <= numSteps; i++) {
                                var sx = 40 + i * (650 / numSteps);
                                var sy = viz.toScreen(0, pathData[i])[1];
                                if (i === 0) ctx.moveTo(sx, sy);
                                else ctx.lineTo(sx, sy);
                            }
                            ctx.stroke();

                            // Highlight upcrossings
                            var crossings = countUpcrossings(pathData, a, b);
                            var crossColors = [viz.colors.green, viz.colors.purple, viz.colors.pink, viz.colors.yellow, viz.colors.red, viz.colors.teal];
                            for (var c = 0; c < crossings.length; c++) {
                                var col = crossColors[c % crossColors.length];
                                ctx.strokeStyle = col;
                                ctx.lineWidth = 3;
                                ctx.beginPath();
                                for (var j = crossings[c].start; j <= crossings[c].end; j++) {
                                    var px = 40 + j * (650 / numSteps);
                                    var py = viz.toScreen(0, pathData[j])[1];
                                    if (j === crossings[c].start) ctx.moveTo(px, py);
                                    else ctx.lineTo(px, py);
                                }
                                ctx.stroke();
                            }

                            // Axes labels
                            viz.screenText('n', 370, 390, viz.colors.text, 13);
                            viz.screenText('Upcrossings: ' + crossings.length, 350, 20, viz.colors.white, 15);

                            // Bound
                            var maxVal = 0;
                            for (var k = 0; k < pathData.length; k++) {
                                maxVal = Math.max(maxVal, Math.max(0, pathData[k] - a));
                            }
                            var boundStr = 'Bound: E[(M_N - a)+] / (b-a) = ' + (maxVal / Math.max(0.01, b - a)).toFixed(1);
                            viz.screenText(boundStr, 350, 42, viz.colors.text, 11);
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch13-ex01',
                    type: 'concept',
                    question: 'Explain in your own words why a sequence that makes infinitely many upcrossings of some interval [a, b] cannot converge.',
                    hint: 'Think about the definition of convergence: eventually the sequence must stay within any epsilon-neighborhood of its limit.',
                    solution: 'If a sequence converges to some limit L, then for any epsilon > 0, there exists N such that |x_n - L| < epsilon for all n >= N. If the sequence makes infinitely many upcrossings of [a, b], it must visit values <= a and values >= b infinitely often. For epsilon < (b - a)/2, the sequence cannot eventually stay within an epsilon-ball of any single value, contradicting convergence.'
                },
                {
                    id: 'ch13-ex02',
                    type: 'calculation',
                    question: 'Let \\(M_n\\) be a martingale with \\(M_0 = 0\\) and \\(\\mathbb{E}[|M_n|] \\le 5\\) for all \\(n\\). Use the upcrossing inequality to bound \\(\\mathbb{E}[U_N([-2, 3])]\\).',
                    hint: 'First compute \\(\\mathbb{E}[(M_N - a)^+]\\) using \\(x^+ \\le |x| + |a|\\).',
                    solution: 'We have \\(a = -2, b = 3\\), so \\(b - a = 5\\). Since \\((M_N - (-2))^+ = (M_N + 2)^+ \\le |M_N| + 2\\), we get \\(\\mathbb{E}[(M_N + 2)^+] \\le \\mathbb{E}[|M_N|] + 2 \\le 5 + 2 = 7\\). Therefore \\(\\mathbb{E}[U_N([-2, 3])] \\le 7/5 = 1.4\\).'
                },
                {
                    id: 'ch13-ex03',
                    type: 'proof',
                    question: 'Show that if \\((M_n)\\) is a supermartingale (instead of a submartingale), the upcrossing inequality becomes \\((b - a) \\mathbb{E}[U_N([a,b])] \\le \\mathbb{E}[(a - M_N)^+]\\) by applying the submartingale result to \\(-M_n\\).',
                    hint: 'An upcrossing of [a, b] by \\(M_n\\) corresponds to a downcrossing of [-b, -a] by \\(-M_n\\), which is the same as an upcrossing of [-b, -a] reversed. Think carefully about the transformation.',
                    solution: 'If \\(M_n\\) is a supermartingale, then \\(-M_n\\) is a submartingale. An upcrossing of \\([a, b]\\) by \\(M_n\\) (going from \\(\\le a\\) to \\(\\ge b\\)) corresponds to a downcrossing of \\([-b, -a]\\) by \\(-M_n\\) (going from \\(\\ge -a\\) to \\(\\le -b\\)). By symmetry (swap roles), \\(U_N^M([a,b])\\) equals the number of downcrossings of \\([-b,-a]\\) by \\(-M_n\\). For a submartingale \\(X_n = -M_n\\), the number of downcrossings of \\([-b,-a]\\) satisfies \\(((-a) - (-b)) \\mathbb{E}[D_N] \\le \\mathbb{E}[((-a) - X_N)^+] = \\mathbb{E}[(a - M_N)^+]\\). Since \\((-a) - (-b) = b - a\\), we get \\((b - a) \\mathbb{E}[U_N([a,b])] \\le \\mathbb{E}[(a - M_N)^+]\\).'
                }
            ]
        },

        // ========== SECTION 2: Martingale Convergence Theorem ==========
        {
            id: 'ch13-sec02',
            title: 'Martingale Convergence Theorem',
            content: `

<div class="env-block intuition">
    <div class="env-title">Convergence from Bounded Oscillation</div>
    <div class="env-body">
        <p>Doob's upcrossing inequality tells us that an \\(L^1\\)-bounded submartingale can only cross any interval \\([a, b]\\) finitely many times (in expectation, hence almost surely). Since there are only countably many rational intervals, the process must eventually settle down: it converges almost surely. This is one of the most elegant applications of a counting argument in probability.</p>
    </div>
</div>

<p class="section-roadmap"><strong>Section goal:</strong> State and prove the martingale convergence theorem: every \\(L^1\\)-bounded submartingale converges almost surely. Discuss what convergence does and does not say about \\(L^1\\) convergence.</p>

<h2>13.2 The Martingale Convergence Theorem</h2>

<div class="env-block theorem">
<strong>Theorem 13.2.1 (Doob's Martingale Convergence Theorem).</strong> Let \\((M_n)_{n \\ge 0}\\) be a submartingale with \\(\\sup_n \\mathbb{E}[M_n^+] < \\infty\\). Then there exists a random variable \\(M_\\infty\\) with \\(\\mathbb{E}[|M_\\infty|] < \\infty\\) such that \\(M_n \\to M_\\infty\\) almost surely.
</div>

<div class="env-block proof">
<strong>Proof.</strong>
For any rationals \\(a < b\\), Corollary 13.1.5 gives \\(U_\\infty([a,b]) < \\infty\\) a.s. Since there are only countably many pairs of rationals \\(a < b\\), we can take a countable intersection:
\\[
P\\bigl(U_\\infty([a,b]) < \\infty \\text{ for all } a < b, \\, a, b \\in \\mathbb{Q}\\bigr) = 1.
\\]

<p>On this full-probability event, \\(\\liminf_n M_n = \\limsup_n M_n\\) (for if they differed, there would be rationals \\(a < b\\) with \\(\\liminf < a < b < \\limsup\\), implying infinitely many upcrossings). Therefore \\(\\lim_n M_n\\) exists in \\([-\\infty, \\infty]\\).</p>

<p>It remains to show the limit is finite a.s. and integrable. The submartingale property gives \\(\\mathbb{E}[M_n^+] \\le \\sup_k \\mathbb{E}[M_k^+] = C < \\infty\\). Also, \\(\\mathbb{E}[|M_n|] = 2\\mathbb{E}[M_n^+] - \\mathbb{E}[M_n] \\le 2C - \\mathbb{E}[M_0]\\) (using \\(\\mathbb{E}[M_n] \\ge \\mathbb{E}[M_0]\\) by the submartingale property). By Fatou's lemma,</p>
\\[
\\mathbb{E}[|M_\\infty|] = \\mathbb{E}[\\liminf_n |M_n|] \\le \\liminf_n \\mathbb{E}[|M_n|] \\le 2C - \\mathbb{E}[M_0] < \\infty.
\\]
<p>Hence \\(M_\\infty\\) is finite a.s. and integrable. \\(\\square\\)</p>
</div>

<div class="viz-placeholder" data-viz="viz-martingale-convergence"></div>

<div class="env-block corollary">
<strong>Corollary 13.2.2.</strong> If \\((M_n)\\) is a non-negative supermartingale, then \\(M_n\\) converges a.s. to a finite limit.
</div>

<div class="env-block proof">
<strong>Proof.</strong> A non-negative supermartingale satisfies \\(\\mathbb{E}[M_n] \\le \\mathbb{E}[M_0] < \\infty\\), so \\(\\sup_n \\mathbb{E}[M_n^+] = \\sup_n \\mathbb{E}[M_n] \\le \\mathbb{E}[M_0]\\). Also, \\(-M_n\\) is a submartingale. Applying the convergence theorem to \\(-M_n\\) gives convergence. \\(\\square\\)
</div>

<div class="env-block warning">
<strong>Warning 13.2.3.</strong> Almost sure convergence does NOT imply \\(L^1\\) convergence! The classical example: let \\(M_n = 2^n \\mathbf{1}_{A_n}\\) where \\(P(A_n) = 2^{-n}\\). Then \\(M_n\\) is a non-negative martingale (\\(\\mathbb{E}[M_n] = 1\\)), and \\(M_n \\to 0\\) a.s. But \\(\\mathbb{E}[M_n] = 1 \\neq 0 = \\mathbb{E}[M_\\infty]\\). The missing ingredient is uniform integrability.
</div>

<div class="env-block example">
<strong>Example 13.2.4 (Polya Urn).</strong> An urn initially contains one red and one blue ball. At each step, draw a ball, note its color, and return it with an additional ball of the same color. Let \\(R_n\\) be the fraction of red balls after step \\(n\\). Then \\((R_n)\\) is a martingale bounded in \\([0,1]\\), so by the convergence theorem, \\(R_n \\to R_\\infty\\) a.s. It can be shown that \\(R_\\infty \\sim \\text{Uniform}(0,1)\\).
</div>

<div class="env-block example">
<strong>Example 13.2.5 (Branching Process).</strong> Let \\(Z_n\\) be a Galton-Watson branching process with offspring mean \\(\\mu\\). Then \\(W_n = Z_n / \\mu^n\\) is a non-negative martingale, so \\(W_n \\to W_\\infty\\) a.s. If \\(\\mu \\le 1\\), the population dies out a.s. and \\(W_\\infty = 0\\). If \\(\\mu > 1\\) and \\(\\mathbb{E}[X \\log X] < \\infty\\) (Kesten-Stigum condition), then \\(W_\\infty > 0\\) on the survival event.
</div>
`,
            visualizations: [
                {
                    id: 'viz-martingale-convergence',
                    title: 'Martingale Paths Converging',
                    setup(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 700,
                            height: 400,
                            scale: 30,
                            originX: 40,
                            originY: 200
                        });

                        var numPaths = 8;
                        var nSteps = 120;
                        var volatility = 0.3;
                        var paths = [];

                        function generatePaths() {
                            paths = [];
                            for (var p = 0; p < numPaths; p++) {
                                var path = [1];
                                for (var i = 1; i <= nSteps; i++) {
                                    // Non-negative martingale: multiplicative random walk
                                    var factor = Math.exp(volatility * (Math.random() < 0.5 ? 1 : -1) / Math.sqrt(i + 5));
                                    path.push(Math.max(0, path[i - 1] * factor));
                                }
                                paths.push(path);
                            }
                        }

                        generatePaths();

                        VizEngine.createSlider(controls, 'Volatility', 0.1, 1.0, volatility, 0.1, function(v) {
                            volatility = v;
                            generatePaths();
                            draw();
                        });
                        VizEngine.createButton(controls, 'Regenerate', function() { generatePaths(); draw(); });

                        var pathColors = [
                            viz.colors.blue, viz.colors.teal, viz.colors.orange,
                            viz.colors.green, viz.colors.purple, viz.colors.pink,
                            viz.colors.yellow, viz.colors.red
                        ];

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            // Draw a light grid
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.lineWidth = 0.5;
                            for (var g = 0; g <= 5; g++) {
                                var gy = viz.toScreen(0, g)[1];
                                ctx.beginPath(); ctx.moveTo(40, gy); ctx.lineTo(690, gy); ctx.stroke();
                            }

                            // x-axis
                            var axisY = viz.toScreen(0, 0)[1];
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(40, axisY); ctx.lineTo(690, axisY); ctx.stroke();

                            // Draw paths
                            var dx = 650 / nSteps;
                            for (var p = 0; p < paths.length; p++) {
                                ctx.strokeStyle = pathColors[p % pathColors.length];
                                ctx.lineWidth = 1.5;
                                ctx.globalAlpha = 0.7;
                                ctx.beginPath();
                                for (var i = 0; i <= nSteps; i++) {
                                    var sx = 40 + i * dx;
                                    var sy = viz.toScreen(0, paths[p][i])[1];
                                    if (i === 0) ctx.moveTo(sx, sy);
                                    else ctx.lineTo(sx, sy);
                                }
                                ctx.stroke();

                                // Draw convergence limit as a dot
                                var limVal = paths[p][nSteps];
                                var limX = 40 + nSteps * dx;
                                var limY = viz.toScreen(0, limVal)[1];
                                ctx.globalAlpha = 1.0;
                                ctx.fillStyle = pathColors[p % pathColors.length];
                                ctx.beginPath();
                                ctx.arc(limX, limY, 4, 0, Math.PI * 2);
                                ctx.fill();
                            }
                            ctx.globalAlpha = 1.0;

                            viz.screenText('n (time)', 370, 390, viz.colors.text, 12);
                            viz.screenText('Non-negative martingale paths converging a.s.', 350, 18, viz.colors.white, 13);
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch13-ex04',
                    type: 'concept',
                    question: 'Why is the condition \\(\\sup_n \\mathbb{E}[M_n^+] < \\infty\\) needed in the convergence theorem, rather than just \\(\\sup_n \\mathbb{E}[M_n] < \\infty\\)?',
                    hint: 'Think about what controls the upcrossing bound. What if \\(M_n\\) takes very negative values but has bounded mean?',
                    solution: 'The upcrossing inequality bounds \\(\\mathbb{E}[U_N([a,b])]\\) by \\(\\mathbb{E}[(M_N - a)^+] / (b-a)\\). We need \\(\\mathbb{E}[M_N^+]\\) (not just \\(\\mathbb{E}[M_N]\\)) to be bounded to ensure the upcrossing count for intervals below 0 is also bounded. The condition \\(\\sup_n \\mathbb{E}[M_n] < \\infty\\) alone allows \\(M_n\\) to oscillate wildly between large positive and negative values (with positive and negative parts both growing), which would give unbounded upcrossings. For a submartingale, \\(\\mathbb{E}[M_n]\\) is increasing so \\(\\sup \\mathbb{E}[M_n] < \\infty\\) is automatic if it is bounded above, but \\(M_n^+\\) controls both the oscillation and the tails.'
                },
                {
                    id: 'ch13-ex05',
                    type: 'calculation',
                    question: 'Let \\(M_n\\) be a martingale with \\(M_0 = 0\\) taking values in \\(\\{-n, 0, n\\}\\) with \\(P(M_n = n) = P(M_n = -n) = 1/(2n)\\) and \\(P(M_n = 0) = 1 - 1/n\\). Verify that \\(\\mathbb{E}[M_n] = 0\\), compute \\(\\mathbb{E}[M_n^+]\\), and determine whether the convergence theorem applies.',
                    hint: 'Compute \\(\\mathbb{E}[M_n^+] = n \\cdot P(M_n = n)\\).',
                    solution: 'We have \\(\\mathbb{E}[M_n] = n \\cdot \\frac{1}{2n} + (-n) \\cdot \\frac{1}{2n} + 0 \\cdot (1 - 1/n) = 0\\). So indeed \\(\\mathbb{E}[M_n] = 0\\). Now \\(\\mathbb{E}[M_n^+] = n \\cdot \\frac{1}{2n} = \\frac{1}{2}\\). So \\(\\sup_n \\mathbb{E}[M_n^+] = 1/2 < \\infty\\). The convergence theorem applies: \\(M_n \\to M_\\infty\\) a.s. Since \\(P(M_n = 0) = 1 - 1/n \\to 1\\), we have \\(M_\\infty = 0\\) a.s.'
                },
                {
                    id: 'ch13-ex06',
                    type: 'proof',
                    question: 'Prove that if \\((M_n)\\) is a martingale bounded in \\(L^2\\) (i.e., \\(\\sup_n \\mathbb{E}[M_n^2] < \\infty\\)), then \\(M_n\\) converges a.s. to a finite limit.',
                    hint: 'Show that \\(L^2\\) boundedness implies \\(L^1\\) boundedness using Jensen or Cauchy-Schwarz.',
                    solution: 'By Jensen inequality, \\(\\mathbb{E}[|M_n|]^2 \\le \\mathbb{E}[M_n^2]\\), so \\(\\mathbb{E}[|M_n|] \\le \\sqrt{\\mathbb{E}[M_n^2]} \\le \\sqrt{\\sup_k \\mathbb{E}[M_k^2]} < \\infty\\). In particular, \\(\\sup_n \\mathbb{E}[M_n^+] \\le \\sup_n \\mathbb{E}[|M_n|] < \\infty\\). Since \\((M_n)\\) is a martingale (hence a submartingale), the martingale convergence theorem applies directly, giving \\(M_n \\to M_\\infty\\) a.s. with \\(\\mathbb{E}[|M_\\infty|] < \\infty\\).'
                },
                {
                    id: 'ch13-ex07',
                    type: 'concept',
                    question: 'In the Polya urn example, explain intuitively why the limiting fraction \\(R_\\infty\\) should be uniformly distributed on \\([0, 1]\\).',
                    hint: 'Think about the symmetry between red and blue at the start, and what \\(R_1\\) can be.',
                    solution: 'By symmetry, the initial setup (1 red, 1 blue) treats both colors identically, so \\(P(R_\\infty \\le x)\\) should be symmetric under \\(x \\mapsto 1 - x\\). More formally, at step 1 we draw red or blue with probability 1/2 each, giving \\(R_1 = 2/3\\) or \\(R_1 = 1/3\\). Conditional on early draws, the urn "locks in" a roughly Beta-distributed fraction. The Polya urn with 1 red and 1 blue ball gives \\(R_\\infty \\sim \\text{Beta}(1, 1) = \\text{Uniform}(0, 1)\\). Intuitively, early draws have outsized influence on the limiting fraction, and the symmetric start means any limiting value in (0,1) is equally likely.'
                }
            ]
        },

        // ========== SECTION 3: L^p Convergence and Uniform Integrability ==========
        {
            id: 'ch13-sec03',
            title: 'L^p Convergence and Uniform Integrability',
            content: `

<div class="env-block intuition">
    <div class="env-title">Upgrading Convergence: From a.s. to \\(L^1\\)</div>
    <div class="env-body">
        <p>Almost sure convergence of a martingale is a great start, but many applications require \\(\\mathbb{E}[M_n] \\to \\mathbb{E}[M_\\infty]\\), that is, \\(L^1\\) convergence. Warning 13.2.3 showed this can fail. The key additional condition is <em>uniform integrability</em>: the requirement that mass cannot escape to infinity. Uniform integrability is the bridge between almost sure convergence and \\(L^1\\) convergence.</p>
    </div>
</div>

<p class="section-roadmap"><strong>Section goal:</strong> Define uniform integrability, prove that UI plus a.s. convergence implies \\(L^1\\) convergence, establish Doob's \\(L^p\\) maximal inequality, and characterize when martingales converge in \\(L^p\\).</p>

<h2>13.3 Uniform Integrability</h2>

<div class="env-block definition">
<strong>Definition 13.3.1 (Uniform Integrability).</strong> A family of random variables \\(\\{X_i\\}_{i \\in I}\\) is <em>uniformly integrable</em> (UI) if
\\[
\\lim_{K \\to \\infty} \\sup_{i \\in I} \\mathbb{E}\\bigl[|X_i| \\, \\mathbf{1}_{\\{|X_i| > K\\}}\\bigr] = 0.
\\]
</div>

<div class="env-block remark">
<strong>Remark 13.3.2.</strong> Equivalently, \\(\\{X_i\\}\\) is UI if and only if:
<ol>
<li>\\(\\sup_i \\mathbb{E}[|X_i|] < \\infty\\) (bounded in \\(L^1\\)), and</li>
<li>For every \\(\\varepsilon > 0\\), there exists \\(\\delta > 0\\) such that \\(P(A) < \\delta\\) implies \\(\\sup_i \\mathbb{E}[|X_i| \\mathbf{1}_A] < \\varepsilon\\).</li>
</ol>
Condition (2) says the integrals are "uniformly absolutely continuous" with respect to \\(P\\).
</div>

<div class="env-block example">
<strong>Example 13.3.3.</strong>
<ul>
<li><strong>UI:</strong> If \\(|X_i| \\le Y\\) for some \\(Y \\in L^1\\) and all \\(i\\), then \\(\\{X_i\\}\\) is UI (by dominated convergence).</li>
<li><strong>UI:</strong> If \\(\\sup_i \\mathbb{E}[|X_i|^p] < \\infty\\) for some \\(p > 1\\), then \\(\\{X_i\\}\\) is UI (since \\(\\mathbb{E}[|X_i| \\mathbf{1}_{|X_i| > K}] \\le K^{1-p} \\mathbb{E}[|X_i|^p]\\)).</li>
<li><strong>Not UI:</strong> \\(X_n = n \\mathbf{1}_{[0, 1/n]}\\) on \\([0,1]\\). Each has \\(\\mathbb{E}[X_n] = 1\\), but \\(\\mathbb{E}[X_n \\mathbf{1}_{X_n > K}] = 1\\) for \\(n > K\\).</li>
</ul>
</div>

<div class="viz-placeholder" data-viz="viz-uniform-integrability"></div>

<h3>The UI Convergence Theorem</h3>

<div class="env-block theorem">
<strong>Theorem 13.3.4 (UI + a.s. convergence implies \\(L^1\\) convergence).</strong> Let \\(X_n \\to X\\) a.s. If \\(\\{X_n\\}\\) is uniformly integrable, then \\(X \\in L^1\\) and \\(X_n \\to X\\) in \\(L^1\\), i.e., \\(\\mathbb{E}[|X_n - X|] \\to 0\\).
</div>

<div class="env-block proof">
<strong>Proof.</strong>
For any \\(K > 0\\), write \\(|X_n - X| \\le |X_n - X| \\mathbf{1}_{|X_n| \\le K} \\cdot \\mathbf{1}_{|X| \\le K} + |X_n| \\mathbf{1}_{|X_n| > K} + |X| \\mathbf{1}_{|X| > K}\\). The last two terms are controlled by UI and Fatou's lemma (which gives \\(X \\in L^1\\)). The first term converges to 0 by dominated convergence (bounded by \\(2K\\) on a finite measure space). \\(\\square\\)
</div>

<h3>Characterization for Martingales</h3>

<div class="env-block theorem">
<strong>Theorem 13.3.5 (Levy's Characterization).</strong> For a martingale \\((M_n)_{n \\ge 0}\\), the following are equivalent:
<ol>
<li>\\((M_n)\\) is uniformly integrable.</li>
<li>\\(M_n\\) converges in \\(L^1\\) to some \\(M_\\infty \\in L^1\\).</li>
<li>There exists \\(X \\in L^1(\\mathcal{F}_\\infty)\\) such that \\(M_n = \\mathbb{E}[X \\mid \\mathcal{F}_n]\\) for all \\(n\\).</li>
</ol>
Moreover, when these hold, \\(M_\\infty = \\mathbb{E}[X \\mid \\mathcal{F}_\\infty]\\), and we say \\((M_n)\\) is <em>closed</em> (or closable).
</div>

<h3>Doob's \\(L^p\\) Maximal Inequality</h3>

<div class="env-block theorem">
<strong>Theorem 13.3.6 (Doob's \\(L^p\\) Maximal Inequality).</strong> Let \\((M_n)_{n=0}^N\\) be a martingale and \\(M^* = \\max_{0 \\le n \\le N} |M_n|\\). For \\(p > 1\\),
\\[
\\|M^*\\|_p \\le \\frac{p}{p-1} \\|M_N\\|_p.
\\]
In particular, if \\(\\sup_n \\mathbb{E}[|M_n|^p] < \\infty\\) for some \\(p > 1\\), then \\((M_n)\\) converges in \\(L^p\\) (and hence is UI).
</div>

<div class="env-block remark">
<strong>Remark 13.3.7.</strong> The constant \\(p/(p-1)\\) blows up as \\(p \\to 1\\), reflecting the failure of the \\(L^1\\) maximal inequality: bounded \\(L^1\\) martingales need not converge in \\(L^1\\).
</div>
`,
            visualizations: [
                {
                    id: 'viz-uniform-integrability',
                    title: 'Uniform Integrability vs. Non-UI',
                    setup(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 700,
                            height: 400,
                            scale: 1,
                            originX: 80,
                            originY: 350
                        });

                        var K = 3;
                        var nIndex = 5;

                        VizEngine.createSlider(controls, 'K (threshold)', 1, 10, K, 1, function(v) { K = v; draw(); });
                        VizEngine.createSlider(controls, 'n', 1, 20, nIndex, 1, function(v) { nIndex = Math.round(v); draw(); });

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var n = nIndex;

                            var leftW = 280;
                            var rightW = 280;
                            var leftX = 80;
                            var rightX = 400;
                            var baseY = 340;

                            // Left panel: UI example - X_n ~ N(0,1) truncated, L^2 bounded
                            viz.screenText('UI: X_n bounded in L^2', leftX + leftW / 2, 20, viz.colors.teal, 13);
                            // Gaussian density scaled
                            var maxDens = 0.5;
                            var barW = leftW / 30;
                            var tailMassUI = 0;
                            for (var i = 0; i < 30; i++) {
                                var x = -5 + i * (10 / 30);
                                var xEnd = x + 10 / 30;
                                var xMid = (x + xEnd) / 2;
                                var dens = (1 / Math.sqrt(2 * Math.PI)) * Math.exp(-xMid * xMid / 2);
                                var barH = dens / maxDens * 200;
                                var bx = leftX + i * barW;
                                var inTail = (Math.abs(xMid) > K);
                                if (inTail) tailMassUI += dens * (10 / 30) * Math.abs(xMid);
                                ctx.fillStyle = inTail ? viz.colors.red + '88' : viz.colors.teal + '88';
                                ctx.fillRect(bx, baseY - barH, barW - 1, barH);
                            }
                            // Axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(leftX, baseY); ctx.lineTo(leftX + leftW, baseY); ctx.stroke();
                            viz.screenText('E[|X|1_{|X|>K}] = ' + tailMassUI.toFixed(3), leftX + leftW / 2, baseY + 25, viz.colors.teal, 11);

                            // Right panel: Not UI - X_n = n * 1_{U < 1/n}
                            viz.screenText('Not UI: X_n = n * 1_{U<1/n}', rightX + rightW / 2, 20, viz.colors.orange, 13);
                            // Bar at 0 with height (1-1/n), bar at n with height 1/n
                            var totalH = 250;
                            var probZero = 1 - 1 / n;
                            var probN = 1 / n;
                            var barWidth = 40;

                            // Bar at x=0
                            var h0 = probZero * totalH;
                            ctx.fillStyle = viz.colors.teal + '88';
                            ctx.fillRect(rightX + 60, baseY - h0, barWidth, h0);
                            viz.screenText('0', rightX + 60 + barWidth / 2, baseY + 15, viz.colors.text, 11);
                            viz.screenText('P=' + probZero.toFixed(2), rightX + 60 + barWidth / 2, baseY - h0 - 10, viz.colors.teal, 10);

                            // Bar at x=n
                            var hN = Math.max(probN * totalH, 3);
                            var inTailN = (n > K);
                            ctx.fillStyle = inTailN ? viz.colors.red + '88' : viz.colors.teal + '88';
                            ctx.fillRect(rightX + 180, baseY - hN, barWidth, hN);
                            viz.screenText('' + n, rightX + 180 + barWidth / 2, baseY + 15, viz.colors.text, 11);
                            viz.screenText('P=' + probN.toFixed(3), rightX + 180 + barWidth / 2, baseY - hN - 10, viz.colors.orange, 10);

                            // K line
                            if (inTailN) {
                                viz.screenText('n > K: tail mass = ' + (n * probN).toFixed(2), rightX + rightW / 2, baseY + 40, viz.colors.red, 11);
                            } else {
                                viz.screenText('n <= K: no tail mass', rightX + rightW / 2, baseY + 40, viz.colors.green, 11);
                            }

                            ctx.strokeStyle = viz.colors.axis;
                            ctx.beginPath(); ctx.moveTo(rightX, baseY); ctx.lineTo(rightX + rightW, baseY); ctx.stroke();

                            viz.screenText('E[|X_n| 1_{|X_n|>K}] = ' + (inTailN ? '1' : '0'), rightX + rightW / 2, baseY + 25, viz.colors.orange, 11);

                            // K marker
                            viz.screenText('K = ' + K, 350, 380, viz.colors.yellow, 12);
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch13-ex08',
                    type: 'proof',
                    question: 'Show that if \\(\\sup_n \\mathbb{E}[|X_n|^p] < \\infty\\) for some \\(p > 1\\), then \\(\\{X_n\\}\\) is uniformly integrable.',
                    hint: 'Use Markov inequality to bound \\(\\mathbb{E}[|X_n| \\mathbf{1}_{|X_n| > K}]\\) in terms of \\(\\mathbb{E}[|X_n|^p]\\).',
                    solution: 'We have \\(|X_n| \\mathbf{1}_{|X_n| > K} = |X_n| \\cdot \\mathbf{1}_{|X_n| > K} \\le |X_n| \\cdot (|X_n|/K)^{p-1} = |X_n|^p / K^{p-1}\\). Therefore \\(\\mathbb{E}[|X_n| \\mathbf{1}_{|X_n| > K}] \\le \\mathbb{E}[|X_n|^p] / K^{p-1} \\le C / K^{p-1}\\) where \\(C = \\sup_n \\mathbb{E}[|X_n|^p] < \\infty\\). Taking \\(\\sup\\) over \\(n\\) and then \\(K \\to \\infty\\), we get \\(\\sup_n \\mathbb{E}[|X_n| \\mathbf{1}_{|X_n| > K}] \\le C / K^{p-1} \\to 0\\). Hence \\(\\{X_n\\}\\) is UI.'
                },
                {
                    id: 'ch13-ex09',
                    type: 'calculation',
                    question: 'Let \\(M_n\\) be a martingale with \\(\\mathbb{E}[M_n^2] \\le 100\\) for all \\(n\\). Use Doob\'s \\(L^2\\) maximal inequality to bound \\(P(\\max_{0 \\le k \\le n} |M_k| > 20)\\).',
                    hint: 'Doob gives \\(\\mathbb{E}[(M^*)^2] \\le 4 \\mathbb{E}[M_n^2]\\). Then use Markov.',
                    solution: 'By Doob\'s \\(L^p\\) maximal inequality with \\(p = 2\\), \\(\\mathbb{E}[(M^*)^2] \\le (2/(2-1))^2 \\mathbb{E}[M_n^2] = 4 \\cdot 100 = 400\\). By Markov/Chebyshev, \\(P(M^* > 20) = P((M^*)^2 > 400) \\le \\mathbb{E}[(M^*)^2] / 400 = 400/400 = 1\\). This gives the trivial bound. More usefully: \\(P(M^* > \\lambda) \\le 400/\\lambda^2\\), so for \\(\\lambda = 20\\), \\(P(M^* > 20) \\le 400/400 = 1\\). For a tighter result with \\(\\lambda = 40\\): \\(P(M^* > 40) \\le 400/1600 = 0.25\\).'
                },
                {
                    id: 'ch13-ex10',
                    type: 'concept',
                    question: 'Explain why \\(L^1\\) boundedness alone is insufficient for UI, using the example \\(X_n = n \\mathbf{1}_{[0, 1/n]}\\) on \\([0, 1]\\) with Lebesgue measure.',
                    hint: 'Compute \\(\\mathbb{E}[|X_n|] = 1\\) and \\(\\mathbb{E}[|X_n| \\mathbf{1}_{|X_n| > K}]\\) for \\(n > K\\).',
                    solution: 'Each \\(X_n\\) has \\(\\mathbb{E}[X_n] = n \\cdot (1/n) = 1\\), so the family is \\(L^1\\)-bounded. However, for any \\(K > 0\\) and \\(n > K\\), we have \\(\\{|X_n| > K\\} = [0, 1/n]\\) (since \\(X_n = n > K\\) on this set), so \\(\\mathbb{E}[X_n \\mathbf{1}_{X_n > K}] = n \\cdot (1/n) = 1\\). Therefore \\(\\sup_n \\mathbb{E}[X_n \\mathbf{1}_{X_n > K}] = 1\\) for all \\(K\\), which does not tend to 0. The mass concentrates on an ever-smaller set at an ever-larger value, allowing it to "escape to infinity" even though the total integral is always 1.'
                },
                {
                    id: 'ch13-ex11',
                    type: 'proof',
                    question: 'Let \\((M_n)\\) be a UI martingale with \\(M_n \\to M_\\infty\\) a.s. and in \\(L^1\\). Show that \\(M_n = \\mathbb{E}[M_\\infty \\mid \\mathcal{F}_n]\\) for all \\(n\\).',
                    hint: 'Use the \\(L^1\\) convergence and the martingale property. For any \\(A \\in \\mathcal{F}_n\\) and \\(m \\ge n\\), \\(\\mathbb{E}[M_m \\mathbf{1}_A] = \\mathbb{E}[M_n \\mathbf{1}_A]\\).',
                    solution: 'For any \\(A \\in \\mathcal{F}_n\\) and \\(m \\ge n\\), the martingale property gives \\(\\mathbb{E}[M_m \\mathbf{1}_A] = \\mathbb{E}[\\mathbb{E}[M_m \\mid \\mathcal{F}_n] \\mathbf{1}_A] = \\mathbb{E}[M_n \\mathbf{1}_A]\\). Taking \\(m \\to \\infty\\), \\(L^1\\) convergence gives \\(\\mathbb{E}[M_m \\mathbf{1}_A] \\to \\mathbb{E}[M_\\infty \\mathbf{1}_A]\\) (since \\(|\\mathbb{E}[(M_m - M_\\infty) \\mathbf{1}_A]| \\le \\mathbb{E}[|M_m - M_\\infty|] \\to 0\\)). Therefore \\(\\mathbb{E}[M_\\infty \\mathbf{1}_A] = \\mathbb{E}[M_n \\mathbf{1}_A]\\) for all \\(A \\in \\mathcal{F}_n\\), which is exactly the definition of \\(M_n = \\mathbb{E}[M_\\infty \\mid \\mathcal{F}_n]\\).'
                }
            ]
        },

        // ========== SECTION 4: Optional Stopping Theorem ==========
        {
            id: 'ch13-sec04',
            title: 'Optional Stopping Theorem',
            content: `

<div class="env-block intuition">
    <div class="env-title">Can You Beat a Fair Game by Choosing When to Stop?</div>
    <div class="env-body">
        <p>The optional stopping theorem addresses a fundamental question: if you play a fair game (a martingale) and are allowed to choose a random time to stop, can your expected winnings differ from your starting value? Under suitable conditions, the answer is no. However, the conditions matter enormously: without them, seemingly clever stopping strategies can create expected gains (or losses) from fair games.</p>
    </div>
</div>

<p class="section-roadmap"><strong>Section goal:</strong> Define stopping times and stopped processes, state the optional stopping theorem with its various sets of sufficient conditions, and illustrate what goes wrong when the conditions are violated.</p>

<h2>13.4 Stopping Times and Stopped Processes</h2>

<div class="env-block definition">
<strong>Definition 13.4.1 (Stopping Time).</strong> A random variable \\(\\tau : \\Omega \\to \\{0, 1, 2, \\ldots\\} \\cup \\{\\infty\\}\\) is a <em>stopping time</em> with respect to the filtration \\((\\mathcal{F}_n)\\) if \\(\\{\\tau \\le n\\} \\in \\mathcal{F}_n\\) for every \\(n \\ge 0\\).
</div>

<div class="env-block definition">
<strong>Definition 13.4.2 (Stopped Process).</strong> Given a process \\((M_n)\\) and a stopping time \\(\\tau\\), the <em>stopped process</em> is
\\[
M_{n \\wedge \\tau} = M_{\\min(n, \\tau)}.
\\]
</div>

<div class="env-block theorem">
<strong>Theorem 13.4.3 (Doob's Optional Stopping Theorem, Bounded Case).</strong> If \\((M_n)\\) is a martingale and \\(\\tau\\) is a stopping time with \\(\\tau \\le N\\) a.s. for some constant \\(N\\), then
\\[
\\mathbb{E}[M_\\tau] = \\mathbb{E}[M_0].
\\]
</div>

<div class="env-block proof">
<strong>Proof.</strong>
The stopped process \\(M_{n \\wedge \\tau}\\) is also a martingale (this follows because \\(M_{n \\wedge \\tau} - M_{(n-1) \\wedge \\tau} = (M_n - M_{n-1}) \\mathbf{1}_{\\{\\tau \\ge n\\}}\\), and \\(\\{\\tau \\ge n\\} = \\{\\tau \\le n-1\\}^c \\in \\mathcal{F}_{n-1}\\), so the increment has conditional expectation 0). Since \\(\\tau \\le N\\), we have \\(M_{N \\wedge \\tau} = M_\\tau\\), and the martingale property gives \\(\\mathbb{E}[M_\\tau] = \\mathbb{E}[M_{N \\wedge \\tau}] = \\mathbb{E}[M_0]\\). \\(\\square\\)
</div>

<div class="env-block theorem">
<strong>Theorem 13.4.4 (Optional Stopping, General Conditions).</strong> Let \\((M_n)\\) be a martingale and \\(\\tau\\) a stopping time with \\(\\tau < \\infty\\) a.s. Then \\(\\mathbb{E}[M_\\tau] = \\mathbb{E}[M_0]\\) under any of the following sufficient conditions:
<ol>
<li>\\(\\tau\\) is bounded: \\(\\tau \\le N\\) a.s.</li>
<li>\\(\\mathbb{E}[\\tau] < \\infty\\) and the increments are bounded: \\(|M_n - M_{n-1}| \\le c\\) a.s.</li>
<li>\\((M_{n \\wedge \\tau})\\) is uniformly integrable.</li>
<li>\\(\\mathbb{E}[|M_\\tau|] < \\infty\\) and \\(\\mathbb{E}[|M_n| \\mathbf{1}_{\\{\\tau > n\\}}] \\to 0\\) as \\(n \\to \\infty\\).</li>
</ol>
</div>

<div class="viz-placeholder" data-viz="viz-stopped-martingale"></div>

<div class="viz-placeholder" data-viz="viz-ost-failure"></div>

<div class="env-block warning">
<strong>Warning 13.4.5 (Doubling Strategy).</strong> Consider a fair coin-flip game where you double your bet after each loss. If you start with bet 1 and stop at the first win, your net gain is always +1. The stopping time \\(\\tau\\) is geometric with mean 2, so \\(\\mathbb{E}[\\tau] < \\infty\\). The expected gain is \\(\\mathbb{E}[M_\\tau - M_0] = 1 \\neq 0\\). This does not contradict the OST because the increments are unbounded (the bet size grows as \\(2^n\\)), and the stopped process is not UI: \\(M_{n \\wedge \\tau}\\) has unbounded negative excursions before the win.
</div>

<div class="env-block example">
<strong>Example 13.4.6.</strong> Let \\(S_n\\) be a simple random walk (\\(\\pm 1\\) with equal probability, \\(S_0 = 0\\)). Let \\(\\tau = \\min\\{n : S_n = a \\text{ or } S_n = -b\\}\\) for positive integers \\(a, b\\). Then \\(\\tau < \\infty\\) a.s. and the increments are bounded by 1. By condition (2) of Theorem 13.4.4 (we need \\(\\mathbb{E}[\\tau] < \\infty\\), which holds), the OST gives
\\[
0 = \\mathbb{E}[S_0] = \\mathbb{E}[S_\\tau] = a \\cdot P(S_\\tau = a) + (-b) \\cdot P(S_\\tau = -b).
\\]
Since \\(P(S_\\tau = a) + P(S_\\tau = -b) = 1\\), solving yields \\(P(S_\\tau = a) = \\frac{b}{a+b}\\).
</div>
`,
            visualizations: [
                {
                    id: 'viz-stopped-martingale',
                    title: 'Stopped Martingale Paths',
                    setup(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 700,
                            height: 400,
                            scale: 20,
                            originX: 40,
                            originY: 200
                        });

                        var barrier = 4;
                        var numPaths = 12;
                        var nMax = 100;
                        var paths = [];
                        var stopTimes = [];

                        function generatePaths() {
                            paths = [];
                            stopTimes = [];
                            for (var p = 0; p < numPaths; p++) {
                                var path = [0];
                                var stopped = false;
                                var stTime = nMax;
                                for (var i = 1; i <= nMax; i++) {
                                    if (stopped) {
                                        path.push(path[i - 1]);
                                    } else {
                                        path.push(path[i - 1] + (Math.random() < 0.5 ? 1 : -1));
                                        if (Math.abs(path[i]) >= barrier) {
                                            stopped = true;
                                            stTime = i;
                                        }
                                    }
                                }
                                paths.push(path);
                                stopTimes.push(stTime);
                            }
                        }

                        generatePaths();

                        VizEngine.createSlider(controls, 'Barrier', 2, 8, barrier, 1, function(v) {
                            barrier = Math.round(v);
                            generatePaths();
                            draw();
                        });
                        VizEngine.createButton(controls, 'New Paths', function() { generatePaths(); draw(); });

                        var pathColors = [
                            viz.colors.blue, viz.colors.teal, viz.colors.orange,
                            viz.colors.green, viz.colors.purple, viz.colors.pink,
                            viz.colors.yellow, viz.colors.red,
                            viz.colors.blue, viz.colors.teal, viz.colors.orange, viz.colors.green
                        ];

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            // Draw barrier lines
                            var syUp = viz.toScreen(0, barrier)[1];
                            var syDn = viz.toScreen(0, -barrier)[1];
                            ctx.strokeStyle = viz.colors.red;
                            ctx.lineWidth = 2;
                            ctx.setLineDash([8, 4]);
                            ctx.beginPath(); ctx.moveTo(40, syUp); ctx.lineTo(690, syUp); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(40, syDn); ctx.lineTo(690, syDn); ctx.stroke();
                            ctx.setLineDash([]);

                            viz.screenText('+' + barrier, 695, syUp, viz.colors.red, 12, 'left');
                            viz.screenText('-' + barrier, 695, syDn, viz.colors.red, 12, 'left');

                            // x-axis
                            var axisY = viz.toScreen(0, 0)[1];
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(40, axisY); ctx.lineTo(690, axisY); ctx.stroke();

                            // Draw paths
                            var showN = Math.min(nMax, 60);
                            var dx = 650 / showN;
                            for (var p = 0; p < paths.length; p++) {
                                ctx.strokeStyle = pathColors[p % pathColors.length];
                                ctx.lineWidth = 1.5;
                                ctx.globalAlpha = 0.6;
                                ctx.beginPath();
                                for (var i = 0; i <= showN; i++) {
                                    var sx = 40 + i * dx;
                                    var sy = viz.toScreen(0, paths[p][i])[1];
                                    if (i === 0) ctx.moveTo(sx, sy);
                                    else ctx.lineTo(sx, sy);
                                }
                                ctx.stroke();
                                ctx.globalAlpha = 1.0;

                                // Mark stopping time
                                if (stopTimes[p] <= showN) {
                                    var stX = 40 + stopTimes[p] * dx;
                                    var stY = viz.toScreen(0, paths[p][stopTimes[p]])[1];
                                    ctx.fillStyle = pathColors[p % pathColors.length];
                                    ctx.beginPath();
                                    ctx.arc(stX, stY, 4, 0, Math.PI * 2);
                                    ctx.fill();
                                }
                            }

                            var avgStop = 0;
                            for (var q = 0; q < stopTimes.length; q++) avgStop += stopTimes[q];
                            avgStop /= stopTimes.length;

                            viz.screenText('Stopped martingale: E[M_tau] = E[M_0] = 0', 350, 18, viz.colors.white, 13);
                            viz.screenText('Mean stopping time: ' + avgStop.toFixed(1), 350, 38, viz.colors.text, 11);
                        }

                        draw();
                        return viz;
                    }
                },
                {
                    id: 'viz-ost-failure',
                    title: 'OST Failure: Doubling Strategy',
                    setup(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 700,
                            height: 400,
                            scale: 1,
                            originX: 40,
                            originY: 200
                        });

                        var numTrials = 200;
                        var results = [];

                        function simulate() {
                            results = [];
                            for (var t = 0; t < numTrials; t++) {
                                var wealth = 0;
                                var bet = 1;
                                var steps = 0;
                                while (true) {
                                    steps++;
                                    if (Math.random() < 0.5) {
                                        // Win
                                        wealth += bet;
                                        break;
                                    } else {
                                        // Lose
                                        wealth -= bet;
                                        bet *= 2;
                                    }
                                    if (steps > 20) break; // safety cap
                                }
                                results.push({ wealth: wealth, steps: steps, minWealth: -(bet - 1) });
                            }
                        }

                        simulate();

                        VizEngine.createButton(controls, 'Simulate', function() { simulate(); draw(); });

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            // Show final wealth histogram and min wealth
                            var baseY = 350;
                            var leftX = 50;

                            viz.screenText('Doubling Strategy on Fair Coin Flips', 350, 18, viz.colors.white, 14);
                            viz.screenText('Final wealth always = +1, but risk before stopping is huge', 350, 38, viz.colors.text, 11);

                            // Show worst-case losses
                            var worstLosses = results.map(function(r) { return r.minWealth; }).sort(function(a, b) { return a - b; });
                            var maxLoss = Math.abs(worstLosses[0]);

                            // Bar chart of min wealth (how deep the loss was)
                            var barW = Math.max(1, 600 / results.length);
                            for (var i = 0; i < results.length; i++) {
                                var loss = Math.abs(results[i].minWealth);
                                var barH = Math.min(250, (loss / Math.max(1, maxLoss)) * 250);
                                var bx = leftX + i * barW;
                                ctx.fillStyle = loss > 16 ? viz.colors.red + 'aa' : viz.colors.orange + '88';
                                ctx.fillRect(bx, baseY - barH, Math.max(1, barW - 0.5), barH);
                            }

                            // x-axis
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(leftX, baseY); ctx.lineTo(leftX + 600, baseY); ctx.stroke();

                            viz.screenText('Trial', 350, baseY + 20, viz.colors.text, 11);
                            viz.screenText('Max loss before win (bar height)', leftX + 300, 60, viz.colors.orange, 12);
                            viz.screenText('Worst loss: -' + maxLoss, leftX + 300, 80, viz.colors.red, 12);
                            viz.screenText('All final gains: +1 (unbounded increments bypass OST)', leftX + 300, 100, viz.colors.teal, 11);
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch13-ex12',
                    type: 'calculation',
                    question: 'A simple random walk starts at \\(S_0 = 3\\). Let \\(\\tau = \\min\\{n : S_n = 0 \\text{ or } S_n = 10\\}\\). Find \\(P(S_\\tau = 10)\\) using the optional stopping theorem.',
                    hint: 'The walk has bounded increments and \\(\\tau < \\infty\\) a.s. Apply the OST to get \\(\\mathbb{E}[S_\\tau] = S_0 = 3\\).',
                    solution: 'Since the walk has increments of size 1, \\(\\mathbb{E}[\\tau] < \\infty\\), and we can apply the OST. Let \\(p = P(S_\\tau = 10)\\). Then \\(\\mathbb{E}[S_\\tau] = 10p + 0 \\cdot (1 - p) = 10p\\). By the OST, \\(10p = \\mathbb{E}[S_0] = 3\\), so \\(p = 3/10\\). Therefore \\(P(S_\\tau = 10) = 3/10\\) and \\(P(S_\\tau = 0) = 7/10\\).'
                },
                {
                    id: 'ch13-ex13',
                    type: 'proof',
                    question: 'Let \\((M_n)\\) be a martingale with bounded increments: \\(|M_n - M_{n-1}| \\le c\\) a.s. Suppose \\(\\tau\\) is a stopping time with \\(\\mathbb{E}[\\tau] < \\infty\\). Show that \\(\\{M_{n \\wedge \\tau}\\}\\) is uniformly integrable.',
                    hint: 'Use the fact that \\(|M_{n \\wedge \\tau} - M_0| \\le c \\cdot (n \\wedge \\tau) \\le c \\cdot \\tau\\), so \\(|M_{n \\wedge \\tau}| \\le |M_0| + c\\tau\\). Then use the integrability of \\(\\tau\\).',
                    solution: 'Since increments are bounded by \\(c\\), we have \\(|M_{n \\wedge \\tau}| \\le |M_0| + c(n \\wedge \\tau) \\le |M_0| + c\\tau\\). Let \\(Y = |M_0| + c\\tau\\). Since \\(\\mathbb{E}[\\tau] < \\infty\\) and \\(M_0\\) is integrable, \\(Y \\in L^1\\). We have \\(|M_{n \\wedge \\tau}| \\le Y\\) for all \\(n\\), so \\(\\{M_{n \\wedge \\tau}\\}\\) is dominated by an integrable random variable. By the de la Vallee-Poussin criterion (or directly), any family dominated by an \\(L^1\\) random variable is uniformly integrable.'
                },
                {
                    id: 'ch13-ex14',
                    type: 'concept',
                    question: 'In the doubling strategy (Warning 13.4.5), identify exactly which condition of the OST fails. The stopping time has finite expectation, so why does the OST not apply?',
                    hint: 'Check the conditions: bounded stopping time? Bounded increments? UI of stopped process?',
                    solution: 'The stopping time \\(\\tau\\) is geometric with parameter 1/2 and \\(\\mathbb{E}[\\tau] = 2 < \\infty\\). However, the increments are NOT bounded: at step \\(n\\), the bet is \\(2^{n-1}\\), so the increment can be \\(\\pm 2^{n-1}\\). Condition (2) of Theorem 13.4.4 requires both \\(\\mathbb{E}[\\tau] < \\infty\\) AND bounded increments; the second fails. Condition (3) also fails: \\(M_{n \\wedge \\tau}\\) is not UI because \\(\\mathbb{E}[|M_{n \\wedge \\tau}| \\mathbf{1}_{|M_{n \\wedge \\tau}| > K}]\\) does not vanish (the loss before winning can be \\(-(2^n - 1)\\), which is unbounded). The key issue is unbounded increments allowing the process to take extremely large negative values before the stopping time.'
                }
            ]
        },

        // ========== SECTION 5: Applications ==========
        {
            id: 'ch13-sec05',
            title: 'Applications',
            content: `

<div class="env-block intuition">
    <div class="env-title">Martingale Methods in Action</div>
    <div class="env-body">
        <p>Martingale convergence and optional stopping are not merely theoretical constructs; they are workhorses of probability. In this section, we apply them to classical problems: the gambler's ruin problem, Wald's equation for random sums, backwards martingales and the strong law of large numbers, and Levy's 0-1 law. Each application showcases a different facet of the theory.</p>
    </div>
</div>

<p class="section-roadmap"><strong>Section goal:</strong> Apply martingale convergence and optional stopping to solve the gambler's ruin problem, derive Wald's identity, introduce backwards martingales with an application to the SLLN, and prove Levy's 0-1 law.</p>

<h2>13.5.1 Gambler's Ruin</h2>

<div class="env-block example">
<strong>Example 13.5.1 (Gambler's Ruin with Biased Coin).</strong> A gambler starts with \\(k\\) dollars and plays a sequence of fair-or-biased coin flips, winning \\$1 with probability \\(p\\) and losing \\$1 with probability \\(q = 1-p\\), until they reach \\(0\\) (ruin) or \\(N\\) (goal). Let \\(\\tau\\) be the first time the wealth hits 0 or \\(N\\).

<p><strong>Case \\(p = 1/2\\) (fair game):</strong> The wealth \\(S_n\\) is a martingale. By the OST, \\(\\mathbb{E}[S_\\tau] = k\\), giving \\(P(\\text{ruin}) = 1 - k/N\\).</p>

<p><strong>Case \\(p \\neq 1/2\\):</strong> The process \\(M_n = (q/p)^{S_n}\\) is a martingale (verify: \\(\\mathbb{E}[(q/p)^{S_{n+1}} \\mid \\mathcal{F}_n] = (q/p)^{S_n}[p \\cdot (q/p) + q \\cdot (p/q)] = (q/p)^{S_n}\\)). The OST gives</p>
\\[
(q/p)^k = \\mathbb{E}[M_\\tau] = (q/p)^0 \\cdot P(\\text{ruin}) + (q/p)^N \\cdot (1 - P(\\text{ruin})),
\\]
yielding \\(P(\\text{ruin}) = \\frac{(q/p)^k - (q/p)^N}{1 - (q/p)^N}\\).
</div>

<div class="viz-placeholder" data-viz="viz-gamblers-ruin"></div>

<h2>13.5.2 Wald's Identity</h2>

<div class="env-block theorem">
<strong>Theorem 13.5.2 (Wald's First Identity).</strong> Let \\(X_1, X_2, \\ldots\\) be i.i.d. with \\(\\mathbb{E}[|X_1|] < \\infty\\), and let \\(\\tau\\) be a stopping time (with respect to the natural filtration) with \\(\\mathbb{E}[\\tau] < \\infty\\). Then
\\[
\\mathbb{E}\\left[\\sum_{i=1}^{\\tau} X_i\\right] = \\mathbb{E}[X_1] \\cdot \\mathbb{E}[\\tau].
\\]
</div>

<div class="env-block proof">
<strong>Proof.</strong>
Let \\(\\mu = \\mathbb{E}[X_1]\\) and \\(S_n = X_1 + \\cdots + X_n\\). Then \\(M_n = S_n - n\\mu\\) is a martingale with bounded increments (\\(|M_n - M_{n-1}| = |X_n - \\mu|\\)). Wait: the increments are not necessarily bounded. Instead, we verify the UI condition or use a truncation argument. Under the given conditions, the stopped process \\(M_{n \\wedge \\tau}\\) satisfies \\(\\mathbb{E}[M_{n \\wedge \\tau}] = 0\\), i.e., \\(\\mathbb{E}[S_{n \\wedge \\tau}] = \\mu \\cdot \\mathbb{E}[n \\wedge \\tau]\\). By monotone convergence, \\(\\mathbb{E}[n \\wedge \\tau] \\to \\mathbb{E}[\\tau]\\). Combined with dominated convergence arguments on \\(S_{n \\wedge \\tau}\\), we get \\(\\mathbb{E}[S_\\tau] = \\mu \\cdot \\mathbb{E}[\\tau]\\). \\(\\square\\)
</div>

<div class="env-block example">
<strong>Example 13.5.3.</strong> Roll a fair die until the sum first exceeds 100. Let \\(\\tau\\) be the number of rolls. Then \\(\\mathbb{E}[\\tau] \\approx 100 / 3.5 \\approx 28.6\\) by Wald's identity (roughly; the exact computation requires correction for overshoot).
</div>

<h2>13.5.3 Backwards Martingales and the Strong Law</h2>

<div class="env-block definition">
<strong>Definition 13.5.4 (Backwards Martingale).</strong> A sequence \\((M_n)_{n \\ge 1}\\) is a <em>backwards martingale</em> (or reverse martingale) with respect to a decreasing filtration \\(\\mathcal{G}_1 \\supset \\mathcal{G}_2 \\supset \\cdots\\) if each \\(M_n\\) is \\(\\mathcal{G}_n\\)-measurable, \\(\\mathbb{E}[|M_n|] < \\infty\\), and \\(\\mathbb{E}[M_n \\mid \\mathcal{G}_{n+1}] = M_{n+1}\\).
</div>

<div class="env-block theorem">
<strong>Theorem 13.5.5 (Backwards Martingale Convergence).</strong> Every backwards martingale converges a.s. and in \\(L^1\\) to \\(M_\\infty = \\mathbb{E}[M_1 \\mid \\mathcal{G}_\\infty]\\), where \\(\\mathcal{G}_\\infty = \\bigcap_n \\mathcal{G}_n\\).
</div>

<div class="env-block remark">
<strong>Remark 13.5.6.</strong> Unlike forward martingales, backwards martingales always converge in \\(L^1\\). This is because a backwards martingale is automatically uniformly integrable: \\(M_n = \\mathbb{E}[M_1 \\mid \\mathcal{G}_n]\\), so the family \\(\\{M_n\\}\\) is dominated by the \\(L^1\\) function \\(|M_1|\\) via conditional Jensen.
</div>

<div class="viz-placeholder" data-viz="viz-backwards-martingale"></div>

<div class="env-block theorem">
<strong>Theorem 13.5.7 (SLLN via Backwards Martingales).</strong> Let \\(X_1, X_2, \\ldots\\) be i.i.d. with \\(\\mathbb{E}[|X_1|] < \\infty\\). Let \\(\\bar{X}_n = \\frac{1}{n}\\sum_{i=1}^n X_i\\) and \\(\\mathcal{G}_n = \\sigma(S_n, S_{n+1}, \\ldots)\\) where \\(S_k = X_1 + \\cdots + X_k\\). Then \\(\\bar{X}_n\\) is a backwards martingale with respect to \\((\\mathcal{G}_n)\\), and \\(\\bar{X}_n \\to \\mathbb{E}[X_1]\\) a.s. and in \\(L^1\\).
</div>

<div class="env-block proof">
<strong>Proof sketch.</strong>
The key observation is that \\(\\bar{X}_n = S_n / n\\) is \\(\\mathcal{G}_n\\)-measurable (since \\(S_n\\) is determined by \\(S_n, S_{n+1}, \\ldots\\)). The backwards martingale property \\(\\mathbb{E}[\\bar{X}_n \\mid \\mathcal{G}_{n+1}] = \\bar{X}_{n+1}\\) follows from the exchangeability of \\((X_1, \\ldots, X_{n+1})\\) given \\(S_{n+1}\\). By Theorem 13.5.5, \\(\\bar{X}_n \\to M_\\infty = \\mathbb{E}[\\bar{X}_1 \\mid \\mathcal{G}_\\infty]\\). By Kolmogorov's 0-1 law, \\(\\mathcal{G}_\\infty\\) is trivial (contained in the tail sigma-algebra), so \\(M_\\infty\\) is a.s. constant. Since \\(\\mathbb{E}[M_\\infty] = \\mathbb{E}[\\bar{X}_1] = \\mathbb{E}[X_1]\\), we conclude \\(\\bar{X}_n \\to \\mathbb{E}[X_1]\\) a.s. \\(\\square\\)
</div>

<h2>13.5.4 Levy's 0-1 Law</h2>

<div class="env-block theorem">
<strong>Theorem 13.5.8 (Levy's 0-1 Law).</strong> Let \\((\\mathcal{F}_n)\\) be a filtration with \\(\\mathcal{F}_\\infty = \\sigma\\bigl(\\bigcup_n \\mathcal{F}_n\\bigr)\\), and let \\(A \\in \\mathcal{F}_\\infty\\). Then
\\[
P(A \\mid \\mathcal{F}_n) \\xrightarrow{\\text{a.s. and } L^1} \\mathbf{1}_A.
\\]
</div>

<div class="env-block proof">
<strong>Proof.</strong>
The process \\(M_n = P(A \\mid \\mathcal{F}_n) = \\mathbb{E}[\\mathbf{1}_A \\mid \\mathcal{F}_n]\\) is a martingale bounded in \\([0, 1]\\), hence UI (dominated by 1). By the martingale convergence theorem and UI, \\(M_n \\to M_\\infty\\) a.s. and in \\(L^1\\), where \\(M_\\infty = \\mathbb{E}[\\mathbf{1}_A \\mid \\mathcal{F}_\\infty] = \\mathbf{1}_A\\) (since \\(A \\in \\mathcal{F}_\\infty\\)). \\(\\square\\)
</div>

<div class="env-block remark">
<strong>Remark 13.5.9.</strong> Levy's 0-1 law says that as we accumulate more information (enlarging the filtration), our conditional probability of any event in \\(\\mathcal{F}_\\infty\\) converges to certainty (0 or 1). This is a powerful refinement of Kolmogorov's 0-1 law and has applications in Bayesian statistics and sequential analysis.
</div>
`,
            visualizations: [
                {
                    id: 'viz-gamblers-ruin',
                    title: "Gambler's Ruin Simulation",
                    setup(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 700,
                            height: 400,
                            scale: 1,
                            originX: 60,
                            originY: 360
                        });

                        var k = 5;
                        var N = 10;
                        var p = 0.5;
                        var numPaths = 15;
                        var paths = [];
                        var outcomes = [];

                        function simulate() {
                            paths = [];
                            outcomes = [];
                            for (var t = 0; t < numPaths; t++) {
                                var path = [k];
                                var wealth = k;
                                while (wealth > 0 && wealth < N && path.length < 500) {
                                    wealth += (Math.random() < p) ? 1 : -1;
                                    path.push(wealth);
                                }
                                paths.push(path);
                                outcomes.push(wealth >= N ? 'win' : 'ruin');
                            }
                        }

                        simulate();

                        VizEngine.createSlider(controls, 'Start k', 1, 9, k, 1, function(v) { k = Math.round(v); simulate(); draw(); });
                        VizEngine.createSlider(controls, 'Goal N', 5, 20, N, 1, function(v) { N = Math.round(v); simulate(); draw(); });
                        VizEngine.createSlider(controls, 'p (win prob)', 0.3, 0.7, p, 0.05, function(v) { p = v; simulate(); draw(); });
                        VizEngine.createButton(controls, 'Simulate', function() { simulate(); draw(); });

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            var maxLen = 0;
                            for (var i = 0; i < paths.length; i++) {
                                maxLen = Math.max(maxLen, paths[i].length);
                            }
                            maxLen = Math.max(maxLen, 20);

                            var plotW = 600;
                            var plotH = 300;
                            var baseX = 60;
                            var baseY = 350;
                            var topY = 50;

                            // Axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(baseX, baseY); ctx.lineTo(baseX + plotW, baseY); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(baseX, baseY); ctx.lineTo(baseX, topY); ctx.stroke();

                            // Goal and ruin lines
                            var yScale = plotH / N;
                            var goalY = baseY - N * yScale;
                            var ruinY = baseY;

                            ctx.strokeStyle = viz.colors.green;
                            ctx.lineWidth = 1.5;
                            ctx.setLineDash([6, 4]);
                            ctx.beginPath(); ctx.moveTo(baseX, goalY); ctx.lineTo(baseX + plotW, goalY); ctx.stroke();
                            ctx.setLineDash([]);
                            viz.screenText('Goal: ' + N, baseX + plotW + 5, goalY, viz.colors.green, 11, 'left');

                            ctx.strokeStyle = viz.colors.red;
                            ctx.lineWidth = 1.5;
                            ctx.setLineDash([6, 4]);
                            ctx.beginPath(); ctx.moveTo(baseX, ruinY); ctx.lineTo(baseX + plotW, ruinY); ctx.stroke();
                            ctx.setLineDash([]);
                            viz.screenText('Ruin: 0', baseX + plotW + 5, ruinY, viz.colors.red, 11, 'left');

                            // Draw paths
                            var dx = plotW / maxLen;
                            for (var pi = 0; pi < paths.length; pi++) {
                                var col = outcomes[pi] === 'win' ? viz.colors.green : viz.colors.red;
                                ctx.strokeStyle = col;
                                ctx.lineWidth = 1.2;
                                ctx.globalAlpha = 0.5;
                                ctx.beginPath();
                                for (var j = 0; j < paths[pi].length; j++) {
                                    var px = baseX + j * dx;
                                    var py = baseY - paths[pi][j] * yScale;
                                    if (j === 0) ctx.moveTo(px, py);
                                    else ctx.lineTo(px, py);
                                }
                                ctx.stroke();
                                ctx.globalAlpha = 1.0;
                            }

                            // Statistics
                            var ruinCount = outcomes.filter(function(o) { return o === 'ruin'; }).length;
                            var theoretical;
                            if (Math.abs(p - 0.5) < 0.001) {
                                theoretical = 1 - k / N;
                            } else {
                                var qp = (1 - p) / p;
                                theoretical = (Math.pow(qp, k) - Math.pow(qp, N)) / (1 - Math.pow(qp, N));
                            }

                            viz.screenText("Gambler's Ruin: k=" + k + ', N=' + N + ', p=' + p.toFixed(2), 350, 18, viz.colors.white, 13);
                            viz.screenText('Simulated P(ruin): ' + (ruinCount / numPaths).toFixed(2) + '  |  Theory: ' + theoretical.toFixed(3), 350, 38, viz.colors.text, 11);
                        }

                        draw();
                        return viz;
                    }
                },
                {
                    id: 'viz-backwards-martingale',
                    title: 'Backwards Martingale: Sample Mean Convergence',
                    setup(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 700,
                            height: 400,
                            scale: 1,
                            originX: 60,
                            originY: 200
                        });

                        var trueMean = 2.0;
                        var numPaths = 6;
                        var nMax = 200;
                        var paths = [];

                        function generatePaths() {
                            paths = [];
                            for (var p = 0; p < numPaths; p++) {
                                var sums = [];
                                var S = 0;
                                for (var i = 1; i <= nMax; i++) {
                                    // Exponential with mean = trueMean
                                    var X = -trueMean * Math.log(Math.random());
                                    S += X;
                                    sums.push(S / i);
                                }
                                paths.push(sums);
                            }
                        }

                        generatePaths();

                        VizEngine.createSlider(controls, 'True mean', 0.5, 5.0, trueMean, 0.5, function(v) {
                            trueMean = v;
                            generatePaths();
                            draw();
                        });
                        VizEngine.createButton(controls, 'Regenerate', function() { generatePaths(); draw(); });

                        var pathColors = [
                            viz.colors.blue, viz.colors.teal, viz.colors.orange,
                            viz.colors.green, viz.colors.purple, viz.colors.pink
                        ];

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            var plotW = 600;
                            var plotH = 300;
                            var baseX = 70;
                            var baseY = 370;
                            var topY = 40;
                            var yMin = 0;
                            var yMax = trueMean * 3;

                            // Axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(baseX, baseY); ctx.lineTo(baseX + plotW, baseY); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(baseX, baseY); ctx.lineTo(baseX, topY); ctx.stroke();

                            // True mean line
                            var meanScreenY = baseY - ((trueMean - yMin) / (yMax - yMin)) * plotH;
                            ctx.strokeStyle = viz.colors.yellow;
                            ctx.lineWidth = 2;
                            ctx.setLineDash([8, 4]);
                            ctx.beginPath(); ctx.moveTo(baseX, meanScreenY); ctx.lineTo(baseX + plotW, meanScreenY); ctx.stroke();
                            ctx.setLineDash([]);
                            viz.screenText('E[X] = ' + trueMean.toFixed(1), baseX + plotW + 5, meanScreenY, viz.colors.yellow, 12, 'left');

                            // Draw paths
                            var dx = plotW / nMax;
                            for (var pi = 0; pi < paths.length; pi++) {
                                ctx.strokeStyle = pathColors[pi % pathColors.length];
                                ctx.lineWidth = 1.5;
                                ctx.globalAlpha = 0.7;
                                ctx.beginPath();
                                for (var j = 0; j < nMax; j++) {
                                    var val = Math.max(yMin, Math.min(yMax, paths[pi][j]));
                                    var px = baseX + (j + 1) * dx;
                                    var py = baseY - ((val - yMin) / (yMax - yMin)) * plotH;
                                    if (j === 0) ctx.moveTo(px, py);
                                    else ctx.lineTo(px, py);
                                }
                                ctx.stroke();
                                ctx.globalAlpha = 1.0;
                            }

                            viz.screenText('Backwards martingale: sample mean converges to E[X]', 370, 20, viz.colors.white, 13);
                            viz.screenText('n (sample size)', 370, baseY + 20, viz.colors.text, 11);
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch13-ex15',
                    type: 'calculation',
                    question: 'A gambler starts with $8 and wants to reach $20, winning or losing $1 each round with probability \\(p = 0.4\\) of winning. Find the probability of ruin.',
                    hint: 'Use the formula with \\((q/p)^k\\) where \\(q = 0.6, p = 0.4, k = 8, N = 20\\).',
                    solution: 'We have \\(q/p = 0.6/0.4 = 1.5\\). The ruin probability is \\(P(\\text{ruin}) = \\frac{(1.5)^8 - (1.5)^{20}}{1 - (1.5)^{20}}\\). Computing: \\((1.5)^8 \\approx 25.63\\), \\((1.5)^{20} \\approx 3325.26\\). So \\(P(\\text{ruin}) = \\frac{25.63 - 3325.26}{1 - 3325.26} = \\frac{-3299.63}{-3324.26} \\approx 0.9926\\). The gambler is ruined with about 99.3% probability.'
                },
                {
                    id: 'ch13-ex16',
                    type: 'proof',
                    question: 'Use Wald\'s identity to show that if \\(S_n = X_1 + \\cdots + X_n\\) is a simple random walk (\\(P(X_i = 1) = P(X_i = -1) = 1/2\\)) and \\(\\tau = \\min\\{n : |S_n| = a\\}\\) for integer \\(a > 0\\), then \\(\\mathbb{E}[\\tau] = a^2\\).',
                    hint: 'Apply Wald\'s identity to \\(S_n^2 - n\\) (which is a martingale) with \\(\\mathbb{E}[S_\\tau^2] = a^2\\).',
                    solution: 'The process \\(M_n = S_n^2 - n\\) is a martingale (since \\(\\mathbb{E}[S_{n+1}^2 \\mid \\mathcal{F}_n] = \\mathbb{E}[(S_n + X_{n+1})^2 \\mid \\mathcal{F}_n] = S_n^2 + 2S_n \\cdot 0 + 1 = S_n^2 + 1\\)). The stopping time \\(\\tau\\) is a.s. finite and the stopped martingale \\(M_{n \\wedge \\tau}\\) is UI (bounded increments and finite expected stopping time). By the OST: \\(\\mathbb{E}[M_\\tau] = M_0 = 0\\), i.e., \\(\\mathbb{E}[S_\\tau^2 - \\tau] = 0\\). Since \\(|S_\\tau| = a\\), we have \\(S_\\tau^2 = a^2\\) a.s., so \\(\\mathbb{E}[\\tau] = a^2\\).'
                },
                {
                    id: 'ch13-ex17',
                    type: 'concept',
                    question: 'Explain how Levy\'s 0-1 law generalizes Kolmogorov\'s 0-1 law. In what sense is it stronger?',
                    hint: 'Kolmogorov says tail events have probability 0 or 1. What does Levy say about how the conditional probabilities approach 0 or 1?',
                    solution: 'Kolmogorov\'s 0-1 law says that for i.i.d. random variables, any event in the tail sigma-algebra \\(\\mathcal{T} = \\bigcap_n \\sigma(X_{n+1}, X_{n+2}, \\ldots)\\) has probability 0 or 1. Levy\'s 0-1 law is stronger in two ways: (1) It applies to any filtration and any event in \\(\\mathcal{F}_\\infty\\), not just tail events of i.i.d. sequences. (2) It provides a convergence result: \\(P(A \\mid \\mathcal{F}_n) \\to \\mathbf{1}_A\\) a.s., meaning we not only know the limit is 0 or 1, but we know the conditional probabilities converge to that limit. Kolmogorov\'s law is a special case: if \\(A \\in \\mathcal{T}\\), then \\(A\\) is independent of each \\(\\mathcal{F}_n\\), so \\(P(A \\mid \\mathcal{F}_n) = P(A)\\) and the limit is \\(P(A) = \\mathbf{1}_A\\) a.s., forcing \\(P(A) \\in \\{0, 1\\}\\).'
                }
            ]
        }
    ]
});
