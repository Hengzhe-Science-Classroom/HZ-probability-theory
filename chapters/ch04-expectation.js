window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch04',
    number: 4,
    title: 'Expectation',
    subtitle: 'Lebesgue integral construction for random variables, convergence theorems, and computations',
    sections: [
        // ============================================================
        // SECTION 1: Expectation of Simple Functions
        // ============================================================
        {
            id: 'ch04-sec01',
            title: 'Expectation of Simple Functions',
            content: `
<div class="env-block intuition">
    <div class="env-title">Why Build Expectation This Way?</div>
    <div class="env-body">
        <p>The expectation of a random variable is the probability-weighted average of its values. Rather than defining it all at once (which leads to technical difficulties), we build it in stages: first for <strong>simple random variables</strong>, then for non-negative random variables, and finally for the general case. This layered construction, paralleling the Lebesgue integral, gives us powerful tools (convergence theorems) that would be impossible with a naive approach.</p>
    </div>
</div>

<p class="section-roadmap"><strong>Section goal:</strong> Define simple random variables and their expectations, establish linearity and monotonicity, and lay the groundwork for extending the definition to general random variables.</p>

<h2>Simple Random Variables</h2>

<div class="env-block definition">
    <div class="env-title">Definition (Simple Random Variable)</div>
    <div class="env-body">
        <p>Let \\((\\Omega, \\mathcal{F}, P)\\) be a probability space. A random variable \\(X: \\Omega \\to \\mathbb{R}\\) is called <strong>simple</strong> if it takes only finitely many values \\(a_1, \\ldots, a_n\\). Every simple random variable admits a <strong>standard representation</strong>:</p>
        <p>\\[X = \\sum_{i=1}^{n} a_i \\, \\mathbf{1}_{A_i},\\]</p>
        <p>where \\(A_i = X^{-1}(\\{a_i\\}) = \\{\\omega \\in \\Omega : X(\\omega) = a_i\\}\\) are pairwise disjoint events in \\(\\mathcal{F}\\) with \\(\\bigcup_{i=1}^n A_i = \\Omega\\), and \\(a_1, \\ldots, a_n\\) are distinct.</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Notation</div>
    <div class="env-body">
        <p>We write \\(\\mathbf{1}_A\\) for the indicator function of the event \\(A\\), defined by \\(\\mathbf{1}_A(\\omega) = 1\\) if \\(\\omega \\in A\\) and \\(\\mathbf{1}_A(\\omega) = 0\\) otherwise. Some texts use \\(\\chi_A\\) or \\(I_A\\).</p>
    </div>
</div>

<h2>Expectation of Simple Random Variables</h2>

<div class="env-block definition">
    <div class="env-title">Definition (Expectation of a Simple Random Variable)</div>
    <div class="env-body">
        <p>If \\(X = \\sum_{i=1}^{n} a_i \\, \\mathbf{1}_{A_i}\\) is a simple random variable in standard representation, its <strong>expectation</strong> (or <strong>expected value</strong>) is defined as:</p>
        <p>\\[E[X] = \\sum_{i=1}^{n} a_i \\, P(A_i).\\]</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-simple-expectation"></div>

<div class="env-block proposition">
    <div class="env-title">Proposition (Well-definedness)</div>
    <div class="env-body">
        <p>The definition of \\(E[X]\\) does not depend on the choice of representation. If \\(X = \\sum_{j=1}^{m} b_j \\, \\mathbf{1}_{B_j}\\) is any other representation (with \\(B_j\\) pairwise disjoint, \\(\\bigcup B_j = \\Omega\\)), then \\(\\sum a_i P(A_i) = \\sum b_j P(B_j)\\).</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>Form the common refinement \\(C_{ij} = A_i \\cap B_j\\). On \\(C_{ij}\\), we have \\(a_i = b_j\\) whenever \\(C_{ij} \\neq \\emptyset\\). Since \\(P(A_i) = \\sum_j P(C_{ij})\\) and \\(P(B_j) = \\sum_i P(C_{ij})\\):</p>
        <p>\\[\\sum_i a_i P(A_i) = \\sum_{i,j} a_i P(C_{ij}) = \\sum_{i,j} b_j P(C_{ij}) = \\sum_j b_j P(B_j). \\qquad \\square\\]</p>
    </div>
</div>

<h2>Fundamental Properties</h2>

<div class="env-block theorem">
    <div class="env-title">Theorem (Properties of Simple Expectation)</div>
    <div class="env-body">
        <p>Let \\(X, Y\\) be simple random variables and \\(c \\in \\mathbb{R}\\). Then:</p>
        <ol>
            <li><strong>Linearity:</strong> \\(E[cX + Y] = cE[X] + E[Y]\\).</li>
            <li><strong>Monotonicity:</strong> If \\(X \\leq Y\\) a.s., then \\(E[X] \\leq E[Y]\\).</li>
            <li><strong>Triangle inequality:</strong> \\(|E[X]| \\leq E[|X|]\\).</li>
            <li><strong>Indicator expectation:</strong> \\(E[\\mathbf{1}_A] = P(A)\\).</li>
        </ol>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof of Linearity</div>
    <div class="env-body">
        <p>Write \\(X = \\sum a_i \\mathbf{1}_{A_i}\\) and \\(Y = \\sum b_j \\mathbf{1}_{B_j}\\). The sets \\(\\{A_i \\cap B_j\\}\\) partition \\(\\Omega\\). On \\(A_i \\cap B_j\\), we have \\(cX + Y = ca_i + b_j\\). Therefore:</p>
        <p>\\[E[cX + Y] = \\sum_{i,j} (ca_i + b_j) P(A_i \\cap B_j) = c \\sum_i a_i \\sum_j P(A_i \\cap B_j) + \\sum_j b_j \\sum_i P(A_i \\cap B_j) = cE[X] + E[Y]. \\qquad \\square\\]</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example (Fair Die)</div>
    <div class="env-body">
        <p>Let \\(X\\) be the outcome of rolling a fair die. Then \\(X = \\sum_{k=1}^{6} k \\cdot \\mathbf{1}_{\\{k\\}}\\) with \\(P(\\{k\\}) = 1/6\\) for each \\(k\\). Hence:</p>
        <p>\\[E[X] = \\sum_{k=1}^{6} k \\cdot \\frac{1}{6} = \\frac{21}{6} = 3.5.\\]</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example (Weighted Coin)</div>
    <div class="env-body">
        <p>Let \\(X = \\mathbf{1}_H\\) where \\(P(H) = p\\). Then \\(E[X] = 1 \\cdot p + 0 \\cdot (1 - p) = p\\). The expectation of an indicator is always the probability of the event.</p>
    </div>
</div>`,
            visualizations: [
                {
                    id: 'viz-simple-expectation',
                    title: 'Expectation of a Simple Random Variable',
                    description: 'A simple random variable takes finitely many values. Its expectation is the weighted average, with weights given by probabilities. Drag the sliders to change the distribution and see how the expectation (red dashed line) shifts.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {width: 700, height: 400, scale: 40, originX: 100, originY: 340});
                        var ctx = viz.ctx;
                        var p1 = 0.1, p2 = 0.2, p3 = 0.4, p4 = 0.2, p5 = 0.1;
                        var vals = [1, 2, 3, 4, 5];

                        VizEngine.createSlider(controls, 'p(X=1)', 0.01, 0.8, p1, 0.01, function(v) { p1 = v; });
                        VizEngine.createSlider(controls, 'p(X=2)', 0.01, 0.8, p2, 0.01, function(v) { p2 = v; });
                        VizEngine.createSlider(controls, 'p(X=3)', 0.01, 0.8, p3, 0.01, function(v) { p3 = v; });
                        VizEngine.createSlider(controls, 'p(X=4)', 0.01, 0.8, p4, 0.01, function(v) { p4 = v; });

                        function draw() {
                            viz.clear();
                            var probs = [p1, p2, p3, p4];
                            var sum4 = probs[0] + probs[1] + probs[2] + probs[3];
                            p5 = Math.max(0.01, 1 - sum4);
                            probs.push(p5);
                            var total = 0;
                            for (var i = 0; i < 5; i++) total += probs[i];
                            for (var i = 0; i < 5; i++) probs[i] /= total;

                            var maxP = 0;
                            for (var i = 0; i < 5; i++) if (probs[i] > maxP) maxP = probs[i];
                            var scaleY = 6 / (maxP + 0.05);

                            var barW = 0.6;
                            var colors = [viz.colors.blue, viz.colors.teal, viz.colors.orange, viz.colors.purple, viz.colors.green];

                            // Draw bars
                            var EX = 0;
                            for (var i = 0; i < 5; i++) {
                                EX += vals[i] * probs[i];
                                var h = probs[i] * scaleY;
                                var x0 = vals[i] - barW / 2;
                                var s1 = viz.toScreen(x0, h);
                                var s2 = viz.toScreen(x0 + barW, 0);
                                ctx.fillStyle = colors[i] + '66';
                                ctx.fillRect(s1[0], s1[1], s2[0] - s1[0], s2[1] - s1[1]);
                                ctx.strokeStyle = colors[i];
                                ctx.lineWidth = 2;
                                ctx.strokeRect(s1[0], s1[1], s2[0] - s1[0], s2[1] - s1[1]);

                                viz.drawText(probs[i].toFixed(2), vals[i], h + 0.3, colors[i], 11);
                                viz.drawText('X=' + vals[i], vals[i], -0.5, viz.colors.text, 11);
                            }

                            // Draw axes
                            viz.drawSegment(0, 0, 6.5, 0, viz.colors.axis, 1.5);
                            viz.drawSegment(0, 0, 0, (maxP + 0.05) * scaleY + 0.5, viz.colors.axis, 1.5);

                            // E[X] line
                            var exScreen = viz.toScreen(EX, 0);
                            ctx.strokeStyle = viz.colors.red;
                            ctx.lineWidth = 2;
                            ctx.setLineDash([6, 4]);
                            ctx.beginPath();
                            ctx.moveTo(exScreen[0], viz.toScreen(0, (maxP + 0.05) * scaleY)[1]);
                            ctx.lineTo(exScreen[0], exScreen[1]);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            viz.screenText('E[X] = ' + EX.toFixed(3), viz.width / 2, 20, viz.colors.red, 16);
                            viz.screenText('E[X] = sum of a_i * P(X = a_i)', viz.width / 2, 42, viz.colors.text, 12);
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Let \\(X\\) take values \\(-1, 0, 2\\) with probabilities \\(1/4, 1/2, 1/4\\) respectively. Compute \\(E[X]\\) and \\(E[X^2]\\).',
                    hint: 'For \\(E[X^2]\\), note that \\(X^2\\) takes values \\(1, 0, 4\\) with the same probabilities.',
                    solution: '\\(E[X] = (-1)(1/4) + 0(1/2) + 2(1/4) = -1/4 + 0 + 1/2 = 1/4\\). For \\(X^2\\): \\(E[X^2] = 1 \\cdot (1/4) + 0 \\cdot (1/2) + 4 \\cdot (1/4) = 5/4\\).'
                },
                {
                    question: 'Prove that if \\(X\\) is a simple random variable and \\(X \\geq 0\\) a.s., then \\(E[X] \\geq 0\\). Moreover, if \\(E[X] = 0\\) and \\(X \\geq 0\\) a.s., then \\(X = 0\\) a.s.',
                    hint: 'Write \\(X\\) in standard form. Each \\(a_i \\geq 0\\) and \\(P(A_i) \\geq 0\\). For the second part, consider what happens if some \\(a_i > 0\\).',
                    solution: 'Write \\(X = \\sum a_i \\mathbf{1}_{A_i}\\). Since \\(X \\geq 0\\) a.s., each \\(a_i \\geq 0\\) (or the corresponding \\(P(A_i) = 0\\) for negative values). Thus \\(E[X] = \\sum a_i P(A_i) \\geq 0\\). If \\(E[X] = 0\\), then each term \\(a_i P(A_i) = 0\\). For \\(a_i > 0\\), we must have \\(P(A_i) = 0\\). Hence \\(P(X \\neq 0) = \\sum_{a_i > 0} P(A_i) = 0\\), so \\(X = 0\\) a.s.'
                },
                {
                    question: 'Let \\(A_1, \\ldots, A_n\\) be events. Show that \\(E\\left[\\sum_{i=1}^n \\mathbf{1}_{A_i}\\right] = \\sum_{i=1}^n P(A_i)\\), even if the \\(A_i\\) are not disjoint.',
                    hint: 'Use linearity of expectation and the fact that \\(E[\\mathbf{1}_A] = P(A)\\).',
                    solution: 'By linearity, \\(E\\left[\\sum_{i=1}^n \\mathbf{1}_{A_i}\\right] = \\sum_{i=1}^n E[\\mathbf{1}_{A_i}] = \\sum_{i=1}^n P(A_i)\\). Note that the \\(A_i\\) need not be disjoint; linearity of expectation holds regardless.'
                },
                {
                    question: 'Let \\(X\\) be a simple random variable taking values \\(a_1, \\ldots, a_n\\). Show that \\(E[f(X)] = \\sum_{i=1}^n f(a_i) P(X = a_i)\\) for any function \\(f: \\mathbb{R} \\to \\mathbb{R}\\).',
                    hint: '\\(f(X)\\) is also a simple random variable (it takes finitely many values). Write it in standard form.',
                    solution: 'Since \\(X\\) takes values \\(a_1, \\ldots, a_n\\), the composition \\(f(X)\\) takes values in \\(\\{f(a_1), \\ldots, f(a_n)\\}\\) (possibly with repetitions). Group equal values: \\(E[f(X)] = \\sum_{c \\text{ distinct}} c \\cdot P(f(X) = c) = \\sum_{c} c \\sum_{i: f(a_i) = c} P(X = a_i) = \\sum_{i=1}^n f(a_i) P(X = a_i)\\).'
                }
            ]
        },

        // ============================================================
        // SECTION 2: Expectation of Non-negative Random Variables
        // ============================================================
        {
            id: 'ch04-sec02',
            title: 'Expectation of Non-negative Random Variables',
            content: `
<div class="env-block intuition">
    <div class="env-title">From Simple to Non-negative</div>
    <div class="env-body">
        <p>Every non-negative measurable function can be approximated from below by an increasing sequence of simple functions. This is the key insight that allows us to extend the definition of expectation: we define the expectation of a non-negative random variable as the supremum of expectations of simple approximations. This "build from below" strategy ensures the integral is always well-defined (though it may equal \\(+\\infty\\)).</p>
    </div>
</div>

<p class="section-roadmap"><strong>Section goal:</strong> Construct expectations for non-negative random variables via monotone approximation by simple functions, and verify basic properties.</p>

<h2>Monotone Approximation by Simple Functions</h2>

<div class="env-block theorem">
    <div class="env-title">Theorem (Simple Function Approximation)</div>
    <div class="env-body">
        <p>Let \\(X: \\Omega \\to [0, \\infty]\\) be a non-negative measurable function. There exists a sequence \\((X_n)_{n \\geq 1}\\) of non-negative simple functions such that:</p>
        <ol>
            <li>\\(0 \\leq X_1 \\leq X_2 \\leq \\cdots\\) (monotonically increasing),</li>
            <li>\\(X_n(\\omega) \\to X(\\omega)\\) for every \\(\\omega \\in \\Omega\\).</li>
        </ol>
        <p>Moreover, if \\(X\\) is bounded, the convergence is uniform.</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof (Construction)</div>
    <div class="env-body">
        <p>For each \\(n \\geq 1\\), define \\(X_n\\) by subdividing \\([0, n)\\) into \\(n \\cdot 2^n\\) intervals of length \\(1/2^n\\):</p>
        <p>\\[X_n(\\omega) = \\begin{cases} \\dfrac{k}{2^n} & \\text{if } \\dfrac{k}{2^n} \\leq X(\\omega) < \\dfrac{k+1}{2^n}, \\quad k = 0, 1, \\ldots, n2^n - 1, \\\\ n & \\text{if } X(\\omega) \\geq n. \\end{cases}\\]</p>
        <p>Each \\(X_n\\) is a simple function (finitely many values), and \\(X_n \\leq X_{n+1}\\) because each refinement either keeps or increases the approximation. Since \\(0 \\leq X(\\omega) - X_n(\\omega) < 1/2^n\\) when \\(X(\\omega) < n\\), pointwise convergence follows.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-simple-approx"></div>

<h2>Definition of Expectation for Non-negative Random Variables</h2>

<div class="env-block definition">
    <div class="env-title">Definition (Expectation, Non-negative Case)</div>
    <div class="env-body">
        <p>For a non-negative random variable \\(X \\geq 0\\), define:</p>
        <p>\\[E[X] = \\sup\\{E[Y] : Y \\text{ is simple, } 0 \\leq Y \\leq X\\}.\\]</p>
        <p>The expectation takes values in \\([0, \\infty]\\). Equivalently, if \\((X_n)\\) is any increasing sequence of non-negative simple functions with \\(X_n \\uparrow X\\), then \\(E[X] = \\lim_{n \\to \\infty} E[X_n]\\) (justified by the Monotone Convergence Theorem, proved in Section 4).</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Remark (Well-definedness)</div>
    <div class="env-body">
        <p>The supremum definition does not depend on any particular approximating sequence. Any two increasing sequences of simple functions converging to \\(X\\) produce the same limit. This follows from the fact that if \\(Y\\) is simple with \\(Y \\leq X\\), then \\(E[Y] \\leq \\lim E[X_n]\\) for any approximating sequence \\((X_n)\\).</p>
    </div>
</div>

<h2>Properties</h2>

<div class="env-block theorem">
    <div class="env-title">Theorem (Properties of Non-negative Expectation)</div>
    <div class="env-body">
        <p>Let \\(X, Y \\geq 0\\) be non-negative random variables and \\(c \\geq 0\\). Then:</p>
        <ol>
            <li><strong>Scaling:</strong> \\(E[cX] = cE[X]\\) (with the convention \\(0 \\cdot \\infty = 0\\)).</li>
            <li><strong>Monotonicity:</strong> If \\(X \\leq Y\\) a.s., then \\(E[X] \\leq E[Y]\\).</li>
            <li><strong>Null sets:</strong> If \\(X = 0\\) a.s., then \\(E[X] = 0\\).</li>
            <li><strong>Markov's inequality:</strong> For \\(a > 0\\), \\(P(X \\geq a) \\leq E[X]/a\\).</li>
        </ol>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof of Markov's Inequality</div>
    <div class="env-body">
        <p>Since \\(X \\geq a \\cdot \\mathbf{1}_{\\{X \\geq a\\}}\\), monotonicity gives \\(E[X] \\geq a \\cdot E[\\mathbf{1}_{\\{X \\geq a\\}}] = a \\cdot P(X \\geq a)\\). Dividing by \\(a > 0\\) yields the result. \\(\\square\\)</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example (Exponential Random Variable)</div>
    <div class="env-body">
        <p>If \\(X \\sim \\text{Exp}(\\lambda)\\) with density \\(f(x) = \\lambda e^{-\\lambda x}\\) for \\(x \\geq 0\\), the approximating simple functions are step functions on dyadic partitions. Computing the supremum yields \\(E[X] = 1/\\lambda\\). We will see cleaner computation methods via the dominated convergence theorem.</p>
    </div>
</div>`,
            visualizations: [
                {
                    id: 'viz-simple-approx',
                    title: 'Simple Function Approximation',
                    description: 'Watch how a non-negative function is approximated from below by increasingly fine simple (step) functions. Increase n to refine the partition of the range.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {width: 700, height: 400, scale: 50, originX: 60, originY: 340});
                        var ctx = viz.ctx;
                        var nVal = 2;
                        var funcChoice = 0;

                        VizEngine.createSlider(controls, 'n (resolution)', 1, 8, nVal, 1, function(v) { nVal = Math.round(v); });
                        VizEngine.createButton(controls, 'Toggle function', function() { funcChoice = (funcChoice + 1) % 3; });

                        var funcs = [
                            function(x) { return x > 0 ? Math.sqrt(x) : 0; },
                            function(x) { return x > 0 ? x * Math.exp(-x / 2) : 0; },
                            function(x) { return x > 0 ? Math.sin(x) * Math.sin(x) * 2 : 0; }
                        ];
                        var names = ['sqrt(x)', 'x * exp(-x/2)', '2 sin^2(x)'];

                        function draw() {
                            viz.clear();
                            var f = funcs[funcChoice];
                            var xMin = 0, xMax = 8;

                            // Draw the continuous function
                            viz.drawFunction(f, xMin, xMax, viz.colors.white, 2);

                            // Draw simple function approximation
                            var n = nVal;
                            var twoN = Math.pow(2, n);
                            var maxVal = n;
                            var step = 1 / twoN;

                            for (var k = 0; k < n * twoN; k++) {
                                var lo = k * step;
                                var hi = (k + 1) * step;
                                // Find interval where f(x) is in [lo, hi)
                                var dx = 0.02;
                                var segStart = -1;
                                for (var x = xMin; x <= xMax; x += dx) {
                                    var fv = f(x);
                                    if (fv >= lo && fv < hi) {
                                        if (segStart < 0) segStart = x;
                                    } else {
                                        if (segStart >= 0) {
                                            // Draw rectangle for this segment
                                            var s1 = viz.toScreen(segStart, lo);
                                            var s2 = viz.toScreen(x, 0);
                                            ctx.fillStyle = viz.colors.blue + '33';
                                            ctx.fillRect(s1[0], s1[1], s2[0] - s1[0], s2[1] - s1[1]);
                                            ctx.strokeStyle = viz.colors.blue;
                                            ctx.lineWidth = 1;
                                            ctx.strokeRect(s1[0], s1[1], s2[0] - s1[0], s2[1] - s1[1]);
                                            segStart = -1;
                                        }
                                    }
                                }
                                if (segStart >= 0) {
                                    var s1 = viz.toScreen(segStart, lo);
                                    var s2 = viz.toScreen(xMax, 0);
                                    ctx.fillStyle = viz.colors.blue + '33';
                                    ctx.fillRect(s1[0], s1[1], s2[0] - s1[0], s2[1] - s1[1]);
                                    ctx.strokeStyle = viz.colors.blue;
                                    ctx.lineWidth = 1;
                                    ctx.strokeRect(s1[0], s1[1], s2[0] - s1[0], s2[1] - s1[1]);
                                }
                            }

                            // Truncation above n
                            for (var x = xMin; x <= xMax; x += 0.02) {
                                if (f(x) >= maxVal) {
                                    var s = viz.toScreen(x, maxVal);
                                    ctx.fillStyle = viz.colors.orange + '44';
                                    ctx.fillRect(s[0], s[1], 1, viz.toScreen(0, 0)[1] - s[1]);
                                }
                            }

                            // Axes
                            viz.drawSegment(xMin, 0, xMax + 0.5, 0, viz.colors.axis, 1.5);
                            viz.drawSegment(0, 0, 0, 4, viz.colors.axis, 1.5);

                            // Labels
                            viz.screenText('f(x) = ' + names[funcChoice], viz.width / 2, 20, viz.colors.white, 15);
                            viz.screenText('n = ' + n + ',  step = 1/2^n = ' + (1 / twoN).toFixed(4) + ',  truncate at ' + n, viz.width / 2, 42, viz.colors.text, 12);
                            viz.screenText('Blue steps approximate from below', viz.width / 2, 60, viz.colors.blue, 11);
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Construct explicitly the simple function \\(X_2\\) (i.e., \\(n=2\\) in the standard construction) that approximates \\(f(x) = x^2\\) on \\([0, 2]\\). How many distinct values does \\(X_2\\) take?',
                    hint: 'With \\(n = 2\\), we subdivide \\([0, 2)\\) into intervals of length \\(1/4\\). There are \\(2 \\cdot 2^2 = 8\\) subintervals \\([k/4, (k+1)/4)\\) for \\(k = 0, \\ldots, 7\\), plus the value \\(2\\) for \\(f(x) \\geq 2\\).',
                    solution: 'For \\(n = 2\\), the partition of \\([0, 2)\\) into intervals of length \\(1/4\\) gives values \\(0, 1/4, 2/4, \\ldots, 7/4\\). For each \\(x \\in [0, 2]\\), \\(X_2(x) = k/4\\) if \\(k/4 \\leq x^2 < (k+1)/4\\), or \\(X_2(x) = 2\\) if \\(x^2 \\geq 2\\). This gives 9 distinct values: \\(0, 1/4, 2/4, \\ldots, 7/4, 2\\). For instance, \\(X_2(0.5) = 0\\) since \\(0.25 \\in [0, 0.25) \\Rightarrow k = 0\\). Wait, we need to be more careful: \\(0.25 \\in [1/4, 2/4)\\) so \\(X_2(0.5) = 1/4\\).'
                },
                {
                    question: 'Show that Markov\'s inequality is tight: for any \\(a > 0\\), construct a non-negative random variable \\(X\\) with \\(P(X \\geq a) = E[X]/a\\).',
                    hint: 'Consider a random variable that takes only two values: \\(0\\) and \\(a\\).',
                    solution: 'Let \\(X = a \\cdot \\mathbf{1}_A\\) for some event \\(A\\). Then \\(E[X] = a P(A)\\) and \\(P(X \\geq a) = P(A)\\). So \\(P(X \\geq a) = P(A) = aP(A)/a = E[X]/a\\). Equality holds.'
                },
                {
                    question: 'Let \\(X \\geq 0\\) be a non-negative random variable with \\(E[X] < \\infty\\). Show that \\(P(X = \\infty) = 0\\).',
                    hint: 'Apply Markov\'s inequality with \\(a = n\\) and let \\(n \\to \\infty\\).',
                    solution: 'For any \\(n \\geq 1\\), Markov\'s inequality gives \\(P(X \\geq n) \\leq E[X]/n\\). Since \\(\\{X = \\infty\\} \\subseteq \\{X \\geq n\\}\\) for all \\(n\\), we have \\(P(X = \\infty) \\leq E[X]/n\\) for all \\(n\\). Letting \\(n \\to \\infty\\) gives \\(P(X = \\infty) = 0\\).'
                }
            ]
        },

        // ============================================================
        // SECTION 3: General Expectation and Integrability
        // ============================================================
        {
            id: 'ch04-sec03',
            title: 'General Expectation and Integrability',
            content: `
<div class="env-block intuition">
    <div class="env-title">Handling Negative Values</div>
    <div class="env-body">
        <p>A general random variable \\(X\\) can take both positive and negative values. We decompose it as \\(X = X^+ - X^-\\), where both parts are non-negative. Each part has a well-defined expectation (possibly infinite). The expectation of \\(X\\) exists when at least one part is finite, and \\(X\\) is <strong>integrable</strong> when both are finite.</p>
    </div>
</div>

<p class="section-roadmap"><strong>Section goal:</strong> Extend expectation to general random variables via positive/negative decomposition, introduce the space \\(L^1\\), and prove the Cauchy-Schwarz inequality for expectations.</p>

<h2>Positive and Negative Parts</h2>

<div class="env-block definition">
    <div class="env-title">Definition (Positive and Negative Parts)</div>
    <div class="env-body">
        <p>For any random variable \\(X\\), define:</p>
        <p>\\[X^+ = \\max(X, 0), \\qquad X^- = \\max(-X, 0).\\]</p>
        <p>Both \\(X^+\\) and \\(X^-\\) are non-negative random variables, and:</p>
        <ul>
            <li>\\(X = X^+ - X^-\\),</li>
            <li>\\(|X| = X^+ + X^-\\).</li>
        </ul>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-pos-neg-parts"></div>

<h2>General Expectation</h2>

<div class="env-block definition">
    <div class="env-title">Definition (Expectation, General Case)</div>
    <div class="env-body">
        <p>For a random variable \\(X\\) on \\((\\Omega, \\mathcal{F}, P)\\), the <strong>expectation</strong> of \\(X\\) is defined as:</p>
        <p>\\[E[X] = E[X^+] - E[X^-],\\]</p>
        <p>provided that at least one of \\(E[X^+]\\) or \\(E[X^-]\\) is finite (so the subtraction is not \\(\\infty - \\infty\\)).</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition (Integrability)</div>
    <div class="env-body">
        <p>A random variable \\(X\\) is called <strong>integrable</strong> (or belongs to \\(L^1(\\Omega, \\mathcal{F}, P)\\)) if:</p>
        <p>\\[E[|X|] = E[X^+] + E[X^-] < \\infty.\\]</p>
        <p>The space \\(L^1\\) is a vector space: if \\(X, Y \\in L^1\\) and \\(a, b \\in \\mathbb{R}\\), then \\(aX + bY \\in L^1\\).</p>
    </div>
</div>

<div class="env-block warning">
    <div class="env-title">Warning: Existence vs. Integrability</div>
    <div class="env-body">
        <p>The expectation can <em>exist</em> without \\(X\\) being integrable. For example, if \\(E[X^+] = 3\\) and \\(E[X^-] = \\infty\\), then \\(E[X] = -\\infty\\) exists as an extended real number, but \\(X \\notin L^1\\). Integrability requires both parts to be finite.</p>
    </div>
</div>

<h2>Properties of General Expectation</h2>

<div class="env-block theorem">
    <div class="env-title">Theorem (Full Linearity)</div>
    <div class="env-body">
        <p>If \\(X, Y \\in L^1\\) and \\(a, b \\in \\mathbb{R}\\), then \\(aX + bY \\in L^1\\) and:</p>
        <p>\\[E[aX + bY] = aE[X] + bE[Y].\\]</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem (Triangle Inequality for Expectation)</div>
    <div class="env-body">
        <p>If \\(X \\in L^1\\), then \\(|E[X]| \\leq E[|X|]\\).</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>Since \\(-|X| \\leq X \\leq |X|\\), monotonicity gives \\(-E[|X|] \\leq E[X] \\leq E[|X|]\\), i.e., \\(|E[X]| \\leq E[|X|]\\). \\(\\square\\)</p>
    </div>
</div>

<h2>The \\(L^p\\) Spaces and Cauchy-Schwarz</h2>

<div class="env-block definition">
    <div class="env-title">Definition (\\(L^p\\) Space)</div>
    <div class="env-body">
        <p>For \\(1 \\leq p < \\infty\\), define \\(L^p(\\Omega, \\mathcal{F}, P)\\) as the space of random variables \\(X\\) with \\(E[|X|^p] < \\infty\\). The \\(L^p\\)-norm is:</p>
        <p>\\[\\|X\\|_p = (E[|X|^p])^{1/p}.\\]</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem (Cauchy-Schwarz Inequality)</div>
    <div class="env-body">
        <p>If \\(X, Y \\in L^2\\), then \\(XY \\in L^1\\) and:</p>
        <p>\\[|E[XY]| \\leq \\sqrt{E[X^2]} \\cdot \\sqrt{E[Y^2]} = \\|X\\|_2 \\cdot \\|Y\\|_2.\\]</p>
        <p>Equality holds if and only if \\(X\\) and \\(Y\\) are linearly dependent a.s.</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>If \\(\\|Y\\|_2 = 0\\), then \\(Y = 0\\) a.s. and both sides are zero. Otherwise, for any \\(t \\in \\mathbb{R}\\):</p>
        <p>\\[0 \\leq E[(X - tY)^2] = E[X^2] - 2tE[XY] + t^2 E[Y^2].\\]</p>
        <p>This quadratic in \\(t\\) is non-negative for all \\(t\\), so its discriminant is non-positive:</p>
        <p>\\[4(E[XY])^2 - 4E[X^2]E[Y^2] \\leq 0 \\implies (E[XY])^2 \\leq E[X^2]E[Y^2]. \\qquad \\square\\]</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-l1-region"></div>

<div class="env-block example">
    <div class="env-title">Example (\\(L^p\\) Inclusions on Probability Spaces)</div>
    <div class="env-body">
        <p>On a probability space (\\(P(\\Omega) = 1\\)), if \\(1 \\leq p \\leq q < \\infty\\), then \\(L^q \\subseteq L^p\\). This is because \\(|X|^p \\leq 1 + |X|^q\\) (since \\(P(\\Omega) < \\infty\\)), so \\(E[|X|^p] \\leq 1 + E[|X|^q] < \\infty\\). In particular, \\(L^2 \\subseteq L^1\\) on probability spaces.</p>
    </div>
</div>`,
            visualizations: [
                {
                    id: 'viz-pos-neg-parts',
                    title: 'Positive and Negative Parts of a Random Variable',
                    description: 'A function X is decomposed as X = X+ - X-. The blue region shows X+ (where X is positive) and the orange region shows X- (where X is negative, reflected above the axis).',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {width: 700, height: 400, scale: 40, originX: 80, originY: 200});
                        var ctx = viz.ctx;
                        var shift = 0;

                        VizEngine.createSlider(controls, 'Vertical shift', -3, 3, shift, 0.1, function(v) { shift = v; });

                        function f(x) {
                            return Math.sin(x * 1.2) * 2 + 0.3 * Math.cos(x * 2.5) + shift;
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            var xMin = -3, xMax = 8;

                            // Shade X+ region
                            viz.shadeBetween(
                                function(x) { return Math.max(f(x), 0); },
                                function() { return 0; },
                                xMin, xMax, viz.colors.blue + '44'
                            );

                            // Shade X- region
                            viz.shadeBetween(
                                function() { return 0; },
                                function(x) { return Math.min(f(x), 0); },
                                xMin, xMax, viz.colors.orange + '44'
                            );

                            // Draw the function
                            viz.drawFunction(f, xMin, xMax, viz.colors.white, 2);

                            // Draw X+ and X-
                            viz.drawFunction(function(x) { return Math.max(f(x), 0); }, xMin, xMax, viz.colors.blue, 1.5);
                            viz.drawFunction(function(x) { return Math.max(-f(x), 0); }, xMin, xMax, viz.colors.orange, 1.5, 200);

                            viz.screenText('X (white)    X+ (blue)    X- (orange)', viz.width / 2, 20, viz.colors.text, 13);
                            viz.screenText('X = X+ - X-,    |X| = X+ + X-', viz.width / 2, 42, viz.colors.white, 13);
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                },
                {
                    id: 'viz-l1-region',
                    title: 'Integrability and the \\(L^1\\) Condition',
                    description: 'A random variable is integrable (in L^1) when the total area under |X| is finite. The green shading shows the region that must have finite area. Adjust the tail parameter to see how heavy tails destroy integrability.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {width: 700, height: 400, scale: 40, originX: 80, originY: 300});
                        var ctx = viz.ctx;
                        var alpha = 2.5;

                        VizEngine.createSlider(controls, 'tail exponent a', 0.5, 4, alpha, 0.1, function(v) { alpha = v; });

                        function density(x) {
                            if (x <= 0) return 0;
                            return alpha * Math.pow(1 + x, -(alpha + 1));
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid();

                            var xMin = 0, xMax = 10;

                            // Shade area under |x|*f(x)
                            viz.shadeBetween(
                                function(x) { return x * density(x) * 5; },
                                function() { return 0; },
                                xMin, xMax, viz.colors.green + '33'
                            );

                            // Draw density
                            viz.drawFunction(function(x) { return density(x) * 5; }, xMin, xMax, viz.colors.teal, 2);

                            // Draw x * density
                            viz.drawFunction(function(x) { return x * density(x) * 5; }, xMin, xMax, viz.colors.green, 2);

                            viz.drawAxes();

                            // Compute E[|X|] numerically
                            var integral = 0;
                            var dx = 0.01;
                            for (var x = 0; x < 50; x += dx) {
                                integral += x * density(x) * dx;
                            }

                            var integrable = alpha > 1;
                            var eColor = integrable ? viz.colors.green : viz.colors.red;
                            viz.screenText('Pareto density: a = ' + alpha.toFixed(1), viz.width / 2, 20, viz.colors.white, 15);
                            viz.screenText('E[|X|] ' + (integrable ? '= ' + integral.toFixed(3) + ' < inf  (integrable)' : '= infinity  (NOT integrable)'), viz.width / 2, 42, eColor, 13);
                            viz.screenText('Teal: density f(x)    Green: x * f(x)', viz.width / 2, 62, viz.colors.text, 11);
                            viz.screenText('L^1 requires a > 1', viz.width / 2, 80, viz.colors.text, 11);
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Let \\(X\\) have the Cauchy distribution with density \\(f(x) = \\frac{1}{\\pi(1 + x^2)}\\). Show that \\(X \\notin L^1\\), i.e., \\(E[|X|] = \\infty\\).',
                    hint: 'Show that \\(\\int_0^\\infty \\frac{x}{\\pi(1+x^2)} dx = \\infty\\) by comparing with \\(\\int_1^\\infty \\frac{1}{2\\pi x} dx\\).',
                    solution: 'We have \\(E[|X|] = \\int_{-\\infty}^{\\infty} \\frac{|x|}{\\pi(1+x^2)} dx = \\frac{2}{\\pi} \\int_0^\\infty \\frac{x}{1+x^2} dx\\). For \\(x \\geq 1\\), \\(\\frac{x}{1+x^2} \\geq \\frac{x}{2x^2} = \\frac{1}{2x}\\). Since \\(\\int_1^\\infty \\frac{1}{2x} dx = \\infty\\), the integral diverges. Thus \\(E[|X|] = \\infty\\) and \\(X \\notin L^1\\). The Cauchy distribution has no finite mean.'
                },
                {
                    question: 'Prove that \\(L^2 \\subseteq L^1\\) on a probability space, using the Cauchy-Schwarz inequality directly.',
                    hint: 'Apply Cauchy-Schwarz with \\(Y = 1\\).',
                    solution: 'If \\(X \\in L^2\\), apply Cauchy-Schwarz: \\(E[|X|] = E[|X| \\cdot 1] \\leq \\sqrt{E[X^2]} \\cdot \\sqrt{E[1^2]} = \\|X\\|_2 \\cdot 1 < \\infty\\). Hence \\(X \\in L^1\\). More precisely, \\(\\|X\\|_1 \\leq \\|X\\|_2\\) on a probability space.'
                },
                {
                    question: 'Let \\(X \\in L^1\\). Show that for every \\(\\varepsilon > 0\\), there exists \\(M > 0\\) such that \\(E[|X| \\mathbf{1}_{\\{|X| > M\\}}] < \\varepsilon\\). (This is called <em>uniform integrability of a single random variable</em>.)',
                    hint: 'Write \\(E[|X|] = E[|X| \\mathbf{1}_{\\{|X| \\leq M\\}}] + E[|X| \\mathbf{1}_{\\{|X| > M\\}}]\\) and use that the first term increases to \\(E[|X|]\\).',
                    solution: 'Define \\(Y_M = |X| \\mathbf{1}_{\\{|X| > M\\}}\\). Then \\(Y_M \\geq 0\\), \\(Y_M \\leq |X| \\in L^1\\), and \\(Y_M \\downarrow 0\\) pointwise as \\(M \\to \\infty\\). By the Dominated Convergence Theorem (or by direct argument since \\(E[|X|] = E[|X| \\mathbf{1}_{\\{|X| \\leq M\\}}] + E[Y_M]\\) and \\(E[|X| \\mathbf{1}_{\\{|X| \\leq M\\}}] \\uparrow E[|X|]\\) by MCT), we get \\(E[Y_M] \\to 0\\). So for any \\(\\varepsilon > 0\\), choose \\(M\\) large enough that \\(E[Y_M] < \\varepsilon\\).'
                },
                {
                    question: 'Let \\(X, Y \\in L^2\\) with \\(E[X] = E[Y] = 0\\). Show that \\(|E[XY]| \\leq \\frac{1}{2}(E[X^2] + E[Y^2])\\). When does equality hold?',
                    hint: 'Use the AM-GM inequality \\(ab \\leq (a^2 + b^2)/2\\).',
                    solution: 'By Cauchy-Schwarz, \\(|E[XY]| \\leq \\sqrt{E[X^2] \\cdot E[Y^2]}\\). By AM-GM, \\(\\sqrt{E[X^2] \\cdot E[Y^2]} \\leq \\frac{E[X^2] + E[Y^2]}{2}\\). Equality in AM-GM holds iff \\(E[X^2] = E[Y^2]\\), and equality in Cauchy-Schwarz holds iff \\(X = cY\\) a.s. for some \\(c\\). Combined: equality holds iff \\(X = \\pm Y\\) a.s.'
                }
            ]
        },

        // ============================================================
        // SECTION 4: Monotone Convergence and Fatou's Lemma
        // ============================================================
        {
            id: 'ch04-sec04',
            title: 'Monotone Convergence and Fatou\'s Lemma',
            content: `
<div class="env-block intuition">
    <div class="env-title">Swapping Limits and Integrals</div>
    <div class="env-body">
        <p>One of the central problems in analysis is: when can we exchange a limit and an integral? The Monotone Convergence Theorem gives a clean answer for increasing sequences: if \\(X_n \\uparrow X\\), then \\(E[X_n] \\uparrow E[X]\\). No extra conditions are needed beyond monotonicity and non-negativity. Fatou's lemma handles the general non-negative case with an inequality.</p>
    </div>
</div>

<p class="section-roadmap"><strong>Section goal:</strong> State and prove the Monotone Convergence Theorem and Fatou's Lemma, and illustrate their applications.</p>

<h2>The Monotone Convergence Theorem</h2>

<div class="env-block theorem">
    <div class="env-title">Theorem (Monotone Convergence Theorem, MCT)</div>
    <div class="env-body">
        <p>Let \\((X_n)_{n \\geq 1}\\) be a sequence of non-negative random variables with \\(X_n \\uparrow X\\) a.s. (i.e., \\(0 \\leq X_1 \\leq X_2 \\leq \\cdots\\) and \\(X_n(\\omega) \\to X(\\omega)\\) for a.e. \\(\\omega\\)). Then:</p>
        <p>\\[E[X] = \\lim_{n \\to \\infty} E[X_n].\\]</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof Sketch</div>
    <div class="env-body">
        <p><strong>Step 1 (\\(\\leq\\)):</strong> Since \\(X_n \\leq X\\) for all \\(n\\), monotonicity of expectation gives \\(E[X_n] \\leq E[X]\\). The sequence \\((E[X_n])\\) is increasing and bounded above, so \\(\\lim E[X_n] \\leq E[X]\\).</p>
        <p><strong>Step 2 (\\(\\geq\\)):</strong> Let \\(Y\\) be any simple function with \\(0 \\leq Y \\leq X\\), and fix \\(0 < \\alpha < 1\\). Define \\(A_n = \\{X_n \\geq \\alpha Y\\}\\). Then \\(A_n \\uparrow \\Omega\\) (since \\(X_n \\uparrow X \\geq Y > \\alpha Y\\) wherever \\(Y > 0\\)). We have:</p>
        <p>\\[E[X_n] \\geq E[X_n \\cdot \\mathbf{1}_{A_n}] \\geq \\alpha \\, E[Y \\cdot \\mathbf{1}_{A_n}].\\]</p>
        <p>As \\(n \\to \\infty\\), the continuity of the set function \\(A \\mapsto \\int Y \\, dP\\) gives \\(E[Y \\cdot \\mathbf{1}_{A_n}] \\to E[Y]\\). Thus \\(\\lim E[X_n] \\geq \\alpha E[Y]\\). Let \\(\\alpha \\uparrow 1\\), then take the supremum over all simple \\(Y \\leq X\\). \\(\\square\\)</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-mct"></div>

<div class="env-block corollary">
    <div class="env-title">Corollary (Series of Non-negative Random Variables)</div>
    <div class="env-body">
        <p>If \\(X_1, X_2, \\ldots \\geq 0\\), then:</p>
        <p>\\[E\\left[\\sum_{n=1}^{\\infty} X_n\\right] = \\sum_{n=1}^{\\infty} E[X_n].\\]</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>Apply MCT with \\(S_n = \\sum_{k=1}^n X_k \\uparrow \\sum_{k=1}^\\infty X_k\\). Then \\(E[S_n] = \\sum_{k=1}^n E[X_k]\\) by linearity. \\(\\square\\)</p>
    </div>
</div>

<h2>Fatou's Lemma</h2>

<div class="env-block lemma">
    <div class="env-title">Lemma (Fatou's Lemma)</div>
    <div class="env-body">
        <p>Let \\((X_n)_{n \\geq 1}\\) be a sequence of non-negative random variables. Then:</p>
        <p>\\[E\\left[\\liminf_{n \\to \\infty} X_n\\right] \\leq \\liminf_{n \\to \\infty} E[X_n].\\]</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>Define \\(Y_n = \\inf_{k \\geq n} X_k\\). Then \\(Y_n \\leq X_n\\) and \\(Y_n \\uparrow \\liminf X_n\\). By MCT:</p>
        <p>\\[E\\left[\\liminf X_n\\right] = \\lim_{n \\to \\infty} E[Y_n] \\leq \\liminf_{n \\to \\infty} E[X_n],\\]</p>
        <p>where the inequality uses \\(E[Y_n] \\leq E[X_n]\\). \\(\\square\\)</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-fatou"></div>

<div class="env-block warning">
    <div class="env-title">Warning: Fatou's Inequality Can Be Strict</div>
    <div class="env-body">
        <p>Define \\(X_n = n \\cdot \\mathbf{1}_{(0, 1/n)}\\) on \\([0, 1]\\) with Lebesgue measure. Then \\(X_n \\to 0\\) a.e., so \\(E[\\liminf X_n] = 0\\). But \\(E[X_n] = n \\cdot (1/n) = 1\\) for all \\(n\\), so \\(\\liminf E[X_n] = 1\\). The inequality \\(0 < 1\\) is strict. The "mass escapes" either to infinity or concentrates on shrinking sets.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Application: Borel-Cantelli Lemma (First Part)</div>
    <div class="env-body">
        <p>Let \\(A_1, A_2, \\ldots\\) be events with \\(\\sum P(A_n) < \\infty\\). Then \\(P(\\limsup A_n) = 0\\). Proof using expectation: let \\(X = \\sum_{n=1}^\\infty \\mathbf{1}_{A_n}\\). By MCT, \\(E[X] = \\sum P(A_n) < \\infty\\), so \\(X < \\infty\\) a.s. (by the result from Section 2). But \\(\\{X = \\infty\\} = \\limsup A_n\\). Hence \\(P(\\limsup A_n) = 0\\).</p>
    </div>
</div>`,
            visualizations: [
                {
                    id: 'viz-mct',
                    title: 'Monotone Convergence Theorem',
                    description: 'An increasing sequence of non-negative functions X_n converges upward to X. The expectations (areas under the curves) converge to E[X]. Watch how the approximations tighten as n increases.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {width: 700, height: 400, scale: 45, originX: 60, originY: 350});
                        var ctx = viz.ctx;
                        var nVal = 1;

                        VizEngine.createSlider(controls, 'n', 1, 20, nVal, 1, function(v) { nVal = Math.round(v); });

                        function targetF(x) {
                            if (x < 0) return 0;
                            return 2 * x * Math.exp(-x);
                        }

                        function approxF(x, n) {
                            if (x < 0) return 0;
                            var val = targetF(x);
                            // Truncate at n and round down to k/2^n
                            if (val >= n) return n;
                            var twoN = Math.pow(2, Math.min(n, 10));
                            return Math.floor(val * twoN) / twoN;
                        }

                        function draw() {
                            viz.clear();
                            var xMin = 0, xMax = 10;

                            // Shade area under X_n
                            viz.shadeBetween(
                                function(x) { return approxF(x, nVal); },
                                function() { return 0; },
                                xMin, xMax, viz.colors.blue + '33'
                            );

                            // Draw X_n
                            viz.drawFunction(function(x) { return approxF(x, nVal); }, xMin, xMax, viz.colors.blue, 2.5);

                            // Draw target X
                            viz.drawFunction(targetF, xMin, xMax, viz.colors.white, 1.5);

                            viz.drawAxes();

                            // Compute E[X_n] numerically
                            var eXn = 0, eX = 0;
                            var dx = 0.01;
                            for (var x = 0; x < xMax; x += dx) {
                                eXn += approxF(x, nVal) * dx;
                                eX += targetF(x) * dx;
                            }

                            viz.screenText('MCT: X_n increases to X  =>  E[X_n] increases to E[X]', viz.width / 2, 20, viz.colors.white, 14);
                            viz.screenText('n = ' + nVal + '    E[X_n] = ' + eXn.toFixed(4) + '    E[X] = ' + eX.toFixed(4), viz.width / 2, 42, viz.colors.teal, 13);
                            viz.screenText('White: target X = 2xe^(-x)    Blue: X_n (simple approx)', viz.width / 2, 62, viz.colors.text, 11);
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                },
                {
                    id: 'viz-fatou',
                    title: 'Fatou\'s Lemma: Strict Inequality',
                    description: 'The sequence X_n = n * 1_{(0, 1/n)} concentrates mass on a shrinking interval. Each X_n has E[X_n] = 1, but the pointwise limit is 0 a.e. Fatou says E[lim inf X_n] <= lim inf E[X_n], and here 0 < 1.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {width: 700, height: 400, scale: 50, originX: 60, originY: 350});
                        var ctx = viz.ctx;
                        var nVal = 2;

                        VizEngine.createSlider(controls, 'n', 1, 30, nVal, 1, function(v) { nVal = Math.round(v); });

                        function draw() {
                            viz.clear();

                            var xMax = 3;

                            // Draw X_n = n * 1_{(0, 1/n)}
                            var invN = 1 / nVal;
                            var height = nVal;
                            var displayH = Math.min(height, 5.5);

                            // Shaded rectangle
                            var s1 = viz.toScreen(0, displayH);
                            var s2 = viz.toScreen(invN, 0);
                            ctx.fillStyle = viz.colors.orange + '55';
                            ctx.fillRect(s1[0], s1[1], s2[0] - s1[0], s2[1] - s1[1]);
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 2;
                            ctx.strokeRect(s1[0], s1[1], s2[0] - s1[0], s2[1] - s1[1]);

                            // Axes and zero line
                            viz.drawSegment(-0.5, 0, xMax, 0, viz.colors.axis, 1.5);
                            viz.drawSegment(0, -0.3, 0, 6, viz.colors.axis, 1.5);

                            // Arrow if truncated
                            if (height > 5.5) {
                                var arrowX = invN / 2;
                                var topS = viz.toScreen(arrowX, 5.5);
                                ctx.fillStyle = viz.colors.orange;
                                ctx.beginPath();
                                ctx.moveTo(topS[0], topS[1] - 10);
                                ctx.lineTo(topS[0] - 5, topS[1]);
                                ctx.lineTo(topS[0] + 5, topS[1]);
                                ctx.closePath();
                                ctx.fill();
                                viz.drawText('h=' + nVal, arrowX, 6.2, viz.colors.orange, 11);
                            }

                            // Area label
                            var area = nVal * invN;
                            viz.drawText('Area = ' + area.toFixed(1), invN / 2, displayH / 2, viz.colors.white, 12);

                            viz.screenText('X_n = ' + nVal + ' * 1_{(0, ' + (1/nVal).toFixed(4) + ')}', viz.width / 2, 20, viz.colors.orange, 15);
                            viz.screenText('E[X_n] = ' + nVal + ' * 1/' + nVal + ' = 1    for all n', viz.width / 2, 42, viz.colors.white, 13);
                            viz.screenText('But X_n -> 0 a.e., so E[lim inf X_n] = 0 < 1 = lim inf E[X_n]', viz.width / 2, 62, viz.colors.red, 12);
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Let \\(X_n = (1 - 1/n)^n \\mathbf{1}_{[0,n]}\\) on \\((\\mathbb{R}, \\mathcal{B}, \\lambda)\\) where \\(\\lambda\\) is Lebesgue measure. Compute \\(\\lim E[X_n]\\) using the MCT.',
                    hint: 'Note \\((1-1/n)^n \\leq e^{-1}\\) and the sequence is not exactly monotone. Try finding a monotone minorant, or use the fact that \\((1-1/n)^n \\uparrow e^{-1}\\).',
                    solution: 'The sequence \\(X_n(x) = (1-1/n)^n \\mathbf{1}_{[0,n]}(x)\\) converges pointwise to \\(e^{-1} \\cdot \\mathbf{1}_{[0,\\infty)}(x) = e^{-1}\\) for \\(x \\geq 0\\). However, this is not directly amenable to MCT since the sequence is not monotone. Instead, note \\(X_n \\leq e^{-1} \\mathbf{1}_{[0,\\infty)} = e^{-1}\\), and \\(E[X_n] = (1-1/n)^n \\cdot n\\). As \\(n \\to \\infty\\), \\((1-1/n)^n \\to e^{-1}\\) so \\(E[X_n] \\approx n/e \\to \\infty\\). Actually, this diverges. Let us reconsider: on a probability space \\([0,1]\\), \\(E[X_n] = (1-1/n)^n \\cdot \\min(1, n) = (1-1/n)^n \\to e^{-1}\\).'
                },
                {
                    question: 'Use MCT to prove that if \\(X \\geq 0\\) and \\(E[X] = 0\\), then \\(X = 0\\) a.s.',
                    hint: 'Consider \\(A_n = \\{X \\geq 1/n\\}\\) and use Markov plus continuity of probability.',
                    solution: 'We have \\(\\{X > 0\\} = \\bigcup_{n=1}^\\infty \\{X \\geq 1/n\\}\\). By Markov, \\(P(X \\geq 1/n) \\leq nE[X] = 0\\). So \\(P(X \\geq 1/n) = 0\\) for all \\(n\\). By countable subadditivity, \\(P(X > 0) \\leq \\sum_{n=1}^\\infty P(X \\geq 1/n) = 0\\). Hence \\(X = 0\\) a.s.'
                },
                {
                    question: 'Give an example showing that Fatou\'s lemma can fail without the non-negativity assumption.',
                    hint: 'Try \\(X_n = -n \\cdot \\mathbf{1}_{(0,1/n)}\\) on \\([0,1]\\).',
                    solution: 'Let \\(X_n = -n \\cdot \\mathbf{1}_{(0,1/n)}\\) on \\(([0,1], \\mathcal{B}, \\lambda)\\). Then \\(X_n \\to 0\\) a.e., so \\(\\liminf X_n = 0\\) and \\(E[\\liminf X_n] = 0\\). But \\(E[X_n] = -n \\cdot (1/n) = -1\\) for all \\(n\\), so \\(\\liminf E[X_n] = -1\\). Now \\(E[\\liminf X_n] = 0 > -1 = \\liminf E[X_n]\\), which violates the Fatou inequality direction. Fatou requires non-negativity (or a dominating lower bound).'
                },
                {
                    question: '(Reverse Fatou) Let \\(X_n\\) be random variables with \\(X_n \\leq Y\\) a.s. for some \\(Y \\in L^1\\). Show that \\(\\limsup_{n \\to \\infty} E[X_n] \\leq E\\left[\\limsup_{n \\to \\infty} X_n\\right]\\).',
                    hint: 'Apply Fatou to the non-negative sequence \\(Y - X_n \\geq 0\\).',
                    solution: 'Since \\(Y - X_n \\geq 0\\), Fatou gives \\(E[\\liminf(Y - X_n)] \\leq \\liminf E[Y - X_n]\\). The left side is \\(E[Y - \\limsup X_n] = E[Y] - E[\\limsup X_n]\\). The right side is \\(E[Y] - \\limsup E[X_n]\\). Therefore \\(E[Y] - E[\\limsup X_n] \\leq E[Y] - \\limsup E[X_n]\\), giving \\(\\limsup E[X_n] \\leq E[\\limsup X_n]\\).'
                }
            ]
        },

        // ============================================================
        // SECTION 5: Dominated Convergence Theorem
        // ============================================================
        {
            id: 'ch04-sec05',
            title: 'Dominated Convergence Theorem',
            content: `
<div class="env-block intuition">
    <div class="env-title">The Most Useful Convergence Theorem</div>
    <div class="env-body">
        <p>The Dominated Convergence Theorem (DCT) is arguably the most frequently used result in probability and analysis. It says: if a sequence \\(X_n \\to X\\) pointwise and all the \\(X_n\\) are "sandwiched" by an integrable function \\(|X_n| \\leq Y\\) with \\(E[Y] < \\infty\\), then \\(\\lim E[X_n] = E[X]\\). Unlike MCT, it handles signed random variables and does not require monotonicity.</p>
    </div>
</div>

<p class="section-roadmap"><strong>Section goal:</strong> State and prove the Dominated Convergence Theorem, demonstrate its use in computing expectations, and present the layer cake representation formula.</p>

<h2>The Dominated Convergence Theorem</h2>

<div class="env-block theorem">
    <div class="env-title">Theorem (Lebesgue Dominated Convergence Theorem, DCT)</div>
    <div class="env-body">
        <p>Let \\(X_n, X\\) be random variables with \\(X_n \\to X\\) a.s. Suppose there exists \\(Y \\in L^1\\) such that \\(|X_n| \\leq Y\\) a.s. for all \\(n\\). Then:</p>
        <ol>
            <li>\\(X \\in L^1\\),</li>
            <li>\\(E[X_n] \\to E[X]\\),</li>
            <li>\\(E[|X_n - X|] \\to 0\\).</li>
        </ol>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p><strong>Step 1:</strong> Since \\(|X| = \\lim |X_n| \\leq Y\\), we have \\(X \\in L^1\\).</p>
        <p><strong>Step 2:</strong> The key step uses Fatou's lemma. Define \\(Z_n = 2Y - |X_n - X| \\geq 0\\). Since \\(|X_n - X| \\leq |X_n| + |X| \\leq 2Y\\), indeed \\(Z_n \\geq 0\\). Apply Fatou to \\((Z_n)\\):</p>
        <p>\\[E[\\liminf Z_n] \\leq \\liminf E[Z_n].\\]</p>
        <p>Since \\(X_n \\to X\\) a.s., \\(|X_n - X| \\to 0\\) a.s., so \\(\\liminf Z_n = 2Y\\) a.s. Hence:</p>
        <p>\\[E[2Y] \\leq \\liminf(E[2Y] - E[|X_n - X|]) = E[2Y] - \\limsup E[|X_n - X|].\\]</p>
        <p>Since \\(E[2Y] < \\infty\\), we can subtract it: \\(0 \\leq -\\limsup E[|X_n - X|]\\), giving \\(\\limsup E[|X_n - X|] \\leq 0\\). Since \\(E[|X_n - X|] \\geq 0\\), we conclude \\(E[|X_n - X|] \\to 0\\).</p>
        <p><strong>Step 3:</strong> By the triangle inequality, \\(|E[X_n] - E[X]| = |E[X_n - X]| \\leq E[|X_n - X|] \\to 0\\). \\(\\square\\)</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-dct"></div>

<h2>Applications of DCT</h2>

<div class="env-block example">
    <div class="env-title">Example (Computing \\(E[X]\\) via DCT)</div>
    <div class="env-body">
        <p>Let \\(X \\sim \\text{Exp}(1)\\) with density \\(e^{-x}\\) on \\([0, \\infty)\\). To compute \\(E[X]\\), truncate: let \\(X_n = X \\cdot \\mathbf{1}_{[0,n]}\\). Then \\(X_n \\uparrow X\\) and \\(|X_n| \\leq X\\). By MCT (or DCT after establishing \\(X \\in L^1\\)):</p>
        <p>\\[E[X] = \\lim_{n \\to \\infty} \\int_0^n x e^{-x} dx = \\lim_{n \\to \\infty} \\left[-xe^{-x} - e^{-x}\\right]_0^n = \\lim_{n \\to \\infty} (1 - (n+1)e^{-n}) = 1.\\]</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example (Differentiating Under the Integral)</div>
    <div class="env-body">
        <p>Let \\(f(t) = E[e^{tX}]\\) where \\(X \\sim \\text{Exp}(1)\\) and \\(t < 1\\). To show \\(f'(t) = E[Xe^{tX}]\\), consider:</p>
        <p>\\[\\frac{f(t+h) - f(t)}{h} = E\\left[\\frac{e^{(t+h)X} - e^{tX}}{h}\\right].\\]</p>
        <p>The integrand converges pointwise to \\(Xe^{tX}\\). For \\(|h|\\) small enough (so \\(t + h < (1+t)/2 + 1/2\\)), the mean value theorem gives a dominating function \\(|X| e^{sX}\\) for some \\(s < 1\\), which is integrable. By DCT, \\(f'(t) = E[Xe^{tX}]\\).</p>
    </div>
</div>

<h2>The Layer Cake Formula</h2>

<div class="env-block theorem">
    <div class="env-title">Theorem (Layer Cake Representation)</div>
    <div class="env-body">
        <p>For a non-negative random variable \\(X \\geq 0\\):</p>
        <p>\\[E[X] = \\int_0^{\\infty} P(X > t) \\, dt.\\]</p>
        <p>More generally, if \\(g: [0, \\infty) \\to [0, \\infty)\\) is increasing and differentiable with \\(g(0) = 0\\):</p>
        <p>\\[E[g(X)] = \\int_0^{\\infty} g'(t) \\, P(X > t) \\, dt.\\]</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof (Layer Cake)</div>
    <div class="env-body">
        <p>Write \\(X(\\omega) = \\int_0^{\\infty} \\mathbf{1}_{\\{X(\\omega) > t\\}} \\, dt\\) (this is just the identity \\(a = \\int_0^a 1 \\, dt\\)). Taking expectations and applying Fubini-Tonelli (justified since the integrand is non-negative):</p>
        <p>\\[E[X] = E\\left[\\int_0^{\\infty} \\mathbf{1}_{\\{X > t\\}} dt\\right] = \\int_0^{\\infty} E[\\mathbf{1}_{\\{X > t\\}}] \\, dt = \\int_0^{\\infty} P(X > t) \\, dt. \\qquad \\square\\]</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-layer-cake"></div>

<div class="env-block example">
    <div class="env-title">Example (Layer Cake for Variance)</div>
    <div class="env-body">
        <p>Using \\(g(x) = x^2\\) (so \\(g'(t) = 2t\\)), the layer cake formula gives:</p>
        <p>\\[E[X^2] = \\int_0^{\\infty} 2t \\, P(X > t) \\, dt.\\]</p>
        <p>For \\(X \\sim \\text{Exp}(\\lambda)\\), \\(P(X > t) = e^{-\\lambda t}\\), so \\(E[X^2] = \\int_0^\\infty 2t e^{-\\lambda t} dt = 2/\\lambda^2\\), giving \\(\\text{Var}(X) = 2/\\lambda^2 - 1/\\lambda^2 = 1/\\lambda^2\\).</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Summary of Convergence Theorems</div>
    <div class="env-body">
        <p>Here is a comparison of the three main convergence tools:</p>
        <table style="width:100%; border-collapse:collapse; margin:10px 0;">
            <tr style="border-bottom:1px solid #30363d;">
                <th style="text-align:left; padding:4px 8px;">Theorem</th>
                <th style="text-align:left; padding:4px 8px;">Conditions</th>
                <th style="text-align:left; padding:4px 8px;">Conclusion</th>
            </tr>
            <tr style="border-bottom:1px solid #1a1a40;">
                <td style="padding:4px 8px;">MCT</td>
                <td style="padding:4px 8px;">\\(0 \\leq X_n \\uparrow X\\)</td>
                <td style="padding:4px 8px;">\\(E[X_n] \\to E[X]\\) (possibly \\(\\infty\\))</td>
            </tr>
            <tr style="border-bottom:1px solid #1a1a40;">
                <td style="padding:4px 8px;">Fatou</td>
                <td style="padding:4px 8px;">\\(X_n \\geq 0\\)</td>
                <td style="padding:4px 8px;">\\(E[\\liminf X_n] \\leq \\liminf E[X_n]\\)</td>
            </tr>
            <tr>
                <td style="padding:4px 8px;">DCT</td>
                <td style="padding:4px 8px;">\\(X_n \\to X\\) a.s., \\(|X_n| \\leq Y \\in L^1\\)</td>
                <td style="padding:4px 8px;">\\(E[X_n] \\to E[X]\\), \\(E[|X_n - X|] \\to 0\\)</td>
            </tr>
        </table>
    </div>
</div>`,
            visualizations: [
                {
                    id: 'viz-dct',
                    title: 'Dominated Convergence Theorem',
                    description: 'The sequence X_n converges pointwise to X, and all are bounded by the integrable dominating function Y (dashed red). DCT guarantees E[X_n] converges to E[X].',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {width: 700, height: 400, scale: 45, originX: 60, originY: 350});
                        var ctx = viz.ctx;
                        var nVal = 1;

                        VizEngine.createSlider(controls, 'n', 1, 30, nVal, 1, function(v) { nVal = Math.round(v); });

                        // Target function
                        function target(x) {
                            if (x <= 0) return 0;
                            return Math.sin(x) * Math.exp(-x / 3);
                        }

                        // Approximation: perturbed version
                        function approx(x, n) {
                            if (x <= 0) return 0;
                            return (Math.sin(x) + Math.sin(n * x) / n) * Math.exp(-x / 3);
                        }

                        // Dominating function
                        function dominator(x) {
                            if (x <= 0) return 0;
                            return 2 * Math.exp(-x / 3);
                        }

                        function draw() {
                            viz.clear();
                            var xMin = 0, xMax = 12;

                            // Shade dominating region
                            viz.shadeBetween(dominator, function(x) { return -dominator(x); }, xMin, xMax, viz.colors.red + '11');

                            // Draw dominating function
                            viz.drawFunction(dominator, xMin, xMax, viz.colors.red, 1, 200);
                            viz.drawFunction(function(x) { return -dominator(x); }, xMin, xMax, viz.colors.red, 1, 200);

                            // Draw X_n
                            viz.drawFunction(function(x) { return approx(x, nVal); }, xMin, xMax, viz.colors.blue, 2.5);

                            // Draw target X
                            viz.drawFunction(target, xMin, xMax, viz.colors.white, 1.5);

                            viz.drawAxes();

                            // Compute integrals numerically
                            var eXn = 0, eX = 0;
                            var dx = 0.02;
                            for (var x = 0; x < xMax; x += dx) {
                                eXn += approx(x, nVal) * dx;
                                eX += target(x) * dx;
                            }

                            viz.screenText('DCT: |X_n| <= Y in L^1, X_n -> X  =>  E[X_n] -> E[X]', viz.width / 2, 16, viz.colors.white, 14);
                            viz.screenText('n = ' + nVal + '    E[X_n] = ' + eXn.toFixed(4) + '    E[X] = ' + eX.toFixed(4) + '    |diff| = ' + Math.abs(eXn - eX).toFixed(5), viz.width / 2, 38, viz.colors.teal, 12);
                            viz.screenText('White: X    Blue: X_n    Red envelope: dominator Y', viz.width / 2, 56, viz.colors.text, 11);
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                },
                {
                    id: 'viz-layer-cake',
                    title: 'Layer Cake Formula',
                    description: 'E[X] = integral of P(X > t) from 0 to infinity. For each horizontal level t, we measure how much probability mass lies above t. The total is the expectation. The left panel shows the density; the right panel shows the survival function P(X > t) whose area equals E[X].',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {width: 700, height: 400, scale: 1, originX: 0, originY: 0});
                        var ctx = viz.ctx;
                        var lambda = 1.0;

                        VizEngine.createSlider(controls, 'lambda', 0.3, 3, lambda, 0.1, function(v) { lambda = v; });

                        function draw() {
                            viz.clear();
                            var W = viz.width, H = viz.height;
                            var leftW = W * 0.45, rightW = W * 0.45;
                            var leftX = 30, rightX = W * 0.52;
                            var plotH = H - 80;
                            var baseY = H - 40;
                            var xMaxDens = 5, yMaxDens = lambda * 1.3;
                            var tMax = 5;

                            // Left panel: density
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '13px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Density f(x) = lambda * exp(-lambda x)', leftX + leftW / 2, 16);

                            // Left axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.moveTo(leftX, baseY);
                            ctx.lineTo(leftX + leftW, baseY);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(leftX, baseY);
                            ctx.lineTo(leftX, baseY - plotH);
                            ctx.stroke();

                            // Draw density and shade
                            ctx.fillStyle = viz.colors.teal + '33';
                            ctx.beginPath();
                            ctx.moveTo(leftX, baseY);
                            for (var i = 0; i <= 200; i++) {
                                var x = xMaxDens * i / 200;
                                var y = lambda * Math.exp(-lambda * x);
                                var px = leftX + (x / xMaxDens) * leftW;
                                var py = baseY - (y / yMaxDens) * plotH;
                                ctx.lineTo(px, py);
                            }
                            ctx.lineTo(leftX + leftW, baseY);
                            ctx.closePath();
                            ctx.fill();

                            // Density curve
                            ctx.strokeStyle = viz.colors.teal;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var i = 0; i <= 200; i++) {
                                var x = xMaxDens * i / 200;
                                var y = lambda * Math.exp(-lambda * x);
                                var px = leftX + (x / xMaxDens) * leftW;
                                var py = baseY - (y / yMaxDens) * plotH;
                                if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            // Right panel: P(X > t) = exp(-lambda t)
                            ctx.fillStyle = viz.colors.text;
                            ctx.textAlign = 'center';
                            ctx.fillText('P(X > t) = exp(-lambda t)', rightX + rightW / 2, 16);

                            // Right axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.moveTo(rightX, baseY);
                            ctx.lineTo(rightX + rightW, baseY);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(rightX, baseY);
                            ctx.lineTo(rightX, baseY - plotH);
                            ctx.stroke();

                            // Shade area = E[X]
                            ctx.fillStyle = viz.colors.orange + '44';
                            ctx.beginPath();
                            ctx.moveTo(rightX, baseY);
                            for (var i = 0; i <= 200; i++) {
                                var t = tMax * i / 200;
                                var surv = Math.exp(-lambda * t);
                                var px = rightX + (t / tMax) * rightW;
                                var py = baseY - surv * plotH;
                                ctx.lineTo(px, py);
                            }
                            ctx.lineTo(rightX + rightW, baseY);
                            ctx.closePath();
                            ctx.fill();

                            // Survival curve
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var i = 0; i <= 200; i++) {
                                var t = tMax * i / 200;
                                var surv = Math.exp(-lambda * t);
                                var px = rightX + (t / tMax) * rightW;
                                var py = baseY - surv * plotH;
                                if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            // Labels
                            var EX = 1 / lambda;
                            ctx.fillStyle = viz.colors.axis;
                            ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('x', leftX + leftW + 10, baseY + 4);
                            ctx.fillText('t', rightX + rightW + 10, baseY + 4);
                            ctx.fillText('0', leftX - 8, baseY + 4);
                            ctx.fillText('0', rightX - 8, baseY + 4);
                            ctx.fillText('1', rightX - 10, baseY - plotH + 4);

                            ctx.fillStyle = viz.colors.white;
                            ctx.font = '15px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('E[X] = area under P(X > t) = 1/lambda = ' + EX.toFixed(3), W / 2, H - 10);
                            ctx.fillStyle = viz.colors.orange;
                            ctx.font = '13px -apple-system,sans-serif';
                            ctx.fillText('lambda = ' + lambda.toFixed(1), W / 2, 36);
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Let \\(X_n = n \\sin(X/n)\\) where \\(X \\in L^1\\). Show that \\(E[X_n] \\to E[X]\\) using DCT.',
                    hint: 'Show \\(X_n \\to X\\) pointwise (use \\(\\sin(u)/u \\to 1\\) as \\(u \\to 0\\)) and find an integrable dominator using \\(|\\sin(u)| \\leq |u|\\).',
                    solution: 'For fixed \\(\\omega\\), \\(X_n(\\omega) = n \\sin(X(\\omega)/n)\\). As \\(n \\to \\infty\\), \\(X_n(\\omega) = X(\\omega) \\cdot \\frac{\\sin(X(\\omega)/n)}{X(\\omega)/n} \\to X(\\omega) \\cdot 1 = X(\\omega)\\). For the dominator: \\(|X_n| = n|\\sin(X/n)| \\leq n \\cdot |X/n| = |X|\\) since \\(|\\sin u| \\leq |u|\\). Since \\(X \\in L^1\\), \\(|X|\\) is the integrable dominator. By DCT, \\(E[X_n] \\to E[X]\\).'
                },
                {
                    question: 'Use the layer cake formula to compute \\(E[X^3]\\) where \\(X \\sim \\text{Uniform}(0, 1)\\).',
                    hint: 'Apply the generalized formula with \\(g(x) = x^3\\), so \\(g\'(t) = 3t^2\\), and \\(P(X > t) = \\max(1 - t, 0)\\) for \\(t \\geq 0\\).',
                    solution: 'By the layer cake formula, \\(E[X^3] = \\int_0^\\infty 3t^2 P(X > t) \\, dt = \\int_0^1 3t^2 (1 - t) \\, dt = \\int_0^1 (3t^2 - 3t^3) \\, dt = [t^3 - 3t^4/4]_0^1 = 1 - 3/4 = 1/4\\). This matches the direct computation \\(E[X^3] = \\int_0^1 x^3 dx = 1/4\\).'
                },
                {
                    question: 'Let \\(f_n(x) = \\frac{n}{1 + n^2 x^2}\\) for \\(x \\in [0, 1]\\). Compute \\(\\lim_{n \\to \\infty} \\int_0^1 f_n(x) dx\\). Can you use DCT? Why or why not?',
                    hint: 'Compute the integral directly. For DCT, try to find a dominator; note \\(\\sup_n f_n(x)\\) near \\(x = 0\\).',
                    solution: 'Direct computation: \\(\\int_0^1 \\frac{n}{1+n^2x^2} dx = [\\arctan(nx)]_0^1 = \\arctan(n) \\to \\pi/2\\). However, \\(f_n(x) \\to 0\\) for every \\(x > 0\\), and \\(f_n(0) = n \\to \\infty\\). So the pointwise limit is \\(f(x) = 0\\) a.e., but \\(\\int f = 0 \\neq \\pi/2\\). DCT fails because there is no integrable dominator: \\(\\sup_n f_n(x) = \\sup_n \\frac{n}{1 + n^2 x^2}\\), and for each \\(x > 0\\) this supremum is achieved near \\(n \\approx 1/x\\), giving \\(\\sup_n f_n(x) \\approx 1/(2x)\\), which is not integrable on \\([0,1]\\).'
                },
                {
                    question: 'Let \\(X \\geq 0\\) with \\(E[X] < \\infty\\). Show that \\(E[X] = \\sum_{n=0}^{\\infty} P(X > n)\\) when \\(X\\) is integer-valued.',
                    hint: 'Use the layer cake formula and the fact that \\(P(X > t) = P(X > \\lfloor t \\rfloor)\\) for integer-valued \\(X\\).',
                    solution: 'By the layer cake formula, \\(E[X] = \\int_0^\\infty P(X > t) dt\\). Since \\(X\\) is integer-valued, \\(P(X > t) = P(X \\geq \\lfloor t \\rfloor + 1) = P(X > \\lfloor t \\rfloor)\\), which is constant on each interval \\([n, n+1)\\). Therefore \\(\\int_0^\\infty P(X > t) dt = \\sum_{n=0}^\\infty \\int_n^{n+1} P(X > n) dt = \\sum_{n=0}^\\infty P(X > n)\\). Alternatively, \\(X = \\sum_{n=0}^\\infty \\mathbf{1}_{\\{X > n\\}}\\), take expectations and use MCT.'
                },
                {
                    question: 'Prove the <em>Scheffe Lemma</em>: if \\(f_n, f \\geq 0\\), \\(f_n \\to f\\) a.e., and \\(\\int f_n \\to \\int f < \\infty\\), then \\(\\int |f_n - f| \\to 0\\).',
                    hint: 'Write \\(|f_n - f| = 2(f_n - f)^+ - (f_n - f)\\) and use Fatou or the fact that \\((f_n - f)^+ \\leq f_n\\).',
                    solution: 'Note \\(|f_n - f| = 2\\max(f_n - f, 0) - (f_n - f) = 2(f_n - f)^+ - f_n + f\\). So \\(\\int |f_n - f| = 2\\int(f_n - f)^+ - \\int f_n + \\int f\\). Since \\(\\int f_n \\to \\int f\\), it suffices to show \\(\\int(f_n - f)^+ \\to 0\\). Now \\((f_n - f)^+ \\leq f_n\\), and \\((f_n - f)^+ \\to 0\\) a.e. Apply Fatou to \\(f_n - (f_n - f)^+ \\geq 0\\): \\(\\int f \\leq \\liminf(\\int f_n - \\int(f_n-f)^+) = \\int f - \\limsup \\int(f_n-f)^+\\). So \\(\\limsup \\int(f_n-f)^+ \\leq 0\\), giving \\(\\int(f_n-f)^+ \\to 0\\).'
                },
                {
                    question: 'Let \\(X \\geq 0\\). Use the layer cake formula to show that \\(E[X] < \\infty\\) if and only if \\(\\sum_{n=1}^{\\infty} P(X \\geq n) < \\infty\\).',
                    hint: 'Compare \\(\\int_0^\\infty P(X > t) dt\\) with \\(\\sum_{n=0}^\\infty P(X > n)\\) using the fact that \\(P(X > t)\\) is decreasing.',
                    solution: 'Since \\(P(X > t)\\) is decreasing, \\(P(X > n) \\leq \\int_n^{n+1} P(X > t-1) dt = \\int_{n-1}^n P(X > t) dt\\) for \\(n \\geq 1\\). So \\(\\sum_{n=1}^\\infty P(X \\geq n) \\leq \\sum_{n=1}^\\infty P(X > n-1) \\leq \\int_0^\\infty P(X > t) dt = E[X]\\). Conversely, \\(\\int_0^\\infty P(X > t) dt \\leq \\sum_{n=0}^\\infty P(X > n) = P(X > 0) + \\sum_{n=1}^\\infty P(X > n) \\leq 1 + \\sum_{n=1}^\\infty P(X \\geq n)\\). So finiteness of one implies finiteness of the other.'
                }
            ]
        }
    ]
});
