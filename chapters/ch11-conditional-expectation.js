window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch11',
    number: 11,
    title: 'Conditional Expectation',
    subtitle: 'The Radon-Nikodym definition, key properties, and regular conditional distributions',
    sections: [
        // ===== Section 1: Motivation and Definition =====
        {
            id: 'ch11-sec01',
            title: 'Motivation and Definition',
            content: `
<h2>Motivation and Definition</h2>

<div class="env-block motivation">
    <div class="env-title">Section Overview</div>
    <div class="env-body">
        <p>Conditional expectation is one of the most powerful and subtle constructions in probability theory. In elementary courses, we define \\(E[X \\mid Y = y]\\) by plugging into a conditional density. But what if \\(Y\\) takes values in an uncountable space, or if we condition on a sigma-algebra that does not arise from a single random variable? The measure-theoretic approach, grounded in the Radon-Nikodym theorem, provides a unified and rigorous definition that handles all these cases. This section develops that definition and establishes existence and (almost sure) uniqueness.</p>
    </div>
</div>

<div class="env-block intuition">
    <div class="env-title">Intuition: From Elementary to Measure-Theoretic</div>
    <div class="env-body">
        <p>Consider a random variable \\(X\\) on a probability space \\((\\Omega, \\mathcal{F}, P)\\) and a sub-sigma-algebra \\(\\mathcal{G} \\subseteq \\mathcal{F}\\). Think of \\(\\mathcal{G}\\) as representing "partial information." The conditional expectation \\(E[X \\mid \\mathcal{G}]\\) is the best prediction of \\(X\\) given only the information in \\(\\mathcal{G}\\). It must be \\(\\mathcal{G}\\)-measurable (it can only use the available information) and must "average correctly" over every \\(\\mathcal{G}\\)-set.</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition 11.1 (Conditional Expectation Given a Sigma-Algebra)</div>
    <div class="env-body">
        <p>Let \\(X\\) be an integrable random variable on \\((\\Omega, \\mathcal{F}, P)\\), and let \\(\\mathcal{G} \\subseteq \\mathcal{F}\\) be a sub-sigma-algebra. A random variable \\(Y\\) is called a <strong>version of the conditional expectation of \\(X\\) given \\(\\mathcal{G}\\)</strong>, written \\(Y = E[X \\mid \\mathcal{G}]\\), if:</p>
        <ol>
            <li>\\(Y\\) is \\(\\mathcal{G}\\)-measurable;</li>
            <li>For every \\(G \\in \\mathcal{G}\\),
            \\[\\int_G Y \\, dP = \\int_G X \\, dP.\\]</li>
        </ol>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Remark</div>
    <div class="env-body">
        <p>Condition (2) says that \\(Y\\) has the same integral as \\(X\\) over every set in \\(\\mathcal{G}\\). If \\(\\mathcal{G} = \\sigma(Z)\\) for some random variable \\(Z\\), then \\(E[X \\mid \\mathcal{G}]\\) is a function of \\(Z\\), and we write \\(E[X \\mid Z]\\). The classical formula \\(E[X \\mid Y = y]\\) is recovered by evaluating this function at \\(Y = y\\).</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 11.2 (Existence and Uniqueness via Radon-Nikodym)</div>
    <div class="env-body">
        <p>If \\(X \\in L^1(\\Omega, \\mathcal{F}, P)\\), then \\(E[X \\mid \\mathcal{G}]\\) exists and is unique \\(P\\)-a.s.</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof Sketch</div>
    <div class="env-body">
        <p>Define a signed measure \\(\\nu\\) on \\(\\mathcal{G}\\) by \\(\\nu(G) = \\int_G X \\, dP\\). Since \\(X \\in L^1\\), \\(\\nu\\) is a finite signed measure, and \\(\\nu \\ll P|_{\\mathcal{G}}\\) (\\(\\nu\\) is absolutely continuous with respect to the restriction of \\(P\\) to \\(\\mathcal{G}\\)). By the <strong>Radon-Nikodym theorem</strong>, there exists a \\(\\mathcal{G}\\)-measurable function \\(Y\\) such that</p>
        \\[\\nu(G) = \\int_G Y \\, dP \\quad \\text{for all } G \\in \\mathcal{G}.\\]
        <p>This \\(Y\\) satisfies both conditions of Definition 11.1. Uniqueness a.s. follows from the uniqueness of the Radon-Nikodym derivative: if \\(Y_1\\) and \\(Y_2\\) both satisfy the conditions, then \\(\\int_G (Y_1 - Y_2) \\, dP = 0\\) for all \\(G \\in \\mathcal{G}\\), which forces \\(Y_1 = Y_2\\) a.s.</p>
        <div class="qed">&#8718;</div>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 11.3 (Trivial and Full Sigma-Algebras)</div>
    <div class="env-body">
        <p><strong>Trivial case:</strong> If \\(\\mathcal{G} = \\{\\emptyset, \\Omega\\}\\), then the only \\(\\mathcal{G}\\)-measurable functions are constants. The averaging condition forces \\(E[X \\mid \\mathcal{G}] = E[X]\\) a.s.</p>
        <p><strong>Full information:</strong> If \\(\\mathcal{G} = \\mathcal{F}\\), then \\(X\\) itself is \\(\\mathcal{G}\\)-measurable, so \\(E[X \\mid \\mathcal{F}] = X\\) a.s.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 11.4 (Discrete Partition)</div>
    <div class="env-body">
        <p>Let \\(\\mathcal{G} = \\sigma(A_1, \\ldots, A_n)\\) where \\(\\{A_i\\}\\) is a finite partition of \\(\\Omega\\) with \\(P(A_i) > 0\\). Then</p>
        \\[E[X \\mid \\mathcal{G}](\\omega) = \\sum_{i=1}^n \\frac{E[X \\mathbf{1}_{A_i}]}{P(A_i)} \\mathbf{1}_{A_i}(\\omega).\\]
        <p>On each atom \\(A_i\\), the conditional expectation equals the average of \\(X\\) over that atom.</p>
    </div>
</div>

<p>The visualization below demonstrates how conditional expectation works on a finite partition. The original random variable \\(X\\) is averaged within each partition cell, producing a step function that is \\(\\mathcal{G}\\)-measurable.</p>

<div class="viz-placeholder" data-viz="ce-partition-viz"></div>

<div class="env-block warning">
    <div class="env-title">Warning</div>
    <div class="env-body">
        <p>Conditional expectation is defined only up to a.s. equivalence. Different versions may disagree on a set of probability zero. When we write \\(E[X \\mid \\mathcal{G}]\\), we always mean "some version of" the conditional expectation. In proofs, any statement about \\(E[X \\mid \\mathcal{G}]\\) holds only a.s., and one must be careful when combining countably many such statements.</p>
    </div>
</div>
            `,
            visualizations: [
                {
                    id: 'ce-partition-viz',
                    title: 'Conditional Expectation on a Partition',
                    description: 'See how X is averaged within each partition cell to produce E[X|G]',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, scale: 40, originX: 70, originY: 340});

                        var nParts = 4;

                        VizEngine.createSlider(controls, 'Partition cells', 2, 8, nParts, 1, function(v) {
                            nParts = Math.round(v);
                            draw();
                        });

                        VizEngine.createButton(controls, 'Randomize X', function() {
                            draw();
                        });

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var W = viz.width - 100;
                            var H = viz.height - 80;
                            var x0 = 70;
                            var y0 = 340;
                            var cellW = W / nParts;
                            var nPoints = 60;

                            // Generate random X values
                            var points = [];
                            for (var i = 0; i < nPoints; i++) {
                                var px = Math.random();
                                var py = (Math.sin(px * 6) + Math.random() * 1.5 - 0.5) * 0.5 + 0.5;
                                py = Math.max(0.05, Math.min(0.95, py));
                                points.push({x: px, y: py});
                            }

                            // Draw axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.moveTo(x0, y0);
                            ctx.lineTo(x0 + W, y0);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(x0, y0);
                            ctx.lineTo(x0, y0 - H);
                            ctx.stroke();

                            // Labels
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '12px -apple-system, sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('omega', x0 + W / 2, y0 + 30);
                            ctx.save();
                            ctx.translate(x0 - 40, y0 - H / 2);
                            ctx.rotate(-Math.PI / 2);
                            ctx.fillText('Value', 0, 0);
                            ctx.restore();

                            // Draw partition boundaries and compute cell averages
                            var cellAvgs = [];
                            for (var c = 0; c < nParts; c++) {
                                var lo = c / nParts;
                                var hi = (c + 1) / nParts;
                                var sum = 0;
                                var count = 0;
                                for (var j = 0; j < points.length; j++) {
                                    if (points[j].x >= lo && points[j].x < hi) {
                                        sum += points[j].y;
                                        count++;
                                    }
                                }
                                cellAvgs.push(count > 0 ? sum / count : 0.5);

                                // Partition line
                                if (c > 0) {
                                    ctx.strokeStyle = viz.colors.grid;
                                    ctx.lineWidth = 1;
                                    ctx.setLineDash([4, 4]);
                                    ctx.beginPath();
                                    ctx.moveTo(x0 + c * cellW, y0);
                                    ctx.lineTo(x0 + c * cellW, y0 - H);
                                    ctx.stroke();
                                    ctx.setLineDash([]);
                                }

                                // Cell label
                                ctx.fillStyle = viz.colors.text;
                                ctx.font = '11px -apple-system, sans-serif';
                                ctx.textAlign = 'center';
                                ctx.fillText('A' + (c + 1), x0 + (c + 0.5) * cellW, y0 + 15);

                                // Draw conditional expectation bar
                                var barY = y0 - cellAvgs[c] * H;
                                ctx.fillStyle = viz.colors.teal + '33';
                                ctx.fillRect(x0 + c * cellW + 2, barY, cellW - 4, y0 - barY);
                                ctx.strokeStyle = viz.colors.teal;
                                ctx.lineWidth = 3;
                                ctx.beginPath();
                                ctx.moveTo(x0 + c * cellW + 2, barY);
                                ctx.lineTo(x0 + (c + 1) * cellW - 2, barY);
                                ctx.stroke();
                            }

                            // Draw individual X points
                            for (var k = 0; k < points.length; k++) {
                                var sx = x0 + points[k].x * W;
                                var sy = y0 - points[k].y * H;
                                ctx.fillStyle = viz.colors.blue;
                                ctx.globalAlpha = 0.7;
                                ctx.beginPath();
                                ctx.arc(sx, sy, 3, 0, Math.PI * 2);
                                ctx.fill();
                            }
                            ctx.globalAlpha = 1.0;

                            // Legend
                            ctx.font = '13px -apple-system, sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillText('X(omega)  (original)', x0 + 10, y0 - H - 20);
                            ctx.fillStyle = viz.colors.teal;
                            ctx.fillText('E[X | G]  (conditional expectation)', x0 + 200, y0 - H - 20);
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Let \\(\\Omega = \\{1, 2, 3, 4\\}\\) with \\(P(\\{i\\}) = 1/4\\) for each \\(i\\). Let \\(X(i) = i^2\\) and \\(\\mathcal{G} = \\sigma(\\{1,2\\}, \\{3,4\\})\\). Compute \\(E[X \\mid \\mathcal{G}](\\omega)\\) for each \\(\\omega\\).',
                    hint: 'On each atom of \\(\\mathcal{G}\\), the conditional expectation equals the average of \\(X\\) over that atom.',
                    solution: 'On \\(\\{1,2\\}\\): \\(E[X \\mid \\mathcal{G}] = \\frac{1 + 4}{2} = 2.5\\). On \\(\\{3,4\\}\\): \\(E[X \\mid \\mathcal{G}] = \\frac{9 + 16}{2} = 12.5\\).'
                },
                {
                    question: 'Prove that \\(E[X \\mid \\{\\emptyset, \\Omega\\}] = E[X]\\) a.s.',
                    hint: 'The only \\(\\{\\emptyset, \\Omega\\}\\)-measurable functions are constants. Use the integral condition with \\(G = \\Omega\\).',
                    solution: 'If \\(Y = E[X \\mid \\{\\emptyset, \\Omega\\}]\\), then \\(Y\\) must be constant, say \\(Y = c\\). The averaging condition with \\(G = \\Omega\\) gives \\(c = \\int_\\Omega c \\, dP = \\int_\\Omega X \\, dP = E[X]\\).'
                },
                {
                    question: 'Let \\(X\\) be integrable and \\(\\mathcal{G} = \\mathcal{F}\\). Show that \\(E[X \\mid \\mathcal{F}] = X\\) a.s.',
                    hint: 'Check that \\(X\\) itself satisfies both conditions of the definition.',
                    solution: '\\(X\\) is \\(\\mathcal{F}\\)-measurable by assumption. For any \\(G \\in \\mathcal{F}\\), \\(\\int_G X \\, dP = \\int_G X \\, dP\\), so \\(X\\) satisfies both conditions. By uniqueness, \\(E[X \\mid \\mathcal{F}] = X\\) a.s.'
                }
            ]
        },

        // ===== Section 2: Properties of Conditional Expectation =====
        {
            id: 'ch11-sec02',
            title: 'Properties of Conditional Expectation',
            content: `
<h2>Properties of Conditional Expectation</h2>

<div class="env-block motivation">
    <div class="env-title">Section Overview</div>
    <div class="env-body">
        <p>Conditional expectation inherits many properties from ordinary expectation, but the proofs require the measure-theoretic framework. The key technique is always the same: verify the two defining conditions (measurability and the integral identity). This section establishes the fundamental computational rules that make conditional expectation a practical tool.</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 11.5 (Linearity)</div>
    <div class="env-body">
        <p>If \\(X, Y \\in L^1\\) and \\(a, b \\in \\mathbb{R}\\), then</p>
        \\[E[aX + bY \\mid \\mathcal{G}] = a \\, E[X \\mid \\mathcal{G}] + b \\, E[Y \\mid \\mathcal{G}] \\quad \\text{a.s.}\\]
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>Let \\(Z = a \\, E[X \\mid \\mathcal{G}] + b \\, E[Y \\mid \\mathcal{G}]\\). Then \\(Z\\) is \\(\\mathcal{G}\\)-measurable (sum of \\(\\mathcal{G}\\)-measurable functions). For any \\(G \\in \\mathcal{G}\\):</p>
        \\[\\int_G Z \\, dP = a \\int_G E[X \\mid \\mathcal{G}] \\, dP + b \\int_G E[Y \\mid \\mathcal{G}] \\, dP = a \\int_G X \\, dP + b \\int_G Y \\, dP = \\int_G (aX + bY) \\, dP.\\]
        <p>By uniqueness, \\(Z = E[aX + bY \\mid \\mathcal{G}]\\) a.s.</p>
        <div class="qed">&#8718;</div>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 11.6 (Monotonicity)</div>
    <div class="env-body">
        <p>If \\(X \\leq Y\\) a.s. with \\(X, Y \\in L^1\\), then \\(E[X \\mid \\mathcal{G}] \\leq E[Y \\mid \\mathcal{G}]\\) a.s.</p>
    </div>
</div>

<div class="env-block theorem">
    <div name="tower" class="env-title">Theorem 11.7 (Tower Property / Law of Iterated Expectations)</div>
    <div class="env-body">
        <p>If \\(\\mathcal{H} \\subseteq \\mathcal{G} \\subseteq \\mathcal{F}\\), then</p>
        \\[E\\big[E[X \\mid \\mathcal{G}] \\mid \\mathcal{H}\\big] = E[X \\mid \\mathcal{H}] \\quad \\text{a.s.}\\]
        <p>In particular, taking \\(\\mathcal{H} = \\{\\emptyset, \\Omega\\}\\):</p>
        \\[E\\big[E[X \\mid \\mathcal{G}]\\big] = E[X].\\]
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>Let \\(Z = E[X \\mid \\mathcal{G}]\\). We need to show \\(E[Z \\mid \\mathcal{H}] = E[X \\mid \\mathcal{H}]\\). Let \\(W = E[X \\mid \\mathcal{H}]\\). For any \\(H \\in \\mathcal{H}\\), since \\(\\mathcal{H} \\subseteq \\mathcal{G}\\), we have \\(H \\in \\mathcal{G}\\), so</p>
        \\[\\int_H Z \\, dP = \\int_H X \\, dP = \\int_H W \\, dP.\\]
        <p>Thus \\(W\\) is \\(\\mathcal{H}\\)-measurable and satisfies the integral condition for \\(E[Z \\mid \\mathcal{H}]\\). By uniqueness, \\(E[Z \\mid \\mathcal{H}] = W = E[X \\mid \\mathcal{H}]\\) a.s.</p>
        <div class="qed">&#8718;</div>
    </div>
</div>

<p>The visualization below demonstrates the tower property. We start with a fine sigma-algebra, compute the conditional expectation, then coarsen the sigma-algebra and condition again. The result equals what we would get by conditioning on the coarser sigma-algebra directly.</p>

<div class="viz-placeholder" data-viz="tower-property-viz"></div>

<div class="env-block theorem">
    <div class="env-title">Theorem 11.8 (Taking Out What Is Known)</div>
    <div class="env-body">
        <p>If \\(Y\\) is \\(\\mathcal{G}\\)-measurable and bounded (or \\(XY \\in L^1\\)), then</p>
        \\[E[XY \\mid \\mathcal{G}] = Y \\cdot E[X \\mid \\mathcal{G}] \\quad \\text{a.s.}\\]
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof Sketch</div>
    <div class="env-body">
        <p>First verify for simple \\(Y\\), where it follows from linearity. For general bounded \\(Y\\), approximate by simple functions and use dominated convergence. The product \\(Y \\cdot E[X \\mid \\mathcal{G}]\\) is \\(\\mathcal{G}\\)-measurable, and for any \\(G \\in \\mathcal{G}\\):</p>
        \\[\\int_G Y \\cdot E[X \\mid \\mathcal{G}] \\, dP = \\int_G XY \\, dP.\\]
        <div class="qed">&#8718;</div>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 11.9 (Conditional Jensen's Inequality)</div>
    <div class="env-body">
        <p>If \\(\\varphi\\) is convex and \\(E[|X|], E[|\\varphi(X)|] < \\infty\\), then</p>
        \\[\\varphi\\big(E[X \\mid \\mathcal{G}]\\big) \\leq E[\\varphi(X) \\mid \\mathcal{G}] \\quad \\text{a.s.}\\]
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Remark</div>
    <div class="env-body">
        <p>Common applications of conditional Jensen's inequality:</p>
        <ul>
            <li>\\(\\varphi(x) = |x|\\): \\(|E[X \\mid \\mathcal{G}]| \\leq E[|X| \\mid \\mathcal{G}]\\).</li>
            <li>\\(\\varphi(x) = x^2\\): \\((E[X \\mid \\mathcal{G}])^2 \\leq E[X^2 \\mid \\mathcal{G}]\\), giving \\(\\mathrm{Var}(X \\mid \\mathcal{G}) \\geq 0\\).</li>
            <li>\\(\\varphi(x) = e^{\\lambda x}\\): \\(e^{\\lambda E[X \\mid \\mathcal{G}]} \\leq E[e^{\\lambda X} \\mid \\mathcal{G}]\\).</li>
        </ul>
    </div>
</div>

<div class="env-block corollary">
    <div class="env-title">Corollary 11.10 (Independence)</div>
    <div class="env-body">
        <p>If \\(X\\) is independent of \\(\\mathcal{G}\\) (i.e., \\(\\sigma(X)\\) and \\(\\mathcal{G}\\) are independent), then</p>
        \\[E[X \\mid \\mathcal{G}] = E[X] \\quad \\text{a.s.}\\]
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>The constant \\(E[X]\\) is \\(\\mathcal{G}\\)-measurable. For any \\(G \\in \\mathcal{G}\\), by independence of \\(X\\) and \\(\\mathbf{1}_G\\):</p>
        \\[\\int_G E[X] \\, dP = E[X] \\cdot P(G) = E[X \\cdot \\mathbf{1}_G] = \\int_G X \\, dP.\\]
        <div class="qed">&#8718;</div>
    </div>
</div>
            `,
            visualizations: [
                {
                    id: 'tower-property-viz',
                    title: 'Tower Property Demonstration',
                    description: 'Visualize E[E[X|G]|H] = E[X|H] with nested partitions',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, scale: 40, originX: 70, originY: 360});

                        var showStep = 0;
                        VizEngine.createButton(controls, 'Step: X', function() { showStep = 0; draw(); });
                        VizEngine.createButton(controls, 'Step: E[X|G]', function() { showStep = 1; draw(); });
                        VizEngine.createButton(controls, 'Step: E[E[X|G]|H]', function() { showStep = 2; draw(); });
                        VizEngine.createButton(controls, 'Step: E[X|H]', function() { showStep = 3; draw(); });

                        // Fixed random data
                        var vals = [3.2, 1.8, 4.5, 2.1, 5.0, 3.7, 1.2, 4.8, 2.9, 3.5, 4.1, 1.5, 5.2, 2.4, 3.8, 4.3];
                        var n = vals.length;

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var W = 580;
                            var H = 280;
                            var x0 = 80;
                            var y0 = 350;
                            var barW = W / n;
                            var maxVal = 6;

                            // Axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.moveTo(x0, y0);
                            ctx.lineTo(x0 + W, y0);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(x0, y0);
                            ctx.lineTo(x0, y0 - H);
                            ctx.stroke();

                            // Fine partition G: groups of 2
                            var fineAvgs = [];
                            for (var g = 0; g < n / 2; g++) {
                                fineAvgs.push((vals[g * 2] + vals[g * 2 + 1]) / 2);
                            }
                            // Coarse partition H: groups of 4
                            var coarseAvgs = [];
                            for (var h = 0; h < n / 4; h++) {
                                var s = 0;
                                for (var j = 0; j < 4; j++) s += vals[h * 4 + j];
                                coarseAvgs.push(s / 4);
                            }

                            var titles = ['X (original)', 'E[X | G]  (fine partition, cells of 2)', 'E[E[X|G] | H]  (coarsen to cells of 4)', 'E[X | H]  (directly condition on H)'];

                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 14px -apple-system, sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText(titles[showStep], x0 + W / 2, y0 - H - 15);

                            for (var i = 0; i < n; i++) {
                                var val;
                                var color;
                                if (showStep === 0) {
                                    val = vals[i];
                                    color = viz.colors.blue;
                                } else if (showStep === 1) {
                                    val = fineAvgs[Math.floor(i / 2)];
                                    color = viz.colors.teal;
                                } else if (showStep === 2) {
                                    // E[E[X|G]|H]: average the fineAvgs within coarse cells
                                    var ci = Math.floor(i / 4);
                                    var fineInCoarse = (fineAvgs[ci * 2] + fineAvgs[ci * 2 + 1]) / 2;
                                    val = fineInCoarse;
                                    color = viz.colors.orange;
                                } else {
                                    val = coarseAvgs[Math.floor(i / 4)];
                                    color = viz.colors.green;
                                }

                                var barH = (val / maxVal) * H;
                                ctx.fillStyle = color + '88';
                                ctx.fillRect(x0 + i * barW + 1, y0 - barH, barW - 2, barH);
                                ctx.strokeStyle = color;
                                ctx.lineWidth = 1;
                                ctx.strokeRect(x0 + i * barW + 1, y0 - barH, barW - 2, barH);
                            }

                            // Draw partition boundaries
                            var partSize = (showStep <= 1) ? 2 : 4;
                            if (showStep > 0) {
                                for (var p = 1; p < n / partSize; p++) {
                                    ctx.strokeStyle = viz.colors.white + '44';
                                    ctx.lineWidth = 1;
                                    ctx.setLineDash([4, 4]);
                                    ctx.beginPath();
                                    ctx.moveTo(x0 + p * partSize * barW, y0);
                                    ctx.lineTo(x0 + p * partSize * barW, y0 - H);
                                    ctx.stroke();
                                    ctx.setLineDash([]);
                                }
                            }

                            // Note about equality
                            if (showStep >= 2) {
                                ctx.fillStyle = viz.colors.yellow;
                                ctx.font = '13px -apple-system, sans-serif';
                                ctx.textAlign = 'center';
                                ctx.fillText('Tower property: orange bars = green bars (they are identical!)', x0 + W / 2, y0 + 25);
                            }
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Prove the tower property \\(E[E[X \\mid \\mathcal{G}]] = E[X]\\) directly from the definition.',
                    hint: 'Take \\(G = \\Omega\\) in the integral condition for \\(E[X \\mid \\mathcal{G}]\\).',
                    solution: 'By definition, \\(\\int_G E[X \\mid \\mathcal{G}] \\, dP = \\int_G X \\, dP\\) for all \\(G \\in \\mathcal{G}\\). Since \\(\\Omega \\in \\mathcal{G}\\), we get \\(E[E[X \\mid \\mathcal{G}]] = \\int_\\Omega E[X \\mid \\mathcal{G}] \\, dP = \\int_\\Omega X \\, dP = E[X]\\).'
                },
                {
                    question: 'Let \\(X, Y\\) be independent integrable random variables. Show that \\(E[X \\mid Y] = E[X]\\) a.s.',
                    hint: 'Use the independence corollary with \\(\\mathcal{G} = \\sigma(Y)\\).',
                    solution: 'Since \\(X\\) is independent of \\(\\sigma(Y)\\), Corollary 11.10 gives \\(E[X \\mid \\sigma(Y)] = E[X]\\) a.s.'
                },
                {
                    question: 'Let \\(X \\in L^2\\) and \\(\\mathcal{G} \\subseteq \\mathcal{F}\\). Use conditional Jensen to show \\(E[(E[X \\mid \\mathcal{G}])^2] \\leq E[X^2]\\).',
                    hint: 'Apply conditional Jensen with \\(\\varphi(x) = x^2\\), then take expectations of both sides.',
                    solution: 'By conditional Jensen, \\((E[X \\mid \\mathcal{G}])^2 \\leq E[X^2 \\mid \\mathcal{G}]\\) a.s. Taking expectations: \\(E[(E[X \\mid \\mathcal{G}])^2] \\leq E[E[X^2 \\mid \\mathcal{G}]] = E[X^2]\\) by the tower property.'
                },
                {
                    question: 'Prove the "taking out what is known" property when \\(Y = \\mathbf{1}_A\\) for \\(A \\in \\mathcal{G}\\).',
                    hint: 'Check that \\(\\mathbf{1}_A \\cdot E[X \\mid \\mathcal{G}]\\) satisfies the defining conditions of \\(E[X \\mathbf{1}_A \\mid \\mathcal{G}]\\).',
                    solution: 'Let \\(Z = \\mathbf{1}_A \\cdot E[X \\mid \\mathcal{G}]\\). Then \\(Z\\) is \\(\\mathcal{G}\\)-measurable. For \\(G \\in \\mathcal{G}\\), \\(\\int_G Z \\, dP = \\int_{G \\cap A} E[X \\mid \\mathcal{G}] \\, dP = \\int_{G \\cap A} X \\, dP = \\int_G X \\mathbf{1}_A \\, dP\\), where \\(G \\cap A \\in \\mathcal{G}\\). By uniqueness, \\(Z = E[X \\mathbf{1}_A \\mid \\mathcal{G}]\\) a.s.'
                }
            ]
        },

        // ===== Section 3: Conditional Expectation as Projection =====
        {
            id: 'ch11-sec03',
            title: 'Conditional Expectation as Projection',
            content: `
<h2>Conditional Expectation as Projection</h2>

<div class="env-block motivation">
    <div class="env-title">Section Overview</div>
    <div class="env-body">
        <p>One of the deepest insights about conditional expectation is its geometric interpretation: in the Hilbert space \\(L^2(\\Omega, \\mathcal{F}, P)\\), conditional expectation is the orthogonal projection onto the closed subspace \\(L^2(\\Omega, \\mathcal{G}, P)\\). This viewpoint explains why conditional expectation is the best \\(L^2\\) predictor and connects probability to functional analysis and regression theory.</p>
    </div>
</div>

<div class="env-block intuition">
    <div class="env-title">Geometric Intuition</div>
    <div class="env-body">
        <p>Imagine \\(L^2\\) as a high-dimensional space of random variables. The sub-sigma-algebra \\(\\mathcal{G}\\) determines a subspace of "simple" random variables (those measurable with respect to \\(\\mathcal{G}\\)). Projecting \\(X\\) onto this subspace gives the \\(\\mathcal{G}\\)-measurable random variable closest to \\(X\\) in mean-square distance. This projection is exactly \\(E[X \\mid \\mathcal{G}]\\).</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 11.11 (\\(L^2\\) Projection Characterization)</div>
    <div class="env-body">
        <p>Let \\(X \\in L^2(\\Omega, \\mathcal{F}, P)\\) and let \\(\\mathcal{G} \\subseteq \\mathcal{F}\\). Then \\(E[X \\mid \\mathcal{G}]\\) is the unique element of \\(L^2(\\mathcal{G})\\) satisfying</p>
        \\[E\\big[(X - E[X \\mid \\mathcal{G}]) \\cdot Z\\big] = 0 \\quad \\text{for all } Z \\in L^2(\\mathcal{G}).\\]
        <p>Equivalently, \\(E[X \\mid \\mathcal{G}]\\) minimizes \\(E[(X - Y)^2]\\) over all \\(Y \\in L^2(\\mathcal{G})\\).</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p><strong>Orthogonality:</strong> Let \\(Z \\in L^2(\\mathcal{G})\\). Since \\(Z\\) is \\(\\mathcal{G}\\)-measurable and bounded approximation applies, we can use "taking out what is known":</p>
        \\[E[(X - E[X \\mid \\mathcal{G}]) \\cdot Z] = E[E[(X - E[X \\mid \\mathcal{G}]) \\cdot Z \\mid \\mathcal{G}]]\\]
        \\[= E[Z \\cdot E[X - E[X \\mid \\mathcal{G}] \\mid \\mathcal{G}]] = E[Z \\cdot 0] = 0.\\]
        <p><strong>Minimization:</strong> For any \\(Y \\in L^2(\\mathcal{G})\\), write \\(X - Y = (X - E[X \\mid \\mathcal{G}]) + (E[X \\mid \\mathcal{G}] - Y)\\). The second term is in \\(L^2(\\mathcal{G})\\), and by orthogonality:</p>
        \\[E[(X - Y)^2] = E[(X - E[X \\mid \\mathcal{G}])^2] + E[(E[X \\mid \\mathcal{G}] - Y)^2] \\geq E[(X - E[X \\mid \\mathcal{G}])^2]\\]
        <p>with equality if and only if \\(Y = E[X \\mid \\mathcal{G}]\\) a.s.</p>
        <div class="qed">&#8718;</div>
    </div>
</div>

<p>The following visualization shows the projection analogy in \\(\\mathbb{R}^3\\). The vector \\(X\\) is projected onto a subspace (representing \\(L^2(\\mathcal{G})\\)), and the residual is orthogonal to the subspace.</p>

<div class="viz-placeholder" data-viz="l2-projection-viz"></div>

<div class="env-block corollary">
    <div class="env-title">Corollary 11.12 (Pythagorean Identity)</div>
    <div class="env-body">
        <p>For \\(X \\in L^2\\),</p>
        \\[E[X^2] = E[(E[X \\mid \\mathcal{G}])^2] + E[(X - E[X \\mid \\mathcal{G}])^2].\\]
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 11.13 (Variance Decomposition / Law of Total Variance)</div>
    <div class="env-body">
        <p>For \\(X \\in L^2\\),</p>
        \\[\\mathrm{Var}(X) = E[\\mathrm{Var}(X \\mid \\mathcal{G})] + \\mathrm{Var}(E[X \\mid \\mathcal{G}]),\\]
        <p>where \\(\\mathrm{Var}(X \\mid \\mathcal{G}) = E[X^2 \\mid \\mathcal{G}] - (E[X \\mid \\mathcal{G}])^2\\).</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>Let \\(\\mu = E[X \\mid \\mathcal{G}]\\). Then:</p>
        \\[E[\\mathrm{Var}(X \\mid \\mathcal{G})] = E[E[X^2 \\mid \\mathcal{G}] - \\mu^2] = E[X^2] - E[\\mu^2].\\]
        \\[\\mathrm{Var}(E[X \\mid \\mathcal{G}]) = E[\\mu^2] - (E[\\mu])^2 = E[\\mu^2] - (E[X])^2.\\]
        <p>Adding: \\(E[X^2] - E[\\mu^2] + E[\\mu^2] - (E[X])^2 = E[X^2] - (E[X])^2 = \\mathrm{Var}(X)\\).</p>
        <div class="qed">&#8718;</div>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Remark (Best Predictor Property)</div>
    <div class="env-body">
        <p>The projection theorem tells us that among all \\(\\mathcal{G}\\)-measurable predictors of \\(X\\), the conditional expectation \\(E[X \\mid \\mathcal{G}]\\) uniquely minimizes mean squared error. If \\(\\mathcal{G} = \\sigma(Y)\\) for some observable \\(Y\\), then \\(E[X \\mid Y]\\) is the best \\(L^2\\) predictor of \\(X\\) given \\(Y\\), which is the theoretical foundation for regression analysis.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="best-predictor-viz"></div>
            `,
            visualizations: [
                {
                    id: 'l2-projection-viz',
                    title: 'L2 Projection Interpretation',
                    description: 'Visualize conditional expectation as orthogonal projection in a vector space',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, scale: 50, originX: 200, originY: 300});

                        var theta = 0.8;
                        VizEngine.createSlider(controls, 'Direction of X', 0.2, 1.5, theta, 0.05, function(v) {
                            theta = v;
                            draw();
                        });

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            // Subspace L^2(G) is a line through origin at angle 0.3
                            var subAngle = 0.3;
                            var subDirX = Math.cos(subAngle);
                            var subDirY = Math.sin(subAngle);

                            // Draw subspace line
                            viz.drawLine(-6, -6 * Math.tan(subAngle), 6, 6 * Math.tan(subAngle), viz.colors.purple + '66', 2, true);

                            // X vector
                            var xLen = 4;
                            var xX = xLen * Math.cos(theta);
                            var xY = xLen * Math.sin(theta);

                            // Projection onto subspace
                            var dot = xX * subDirX + xY * subDirY;
                            var projX = dot * subDirX;
                            var projY = dot * subDirY;

                            // Draw shaded right angle
                            var rSize = 0.3;
                            var perpX = xX - projX;
                            var perpY = xY - projY;
                            var perpLen = Math.sqrt(perpX * perpX + perpY * perpY);
                            if (perpLen > 0.01) {
                                var uPerpX = perpX / perpLen * rSize;
                                var uPerpY = perpY / perpLen * rSize;
                                var uParX = subDirX * rSize;
                                var uParY = subDirY * rSize;
                                var sign = dot >= 0 ? -1 : 1;
                                var p1 = viz.toScreen(projX + uPerpX, projY + uPerpY);
                                var p2 = viz.toScreen(projX + uPerpX + sign * uParX, projY + uPerpY + sign * uParY);
                                var p3 = viz.toScreen(projX + sign * uParX, projY + sign * uParY);
                                ctx.strokeStyle = viz.colors.text;
                                ctx.lineWidth = 1;
                                ctx.beginPath();
                                ctx.moveTo(p1[0], p1[1]);
                                ctx.lineTo(p2[0], p2[1]);
                                ctx.lineTo(p3[0], p3[1]);
                                ctx.stroke();
                            }

                            // Residual segment (dashed)
                            viz.drawSegment(projX, projY, xX, xY, viz.colors.red, 2, true);

                            // Vectors
                            viz.drawVector(0, 0, xX, xY, viz.colors.blue, 'X', 2.5);
                            viz.drawVector(0, 0, projX, projY, viz.colors.teal, 'E[X|G]', 2.5);

                            // Labels
                            viz.screenText('L^2(G) subspace', viz.width - 80, viz.height - 40, viz.colors.purple, 13);
                            viz.screenText('Residual: X - E[X|G]', viz.width - 120, 40, viz.colors.red, 13);
                            viz.screenText('Orthogonality: E[(X - E[X|G]) * Z] = 0 for Z in L^2(G)', viz.width / 2, 25, viz.colors.white, 13);

                            // Origin
                            viz.drawPoint(0, 0, viz.colors.white, 'O', 4);
                        }

                        draw();
                        return viz;
                    }
                },
                {
                    id: 'best-predictor-viz',
                    title: 'Best Predictor Property',
                    description: 'E[X|Y] minimizes mean squared error among all functions of Y',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, scale: 50, originX: 100, originY: 300});

                        var curvature = 0;
                        VizEngine.createSlider(controls, 'Predictor offset', -2, 2, curvature, 0.1, function(v) {
                            curvature = v;
                            draw();
                        });

                        // Generate data from Y = X + noise, true CE is linear
                        var nPts = 80;
                        var dataX = [];
                        var dataY = [];
                        // Use seeded random
                        var seed = 42;
                        function seededRand() {
                            seed = (seed * 16807 + 0) % 2147483647;
                            return (seed - 1) / 2147483646;
                        }
                        for (var i = 0; i < nPts; i++) {
                            var yv = seededRand() * 8 - 1;
                            var xv = 0.6 * yv + 1 + (seededRand() - 0.5) * 3;
                            dataX.push(yv);
                            dataY.push(xv);
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            viz.drawGrid(1);
                            viz.drawAxes();

                            // True conditional expectation: linear fit
                            // E[X|Y=y] approx 0.6*y + 1
                            var trueA = 0.6;
                            var trueB = 1;

                            // Draw data points
                            for (var j = 0; j < nPts; j++) {
                                viz.drawPoint(dataX[j], dataY[j], viz.colors.blue + '88', null, 3);
                            }

                            // True conditional expectation line
                            viz.drawFunction(function(y) { return trueA * y + trueB; }, -2, 8, viz.colors.teal, 3);

                            // Alternative predictor (offset)
                            viz.drawFunction(function(y) { return trueA * y + trueB + curvature; }, -2, 8, viz.colors.orange, 2, true);

                            // Compute MSE for both
                            var mseBest = 0;
                            var mseAlt = 0;
                            for (var k = 0; k < nPts; k++) {
                                var pred = trueA * dataX[k] + trueB;
                                var alt = pred + curvature;
                                mseBest += Math.pow(dataY[k] - pred, 2);
                                mseAlt += Math.pow(dataY[k] - alt, 2);
                            }
                            mseBest /= nPts;
                            mseAlt /= nPts;

                            // Legend
                            viz.screenText('E[X|Y]  (best predictor)', 450, 25, viz.colors.teal, 13, 'left');
                            viz.screenText('Alternative g(Y)', 450, 45, viz.colors.orange, 13, 'left');
                            viz.screenText('MSE(best) = ' + mseBest.toFixed(3), 450, 70, viz.colors.teal, 12, 'left');
                            viz.screenText('MSE(alt)  = ' + mseAlt.toFixed(3), 450, 88, viz.colors.orange, 12, 'left');

                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '12px -apple-system, sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Y', viz.width - 20, viz.originY + 15);
                            ctx.fillText('X', viz.originX - 15, 20);
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Prove the Pythagorean identity: \\(E[X^2] = E[(E[X \\mid \\mathcal{G}])^2] + E[(X - E[X \\mid \\mathcal{G}])^2]\\).',
                    hint: 'Write \\(X = E[X \\mid \\mathcal{G}] + (X - E[X \\mid \\mathcal{G}])\\), expand the square, and use orthogonality.',
                    solution: 'Let \\(\\hat{X} = E[X \\mid \\mathcal{G}]\\). Then \\(E[X^2] = E[(\\hat{X} + (X - \\hat{X}))^2] = E[\\hat{X}^2] + 2E[\\hat{X}(X - \\hat{X})] + E[(X - \\hat{X})^2]\\). The cross term vanishes: \\(E[\\hat{X}(X - \\hat{X})] = 0\\) by orthogonality (since \\(\\hat{X} \\in L^2(\\mathcal{G})\\)).'
                },
                {
                    question: 'Using the law of total variance, compute \\(\\mathrm{Var}(X)\\) when \\(X \\mid Y=y \\sim N(y, 1)\\) and \\(Y \\sim N(0, \\sigma^2)\\).',
                    hint: 'Compute \\(E[\\mathrm{Var}(X \\mid Y)]\\) and \\(\\mathrm{Var}(E[X \\mid Y])\\) separately.',
                    solution: '\\(E[X \\mid Y] = Y\\) and \\(\\mathrm{Var}(X \\mid Y) = 1\\). So \\(E[\\mathrm{Var}(X \\mid Y)] = E[1] = 1\\) and \\(\\mathrm{Var}(E[X \\mid Y]) = \\mathrm{Var}(Y) = \\sigma^2\\). Therefore \\(\\mathrm{Var}(X) = 1 + \\sigma^2\\).'
                },
                {
                    question: 'Show that among all functions \\(g(Y)\\) with \\(E[g(Y)^2] < \\infty\\), the function \\(g^*(Y) = E[X \\mid Y]\\) uniquely minimizes \\(E[(X - g(Y))^2]\\).',
                    hint: 'Any \\(g(Y)\\) is \\(\\sigma(Y)\\)-measurable. Apply the \\(L^2\\) projection theorem.',
                    solution: 'The space of \\(g(Y)\\) with \\(E[g(Y)^2] < \\infty\\) is \\(L^2(\\sigma(Y))\\). By Theorem 11.11, the orthogonal projection of \\(X\\) onto this closed subspace is \\(E[X \\mid \\sigma(Y)] = E[X \\mid Y]\\), which uniquely minimizes the \\(L^2\\) distance \\(E[(X - g(Y))^2]\\).'
                },
                {
                    question: 'Verify the variance decomposition for the simple case: \\(X \\sim \\mathrm{Bernoulli}(p)\\) and \\(\\mathcal{G} = \\{\\emptyset, \\Omega\\}\\).',
                    hint: 'When \\(\\mathcal{G}\\) is trivial, \\(E[X \\mid \\mathcal{G}] = E[X] = p\\), so \\(\\mathrm{Var}(E[X \\mid \\mathcal{G}]) = 0\\).',
                    solution: '\\(E[X \\mid \\mathcal{G}] = p\\) (constant), so \\(\\mathrm{Var}(E[X \\mid \\mathcal{G}]) = 0\\). Also \\(\\mathrm{Var}(X \\mid \\mathcal{G}) = E[X^2 \\mid \\mathcal{G}] - p^2 = E[X^2] - p^2 = p - p^2 = p(1-p)\\), hence \\(E[\\mathrm{Var}(X \\mid \\mathcal{G})] = p(1-p) = \\mathrm{Var}(X)\\). Check: \\(p(1-p) + 0 = p(1-p)\\).'
                }
            ]
        },

        // ===== Section 4: Computing Conditional Expectations =====
        {
            id: 'ch11-sec04',
            title: 'Computing Conditional Expectations',
            content: `
<h2>Computing Conditional Expectations</h2>

<div class="env-block motivation">
    <div class="env-title">Section Overview</div>
    <div class="env-body">
        <p>The abstract Radon-Nikodym definition is powerful but not immediately computational. In practice, we need explicit formulas. This section connects the abstract definition to concrete calculations: the discrete case (weighted averages), the continuous case (conditional densities), and the particularly elegant Gaussian case.</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 11.14 (Discrete Case)</div>
    <div class="env-body">
        <p>Let \\(Y\\) be a discrete random variable taking values \\(y_1, y_2, \\ldots\\) with \\(P(Y = y_k) > 0\\). Then</p>
        \\[E[X \\mid Y](\\omega) = \\sum_k E[X \\mid Y = y_k] \\cdot \\mathbf{1}_{\\{Y = y_k\\}}(\\omega),\\]
        <p>where \\(E[X \\mid Y = y_k] = \\frac{E[X \\cdot \\mathbf{1}_{\\{Y = y_k\\}}]}{P(Y = y_k)}\\).</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 11.15</div>
    <div class="env-body">
        <p>Let \\(Y \\sim \\text{Bernoulli}(1/2)\\), and given \\(Y = 0\\), \\(X \\sim \\text{Unif}(0,1)\\); given \\(Y = 1\\), \\(X \\sim \\text{Unif}(1,3)\\). Then:</p>
        \\[E[X \\mid Y = 0] = 1/2, \\quad E[X \\mid Y = 1] = 2,\\]
        \\[E[X \\mid Y] = \\tfrac{1}{2} \\cdot \\mathbf{1}_{\\{Y=0\\}} + 2 \\cdot \\mathbf{1}_{\\{Y=1\\}}.\\]
    </div>
</div>

<div class="viz-placeholder" data-viz="discrete-ce-viz"></div>

<div class="env-block theorem">
    <div class="env-title">Theorem 11.16 (Continuous Case via Conditional Density)</div>
    <div class="env-body">
        <p>If \\((X, Y)\\) has joint density \\(f_{X,Y}(x, y)\\), then the conditional density of \\(X\\) given \\(Y = y\\) is</p>
        \\[f_{X \\mid Y}(x \\mid y) = \\frac{f_{X,Y}(x, y)}{f_Y(y)}, \\quad f_Y(y) > 0,\\]
        <p>and the conditional expectation is</p>
        \\[E[X \\mid Y = y] = \\int_{-\\infty}^{\\infty} x \\, f_{X \\mid Y}(x \\mid y) \\, dx.\\]
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 11.17 (Gaussian Conditional Expectation)</div>
    <div class="env-body">
        <p>Let \\(\\begin{pmatrix} X \\\\ Y \\end{pmatrix} \\sim N\\left(\\begin{pmatrix} \\mu_X \\\\ \\mu_Y \\end{pmatrix}, \\begin{pmatrix} \\sigma_X^2 & \\rho \\sigma_X \\sigma_Y \\\\ \\rho \\sigma_X \\sigma_Y & \\sigma_Y^2 \\end{pmatrix}\\right)\\). Then:</p>
        \\[E[X \\mid Y] = \\mu_X + \\rho \\frac{\\sigma_X}{\\sigma_Y}(Y - \\mu_Y),\\]
        \\[\\mathrm{Var}(X \\mid Y) = \\sigma_X^2(1 - \\rho^2).\\]
        <p>Both the conditional expectation and conditional variance have remarkably clean forms. The conditional expectation is <strong>linear</strong> in \\(Y\\), and the conditional variance does <strong>not depend on \\(Y\\)</strong> (homoscedasticity).</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof Sketch</div>
    <div class="env-body">
        <p>Write \\(X = \\mu_X + \\rho \\frac{\\sigma_X}{\\sigma_Y}(Y - \\mu_Y) + \\epsilon\\), where \\(\\epsilon\\) is independent of \\(Y\\) and \\(\\epsilon \\sim N(0, \\sigma_X^2(1-\\rho^2))\\). Alternatively, compute the conditional density \\(f_{X|Y}(x|y)\\) from the bivariate normal density: after completing the square, one obtains a normal density with the stated mean and variance.</p>
        <div class="qed">&#8718;</div>
    </div>
</div>

<p>The visualization below shows slices of a bivariate normal distribution. For each value of \\(Y\\), the conditional distribution of \\(X\\) is normal with mean \\(E[X \\mid Y]\\) (the regression line) and constant variance.</p>

<div class="viz-placeholder" data-viz="gaussian-ce-viz"></div>

<div class="env-block remark">
    <div class="env-title">Remark (Multivariate Gaussian)</div>
    <div class="env-body">
        <p>The Gaussian result extends to vectors. If \\(\\begin{pmatrix} \\mathbf{X} \\\\ \\mathbf{Y} \\end{pmatrix} \\sim N(\\boldsymbol{\\mu}, \\boldsymbol{\\Sigma})\\) with block decomposition, then</p>
        \\[E[\\mathbf{X} \\mid \\mathbf{Y}] = \\boldsymbol{\\mu}_X + \\boldsymbol{\\Sigma}_{XY} \\boldsymbol{\\Sigma}_{YY}^{-1}(\\mathbf{Y} - \\boldsymbol{\\mu}_Y).\\]
        <p>This is the foundation of Gaussian process regression (kriging) and the Kalman filter.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 11.18 (Non-linear Conditional Expectation)</div>
    <div class="env-body">
        <p>Let \\(Y \\sim \\text{Unif}(0,1)\\) and \\(X \\mid Y \\sim \\text{Exp}(Y)\\). Then \\(E[X \\mid Y] = 1/Y\\). Note this is a <strong>non-linear</strong> function of \\(Y\\); the Gaussian linearity is special.</p>
    </div>
</div>
            `,
            visualizations: [
                {
                    id: 'discrete-ce-viz',
                    title: 'Discrete Conditional Expectation',
                    description: 'Compute conditional expectation for discrete conditioning variable',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, scale: 40, originX: 80, originY: 340});

                        // Y takes values 1,2,3 with equal prob
                        // X|Y=k ~ discrete uniform on {k, k+1, ..., k+3}
                        var showY = 0;
                        VizEngine.createButton(controls, 'Show all Y', function() { showY = 0; draw(); });
                        VizEngine.createButton(controls, 'Y = 1', function() { showY = 1; draw(); });
                        VizEngine.createButton(controls, 'Y = 2', function() { showY = 2; draw(); });
                        VizEngine.createButton(controls, 'Y = 3', function() { showY = 3; draw(); });

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var x0 = 80;
                            var y0 = 330;
                            var W = 560;
                            var H = 250;

                            // Axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.moveTo(x0, y0);
                            ctx.lineTo(x0 + W, y0);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(x0, y0);
                            ctx.lineTo(x0, y0 - H);
                            ctx.stroke();

                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '12px -apple-system, sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('x', x0 + W + 15, y0 + 5);
                            ctx.fillText('P(X=x | Y=y)', x0 - 10, y0 - H - 10);

                            // X values from 1 to 6
                            var xVals = [1, 2, 3, 4, 5, 6];
                            var barW = W / 8;
                            var colors = [viz.colors.blue, viz.colors.teal, viz.colors.orange];
                            var labels = ['Y=1', 'Y=2', 'Y=3'];

                            // P(X=x|Y=k): uniform on {k, k+1, k+2, k+3}
                            function pXgivenY(x, y) {
                                if (x >= y && x <= y + 3) return 0.25;
                                return 0;
                            }

                            // Conditional expectations
                            var ceVals = [2.5, 3.5, 4.5]; // E[X|Y=1]=2.5, E[X|Y=2]=3.5, E[X|Y=3]=4.5

                            var maxP = 0.3;

                            for (var yi = 0; yi < 3; yi++) {
                                if (showY !== 0 && showY !== yi + 1) continue;
                                var offsetX = (showY === 0) ? (yi - 1) * barW * 0.35 : 0;

                                for (var xi = 0; xi < xVals.length; xi++) {
                                    var p = pXgivenY(xVals[xi], yi + 1);
                                    if (p === 0) continue;
                                    var bx = x0 + (xi + 1) * (W / 7) - barW / 2 + offsetX;
                                    var bh = (p / maxP) * H;
                                    ctx.fillStyle = colors[yi] + '88';
                                    ctx.fillRect(bx, y0 - bh, barW * 0.3, bh);
                                    ctx.strokeStyle = colors[yi];
                                    ctx.lineWidth = 1;
                                    ctx.strokeRect(bx, y0 - bh, barW * 0.3, bh);
                                }

                                // Draw CE marker
                                var ceX = x0 + ceVals[yi] * (W / 7);
                                ctx.strokeStyle = colors[yi];
                                ctx.lineWidth = 2;
                                ctx.setLineDash([6, 3]);
                                ctx.beginPath();
                                ctx.moveTo(ceX, y0);
                                ctx.lineTo(ceX, y0 - H);
                                ctx.stroke();
                                ctx.setLineDash([]);

                                ctx.fillStyle = colors[yi];
                                ctx.font = '11px -apple-system, sans-serif';
                                ctx.textAlign = 'center';
                                ctx.fillText('E[X|' + labels[yi] + ']=' + ceVals[yi], ceX, y0 - H - 5 + yi * 14);
                            }

                            // X-axis labels
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '12px -apple-system, sans-serif';
                            ctx.textAlign = 'center';
                            for (var l = 0; l < xVals.length; l++) {
                                ctx.fillText(xVals[l], x0 + (l + 1) * (W / 7), y0 + 18);
                            }
                        }

                        draw();
                        return viz;
                    }
                },
                {
                    id: 'gaussian-ce-viz',
                    title: 'Gaussian Conditional Expectation',
                    description: 'Slice a bivariate normal to see conditional distributions and the regression line',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, scale: 50, originX: 350, originY: 200});

                        var rho = 0.7;
                        var sliceY = 0.5;

                        VizEngine.createSlider(controls, 'Correlation rho', -0.95, 0.95, rho, 0.05, function(v) {
                            rho = v;
                            draw();
                        });
                        VizEngine.createSlider(controls, 'Slice at Y =', -2, 2, sliceY, 0.1, function(v) {
                            sliceY = v;
                            draw();
                        });

                        function normalPdf(x, mu, sigma) {
                            var z = (x - mu) / sigma;
                            return Math.exp(-0.5 * z * z) / (sigma * Math.sqrt(2 * Math.PI));
                        }

                        function bivNormal(x, y, r) {
                            var denom = 1 - r * r;
                            var z = (x * x - 2 * r * x * y + y * y) / denom;
                            return Math.exp(-0.5 * z) / (2 * Math.PI * Math.sqrt(denom));
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            // Draw contours of bivariate normal
                            var levels = [0.02, 0.05, 0.1, 0.15];
                            for (var li = 0; li < levels.length; li++) {
                                ctx.strokeStyle = viz.colors.purple + '44';
                                ctx.lineWidth = 1;
                                ctx.beginPath();
                                var started = false;
                                for (var ang = 0; ang <= 2 * Math.PI + 0.05; ang += 0.05) {
                                    // Find radius where bivNormal = level along angle ang
                                    for (var rad = 0.05; rad < 4; rad += 0.05) {
                                        var tx = rad * Math.cos(ang);
                                        var ty = rad * Math.sin(ang);
                                        if (bivNormal(tx, ty, rho) >= levels[li]) {
                                            var pt = viz.toScreen(ty, tx); // Y on horizontal, X on vertical
                                            if (!started) { ctx.moveTo(pt[0], pt[1]); started = true; }
                                            else ctx.lineTo(pt[0], pt[1]);
                                            break;
                                        }
                                    }
                                }
                                ctx.stroke();
                            }

                            // Draw axes
                            viz.drawAxes();

                            // Regression line: E[X|Y] = rho * Y
                            viz.drawFunction(function(y) { return rho * y; }, -3.5, 3.5, viz.colors.teal, 2.5);

                            // Slice line at Y = sliceY
                            var sx = viz.toScreen(sliceY, 0);
                            ctx.strokeStyle = viz.colors.yellow + '88';
                            ctx.lineWidth = 1;
                            ctx.setLineDash([4, 4]);
                            ctx.beginPath();
                            ctx.moveTo(sx[0], 0);
                            ctx.lineTo(sx[0], viz.height);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Conditional distribution at Y = sliceY
                            var condMean = rho * sliceY;
                            var condSd = Math.sqrt(1 - rho * rho);
                            var scaleF = 2.5;

                            // Draw conditional density curve rotated
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            var firstPt = true;
                            for (var xv = -3; xv <= 3; xv += 0.05) {
                                var density = normalPdf(xv, condMean, condSd) * scaleF;
                                var pt = viz.toScreen(sliceY + density, xv);
                                if (firstPt) { ctx.moveTo(pt[0], pt[1]); firstPt = false; }
                                else ctx.lineTo(pt[0], pt[1]);
                            }
                            ctx.stroke();

                            // Fill
                            ctx.fillStyle = viz.colors.orange + '22';
                            ctx.beginPath();
                            var ptBase1 = viz.toScreen(sliceY, -3);
                            ctx.moveTo(ptBase1[0], ptBase1[1]);
                            for (var xv2 = -3; xv2 <= 3; xv2 += 0.05) {
                                var d2 = normalPdf(xv2, condMean, condSd) * scaleF;
                                var pt2 = viz.toScreen(sliceY + d2, xv2);
                                ctx.lineTo(pt2[0], pt2[1]);
                            }
                            var ptBase2 = viz.toScreen(sliceY, 3);
                            ctx.lineTo(ptBase2[0], ptBase2[1]);
                            ctx.closePath();
                            ctx.fill();

                            // Conditional mean point
                            viz.drawPoint(sliceY, condMean, viz.colors.orange, null, 5);

                            // Labels
                            viz.screenText('Y', viz.width - 20, viz.originY + 15, viz.colors.text, 14);
                            viz.screenText('X', viz.originX + 15, 15, viz.colors.text, 14);
                            viz.screenText('E[X|Y] = rho * Y', 580, 50, viz.colors.teal, 13);
                            viz.screenText('rho = ' + rho.toFixed(2), 580, 70, viz.colors.white, 12);
                            viz.screenText('Cond. mean = ' + condMean.toFixed(2), 580, 90, viz.colors.orange, 12);
                            viz.screenText('Cond. var = ' + (condSd * condSd).toFixed(3), 580, 108, viz.colors.orange, 12);
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Let \\((X, Y)\\) have joint density \\(f(x, y) = 2\\) for \\(0 < x < y < 1\\). Compute \\(E[X \\mid Y = y]\\).',
                    hint: 'First find \\(f_Y(y)\\), then \\(f_{X|Y}(x|y)\\), then integrate.',
                    solution: '\\(f_Y(y) = \\int_0^y 2 \\, dx = 2y\\). So \\(f_{X|Y}(x|y) = 2/(2y) = 1/y\\) for \\(0 < x < y\\), which is \\(\\text{Unif}(0, y)\\). Therefore \\(E[X \\mid Y = y] = y/2\\).'
                },
                {
                    question: 'Let \\(X \\sim N(1, 4)\\) and \\(Y \\sim N(2, 9)\\) with \\(\\text{Corr}(X, Y) = 0.5\\). Compute \\(E[X \\mid Y]\\) and \\(\\mathrm{Var}(X \\mid Y)\\).',
                    hint: 'Apply the Gaussian conditional expectation formula with \\(\\sigma_X = 2, \\sigma_Y = 3, \\rho = 0.5\\).',
                    solution: '\\(E[X \\mid Y] = 1 + 0.5 \\cdot \\frac{2}{3}(Y - 2) = 1 + \\frac{1}{3}(Y - 2) = \\frac{1}{3} + \\frac{1}{3}Y\\). \\(\\mathrm{Var}(X \\mid Y) = 4(1 - 0.25) = 3\\).'
                },
                {
                    question: 'Verify the Gaussian conditional expectation formula by showing \\(X - E[X \\mid Y]\\) is independent of \\(Y\\).',
                    hint: 'Write \\(\\epsilon = X - \\mu_X - \\rho\\frac{\\sigma_X}{\\sigma_Y}(Y - \\mu_Y)\\) and check \\(\\text{Cov}(\\epsilon, Y) = 0\\).',
                    solution: '\\(\\text{Cov}(\\epsilon, Y) = \\text{Cov}(X - \\mu_X, Y) - \\rho\\frac{\\sigma_X}{\\sigma_Y}\\text{Var}(Y) = \\rho\\sigma_X\\sigma_Y - \\rho\\frac{\\sigma_X}{\\sigma_Y}\\sigma_Y^2 = 0\\). Since \\((\\epsilon, Y)\\) is jointly normal and uncorrelated, they are independent.'
                },
                {
                    question: 'Let \\(N \\sim \\text{Poisson}(\\lambda)\\) and \\(X_1, X_2, \\ldots\\) be i.i.d. with mean \\(\\mu\\), independent of \\(N\\). Let \\(S = \\sum_{i=1}^N X_i\\). Find \\(E[S \\mid N]\\).',
                    hint: 'Given \\(N = n\\), \\(S\\) is the sum of \\(n\\) i.i.d. copies of \\(X\\).',
                    solution: '\\(E[S \\mid N = n] = n\\mu\\), so \\(E[S \\mid N] = N\\mu\\). (We can verify: \\(E[S] = E[E[S \\mid N]] = E[N\\mu] = \\lambda\\mu\\), which matches the Wald identity.)'
                }
            ]
        },

        // ===== Section 5: Regular Conditional Distributions =====
        {
            id: 'ch11-sec05',
            title: 'Regular Conditional Distributions',
            content: `
<h2>Regular Conditional Distributions</h2>

<div class="env-block motivation">
    <div class="env-title">Section Overview</div>
    <div class="env-body">
        <p>Conditional expectation gives us \\(E[X \\mid \\mathcal{G}]\\) for a specific integrable \\(X\\). But often we want the entire conditional distribution: \\(P(X \\in B \\mid \\mathcal{G})\\) for all Borel sets \\(B\\) simultaneously, and we want this to behave like a genuine probability measure for each fixed \\(\\omega\\). This leads to the concept of a <strong>regular conditional distribution</strong> (RCD), whose existence is guaranteed on Polish spaces.</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition 11.19 (Regular Conditional Distribution)</div>
    <div class="env-body">
        <p>Let \\(X\\) be a random variable on \\((\\Omega, \\mathcal{F}, P)\\) taking values in a measurable space \\((S, \\mathcal{S})\\), and let \\(\\mathcal{G} \\subseteq \\mathcal{F}\\). A <strong>regular conditional distribution</strong> (RCD) of \\(X\\) given \\(\\mathcal{G}\\) is a mapping \\(\\mu: \\Omega \\times \\mathcal{S} \\to [0,1]\\) such that:</p>
        <ol>
            <li>For each \\(B \\in \\mathcal{S}\\), \\(\\omega \\mapsto \\mu(\\omega, B)\\) is a version of \\(P(X \\in B \\mid \\mathcal{G})\\);</li>
            <li>For \\(P\\)-a.e. \\(\\omega\\), \\(B \\mapsto \\mu(\\omega, B)\\) is a probability measure on \\((S, \\mathcal{S})\\).</li>
        </ol>
        <p>We write \\(\\mu(\\omega, \\cdot) = P^X_{\\mathcal{G}}(\\omega, \\cdot)\\) or \\(P(X \\in \\cdot \\mid \\mathcal{G})(\\omega)\\).</p>
    </div>
</div>

<div class="env-block intuition">
    <div class="env-title">Intuition</div>
    <div class="env-body">
        <p>Condition (1) ensures consistency with the abstract conditional expectation: integrating any bounded measurable function \\(h(X)\\) against \\(\\mu(\\omega, \\cdot)\\) gives \\(E[h(X) \\mid \\mathcal{G}](\\omega)\\). Condition (2) is the "regularity" requirement: for each \\(\\omega\\), we have an honest probability measure, not just a collection of conditional probabilities that may not be mutually consistent.</p>
    </div>
</div>

<div class="env-block warning">
    <div class="env-title">Warning: RCDs Need Not Exist in General</div>
    <div class="env-body">
        <p>Without topological assumptions, regular conditional distributions may fail to exist. The classical counterexample uses the product space \\([0,1]^2\\) with the diagonal sigma-algebra. The measurability of \\(\\omega \\mapsto \\mu(\\omega, B)\\) for all \\(B\\) simultaneously, while making each \\(\\mu(\\omega, \\cdot)\\) a probability measure, can be impossible for pathological sigma-algebras.</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 11.20 (Existence on Polish Spaces)</div>
    <div class="env-body">
        <p>If \\(X\\) takes values in a <strong>Polish space</strong> (a complete separable metrizable space) equipped with its Borel sigma-algebra, then a regular conditional distribution of \\(X\\) given any sub-sigma-algebra \\(\\mathcal{G}\\) exists.</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Remark</div>
    <div class="env-body">
        <p>Polish spaces include \\(\\mathbb{R}^n\\), separable Banach spaces, and the space \\(C[0,1]\\) of continuous functions. In particular, regular conditional distributions exist whenever \\(X\\) is real-valued. The proof relies on the existence of a regular conditional probability via the Radon-Nikodym theorem combined with a monotone class argument, using separability to handle all Borel sets simultaneously from a countable generating class.</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 11.21 (Disintegration of Measures)</div>
    <div class="env-body">
        <p>Let \\(P\\) be a probability measure on \\((\\Omega, \\mathcal{F})\\) and \\(T: \\Omega \\to S\\) measurable, where \\(S\\) is Polish. Let \\(\\nu = P \\circ T^{-1}\\) be the pushforward measure. Then there exists a family \\(\\{P_s\\}_{s \\in S}\\) of probability measures on \\((\\Omega, \\mathcal{F})\\) such that:</p>
        <ol>
            <li>For each \\(A \\in \\mathcal{F}\\), \\(s \\mapsto P_s(A)\\) is measurable;</li>
            <li>\\(P_s(T^{-1}(\\{s\\})) = 1\\) for \\(\\nu\\)-a.e. \\(s\\);</li>
            <li>\\(P(A) = \\int_S P_s(A) \\, d\\nu(s)\\) for all \\(A \\in \\mathcal{F}\\).</li>
        </ol>
        <p>This is the <strong>disintegration theorem</strong>. The family \\(\\{P_s\\}\\) "slices" the measure \\(P\\) along the fibers \\(T^{-1}(\\{s\\})\\).</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof Idea</div>
    <div class="env-body">
        <p>The disintegration theorem follows from the existence of regular conditional distributions on Polish spaces. Define \\(P_s(A) = P(A \\mid T = s)\\) using the RCD of the identity map given \\(\\sigma(T)\\). Condition (2) follows from the fact that \\(P(T = s \\mid T = s) = 1\\), and the integration formula (3) is the tower property applied to \\(\\mathbf{1}_A\\).</p>
        <div class="qed">&#8718;</div>
    </div>
</div>

<p>The visualization below illustrates disintegration: a joint distribution on \\(\\mathbb{R}^2\\) is "sliced" into conditional distributions along vertical lines (fibers of the projection onto the \\(Y\\)-axis).</p>

<div class="viz-placeholder" data-viz="disintegration-viz"></div>

<div class="env-block example">
    <div class="env-title">Example 11.22 (RCD for Uniform on a Triangle)</div>
    <div class="env-body">
        <p>Let \\((X, Y)\\) be uniform on the triangle \\(\\{(x,y): 0 < x < y < 1\\}\\). The joint density is \\(f(x,y) = 2\\) on this region. Given \\(Y = y\\), the conditional distribution of \\(X\\) is \\(\\text{Unif}(0, y)\\). This defines the RCD:</p>
        \\[\\mu(y, B) = \\frac{\\text{Leb}(B \\cap (0, y))}{y}\\]
        <p>for Borel sets \\(B \\subseteq \\mathbb{R}\\). For each \\(y \\in (0,1)\\), \\(\\mu(y, \\cdot)\\) is a probability measure (uniform on \\((0,y)\\)), and \\(y \\mapsto \\mu(y, B)\\) is measurable for each \\(B\\).</p>
    </div>
</div>

<div class="env-block proposition">
    <div class="env-title">Proposition 11.23 (Integration via RCD)</div>
    <div class="env-body">
        <p>If \\(\\mu(\\omega, \\cdot)\\) is the RCD of \\(X\\) given \\(\\mathcal{G}\\), then for any measurable \\(h: S \\to \\mathbb{R}\\) with \\(E[|h(X)|] < \\infty\\),</p>
        \\[E[h(X) \\mid \\mathcal{G}](\\omega) = \\int_S h(s) \\, \\mu(\\omega, ds) \\quad \\text{a.s.}\\]
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Remark (Practical Significance)</div>
    <div class="env-body">
        <p>Regular conditional distributions are essential in:</p>
        <ul>
            <li><strong>Bayesian statistics:</strong> The posterior distribution \\(\\pi(\\theta \\mid x)\\) is an RCD of \\(\\theta\\) given the data \\(X = x\\).</li>
            <li><strong>Markov processes:</strong> Transition kernels are RCDs of the next state given the current state.</li>
            <li><strong>MCMC methods:</strong> Gibbs sampling requires sampling from conditional distributions, which are RCDs.</li>
            <li><strong>Stochastic processes:</strong> The disintegration theorem is used to construct processes with prescribed finite-dimensional distributions.</li>
        </ul>
    </div>
</div>

<div class="viz-placeholder" data-viz="info-refinement-viz"></div>
            `,
            visualizations: [
                {
                    id: 'disintegration-viz',
                    title: 'Disintegration of Measures',
                    description: 'Slice a joint distribution into conditional distributions along fibers',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, scale: 120, originX: 120, originY: 340});

                        var sliceAt = 0.5;
                        VizEngine.createSlider(controls, 'Slice at Y =', 0.1, 0.95, sliceAt, 0.05, function(v) {
                            sliceAt = v;
                            draw();
                        });

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            // Draw the triangle 0 < x < y < 1
                            var p1 = viz.toScreen(0, 0);
                            var p2 = viz.toScreen(1, 1);
                            var p3 = viz.toScreen(0, 1);

                            ctx.fillStyle = viz.colors.purple + '33';
                            ctx.beginPath();
                            ctx.moveTo(p1[0], p1[1]);
                            ctx.lineTo(p2[0], p2[1]);
                            ctx.lineTo(p3[0], p3[1]);
                            ctx.closePath();
                            ctx.fill();
                            ctx.strokeStyle = viz.colors.purple;
                            ctx.lineWidth = 2;
                            ctx.stroke();

                            // Axes
                            viz.drawAxes();
                            viz.screenText('X', viz.width - 20, viz.originY + 15, viz.colors.text, 14);
                            viz.screenText('Y', viz.originX + 15, 15, viz.colors.text, 14);

                            // Slice line at Y = sliceAt (horizontal line)
                            var sliceSy = viz.toScreen(0, sliceAt)[1];
                            ctx.strokeStyle = viz.colors.yellow;
                            ctx.lineWidth = 1.5;
                            ctx.setLineDash([5, 5]);
                            ctx.beginPath();
                            ctx.moveTo(viz.originX, sliceSy);
                            ctx.lineTo(viz.toScreen(1, 0)[0], sliceSy);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Conditional distribution: Unif(0, sliceAt)
                            // Draw the density along the slice
                            var density = 1 / sliceAt;
                            var densityScale = 0.5;
                            var startPt = viz.toScreen(0, sliceAt);
                            var endPt = viz.toScreen(sliceAt, sliceAt);

                            // Shade the conditional density region
                            ctx.fillStyle = viz.colors.orange + '44';
                            ctx.beginPath();
                            ctx.moveTo(startPt[0], startPt[1]);
                            ctx.lineTo(endPt[0], endPt[1]);
                            ctx.lineTo(endPt[0], endPt[1] - density * densityScale * viz.scale);
                            ctx.lineTo(startPt[0], startPt[1] - density * densityScale * viz.scale);
                            ctx.closePath();
                            ctx.fill();

                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.moveTo(startPt[0], startPt[1] - density * densityScale * viz.scale);
                            ctx.lineTo(endPt[0], endPt[1] - density * densityScale * viz.scale);
                            ctx.stroke();

                            // Labels
                            viz.screenText('f(x,y) = 2 on triangle', 500, 50, viz.colors.purple, 13);
                            viz.screenText('Y = ' + sliceAt.toFixed(2), 500, 75, viz.colors.yellow, 13);
                            viz.screenText('X | Y=' + sliceAt.toFixed(2) + ' ~ Unif(0, ' + sliceAt.toFixed(2) + ')', 500, 100, viz.colors.orange, 13);
                            viz.screenText('Density = 1/' + sliceAt.toFixed(2) + ' = ' + density.toFixed(2), 500, 125, viz.colors.orange, 12);

                            // Axis labels
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system, sans-serif';
                            ctx.textAlign = 'center';
                            var markVals = [0, 0.5, 1];
                            for (var m = 0; m < markVals.length; m++) {
                                var mx = viz.toScreen(markVals[m], 0);
                                ctx.fillText(markVals[m].toFixed(1), mx[0], viz.originY + 18);
                            }
                        }

                        draw();
                        return viz;
                    }
                },
                {
                    id: 'info-refinement-viz',
                    title: 'Information Refinement',
                    description: 'Finer sigma-algebras yield more detailed conditional expectations',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, scale: 40, originX: 70, originY: 360});

                        var level = 1;
                        VizEngine.createButton(controls, 'G = trivial (1 cell)', function() { level = 1; draw(); });
                        VizEngine.createButton(controls, 'G = 2 cells', function() { level = 2; draw(); });
                        VizEngine.createButton(controls, 'G = 4 cells', function() { level = 4; draw(); });
                        VizEngine.createButton(controls, 'G = 8 cells', function() { level = 8; draw(); });
                        VizEngine.createButton(controls, 'G = 16 cells', function() { level = 16; draw(); });

                        // A smooth function to be "observed"
                        function trueF(t) {
                            return 2 + Math.sin(t * 4) + 0.5 * Math.cos(t * 7) + 0.3 * Math.sin(t * 13);
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var W = 580;
                            var H = 280;
                            var x0 = 80;
                            var y0 = 350;

                            // Axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.moveTo(x0, y0);
                            ctx.lineTo(x0 + W, y0);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(x0, y0);
                            ctx.lineTo(x0, y0 - H);
                            ctx.stroke();

                            var maxVal = 4;
                            var minVal = 0;

                            // Draw true function
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var i = 0; i <= 300; i++) {
                                var t = i / 300;
                                var fv = trueF(t);
                                var sx = x0 + t * W;
                                var sy = y0 - ((fv - minVal) / (maxVal - minVal)) * H;
                                if (i === 0) ctx.moveTo(sx, sy);
                                else ctx.lineTo(sx, sy);
                            }
                            ctx.stroke();

                            // Draw conditional expectation (step function)
                            if (level >= 1) {
                                var nCells = level;
                                var cellW = W / nCells;
                                for (var c = 0; c < nCells; c++) {
                                    // Average of trueF over cell
                                    var sum = 0;
                                    var nSamples = 100;
                                    for (var s = 0; s < nSamples; s++) {
                                        sum += trueF((c + s / nSamples) / nCells);
                                    }
                                    var avg = sum / nSamples;
                                    var avgY = y0 - ((avg - minVal) / (maxVal - minVal)) * H;

                                    ctx.strokeStyle = viz.colors.teal;
                                    ctx.lineWidth = 3;
                                    ctx.beginPath();
                                    ctx.moveTo(x0 + c * cellW, avgY);
                                    ctx.lineTo(x0 + (c + 1) * cellW, avgY);
                                    ctx.stroke();

                                    // Partition boundary
                                    if (c > 0) {
                                        ctx.strokeStyle = viz.colors.grid;
                                        ctx.lineWidth = 1;
                                        ctx.setLineDash([3, 3]);
                                        ctx.beginPath();
                                        ctx.moveTo(x0 + c * cellW, y0);
                                        ctx.lineTo(x0 + c * cellW, y0 - H);
                                        ctx.stroke();
                                        ctx.setLineDash([]);
                                    }
                                }
                            }

                            // Title
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 14px -apple-system, sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Partition: ' + level + ' cell' + (level > 1 ? 's' : '') + '   |   Finer G yields better approximation', x0 + W / 2, y0 - H - 15);

                            // Legend
                            ctx.font = '12px -apple-system, sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillText('X (true function)', x0 + 10, y0 + 25);
                            ctx.fillStyle = viz.colors.teal;
                            ctx.fillText('E[X | G]', x0 + 200, y0 + 25);
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Show that if \\(\\mu(\\omega, \\cdot)\\) is an RCD of \\(X\\) given \\(\\mathcal{G}\\), then \\(E[h(X) \\mid \\mathcal{G}](\\omega) = \\int h \\, d\\mu(\\omega, \\cdot)\\) a.s. for bounded measurable \\(h\\).',
                    hint: 'Start with indicator functions \\(h = \\mathbf{1}_B\\), then extend by linearity and monotone convergence.',
                    solution: 'For \\(h = \\mathbf{1}_B\\), \\(\\int \\mathbf{1}_B \\, d\\mu(\\omega, \\cdot) = \\mu(\\omega, B) = P(X \\in B \\mid \\mathcal{G})(\\omega) = E[\\mathbf{1}_B(X) \\mid \\mathcal{G}](\\omega)\\) a.s. by definition. By linearity, the result extends to simple functions. By the monotone convergence theorem (applied conditionally), it extends to non-negative measurable \\(h\\), and by decomposition into positive and negative parts, to all bounded measurable \\(h\\).'
                },
                {
                    question: 'Give an example showing why regularity (condition 2 in Definition 11.19) is a non-trivial requirement.',
                    hint: 'Consider uncountably many events \\(B\\). Without regularity, \\(P(X \\in B \\mid \\mathcal{G})\\) may not assemble into a measure for fixed \\(\\omega\\).',
                    solution: 'Without regularity, for each \\(B \\in \\mathcal{S}\\) we have a version of \\(P(X \\in B \\mid \\mathcal{G})\\), but each defined only up to a null set. When \\(\\mathcal{S}\\) is uncountable, the union of these null sets might not be null. So for a given \\(\\omega\\), \\(B \\mapsto P(X \\in B \\mid \\mathcal{G})(\\omega)\\) may fail to be countably additive. On Polish spaces, the countable generator allows us to fix all null sets simultaneously.'
                },
                {
                    question: 'Let \\(Y \\sim \\text{Unif}(0,1)\\) and \\(X \\mid Y \\sim N(Y, Y^2)\\). Write the RCD \\(\\mu(y, B)\\) explicitly and verify \\(E[X \\mid Y] = Y\\).',
                    hint: 'The RCD is a Gaussian measure with parameters depending on \\(y\\).',
                    solution: '\\(\\mu(y, B) = \\int_B \\frac{1}{y\\sqrt{2\\pi}} \\exp\\left(-\\frac{(x-y)^2}{2y^2}\\right) dx\\). This is \\(N(y, y^2)\\) for each \\(y > 0\\). Then \\(E[X \\mid Y = y] = \\int x \\, d\\mu(y, x) = y\\), so \\(E[X \\mid Y] = Y\\).'
                },
                {
                    question: 'State the disintegration formula for computing \\(E[h(X, Y)]\\) where \\((X, Y)\\) has joint distribution \\(P\\) and \\(Y\\) has marginal \\(\\nu\\).',
                    hint: 'Apply the disintegration theorem with \\(T = Y\\) (the projection onto the second coordinate).',
                    solution: 'By disintegration, \\(E[h(X,Y)] = \\int_\\Omega h(X(\\omega), Y(\\omega)) \\, dP(\\omega) = \\int_S \\left(\\int h(x, s) \\, P_s(dx)\\right) d\\nu(s)\\), where \\(P_s\\) is the conditional distribution of \\(X\\) given \\(Y = s\\) and \\(\\nu\\) is the law of \\(Y\\). In the absolutely continuous case, this becomes \\(\\int \\int h(x,y) f_{X|Y}(x|y) \\, dx \\, f_Y(y) \\, dy\\).'
                },
                {
                    question: 'Explain why the existence of RCDs fails for the following: \\(\\Omega = [0,1]\\), \\(\\mathcal{F} = \\mathcal{B}([0,1])\\), and \\(\\mathcal{G}\\) is the sigma-algebra of Lebesgue measurable sets modulo null sets in a non-separable way. Why does the Polish space assumption rescue us?',
                    hint: 'The issue is about simultaneously choosing consistent versions across uncountably many sets.',
                    solution: 'In pathological (non-Polish) spaces, the Borel sigma-algebra can be too large relative to the topology. The versions \\(P(X \\in B_n \\mid \\mathcal{G})\\) can be chosen consistently for countably many \\(B_n\\) (outside a single null set), but if \\(\\mathcal{S}\\) has no countable generating class, there is no way to fix a single null set that works for all \\(B\\). Polish spaces are second-countable, so their Borel sigma-algebra is countably generated, allowing us to fix versions on a countable generating pi-system and extend to all of \\(\\mathcal{S}\\) by the pi-lambda theorem.'
                }
            ]
        }
    ]
});
