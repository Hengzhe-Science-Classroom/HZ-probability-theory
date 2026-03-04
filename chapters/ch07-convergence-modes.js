window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch07',
    number: 7,
    title: 'Modes of Convergence',
    subtitle: 'Almost sure, in probability, in Lp, and in distribution, with their relationships',
    sections: [
        // ===== Section 1: Almost Sure Convergence =====
        {
            id: 'ch07-sec01',
            title: 'Almost Sure Convergence',
            content: `
<h2>Almost Sure Convergence</h2>

<div class="env-block motivation">
    <div class="env-title">Chapter Overview</div>
    <div class="env-body">
        <p>Convergence is the backbone of probability theory. Unlike deterministic analysis, where a sequence either converges or it does not, random sequences can converge in several genuinely different senses. This chapter develops the four principal modes of convergence (almost sure, in probability, in \\(L^p\\), and in distribution), proves the precise logical relationships among them, and illustrates through both theorems and counterexamples why no two modes are equivalent in general. Mastering these distinctions is essential for the laws of large numbers, central limit theorems, and all subsequent material.</p>
    </div>
</div>

<div class="env-block intuition">
    <div class="env-title">Intuition</div>
    <div class="env-body">
        <p>Imagine running infinitely many trials of a random experiment. <strong>Almost sure convergence</strong> says that for almost every individual trial (every outcome \\(\\omega\\) outside a negligible set), the sequence of values eventually settles down to the limit. This is the strongest "pathwise" notion of convergence: if you fix a single \\(\\omega\\) and look at the resulting number sequence, it converges in the ordinary real-analysis sense.</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition 7.1 (Almost Sure Convergence)</div>
    <div class="env-body">
        <p>Let \\(X_n\\) and \\(X\\) be random variables on a probability space \\((\\Omega, \\mathcal{F}, P)\\). We say \\(X_n\\) <strong>converges to \\(X\\) almost surely</strong> (written \\(X_n \\xrightarrow{\\text{a.s.}} X\\)) if</p>
        \\[P\\!\\left(\\omega \\in \\Omega : X_n(\\omega) \\to X(\\omega)\\right) = 1.\\]
        <p>Equivalently, \\(P\\!\\left(\\omega : \\lim_{n \\to \\infty} X_n(\\omega) = X(\\omega)\\right) = 1\\).</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Remark</div>
    <div class="env-body">
        <p>Almost sure convergence is "pointwise convergence off a null set." The exceptional set \\(N = \\{\\omega : X_n(\\omega) \\not\\to X(\\omega)\\}\\) may be nonempty, but it must satisfy \\(P(N) = 0\\). Different sequences may have different null sets, but each is negligible.</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 7.2 (Tail-Event Characterization)</div>
    <div class="env-body">
        <p>\\(X_n \\xrightarrow{\\text{a.s.}} X\\) if and only if for every \\(\\varepsilon > 0\\),</p>
        \\[P\\!\\left(\\bigcup_{k=n}^{\\infty} \\{|X_k - X| \\geq \\varepsilon\\}\\right) \\to 0 \\quad \\text{as } n \\to \\infty.\\]
        <p>Equivalently, \\(\\displaystyle P\\!\\left(\\bigcap_{n=1}^{\\infty}\\bigcup_{k=n}^{\\infty} \\{|X_k - X| \\geq \\varepsilon\\}\\right) = 0\\) for every \\(\\varepsilon > 0\\).</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>The event \\(\\{X_n \\not\\to X\\}\\) can be written as</p>
        \\[\\{X_n \\not\\to X\\} = \\bigcup_{m=1}^{\\infty} \\bigcap_{n=1}^{\\infty} \\bigcup_{k=n}^{\\infty} \\left\\{|X_k - X| \\geq \\frac{1}{m}\\right\\}.\\]
        <p>So \\(P(X_n \\not\\to X) = 0\\) if and only if for each \\(m\\), \\(P\\!\\left(\\bigcap_{n}\\bigcup_{k \\geq n} \\{|X_k - X| \\geq 1/m\\}\\right) = 0\\). Since the events \\(A_n = \\bigcup_{k \\geq n} \\{|X_k - X| \\geq \\varepsilon\\}\\) are decreasing (\\(A_n \\supseteq A_{n+1}\\)), by continuity of probability from above, \\(P(\\bigcap_n A_n) = \\lim_n P(A_n)\\). This gives the equivalence.</p>
        <div class="qed">&#8718;</div>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 7.3 (Borel-Cantelli and Almost Sure Convergence)</div>
    <div class="env-body">
        <p>If for every \\(\\varepsilon > 0\\),</p>
        \\[\\sum_{n=1}^{\\infty} P(|X_n - X| \\geq \\varepsilon) < \\infty,\\]
        <p>then \\(X_n \\xrightarrow{\\text{a.s.}} X\\).</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>By the first Borel-Cantelli lemma, the hypothesis implies \\(P(|X_n - X| \\geq \\varepsilon \\text{ i.o.}) = 0\\) for every \\(\\varepsilon > 0\\). Since \\(\\{X_n \\not\\to X\\} = \\bigcup_{m=1}^{\\infty} \\{|X_n - X| \\geq 1/m \\text{ i.o.}\\}\\), a countable union of null sets is null, giving \\(P(X_n \\not\\to X) = 0\\).</p>
        <div class="qed">&#8718;</div>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 7.4</div>
    <div class="env-body">
        <p>Let \\(U \\sim \\text{Uniform}(0,1)\\) and define \\(X_n(\\omega) = \\omega^n\\) for \\(\\omega \\in (0,1)\\). Then \\(X_n(\\omega) \\to 0\\) for every \\(\\omega \\in (0,1)\\), but \\(X_n(1) = 1\\). Since \\(P(\\{1\\}) = 0\\), we have \\(X_n \\xrightarrow{\\text{a.s.}} 0\\).</p>
    </div>
</div>

<p>The visualization below shows sample paths of a sequence of random variables. Most paths converge to the limit (blue), but a small exceptional set (red) may fail to converge. As you increase the number of terms, observe how the paths cluster around the limit almost surely.</p>

<div class="viz-placeholder" data-viz="viz-as-convergence"></div>

<div class="env-block example">
    <div class="env-title">Example 7.5 (Independent Coin Flips)</div>
    <div class="env-body">
        <p>Let \\(Y_1, Y_2, \\ldots\\) be i.i.d. with \\(P(Y_i = 1) = P(Y_i = -1) = 1/2\\). Define \\(X_n = Y_n / n\\). Then \\(X_n \\xrightarrow{\\text{a.s.}} 0\\) because</p>
        \\[\\sum_{n=1}^{\\infty} P(|X_n| \\geq \\varepsilon) = \\sum_{n=1}^{\\infty} P\\!\\left(\\frac{1}{n} \\geq \\varepsilon\\right) = \\sum_{n=1}^{\\lfloor 1/\\varepsilon \\rfloor} 1 < \\infty\\]
        <p>for every \\(\\varepsilon > 0\\), so Theorem 7.3 applies.</p>
    </div>
</div>

<div class="env-block warning">
    <div class="env-title">Warning</div>
    <div class="env-body">
        <p>The Borel-Cantelli condition is <em>sufficient</em> but not <em>necessary</em> for a.s. convergence. A sequence can converge almost surely even when \\(\\sum P(|X_n - X| \\geq \\varepsilon) = \\infty\\). The Borel-Cantelli lemma only tells us events cannot happen infinitely often if their probabilities are summable.</p>
    </div>
</div>
            `,
            visualizations: [
                {
                    id: 'viz-as-convergence',
                    title: 'Almost Sure Convergence: Sample Paths',
                    description: 'Observe how random sample paths converge to the limit for almost all omega',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, scale: 1, originX: 60, originY: 350});
                        var numPaths = 12;
                        var maxN = 50;
                        var paths = [];
                        var seed = 42;

                        function pseudoRandom() {
                            seed = (seed * 1664525 + 1013904223) & 0x7fffffff;
                            return seed / 0x7fffffff;
                        }

                        function generatePaths() {
                            seed = 42;
                            paths = [];
                            for (var p = 0; p < numPaths; p++) {
                                var path = [];
                                for (var n = 0; n <= maxN; n++) {
                                    var val = (pseudoRandom() - 0.5) * 2 / Math.sqrt(n + 1);
                                    path.push(val);
                                }
                                paths.push(path);
                            }
                        }

                        generatePaths();

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var w = viz.width;
                            var h = viz.height;
                            var padL = 60, padR = 20, padT = 30, padB = 50;
                            var plotW = w - padL - padR;
                            var plotH = h - padT - padB;

                            // axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.moveTo(padL, padT);
                            ctx.lineTo(padL, padT + plotH);
                            ctx.lineTo(padL + plotW, padT + plotH);
                            ctx.stroke();

                            // y-axis labels
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'right';
                            ctx.textBaseline = 'middle';
                            for (var yv = -1; yv <= 1; yv += 0.5) {
                                var sy = padT + plotH / 2 - yv * (plotH / 2);
                                ctx.fillText(yv.toFixed(1), padL - 6, sy);
                                ctx.strokeStyle = viz.colors.grid;
                                ctx.lineWidth = 0.5;
                                ctx.beginPath();
                                ctx.moveTo(padL, sy);
                                ctx.lineTo(padL + plotW, sy);
                                ctx.stroke();
                            }

                            // x-axis labels
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var xv = 0; xv <= maxN; xv += 10) {
                                var sx = padL + (xv / maxN) * plotW;
                                ctx.fillText(xv.toString(), sx, padT + plotH + 6);
                            }

                            // limit line at y=0
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2;
                            ctx.setLineDash([6, 4]);
                            var limY = padT + plotH / 2;
                            ctx.beginPath();
                            ctx.moveTo(padL, limY);
                            ctx.lineTo(padL + plotW, limY);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // draw paths
                            var pathColors = [viz.colors.teal, viz.colors.green, viz.colors.purple, viz.colors.orange, viz.colors.pink, viz.colors.yellow];
                            for (var p = 0; p < paths.length; p++) {
                                ctx.strokeStyle = pathColors[p % pathColors.length];
                                ctx.lineWidth = 1.2;
                                ctx.globalAlpha = 0.7;
                                ctx.beginPath();
                                for (var n = 0; n <= maxN; n++) {
                                    var px = padL + (n / maxN) * plotW;
                                    var val = Math.max(-1, Math.min(1, paths[p][n]));
                                    var py = padT + plotH / 2 - val * (plotH / 2);
                                    if (n === 0) ctx.moveTo(px, py);
                                    else ctx.lineTo(px, py);
                                }
                                ctx.stroke();
                                ctx.globalAlpha = 1;
                            }

                            // labels
                            viz.screenText('n', padL + plotW / 2, padT + plotH + 35, viz.colors.text, 13);
                            viz.screenText('Almost Sure Convergence: X_n = noise/sqrt(n) -> 0', padL + plotW / 2, 15, viz.colors.white, 14);
                            viz.screenText('Limit = 0', padL + plotW + 5, limY, viz.colors.blue, 11, 'left');
                        }

                        draw();

                        VizEngine.createButton(controls, 'New Sample Paths', function() {
                            seed = Math.floor(Math.random() * 100000);
                            generatePaths();
                            draw();
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch07-ex01',
                    type: 'proof',
                    difficulty: 2,
                    question: 'Let X_n be random variables on (Omega, F, P). Show that X_n -> X a.s. if and only if for every epsilon > 0, P(sup_{k >= n} |X_k - X| >= epsilon) -> 0 as n -> infinity.',
                    hint: 'Write the event {sup_{k >= n} |X_k - X| >= epsilon} as the union of {|X_k - X| >= epsilon} over k >= n, and use continuity of probability from above.',
                    solution: 'Note sup_{k >= n} |X_k - X| >= epsilon iff there exists k >= n with |X_k - X| >= epsilon, so {sup_{k>=n} |X_k - X| >= epsilon} = union_{k>=n} {|X_k - X| >= epsilon}. These events decrease in n. By Theorem 7.2, a.s. convergence is equivalent to P(union_{k>=n} {|X_k - X| >= epsilon}) -> 0 for all epsilon > 0, which is exactly the stated condition.'
                },
                {
                    id: 'ch07-ex02',
                    type: 'computation',
                    difficulty: 2,
                    question: 'Let X_n be independent with P(X_n = 1) = 1/n^2 and P(X_n = 0) = 1 - 1/n^2. Show that X_n -> 0 almost surely.',
                    hint: 'Apply the Borel-Cantelli lemma. Compute the sum of P(|X_n| >= epsilon) for epsilon in (0,1].',
                    solution: 'For any epsilon in (0,1], P(|X_n| >= epsilon) = P(X_n = 1) = 1/n^2. Since sum_{n=1}^infty 1/n^2 = pi^2/6 < infty, by the first Borel-Cantelli lemma, P(X_n = 1 i.o.) = 0. Hence X_n = 0 eventually a.s., so X_n -> 0 a.s.'
                },
                {
                    id: 'ch07-ex03',
                    type: 'proof',
                    difficulty: 3,
                    question: 'Let X_n be independent with P(X_n = 1) = 1/n and P(X_n = 0) = 1 - 1/n. Show that X_n does NOT converge to 0 almost surely.',
                    hint: 'Use the second Borel-Cantelli lemma (for independent events). If the events are independent and the sum of probabilities diverges, then the events occur infinitely often with probability 1.',
                    solution: 'The events A_n = {X_n = 1} are independent with P(A_n) = 1/n. Since sum 1/n = infty, the second Borel-Cantelli lemma gives P(A_n i.o.) = 1. So with probability 1, X_n = 1 for infinitely many n, meaning X_n does not converge to 0 a.s.'
                }
            ]
        },
        // ===== Section 2: Convergence in Probability =====
        {
            id: 'ch07-sec02',
            title: 'Convergence in Probability',
            content: `
<h2>Convergence in Probability</h2>

<div class="env-block intuition">
    <div class="env-title">Intuition</div>
    <div class="env-body">
        <p>While almost sure convergence requires each path to individually settle down, <strong>convergence in probability</strong> only asks that the chance of a large deviation shrinks to zero. It does not require any fixed \\(\\omega\\) to behave well; it only demands that the "bad set" \\(\\{|X_n - X| \\geq \\varepsilon\\}\\) has vanishing probability. This is a weaker, more flexible notion that suffices for many applications.</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition 7.6 (Convergence in Probability)</div>
    <div class="env-body">
        <p>We say \\(X_n\\) <strong>converges to \\(X\\) in probability</strong> (written \\(X_n \\xrightarrow{P} X\\)) if for every \\(\\varepsilon > 0\\),</p>
        \\[\\lim_{n \\to \\infty} P(|X_n - X| \\geq \\varepsilon) = 0.\\]
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 7.7 (A.S. Implies in Probability)</div>
    <div class="env-body">
        <p>If \\(X_n \\xrightarrow{\\text{a.s.}} X\\), then \\(X_n \\xrightarrow{P} X\\).</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>By Theorem 7.2, a.s. convergence means \\(P\\!\\left(\\bigcup_{k \\geq n} \\{|X_k - X| \\geq \\varepsilon\\}\\right) \\to 0\\). Since \\(\\{|X_n - X| \\geq \\varepsilon\\} \\subseteq \\bigcup_{k \\geq n} \\{|X_k - X| \\geq \\varepsilon\\}\\), monotonicity of probability gives \\(P(|X_n - X| \\geq \\varepsilon) \\to 0\\).</p>
        <div class="qed">&#8718;</div>
    </div>
</div>

<p>The visualization below illustrates convergence in probability. The "bad set" (where \\(|X_n - X| \\geq \\varepsilon\\)) shrinks in probability as \\(n\\) increases, even though no single path is guaranteed to stay near the limit.</p>

<div class="viz-placeholder" data-viz="viz-prob-convergence"></div>

<div class="env-block theorem">
    <div class="env-title">Theorem 7.8 (Subsequence Characterization)</div>
    <div class="env-body">
        <p>\\(X_n \\xrightarrow{P} X\\) if and only if every subsequence \\(\\{X_{n_k}\\}\\) has a further subsequence \\(\\{X_{n_{k_j}}\\}\\) such that \\(X_{n_{k_j}} \\xrightarrow{\\text{a.s.}} X\\).</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof sketch</div>
    <div class="env-body">
        <p><strong>(\\(\\Rightarrow\\))</strong> Given \\(X_n \\xrightarrow{P} X\\), for any subsequence \\(\\{X_{n_k}\\}\\) we still have \\(X_{n_k} \\xrightarrow{P} X\\). Choose \\(n_{k_j}\\) so that \\(P(|X_{n_{k_j}} - X| \\geq 2^{-j}) < 2^{-j}\\). Then \\(\\sum_j P(|X_{n_{k_j}} - X| \\geq 2^{-j}) < \\infty\\), so by Borel-Cantelli, \\(X_{n_{k_j}} \\to X\\) a.s.</p>
        <p><strong>(\\(\\Leftarrow\\))</strong> Suppose \\(X_n \\not\\xrightarrow{P} X\\). Then there exist \\(\\varepsilon > 0\\), \\(\\delta > 0\\), and a subsequence \\(n_k\\) such that \\(P(|X_{n_k} - X| \\geq \\varepsilon) \\geq \\delta\\) for all \\(k\\). No further subsequence of \\(\\{X_{n_k}\\}\\) can converge a.s. to \\(X\\), since a.s. convergence would imply convergence in probability along that subsequence, contradicting the bound \\(\\delta > 0\\).</p>
        <div class="qed">&#8718;</div>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 7.9 (Typewriter Sequence)</div>
    <div class="env-body">
        <p>Define random variables on \\(([0,1], \\mathcal{B}, \\lambda)\\) by enumerating intervals: let \\(X_1 = \\mathbf{1}_{[0,1]}\\), \\(X_2 = \\mathbf{1}_{[0,1/2]}\\), \\(X_3 = \\mathbf{1}_{[1/2,1]}\\), \\(X_4 = \\mathbf{1}_{[0,1/3]}\\), \\(X_5 = \\mathbf{1}_{[1/3,2/3]}\\), \\(X_6 = \\mathbf{1}_{[2/3,1]}\\), and so on, cycling through intervals of length \\(1/k\\) for \\(k = 1, 2, 3, \\ldots\\)</p>
        <p>Then \\(X_n \\xrightarrow{P} 0\\) because the measure of the support shrinks to 0. However, for every \\(\\omega \\in [0,1]\\), the sequence \\(X_n(\\omega)\\) takes the value 1 infinitely often (since every point is covered by infinitely many intervals). So \\(X_n \\not\\xrightarrow{\\text{a.s.}} 0\\).</p>
    </div>
</div>

<div class="env-block warning">
    <div class="env-title">Warning</div>
    <div class="env-body">
        <p>The typewriter sequence is the canonical counterexample showing that convergence in probability does <em>not</em> imply almost sure convergence. The bad set moves around rather than shrinking for any fixed \\(\\omega\\).</p>
    </div>
</div>

<div class="env-block proposition">
    <div class="env-title">Proposition 7.10 (Algebra of Convergence in Probability)</div>
    <div class="env-body">
        <p>If \\(X_n \\xrightarrow{P} X\\) and \\(Y_n \\xrightarrow{P} Y\\), then:</p>
        <ol>
            <li>\\(X_n + Y_n \\xrightarrow{P} X + Y\\);</li>
            <li>\\(X_n Y_n \\xrightarrow{P} XY\\) provided \\(X_n \\xrightarrow{P} X\\) and \\(Y_n \\xrightarrow{P} Y\\);</li>
            <li>If \\(g\\) is continuous, then \\(g(X_n) \\xrightarrow{P} g(X)\\).</li>
        </ol>
    </div>
</div>
            `,
            visualizations: [
                {
                    id: 'viz-prob-convergence',
                    title: 'Convergence in Probability: Shrinking Bad Set',
                    description: 'Watch as the probability of a large deviation shrinks to zero with increasing n',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, scale: 1, originX: 60, originY: 200});
                        var nVal = 5;

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var w = viz.width;
                            var h = viz.height;
                            var padL = 60, padR = 20, padT = 40, padB = 50;
                            var plotW = w - padL - padR;
                            var plotH = h - padT - padB;

                            // Title
                            viz.screenText('Convergence in Probability: P(|X_n| >= eps) -> 0', w / 2, 18, viz.colors.white, 14);

                            // Draw a density that concentrates around 0 as n increases
                            // X_n ~ Normal(0, 1/n)
                            var sigma = 1 / Math.sqrt(nVal);
                            var epsilon = 0.5;

                            // x range
                            var xMin = -3;
                            var xMax = 3;
                            var steps = 300;

                            function gaussDensity(x) {
                                return Math.exp(-x * x / (2 * sigma * sigma)) / (sigma * Math.sqrt(2 * Math.PI));
                            }

                            // find max density for scaling
                            var maxDens = gaussDensity(0);
                            var yScale = plotH * 0.85 / maxDens;

                            // axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.moveTo(padL, padT + plotH);
                            ctx.lineTo(padL + plotW, padT + plotH);
                            ctx.stroke();

                            // x-axis labels
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var xv = -3; xv <= 3; xv++) {
                                var sx = padL + ((xv - xMin) / (xMax - xMin)) * plotW;
                                ctx.fillText(xv.toString(), sx, padT + plotH + 6);
                            }

                            // shade bad set (|x| >= epsilon)
                            ctx.fillStyle = viz.colors.red + '44';
                            ctx.beginPath();
                            var epsScreenL = padL + ((-epsilon - xMin) / (xMax - xMin)) * plotW;
                            ctx.moveTo(padL, padT + plotH);
                            for (var i = 0; i <= steps; i++) {
                                var x = xMin + (xMax - xMin) * i / steps;
                                if (x >= -epsilon && x <= epsilon) continue;
                                var sx = padL + (i / steps) * plotW;
                                var fy = gaussDensity(x) * yScale;
                                ctx.lineTo(sx, padT + plotH - fy);
                            }
                            ctx.lineTo(padL + plotW, padT + plotH);
                            ctx.closePath();
                            ctx.fill();

                            // shade bad set more precisely
                            // Left tail
                            ctx.fillStyle = viz.colors.red + '55';
                            ctx.beginPath();
                            var sxStart = padL;
                            ctx.moveTo(sxStart, padT + plotH);
                            for (var i = 0; i <= steps; i++) {
                                var x = xMin + (-epsilon - xMin) * i / steps;
                                var sx = padL + ((x - xMin) / (xMax - xMin)) * plotW;
                                var fy = gaussDensity(x) * yScale;
                                ctx.lineTo(sx, padT + plotH - fy);
                            }
                            var sxEpsL = padL + ((-epsilon - xMin) / (xMax - xMin)) * plotW;
                            ctx.lineTo(sxEpsL, padT + plotH);
                            ctx.closePath();
                            ctx.fill();

                            // Right tail
                            ctx.beginPath();
                            var sxEpsR = padL + ((epsilon - xMin) / (xMax - xMin)) * plotW;
                            ctx.moveTo(sxEpsR, padT + plotH);
                            for (var i = 0; i <= steps; i++) {
                                var x = epsilon + (xMax - epsilon) * i / steps;
                                var sx = padL + ((x - xMin) / (xMax - xMin)) * plotW;
                                var fy = gaussDensity(x) * yScale;
                                ctx.lineTo(sx, padT + plotH - fy);
                            }
                            ctx.lineTo(padL + plotW, padT + plotH);
                            ctx.closePath();
                            ctx.fill();

                            // draw full density curve
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var i = 0; i <= steps; i++) {
                                var x = xMin + (xMax - xMin) * i / steps;
                                var sx = padL + (i / steps) * plotW;
                                var fy = gaussDensity(x) * yScale;
                                if (i === 0) ctx.moveTo(sx, padT + plotH - fy);
                                else ctx.lineTo(sx, padT + plotH - fy);
                            }
                            ctx.stroke();

                            // epsilon lines
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 1.5;
                            ctx.setLineDash([5, 3]);
                            var sxEL = padL + ((-epsilon - xMin) / (xMax - xMin)) * plotW;
                            var sxER = padL + ((epsilon - xMin) / (xMax - xMin)) * plotW;
                            ctx.beginPath();
                            ctx.moveTo(sxEL, padT);
                            ctx.lineTo(sxEL, padT + plotH);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(sxER, padT);
                            ctx.lineTo(sxER, padT + plotH);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // labels
                            viz.screenText('-eps', sxEL, padT + plotH + 25, viz.colors.orange, 11);
                            viz.screenText('+eps', sxER, padT + plotH + 25, viz.colors.orange, 11);

                            // compute actual probability of bad set
                            // P(|X| >= eps) = 2 * (1 - Phi(eps/sigma))
                            // approximate with erf
                            function erf(x) {
                                var a1 = 0.254829592, a2 = -0.284496736, a3 = 1.421413741, a4 = -1.453152027, a5 = 1.061405429, p = 0.3275911;
                                var sign = x < 0 ? -1 : 1;
                                x = Math.abs(x);
                                var t = 1 / (1 + p * x);
                                var y = 1 - (((((a5 * t + a4) * t) + a3) * t + a2) * t + a1) * t * Math.exp(-x * x);
                                return sign * y;
                            }

                            var pBad = 1 - erf(epsilon / (sigma * Math.sqrt(2)));
                            viz.screenText('n = ' + nVal + ',  sigma = 1/sqrt(n) = ' + sigma.toFixed(3), w / 2, padT + 15, viz.colors.teal, 13);
                            viz.screenText('P(|X_n| >= 0.5) = ' + pBad.toFixed(4), w / 2, padT + 35, viz.colors.red, 13);
                            viz.screenText('Red = "bad set"', w - 80, padT + 15, viz.colors.red, 11);
                        }

                        draw();

                        VizEngine.createSlider(controls, 'n', 1, 100, nVal, 1, function(v) {
                            nVal = v;
                            draw();
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch07-ex04',
                    type: 'proof',
                    difficulty: 2,
                    question: 'Prove that if X_n -> X in probability and X_n -> Y in probability, then X = Y almost surely.',
                    hint: 'Use the triangle inequality: P(|X - Y| >= eps) <= P(|X - X_n| >= eps/2) + P(|X_n - Y| >= eps/2).',
                    solution: 'For any eps > 0, P(|X - Y| >= eps) <= P(|X_n - X| >= eps/2) + P(|X_n - Y| >= eps/2) -> 0 + 0 = 0 as n -> infinity. So P(|X - Y| >= eps) = 0 for all eps > 0. Taking eps = 1/m and using countable subadditivity, P(X != Y) = P(union_m {|X - Y| >= 1/m}) <= sum_m P(|X - Y| >= 1/m) = 0.'
                },
                {
                    id: 'ch07-ex05',
                    type: 'proof',
                    difficulty: 3,
                    question: 'Verify that the typewriter sequence converges in probability to 0 but not almost surely. Specifically, let X_n be the indicator of the k-th subinterval of [0,1] divided into m equal parts, where n enumerates these in order for m = 1, 2, 3, ...',
                    hint: 'For convergence in probability: what is P(X_n = 1)? For failure of a.s. convergence: for any fixed omega, how often is X_n(omega) = 1?',
                    solution: 'The n-th random variable is the indicator of an interval of length 1/m for some m. As we enumerate, m increases, so P(X_n = 1) = 1/m -> 0, giving convergence in probability. For any omega in [0,1], every interval of length 1/m eventually covers omega, so X_n(omega) = 1 for infinitely many n. Thus for every omega, X_n(omega) does not converge to 0, and a.s. convergence fails.'
                },
                {
                    id: 'ch07-ex06',
                    type: 'computation',
                    difficulty: 2,
                    question: 'Let U_1, U_2, ... be i.i.d. Uniform(0,1) and define X_n = min(U_1, ..., U_n). Show X_n -> 0 in probability. Does X_n -> 0 a.s.?',
                    hint: 'Compute P(X_n >= eps) = P(all U_i >= eps) = (1 - eps)^n.',
                    solution: 'P(X_n >= eps) = P(U_1 >= eps, ..., U_n >= eps) = (1 - eps)^n -> 0 for any eps in (0,1). So X_n -> 0 in probability. For a.s. convergence: P(X_n >= eps) = (1-eps)^n, so sum P(X_n >= eps) = sum (1-eps)^n = 1/eps < infty for eps > 0 (geometric series). Wait, actually sum (1-eps)^n converges (geometric), so by Borel-Cantelli, X_n >= eps only finitely often a.s. This holds for all eps > 0, so X_n -> 0 a.s. as well.'
                },
                {
                    id: 'ch07-ex07',
                    type: 'proof',
                    difficulty: 3,
                    question: 'Prove: if X_n -> X in probability and f is uniformly continuous on R, then f(X_n) -> f(X) in probability.',
                    hint: 'Uniform continuity gives: for every eps > 0 there exists delta > 0 such that |x - y| < delta implies |f(x) - f(y)| < eps. Use this with the definition of convergence in probability.',
                    solution: 'Given eps > 0, choose delta > 0 by uniform continuity so that |s-t| < delta implies |f(s) - f(t)| < eps. Then {|f(X_n) - f(X)| >= eps} is a subset of {|X_n - X| >= delta}, because if |X_n - X| < delta then |f(X_n) - f(X)| < eps. Hence P(|f(X_n) - f(X)| >= eps) <= P(|X_n - X| >= delta) -> 0.'
                }
            ]
        },
        // ===== Section 3: L^p Convergence =====
        {
            id: 'ch07-sec03',
            title: 'L^p Convergence',
            content: `
<h2>\\(L^p\\) Convergence</h2>

<div class="env-block intuition">
    <div class="env-title">Intuition</div>
    <div class="env-body">
        <p>\\(L^p\\) convergence controls not just whether deviations are unlikely, but how large they are on average. A sequence converging in \\(L^p\\) means the \\(p\\)-th moment of the deviation \\(|X_n - X|\\) goes to zero. Large values of \\(p\\) penalize big deviations more severely, so \\(L^p\\) convergence for large \\(p\\) is a very strong requirement.</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition 7.11 (\\(L^p\\) Convergence)</div>
    <div class="env-body">
        <p>For \\(p \\geq 1\\), we say \\(X_n\\) <strong>converges to \\(X\\) in \\(L^p\\)</strong> (written \\(X_n \\xrightarrow{L^p} X\\)) if</p>
        \\[E[|X_n - X|^p] \\to 0 \\quad \\text{as } n \\to \\infty.\\]
        <p>When \\(p = 2\\), this is called <strong>mean-square convergence</strong> (or convergence in quadratic mean).</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 7.12 (\\(L^p\\) Implies Convergence in Probability)</div>
    <div class="env-body">
        <p>If \\(X_n \\xrightarrow{L^p} X\\) for some \\(p \\geq 1\\), then \\(X_n \\xrightarrow{P} X\\).</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>By Markov's inequality,</p>
        \\[P(|X_n - X| \\geq \\varepsilon) = P(|X_n - X|^p \\geq \\varepsilon^p) \\leq \\frac{E[|X_n - X|^p]}{\\varepsilon^p} \\to 0.\\]
        <div class="qed">&#8718;</div>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 7.13 (\\(L^p\\) Hierarchy)</div>
    <div class="env-body">
        <p>If \\(1 \\leq p \\leq q < \\infty\\) and \\(X_n \\xrightarrow{L^q} X\\), then \\(X_n \\xrightarrow{L^p} X\\).</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>By Jensen's inequality (applied to the convex function \\(t \\mapsto t^{q/p}\\) with \\(q/p \\geq 1\\)),</p>
        \\[\\left(E[|X_n - X|^p]\\right)^{q/p} \\leq E[|X_n - X|^q].\\]
        <p>So \\(E[|X_n - X|^p] \\leq \\left(E[|X_n - X|^q]\\right)^{p/q} \\to 0\\).</p>
        <div class="qed">&#8718;</div>
    </div>
</div>

<p>The following visualization demonstrates \\(L^p\\) convergence by showing how the \\(p\\)-th moment \\(E[|X_n - X|^p]\\) depends on both \\(n\\) and \\(p\\).</p>

<div class="viz-placeholder" data-viz="viz-lp-convergence"></div>

<div class="env-block definition">
    <div class="env-title">Definition 7.14 (\\(L^p\\) Space)</div>
    <div class="env-body">
        <p>The space \\(L^p(\\Omega, \\mathcal{F}, P)\\) consists of all random variables \\(X\\) with \\(E[|X|^p] < \\infty\\), equipped with the norm \\(\\|X\\|_p = (E[|X|^p])^{1/p}\\). Identifying random variables that agree a.s., \\(L^p\\) is a complete normed space (Banach space). For \\(p = 2\\), it is a Hilbert space with inner product \\(\\langle X, Y \\rangle = E[XY]\\).</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 7.15 (Riesz-Fischer: Completeness of \\(L^p\\))</div>
    <div class="env-body">
        <p>For \\(1 \\leq p < \\infty\\), the space \\(L^p(\\Omega, \\mathcal{F}, P)\\) is complete: every Cauchy sequence in \\(L^p\\) converges in \\(L^p\\) to some limit in \\(L^p\\).</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 7.16</div>
    <div class="env-body">
        <p>Let \\(X_n\\) take the value \\(n\\) with probability \\(1/n^2\\) and 0 otherwise. Then:</p>
        <ul>
            <li>\\(E[|X_n|^1] = n \\cdot 1/n^2 = 1/n \\to 0\\), so \\(X_n \\xrightarrow{L^1} 0\\).</li>
            <li>\\(E[|X_n|^2] = n^2 \\cdot 1/n^2 = 1 \\not\\to 0\\), so \\(X_n \\not\\xrightarrow{L^2} 0\\).</li>
        </ul>
        <p>This shows that \\(L^1\\) convergence does not imply \\(L^2\\) convergence.</p>
    </div>
</div>

<div class="env-block warning">
    <div class="env-title">Warning</div>
    <div class="env-body">
        <p>\\(L^p\\) convergence and almost sure convergence are <em>not</em> comparable in general. Neither implies the other without additional conditions. The dominated convergence theorem provides one bridge: if \\(X_n \\to X\\) a.s. and \\(|X_n| \\leq Y\\) with \\(E[Y^p] < \\infty\\), then \\(X_n \\to X\\) in \\(L^p\\).</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 7.17 (Dominated Convergence for \\(L^p\\))</div>
    <div class="env-body">
        <p>If \\(X_n \\to X\\) a.s. (or in probability) and there exists \\(Y \\in L^p\\) with \\(|X_n| \\leq Y\\) a.s. for all \\(n\\), then \\(X_n \\to X\\) in \\(L^p\\).</p>
    </div>
</div>
            `,
            visualizations: [
                {
                    id: 'viz-lp-convergence',
                    title: 'L^p Convergence with Varying p',
                    description: 'See how E[|X_n - X|^p] behaves as n grows, for different values of p',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, scale: 1, originX: 70, originY: 350});
                        var pVal = 1;

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var w = viz.width;
                            var h = viz.height;
                            var padL = 70, padR = 30, padT = 40, padB = 50;
                            var plotW = w - padL - padR;
                            var plotH = h - padT - padB;

                            viz.screenText('L^p Convergence: E[|X_n|^p] for X_n = n^(1/2) with prob 1/n, else 0', w / 2, 18, viz.colors.white, 13);

                            // axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.moveTo(padL, padT);
                            ctx.lineTo(padL, padT + plotH);
                            ctx.lineTo(padL + plotW, padT + plotH);
                            ctx.stroke();

                            var maxN = 30;
                            var yMax = 2;

                            // x-axis labels
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var xv = 0; xv <= maxN; xv += 5) {
                                var sx = padL + (xv / maxN) * plotW;
                                ctx.fillText(xv.toString(), sx, padT + plotH + 6);
                            }

                            // y-axis labels
                            ctx.textAlign = 'right';
                            ctx.textBaseline = 'middle';
                            for (var yv = 0; yv <= yMax; yv += 0.5) {
                                var sy = padT + plotH - (yv / yMax) * plotH;
                                ctx.fillText(yv.toFixed(1), padL - 6, sy);
                                ctx.strokeStyle = viz.colors.grid;
                                ctx.lineWidth = 0.5;
                                ctx.beginPath();
                                ctx.moveTo(padL, sy);
                                ctx.lineTo(padL + plotW, sy);
                                ctx.stroke();
                            }

                            // For X_n = n^{alpha} with prob 1/n, else 0:
                            // E[|X_n|^p] = n^{alpha*p} / n = n^{alpha*p - 1}
                            // With alpha = 0.5: E[|X_n|^p] = n^{p/2 - 1}
                            // p=1: n^{-1/2} -> 0 (L^1 convergence)
                            // p=2: n^0 = 1 (no L^2 convergence)
                            // p=3: n^{1/2} -> infty

                            var alpha = 0.5;

                            // Plot E[|X_n|^p] = n^{alpha*p - 1} for n >= 1
                            var colors = [viz.colors.blue, viz.colors.teal, viz.colors.orange, viz.colors.red, viz.colors.purple];
                            var pValues = [1, pVal];
                            if (pVal !== 1) {
                                pValues = [1, pVal];
                            } else {
                                pValues = [1];
                            }

                            // Always draw p=1 as reference
                            function drawCurve(pv, col) {
                                ctx.strokeStyle = col;
                                ctx.lineWidth = 2.5;
                                ctx.beginPath();
                                var started = false;
                                for (var n = 1; n <= maxN; n++) {
                                    var val = Math.pow(n, alpha * pv - 1);
                                    if (val > yMax * 1.5) { started = false; continue; }
                                    var sx = padL + (n / maxN) * plotW;
                                    var sy = padT + plotH - (Math.min(val, yMax) / yMax) * plotH;
                                    if (!started) { ctx.moveTo(sx, sy); started = true; }
                                    else ctx.lineTo(sx, sy);
                                }
                                ctx.stroke();

                                // dots
                                for (var n = 1; n <= maxN; n++) {
                                    var val = Math.pow(n, alpha * pv - 1);
                                    if (val > yMax * 1.2) continue;
                                    var sx = padL + (n / maxN) * plotW;
                                    var sy = padT + plotH - (Math.min(val, yMax) / yMax) * plotH;
                                    ctx.fillStyle = col;
                                    ctx.beginPath();
                                    ctx.arc(sx, sy, 3, 0, Math.PI * 2);
                                    ctx.fill();
                                }
                            }

                            drawCurve(1, viz.colors.blue);
                            if (pVal !== 1) {
                                drawCurve(pVal, viz.colors.orange);
                            }

                            // legend
                            var exponent1 = (alpha * 1 - 1).toFixed(1);
                            viz.screenText('p=1: E=n^(' + exponent1 + ') -> 0', padL + plotW - 100, padT + 20, viz.colors.blue, 12);
                            if (pVal !== 1) {
                                var exponentP = (alpha * pVal - 1).toFixed(2);
                                var converges = (alpha * pVal - 1) < 0 ? '-> 0' : (alpha * pVal - 1 === 0 ? '= 1' : '-> inf');
                                viz.screenText('p=' + pVal.toFixed(1) + ': E=n^(' + exponentP + ') ' + converges, padL + plotW - 100, padT + 40, viz.colors.orange, 12);
                            }

                            viz.screenText('n', padL + plotW / 2, padT + plotH + 35, viz.colors.text, 13);
                            viz.screenText('E[|X_n|^p]', padL - 40, padT + plotH / 2, viz.colors.text, 12, 'center', 'middle');
                        }

                        draw();

                        VizEngine.createSlider(controls, 'p', 0.5, 4, pVal, 0.1, function(v) {
                            pVal = v;
                            draw();
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch07-ex08',
                    type: 'computation',
                    difficulty: 2,
                    question: 'Let X_n take value n with probability 1/n^3 and 0 otherwise. For which values of p >= 1 does X_n -> 0 in L^p?',
                    hint: 'Compute E[|X_n|^p] = n^p / n^3 = n^{p-3}. Determine when this tends to 0.',
                    solution: 'E[|X_n|^p] = n^p * (1/n^3) = n^{p-3}. This tends to 0 if and only if p - 3 < 0, i.e., p < 3. So X_n -> 0 in L^p for all p in [1, 3), and X_n does not converge to 0 in L^p for p >= 3.'
                },
                {
                    id: 'ch07-ex09',
                    type: 'proof',
                    difficulty: 3,
                    question: 'Give an example of a sequence X_n -> 0 a.s. but X_n does not converge to 0 in L^1.',
                    hint: 'Make X_n take a very large value with very small probability, so that the expectation stays bounded away from 0 even though X_n -> 0 a.s.',
                    solution: 'Let X_n = n * 1_{(0,1/n)} on ([0,1], Lebesgue). Then for any omega in (0,1], X_n(omega) = 0 for all n > 1/omega, so X_n -> 0 a.s. But E[|X_n|] = n * (1/n) = 1 for all n, so X_n does not converge to 0 in L^1. The "spike" at the origin has vanishing support but growing height, maintaining unit area.'
                },
                {
                    id: 'ch07-ex10',
                    type: 'proof',
                    difficulty: 3,
                    question: 'Prove the dominated convergence theorem for L^p: if X_n -> X a.s., |X_n| <= Y a.s. for all n, and Y is in L^p, then X_n -> X in L^p.',
                    hint: 'Note |X_n - X|^p <= (2Y)^p = 2^p Y^p. Apply the standard dominated convergence theorem to the sequence |X_n - X|^p.',
                    solution: 'Since X_n -> X a.s., we have |X_n - X|^p -> 0 a.s. Also |X_n - X|^p <= (|X_n| + |X|)^p <= (2Y)^p = 2^p Y^p, and E[2^p Y^p] = 2^p E[Y^p] < infty. By the dominated convergence theorem, E[|X_n - X|^p] -> 0, which is L^p convergence.'
                }
            ]
        },
        // ===== Section 4: Convergence in Distribution =====
        {
            id: 'ch07-sec04',
            title: 'Convergence in Distribution',
            content: `
<h2>Convergence in Distribution</h2>

<div class="env-block intuition">
    <div class="env-title">Intuition</div>
    <div class="env-body">
        <p>Convergence in distribution is the weakest of the four modes. It only asks that the <em>distribution</em> of \\(X_n\\) approaches the distribution of \\(X\\); it says nothing about whether the random variables are defined on the same probability space or whether individual outcomes converge. This is precisely the mode of convergence in the Central Limit Theorem: we say \\(\\bar{X}_n\\) is "approximately normal," meaning the distribution approaches a normal distribution.</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition 7.18 (Convergence in Distribution)</div>
    <div class="env-body">
        <p>We say \\(X_n\\) <strong>converges to \\(X\\) in distribution</strong> (written \\(X_n \\xrightarrow{d} X\\)) if</p>
        \\[F_{X_n}(x) \\to F_X(x) \\quad \\text{at every continuity point } x \\text{ of } F_X,\\]
        <p>where \\(F_{X_n}\\) and \\(F_X\\) are the cumulative distribution functions of \\(X_n\\) and \\(X\\), respectively.</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Remark</div>
    <div class="env-body">
        <p>We require convergence only at continuity points of the limit CDF. At jump points, the CDFs need not converge. For example, if \\(X_n = 1/n\\) (deterministic) and \\(X = 0\\), then \\(F_{X_n}(0) = 0\\) for all \\(n\\), but \\(F_X(0) = 1\\). The point \\(x = 0\\) is a discontinuity of \\(F_X\\), so this does not contradict \\(X_n \\xrightarrow{d} X\\).</p>
    </div>
</div>

<p>The visualization below shows CDF convergence. As \\(n\\) increases, the CDF of \\(X_n\\) approaches the limit CDF at all continuity points.</p>

<div class="viz-placeholder" data-viz="viz-cdf-convergence"></div>

<div class="env-block theorem">
    <div class="env-title">Theorem 7.19 (Portmanteau Theorem)</div>
    <div class="env-body">
        <p>The following are equivalent:</p>
        <ol>
            <li>\\(X_n \\xrightarrow{d} X\\) (CDF convergence at continuity points).</li>
            <li>\\(E[f(X_n)] \\to E[f(X)]\\) for every bounded continuous function \\(f\\).</li>
            <li>\\(\\limsup_{n} P(X_n \\in F) \\leq P(X \\in F)\\) for every closed set \\(F\\).</li>
            <li>\\(\\liminf_{n} P(X_n \\in G) \\geq P(X \\in G)\\) for every open set \\(G\\).</li>
            <li>\\(P(X_n \\in A) \\to P(X \\in A)\\) for every Borel set \\(A\\) with \\(P(X \\in \\partial A) = 0\\).</li>
        </ol>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Remark</div>
    <div class="env-body">
        <p>The Portmanteau theorem is one of the most useful results in probability. Characterization (2), convergence of expectations against bounded continuous test functions, is often taken as the definition in more abstract settings (weak convergence of measures). The equivalence between (3) and (4) is simply complementation.</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 7.20 (Convergence in Probability Implies in Distribution)</div>
    <div class="env-body">
        <p>If \\(X_n \\xrightarrow{P} X\\), then \\(X_n \\xrightarrow{d} X\\).</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>Let \\(f\\) be bounded and continuous. By the subsequence characterization (Theorem 7.8), every subsequence of \\(\\{X_{n_k}\\}\\) has a further subsequence converging a.s. to \\(X\\). By bounded convergence (since \\(f\\) is bounded), \\(E[f(X_{n_{k_j}})] \\to E[f(X)]\\). Since every subsequence has a further subsequence with the same limit, the full sequence converges: \\(E[f(X_n)] \\to E[f(X)]\\). By Portmanteau, \\(X_n \\xrightarrow{d} X\\).</p>
        <div class="qed">&#8718;</div>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 7.21</div>
    <div class="env-body">
        <p>Let \\(X_n \\sim N(0, 1/n)\\). Then \\(X_n \\xrightarrow{d} 0\\) (convergence to the degenerate distribution at 0). The CDF \\(F_{X_n}(x) = \\Phi(x\\sqrt{n})\\) converges to \\(\\mathbf{1}_{\\{x \\geq 0\\}}\\) at every \\(x \\neq 0\\), which are the continuity points of \\(F_0\\).</p>
    </div>
</div>

<div class="env-block warning">
    <div class="env-title">Warning</div>
    <div class="env-body">
        <p>Convergence in distribution does <em>not</em> imply convergence in probability in general. For example, if \\(X_n\\) are i.i.d. \\(N(0,1)\\), then \\(X_n \\xrightarrow{d} X_1\\) (the distributions are all the same), but \\(X_n\\) certainly does not converge in probability to \\(X_1\\). However, when the limit is a <em>constant</em>, convergence in distribution does imply convergence in probability.</p>
    </div>
</div>

<div class="env-block proposition">
    <div class="env-title">Proposition 7.22</div>
    <div class="env-body">
        <p>If \\(X_n \\xrightarrow{d} c\\) for a constant \\(c \\in \\mathbb{R}\\), then \\(X_n \\xrightarrow{P} c\\).</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>For \\(\\varepsilon > 0\\), \\(P(|X_n - c| \\geq \\varepsilon) = P(X_n \\leq c - \\varepsilon) + P(X_n > c + \\varepsilon) = F_{X_n}(c - \\varepsilon) + 1 - F_{X_n}(c + \\varepsilon)\\). Since \\(c - \\varepsilon\\) and \\(c + \\varepsilon\\) are continuity points of \\(F_c(x) = \\mathbf{1}_{\\{x \\geq c\\}}\\), we get \\(F_{X_n}(c - \\varepsilon) \\to 0\\) and \\(F_{X_n}(c + \\varepsilon) \\to 1\\), so \\(P(|X_n - c| \\geq \\varepsilon) \\to 0\\).</p>
        <div class="qed">&#8718;</div>
    </div>
</div>
            `,
            visualizations: [
                {
                    id: 'viz-cdf-convergence',
                    title: 'CDF Convergence in Distribution',
                    description: 'Watch the CDF of X_n ~ N(0, 1/n) approach the step function at 0',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, scale: 1, originX: 70, originY: 200});
                        var nVal = 2;

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var w = viz.width;
                            var h = viz.height;
                            var padL = 70, padR = 30, padT = 40, padB = 50;
                            var plotW = w - padL - padR;
                            var plotH = h - padT - padB;

                            viz.screenText('Convergence in Distribution: F_n(x) = Phi(x * sqrt(n))', w / 2, 18, viz.colors.white, 14);

                            // axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.moveTo(padL, padT);
                            ctx.lineTo(padL, padT + plotH);
                            ctx.lineTo(padL + plotW, padT + plotH);
                            ctx.stroke();

                            var xMin = -3;
                            var xMax = 3;
                            var yMin = 0;
                            var yMax = 1;

                            // grid and labels
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var xv = -3; xv <= 3; xv++) {
                                var sx = padL + ((xv - xMin) / (xMax - xMin)) * plotW;
                                ctx.fillText(xv.toString(), sx, padT + plotH + 6);
                            }
                            ctx.textAlign = 'right';
                            ctx.textBaseline = 'middle';
                            for (var yv = 0; yv <= 1; yv += 0.25) {
                                var sy = padT + plotH - (yv / yMax) * plotH;
                                ctx.fillText(yv.toFixed(2), padL - 6, sy);
                                ctx.strokeStyle = viz.colors.grid;
                                ctx.lineWidth = 0.5;
                                ctx.beginPath();
                                ctx.moveTo(padL, sy);
                                ctx.lineTo(padL + plotW, sy);
                                ctx.stroke();
                            }

                            // standard normal CDF approximation
                            function erf(x) {
                                var a1 = 0.254829592, a2 = -0.284496736, a3 = 1.421413741, a4 = -1.453152027, a5 = 1.061405429, p = 0.3275911;
                                var sign = x < 0 ? -1 : 1;
                                x = Math.abs(x);
                                var t = 1 / (1 + p * x);
                                var y = 1 - (((((a5 * t + a4) * t) + a3) * t + a2) * t + a1) * t * Math.exp(-x * x);
                                return sign * y;
                            }
                            function Phi(z) { return 0.5 * (1 + erf(z / Math.sqrt(2))); }

                            // Draw limit CDF (step function at 0)
                            ctx.strokeStyle = viz.colors.teal;
                            ctx.lineWidth = 2;
                            ctx.setLineDash([6, 4]);
                            var sx0 = padL + ((0 - xMin) / (xMax - xMin)) * plotW;
                            var sy0 = padT + plotH;
                            var sy1 = padT;
                            // Left part: F(x) = 0 for x < 0
                            ctx.beginPath();
                            ctx.moveTo(padL, sy0);
                            ctx.lineTo(sx0, sy0);
                            ctx.stroke();
                            // Right part: F(x) = 1 for x >= 0
                            ctx.beginPath();
                            ctx.moveTo(sx0, sy1);
                            ctx.lineTo(padL + plotW, sy1);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Draw F_n(x) = Phi(x * sqrt(n))
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            var steps = 400;
                            for (var i = 0; i <= steps; i++) {
                                var x = xMin + (xMax - xMin) * i / steps;
                                var cdfVal = Phi(x * Math.sqrt(nVal));
                                var sx = padL + (i / steps) * plotW;
                                var sy = padT + plotH - (cdfVal / yMax) * plotH;
                                if (i === 0) ctx.moveTo(sx, sy);
                                else ctx.lineTo(sx, sy);
                            }
                            ctx.stroke();

                            // legend
                            viz.screenText('F_n (blue)', padL + plotW - 80, padT + plotH - 40, viz.colors.blue, 12);
                            viz.screenText('Limit CDF (teal)', padL + plotW - 80, padT + plotH - 20, viz.colors.teal, 12);
                            viz.screenText('n = ' + nVal, padL + 50, padT + 15, viz.colors.white, 13);
                            viz.screenText('x', padL + plotW / 2, padT + plotH + 35, viz.colors.text, 13);
                        }

                        draw();

                        VizEngine.createSlider(controls, 'n', 1, 100, nVal, 1, function(v) {
                            nVal = v;
                            draw();
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch07-ex11',
                    type: 'proof',
                    difficulty: 2,
                    question: 'Let X_n ~ Uniform(0, 1/n). Show that X_n converges in distribution to 0.',
                    hint: 'Write out F_{X_n}(x) and check convergence at all continuity points of F_0.',
                    solution: 'F_{X_n}(x) = 0 for x < 0, F_{X_n}(x) = nx for 0 <= x <= 1/n, F_{X_n}(x) = 1 for x > 1/n. The limit CDF is F_0(x) = 0 for x < 0, F_0(x) = 1 for x >= 0. Continuity points of F_0 are all x != 0. For x < 0: F_{X_n}(x) = 0 = F_0(x). For x > 0: for large enough n, 1/n < x, so F_{X_n}(x) = 1 = F_0(x). So X_n -> 0 in distribution.'
                },
                {
                    id: 'ch07-ex12',
                    type: 'proof',
                    difficulty: 3,
                    question: 'Let Z ~ N(0,1) and X_n = (-1)^n Z. Show that X_n converges in distribution to Z, but X_n does NOT converge to Z in probability.',
                    hint: 'For convergence in distribution, use the symmetry of the normal distribution. For non-convergence in probability, compute P(|X_n - Z| >= eps).',
                    solution: 'Since Z ~ N(0,1), we have -Z ~ N(0,1) as well. So X_n has distribution N(0,1) for every n, meaning F_{X_n} = F_Z for all n. Hence X_n -> Z in distribution trivially. For probability convergence: when n is odd, X_n = -Z, so |X_n - Z| = 2|Z|. Then P(|X_n - Z| >= 1) = P(2|Z| >= 1) = P(|Z| >= 1/2) > 0 for all odd n. So P(|X_n - Z| >= 1) does not converge to 0.'
                },
                {
                    id: 'ch07-ex13',
                    type: 'computation',
                    difficulty: 2,
                    question: 'Let X_n = n * 1_{(0, 1/n^2)} on ([0,1], Lebesgue). Determine which modes of convergence X_n -> 0 holds in: a.s., in probability, in L^1, in distribution.',
                    hint: 'Compute P(X_n != 0), E[|X_n|], and check each mode.',
                    solution: 'P(X_n != 0) = P(omega in (0, 1/n^2)) = 1/n^2 -> 0, so X_n -> 0 in probability. Since convergence in prob implies convergence in distribution, X_n -> 0 in distribution as well. For a.s.: sum P(X_n != 0) = sum 1/n^2 < infty, so Borel-Cantelli gives X_n != 0 finitely often a.s., hence X_n -> 0 a.s. For L^1: E[|X_n|] = n * (1/n^2) = 1/n -> 0, so X_n -> 0 in L^1. All four modes hold.'
                },
                {
                    id: 'ch07-ex14',
                    type: 'proof',
                    difficulty: 3,
                    question: 'Prove Proposition 7.22: if X_n -> c in distribution (where c is a constant), then X_n -> c in probability.',
                    hint: 'Express P(|X_n - c| >= eps) in terms of F_{X_n}, and use the fact that c - eps and c + eps are continuity points of the CDF of the constant c.',
                    solution: 'The CDF of the constant c is F_c(x) = 0 for x < c and F_c(x) = 1 for x >= c. Its only discontinuity is at x = c. For eps > 0, both c - eps and c + eps are continuity points. Now P(|X_n - c| >= eps) = P(X_n <= c - eps) + P(X_n > c + eps) = F_{X_n}(c - eps) + 1 - F_{X_n}(c + eps). By convergence in distribution, F_{X_n}(c-eps) -> F_c(c-eps) = 0 and F_{X_n}(c+eps) -> F_c(c+eps) = 1. So P(|X_n - c| >= eps) -> 0 + 1 - 1 = 0.'
                }
            ]
        },
        // ===== Section 5: Relationships Between Modes =====
        {
            id: 'ch07-sec05',
            title: 'Relationships Between Modes',
            content: `
<h2>Relationships Between Modes</h2>

<div class="env-block intuition">
    <div class="env-title">Intuition</div>
    <div class="env-body">
        <p>The four modes of convergence form a rich hierarchy of implications. Understanding exactly which implications hold (and which fail, via counterexamples) is one of the central themes of probability theory. The diagram below summarizes the relationships; every arrow represents a valid implication, and the absence of an arrow means the implication is false in general.</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 7.23 (Implication Diagram)</div>
    <div class="env-body">
        <p>The implications between modes of convergence are:</p>
        \\[L^q \\Longrightarrow L^p \\quad (q \\geq p \\geq 1)\\]
        \\[\\text{a.s.} \\Longrightarrow P \\Longrightarrow d\\]
        \\[L^p \\Longrightarrow P \\Longrightarrow d\\]
        <p>In addition:</p>
        <ul>
            <li>A.s. convergence and \\(L^p\\) convergence are not comparable in general.</li>
            <li>Convergence in distribution to a constant implies convergence in probability.</li>
            <li>Convergence in probability plus a domination condition implies \\(L^p\\) convergence.</li>
        </ul>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-implication-diagram"></div>

<div class="env-block theorem">
    <div class="env-title">Theorem 7.24 (Slutsky's Theorem)</div>
    <div class="env-body">
        <p>If \\(X_n \\xrightarrow{d} X\\) and \\(Y_n \\xrightarrow{P} c\\) (a constant), then:</p>
        <ol>
            <li>\\(X_n + Y_n \\xrightarrow{d} X + c\\);</li>
            <li>\\(X_n Y_n \\xrightarrow{d} cX\\);</li>
            <li>\\(X_n / Y_n \\xrightarrow{d} X / c\\) provided \\(c \\neq 0\\).</li>
        </ol>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof sketch (for part 1)</div>
    <div class="env-body">
        <p>Let \\(f\\) be bounded and Lipschitz with constant \\(L\\). Then</p>
        \\[|E[f(X_n + Y_n)] - E[f(X_n + c)]| \\leq E[|f(X_n + Y_n) - f(X_n + c)|] \\leq L \\cdot E[|Y_n - c|].\\]
        <p>Since \\(Y_n \\xrightarrow{P} c\\), one can show \\(E[|Y_n - c| \\wedge 1] \\to 0\\). By refining the argument (using bounded continuous \\(f\\) and cutting off large values of \\(|Y_n - c|\\)), we get \\(E[f(X_n + Y_n)] \\to E[f(X + c)]\\). By Portmanteau, \\(X_n + Y_n \\xrightarrow{d} X + c\\).</p>
        <div class="qed">&#8718;</div>
    </div>
</div>

<div class="env-block warning">
    <div class="env-title">Warning</div>
    <div class="env-body">
        <p>Slutsky's theorem requires \\(Y_n\\) to converge to a <em>constant</em>, not to a general random variable. If \\(X_n \\xrightarrow{d} X\\) and \\(Y_n \\xrightarrow{d} Y\\), we generally cannot conclude that \\(X_n + Y_n \\xrightarrow{d} X + Y\\), because convergence in distribution does not control the joint behavior of \\(X_n\\) and \\(Y_n\\).</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-slutsky-demo"></div>

<div class="env-block theorem">
    <div class="env-title">Theorem 7.25 (Continuous Mapping Theorem)</div>
    <div class="env-body">
        <p>Let \\(g: \\mathbb{R} \\to \\mathbb{R}\\) be a measurable function and let \\(D_g\\) denote the set of discontinuities of \\(g\\).</p>
        <ol>
            <li>If \\(X_n \\xrightarrow{d} X\\) and \\(P(X \\in D_g) = 0\\), then \\(g(X_n) \\xrightarrow{d} g(X)\\).</li>
            <li>If \\(X_n \\xrightarrow{P} X\\), then \\(g(X_n) \\xrightarrow{P} g(X)\\) provided \\(g\\) is continuous a.s. (with respect to the distribution of \\(X\\)).</li>
            <li>If \\(X_n \\xrightarrow{\\text{a.s.}} X\\), then \\(g(X_n) \\xrightarrow{\\text{a.s.}} g(X)\\) provided \\(g\\) is continuous at \\(X(\\omega)\\) for a.e. \\(\\omega\\).</li>
        </ol>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 7.26 (Summary of Counterexamples)</div>
    <div class="env-body">
        <p>The following counterexamples demonstrate that non-indicated implications fail:</p>
        <table style="width:100%;border-collapse:collapse;margin:10px 0;">
            <tr style="border-bottom:1px solid #30363d;">
                <th style="text-align:left;padding:6px;">Non-implication</th>
                <th style="text-align:left;padding:6px;">Counterexample</th>
            </tr>
            <tr style="border-bottom:1px solid #1a1a40;">
                <td style="padding:6px;">Prob does not imply a.s.</td>
                <td style="padding:6px;">Typewriter sequence (Example 7.9)</td>
            </tr>
            <tr style="border-bottom:1px solid #1a1a40;">
                <td style="padding:6px;">A.s. does not imply \\(L^p\\)</td>
                <td style="padding:6px;">\\(X_n = n \\cdot \\mathbf{1}_{(0,1/n)}\\) (Exercise 7.9)</td>
            </tr>
            <tr style="border-bottom:1px solid #1a1a40;">
                <td style="padding:6px;">\\(L^p\\) does not imply a.s.</td>
                <td style="padding:6px;">Typewriter sequence with bounded support</td>
            </tr>
            <tr style="border-bottom:1px solid #1a1a40;">
                <td style="padding:6px;">Dist does not imply prob</td>
                <td style="padding:6px;">\\(X_n\\) i.i.d. \\(N(0,1)\\) (Example 7.12)</td>
            </tr>
            <tr>
                <td style="padding:6px;">\\(L^p\\) does not imply \\(L^q\\) for \\(q > p\\)</td>
                <td style="padding:6px;">\\(X_n = n\\) w.p. \\(1/n^2\\), else 0 (Example 7.16)</td>
            </tr>
        </table>
    </div>
</div>

<div class="env-block corollary">
    <div class="env-title">Corollary 7.27 (Practical Summary)</div>
    <div class="env-body">
        <p>In applied work, the most commonly used results are:</p>
        <ul>
            <li><strong>WLLN</strong>: \\(\\bar{X}_n \\xrightarrow{P} \\mu\\) (convergence in probability);</li>
            <li><strong>SLLN</strong>: \\(\\bar{X}_n \\xrightarrow{\\text{a.s.}} \\mu\\) (almost sure convergence);</li>
            <li><strong>CLT</strong>: \\(\\sqrt{n}(\\bar{X}_n - \\mu)/\\sigma \\xrightarrow{d} N(0,1)\\) (convergence in distribution);</li>
            <li><strong>Delta method</strong>: combine CLT with the continuous mapping theorem;</li>
            <li><strong>Slutsky</strong>: combine distributional convergence with probability convergence to a constant.</li>
        </ul>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 7.28 (Scheff&eacute;'s Lemma)</div>
    <div class="env-body">
        <p>If \\(X_n\\) has density \\(f_n\\), \\(X\\) has density \\(f\\), and \\(f_n(x) \\to f(x)\\) a.e., then \\(X_n \\xrightarrow{d} X\\). Moreover, \\(\\int |f_n - f| \\, dx \\to 0\\), which is stronger: it gives convergence in total variation distance, and in particular \\(L^1\\) convergence of the densities.</p>
    </div>
</div>
            `,
            visualizations: [
                {
                    id: 'viz-implication-diagram',
                    title: 'Interactive Implication Diagram',
                    description: 'The hierarchy of convergence modes with clickable nodes',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 380, scale: 1, originX: 0, originY: 0});

                        var selectedNode = -1;

                        var nodes = [
                            {x: 150, y: 60, label: 'a.s.', full: 'Almost Sure', color: '#58a6ff'},
                            {x: 500, y: 60, label: 'L^q (q>p)', full: 'L^q convergence', color: '#bc8cff'},
                            {x: 500, y: 160, label: 'L^p', full: 'L^p convergence', color: '#f0883e'},
                            {x: 350, y: 200, label: 'Prob', full: 'In Probability', color: '#3fb950'},
                            {x: 350, y: 320, label: 'Dist', full: 'In Distribution', color: '#f85149'}
                        ];

                        // arrows: [from, to]
                        var arrows = [
                            [0, 3],  // a.s. => prob
                            [1, 2],  // L^q => L^p
                            [2, 3],  // L^p => prob
                            [3, 4]   // prob => dist
                        ];

                        var descriptions = [
                            'Almost sure convergence: X_n(omega) -> X(omega) for a.e. omega. The strongest pathwise notion.',
                            'L^q convergence (q > p): E[|X_n - X|^q] -> 0. Implies L^p by Jensen.',
                            'L^p convergence: E[|X_n - X|^p] -> 0. Controls average deviation.',
                            'Convergence in probability: P(|X_n - X| >= eps) -> 0. The bad set vanishes.',
                            'Convergence in distribution: F_{X_n}(x) -> F_X(x). The weakest mode; only CDFs converge.'
                        ];

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            viz.screenText('Implication Diagram of Convergence Modes', 350, 18, viz.colors.white, 15);
                            viz.screenText('Click a node for details', 350, 370, viz.colors.text, 11);

                            // draw arrows
                            for (var a = 0; a < arrows.length; a++) {
                                var from = nodes[arrows[a][0]];
                                var to = nodes[arrows[a][1]];
                                ctx.strokeStyle = '#4a4a7a';
                                ctx.lineWidth = 2;
                                ctx.beginPath();

                                var dx = to.x - from.x;
                                var dy = to.y - from.y;
                                var dist = Math.sqrt(dx * dx + dy * dy);
                                var ux = dx / dist;
                                var uy = dy / dist;
                                var startX = from.x + ux * 40;
                                var startY = from.y + uy * 20;
                                var endX = to.x - ux * 40;
                                var endY = to.y - uy * 20;

                                ctx.moveTo(startX, startY);
                                ctx.lineTo(endX, endY);
                                ctx.stroke();

                                // arrowhead
                                var angle = Math.atan2(endY - startY, endX - startX);
                                ctx.fillStyle = '#4a4a7a';
                                ctx.beginPath();
                                ctx.moveTo(endX, endY);
                                ctx.lineTo(endX - 10 * Math.cos(angle - Math.PI / 6), endY - 10 * Math.sin(angle - Math.PI / 6));
                                ctx.lineTo(endX - 10 * Math.cos(angle + Math.PI / 6), endY - 10 * Math.sin(angle + Math.PI / 6));
                                ctx.closePath();
                                ctx.fill();

                                // label the arrow
                                var midX = (startX + endX) / 2;
                                var midY = (startY + endY) / 2;
                                var perpX = -uy * 12;
                                var perpY = ux * 12;
                                viz.screenText('implies', midX + perpX, midY + perpY, '#6a6a9a', 10);
                            }

                            // draw "does not imply" dashed lines for key non-implications
                            var nonImplications = [
                                [3, 0, 'typewriter'],   // prob does not imply a.s.
                                [4, 3, 'if limit not const']   // dist does not imply prob
                            ];

                            for (var ni = 0; ni < nonImplications.length; ni++) {
                                var from = nodes[nonImplications[ni][0]];
                                var to = nodes[nonImplications[ni][1]];
                                ctx.strokeStyle = '#f8514966';
                                ctx.lineWidth = 1.5;
                                ctx.setLineDash([4, 4]);
                                var dx = to.x - from.x;
                                var dy = to.y - from.y;
                                var dist = Math.sqrt(dx * dx + dy * dy);
                                var ux = dx / dist;
                                var uy = dy / dist;
                                var sX = from.x + ux * 45;
                                var sY = from.y + uy * 22;
                                var eX = to.x - ux * 45;
                                var eY = to.y - uy * 22;
                                ctx.beginPath();
                                ctx.moveTo(sX, sY);
                                ctx.lineTo(eX, eY);
                                ctx.stroke();
                                ctx.setLineDash([]);

                                // X mark
                                var mX = (sX + eX) / 2;
                                var mY = (sY + eY) / 2;
                                viz.screenText('X', mX + 15, mY, viz.colors.red, 12);
                            }

                            // draw nodes
                            for (var i = 0; i < nodes.length; i++) {
                                var n = nodes[i];
                                var isSelected = (i === selectedNode);

                                ctx.fillStyle = isSelected ? n.color : n.color + '44';
                                ctx.beginPath();
                                ctx.ellipse(n.x, n.y, 55, 22, 0, 0, Math.PI * 2);
                                ctx.fill();

                                ctx.strokeStyle = n.color;
                                ctx.lineWidth = isSelected ? 3 : 1.5;
                                ctx.beginPath();
                                ctx.ellipse(n.x, n.y, 55, 22, 0, 0, Math.PI * 2);
                                ctx.stroke();

                                var textColor = isSelected ? '#0c0c20' : n.color;
                                viz.screenText(n.label, n.x, n.y, textColor, 13);
                            }

                            // Also show "a.s. + dom => L^p"
                            viz.screenText('a.s. + domination', 80, 160, '#d2992288', 10, 'center');
                            ctx.strokeStyle = '#d2992244';
                            ctx.lineWidth = 1;
                            ctx.setLineDash([3, 3]);
                            ctx.beginPath();
                            ctx.moveTo(130, 80);
                            ctx.quadraticCurveTo(80, 120, 200, 160);
                            ctx.stroke();
                            ctx.setLineDash([]);
                            // arrow from that label area to L^p
                            ctx.strokeStyle = '#d2992244';
                            ctx.beginPath();
                            ctx.moveTo(200, 160);
                            ctx.lineTo(450, 160);
                            ctx.stroke();

                            // description box
                            if (selectedNode >= 0) {
                                ctx.fillStyle = '#1a1a40';
                                ctx.strokeStyle = nodes[selectedNode].color;
                                ctx.lineWidth = 1;
                                var boxY = 240;
                                var boxW = 500;
                                var boxH = 45;
                                var boxX = 100;
                                ctx.beginPath();
                                ctx.roundRect(boxX, boxY, boxW, boxH, 6);
                                ctx.fill();
                                ctx.stroke();
                                viz.screenText(descriptions[selectedNode], boxX + boxW / 2, boxY + boxH / 2, viz.colors.white, 11);
                            }
                        }

                        draw();

                        viz.canvas.addEventListener('click', function(e) {
                            var rect = viz.canvas.getBoundingClientRect();
                            var mx = e.clientX - rect.left;
                            var my = e.clientY - rect.top;
                            selectedNode = -1;
                            for (var i = 0; i < nodes.length; i++) {
                                var dx = mx - nodes[i].x;
                                var dy = my - nodes[i].y;
                                if (dx * dx / (55 * 55) + dy * dy / (22 * 22) <= 1) {
                                    selectedNode = i;
                                    break;
                                }
                            }
                            draw();
                        });

                        return viz;
                    }
                },
                {
                    id: 'viz-slutsky-demo',
                    title: 'Slutsky Theorem Demonstration',
                    description: 'X_n -> X in distribution and Y_n -> c in probability implies X_n + Y_n -> X + c in distribution',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, scale: 1, originX: 70, originY: 350});
                        var nVal = 5;
                        var cVal = 2;

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var w = viz.width;
                            var h = viz.height;
                            var padL = 70, padR = 30, padT = 40, padB = 50;
                            var plotW = w - padL - padR;
                            var plotH = h - padT - padB;

                            viz.screenText('Slutsky: X_n ~ N(0,1), Y_n ~ N(c, 1/n), X_n + Y_n approx N(c, 1+1/n)', w / 2, 18, viz.colors.white, 12);

                            var xMin = -5;
                            var xMax = 8;

                            // axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.moveTo(padL, padT + plotH);
                            ctx.lineTo(padL + plotW, padT + plotH);
                            ctx.stroke();

                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var xv = -4; xv <= 7; xv += 2) {
                                var sx = padL + ((xv - xMin) / (xMax - xMin)) * plotW;
                                ctx.fillText(xv.toString(), sx, padT + plotH + 6);
                            }

                            function gaussPdf(x, mu, sigma) {
                                return Math.exp(-(x - mu) * (x - mu) / (2 * sigma * sigma)) / (sigma * Math.sqrt(2 * Math.PI));
                            }

                            var sigmaSum = Math.sqrt(1 + 1 / nVal);
                            var maxDens = gaussPdf(cVal, cVal, 1) * 1.1;
                            var yScale = plotH * 0.85 / maxDens;

                            var steps = 400;

                            // Limit density: N(c, 1)
                            ctx.strokeStyle = viz.colors.teal;
                            ctx.lineWidth = 2;
                            ctx.setLineDash([6, 4]);
                            ctx.beginPath();
                            for (var i = 0; i <= steps; i++) {
                                var x = xMin + (xMax - xMin) * i / steps;
                                var sx = padL + (i / steps) * plotW;
                                var fy = gaussPdf(x, cVal, 1) * yScale;
                                if (i === 0) ctx.moveTo(sx, padT + plotH - fy);
                                else ctx.lineTo(sx, padT + plotH - fy);
                            }
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Finite-n density: N(c, 1 + 1/n)
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var i = 0; i <= steps; i++) {
                                var x = xMin + (xMax - xMin) * i / steps;
                                var sx = padL + (i / steps) * plotW;
                                var fy = gaussPdf(x, cVal, sigmaSum) * yScale;
                                if (i === 0) ctx.moveTo(sx, padT + plotH - fy);
                                else ctx.lineTo(sx, padT + plotH - fy);
                            }
                            ctx.stroke();

                            // X_n density: N(0, 1)
                            ctx.strokeStyle = viz.colors.purple + '88';
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            for (var i = 0; i <= steps; i++) {
                                var x = xMin + (xMax - xMin) * i / steps;
                                var sx = padL + (i / steps) * plotW;
                                var fy = gaussPdf(x, 0, 1) * yScale;
                                if (i === 0) ctx.moveTo(sx, padT + plotH - fy);
                                else ctx.lineTo(sx, padT + plotH - fy);
                            }
                            ctx.stroke();

                            // legend
                            var legY = padT + 15;
                            viz.screenText('X_n ~ N(0,1)', padL + 60, legY, viz.colors.purple, 11, 'left');
                            viz.screenText('X_n + Y_n ~ N(c, 1+1/n)', padL + 60, legY + 18, viz.colors.blue, 11, 'left');
                            viz.screenText('Limit N(c, 1)', padL + 60, legY + 36, viz.colors.teal, 11, 'left');
                            viz.screenText('n = ' + nVal + ', c = ' + cVal.toFixed(1), w - 100, legY, viz.colors.white, 12);
                        }

                        draw();

                        VizEngine.createSlider(controls, 'n', 1, 100, nVal, 1, function(v) {
                            nVal = v;
                            draw();
                        });

                        VizEngine.createSlider(controls, 'c', -2, 5, cVal, 0.1, function(v) {
                            cVal = v;
                            draw();
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch07-ex15',
                    type: 'proof',
                    difficulty: 2,
                    question: 'Let X_n -> X in distribution and let g be a continuous function. Prove that g(X_n) -> g(X) in distribution (Continuous Mapping Theorem for convergence in distribution).',
                    hint: 'Use the Portmanteau characterization: show E[f(g(X_n))] -> E[f(g(X))] for every bounded continuous f. Note that f composed with g is bounded and continuous.',
                    solution: 'Let f be bounded and continuous. Then f composed with g is also bounded and continuous (composition of continuous functions is continuous). Since X_n -> X in distribution, by Portmanteau, E[(f o g)(X_n)] -> E[(f o g)(X)], i.e., E[f(g(X_n))] -> E[f(g(X))]. By Portmanteau again (other direction), g(X_n) -> g(X) in distribution.'
                },
                {
                    id: 'ch07-ex16',
                    type: 'proof',
                    difficulty: 3,
                    question: 'Give a direct proof that convergence in probability does NOT imply L^1 convergence, by constructing an explicit counterexample.',
                    hint: 'Consider X_n that equals a large value with small probability. Make the probability small enough for convergence in probability, but the value large enough that E[|X_n|] stays bounded away from 0.',
                    solution: 'Let X_n = n with probability 1/n and X_n = 0 with probability 1 - 1/n. Then P(|X_n| >= eps) = 1/n -> 0 for any eps in (0, n), so X_n -> 0 in probability. But E[|X_n|] = n * (1/n) = 1 for all n, so X_n does not converge to 0 in L^1.'
                },
                {
                    id: 'ch07-ex17',
                    type: 'proof',
                    difficulty: 4,
                    question: 'Prove Slutsky theorem part (2): if X_n -> X in distribution and Y_n -> c in probability (c a constant), then X_n * Y_n -> cX in distribution.',
                    hint: 'Write X_n Y_n - cX = X_n(Y_n - c) + c(X_n - X) + c(X - X)... Better approach: write X_n Y_n = X_n c + X_n(Y_n - c). Use part (1) of Slutsky for the sum, and show X_n(Y_n - c) -> 0 in probability.',
                    solution: 'Write X_n Y_n = c X_n + X_n(Y_n - c). By hypothesis X_n -> X in distribution. We claim X_n(Y_n - c) -> 0 in probability. For any eps, delta > 0: P(|X_n(Y_n - c)| >= eps) <= P(|X_n| > M) + P(|Y_n - c| >= eps/M). Choose M large enough that limsup P(|X_n| > M) < delta (this is possible since {X_n} is tight by convergence in distribution). Then P(|Y_n - c| >= eps/M) -> 0. So X_n(Y_n - c) -> 0 in prob, hence in distribution. Since 0 is a constant, by part (1) of Slutsky: X_n Y_n = c X_n + X_n(Y_n - c) -> cX + 0 = cX in distribution.'
                }
            ]
        }
    ]
});
