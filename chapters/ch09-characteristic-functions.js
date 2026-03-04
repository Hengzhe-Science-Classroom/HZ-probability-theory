// === Chapter 9: Characteristic Functions ===
window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch09',
    number: 9,
    title: 'Characteristic Functions',
    subtitle: 'Definition, properties, inversion formula, uniqueness, and the continuity theorem',
    sections: [
        // ========== SECTION 1: Definition and Basic Properties ==========
        {
            id: 'ch09-sec01',
            title: 'Definition and Basic Properties',
            content: `
<h2>9.1 Definition and Basic Properties</h2>

<div class="env-block intuition">
<strong>Motivation.</strong> In the study of probability, we often want a tool that encodes everything about a distribution in a single, well-behaved function. Moment generating functions (MGFs) do this when they exist, but they fail for heavy-tailed distributions. Characteristic functions (CFs) solve this problem: every distribution has one, and it always exists. The idea is elegantly simple: instead of weighting by \\(e^{tX}\\) (which can explode), we weight by \\(e^{itX}\\) (which lives on the unit circle and is always bounded).
</div>

<p>The characteristic function is the Fourier transform of a probability distribution. It is one of the most powerful tools in probability theory, providing an analytic handle on distributions that facilitates proofs of limit theorems, uniqueness results, and much more.</p>

<div class="env-block definition">
<strong>Definition 9.1.1 (Characteristic Function).</strong> Let \\(X\\) be a random variable with distribution \\(\\mu\\). The <em>characteristic function</em> of \\(X\\) (or of \\(\\mu\\)) is the function \\(\\varphi_X : \\mathbb{R} \\to \\mathbb{C}\\) defined by
\\[
\\varphi_X(t) = \\mathbb{E}[e^{itX}] = \\mathbb{E}[\\cos(tX)] + i\\,\\mathbb{E}[\\sin(tX)].
\\]
When \\(X\\) has density \\(f\\), this becomes
\\[
\\varphi_X(t) = \\int_{-\\infty}^{\\infty} e^{itx} f(x)\\, dx.
\\]
</div>

<div class="env-block remark">
<strong>Remark.</strong> The key advantage over moment generating functions is that \\(|e^{itx}| = 1\\) for all \\(t, x \\in \\mathbb{R}\\), so the expectation \\(\\mathbb{E}[e^{itX}]\\) always exists and is finite. No moment conditions are needed.
</div>

<p>The characteristic function satisfies several fundamental properties that make it a natural algebraic and analytic tool.</p>

<div class="env-block theorem">
<strong>Theorem 9.1.2 (Basic Properties).</strong> Let \\(\\varphi_X\\) be the characteristic function of a random variable \\(X\\). Then:
<ol>
<li>\\(\\varphi_X(0) = 1\\).</li>
<li>\\(|\\varphi_X(t)| \\leq 1\\) for all \\(t \\in \\mathbb{R}\\).</li>
<li>\\(\\varphi_X(-t) = \\overline{\\varphi_X(t)}\\) (Hermitian symmetry). If \\(X\\) is symmetric about 0, then \\(\\varphi_X\\) is real-valued.</li>
<li>\\(\\varphi_X\\) is uniformly continuous on \\(\\mathbb{R}\\).</li>
<li>\\(\\varphi_X\\) is positive definite: for any \\(t_1, \\ldots, t_n \\in \\mathbb{R}\\) and \\(z_1, \\ldots, z_n \\in \\mathbb{C}\\),
\\[
\\sum_{j=1}^{n} \\sum_{k=1}^{n} \\varphi_X(t_j - t_k)\\, z_j \\overline{z_k} \\geq 0.
\\]
</li>
</ol>
</div>

<div class="env-block proof">
<strong>Proof (sketch).</strong>
(1) \\(\\varphi_X(0) = \\mathbb{E}[e^{i \\cdot 0 \\cdot X}] = \\mathbb{E}[1] = 1\\).
(2) \\(|\\varphi_X(t)| = |\\mathbb{E}[e^{itX}]| \\leq \\mathbb{E}[|e^{itX}|] = \\mathbb{E}[1] = 1\\).
(3) \\(\\varphi_X(-t) = \\mathbb{E}[e^{-itX}] = \\mathbb{E}[\\overline{e^{itX}}] = \\overline{\\mathbb{E}[e^{itX}]} = \\overline{\\varphi_X(t)}\\).
(4) \\(|\\varphi_X(t+h) - \\varphi_X(t)| = |\\mathbb{E}[e^{itX}(e^{ihX} - 1)]| \\leq \\mathbb{E}[|e^{ihX} - 1|]\\), which goes to 0 as \\(h \\to 0\\) by dominated convergence, uniformly in \\(t\\).
(5) The sum equals \\(\\mathbb{E}\\bigl[\\bigl|\\sum_j z_j e^{it_j X}\\bigr|^2\\bigr] \\geq 0\\). \\(\\square\\)
</div>

<h3>Examples of Characteristic Functions</h3>

<p>Let us compute the characteristic functions of several important distributions.</p>

<div class="env-block example">
<strong>Example 9.1.3 (Standard Normal).</strong> If \\(X \\sim N(0,1)\\), then
\\[
\\varphi_X(t) = \\int_{-\\infty}^{\\infty} e^{itx} \\frac{1}{\\sqrt{2\\pi}} e^{-x^2/2}\\, dx = e^{-t^2/2}.
\\]
This can be shown by completing the square in the exponent. More generally, if \\(X \\sim N(\\mu, \\sigma^2)\\), then
\\[
\\varphi_X(t) = e^{i\\mu t - \\sigma^2 t^2 / 2}.
\\]
</div>

<div class="env-block example">
<strong>Example 9.1.4 (Poisson).</strong> If \\(X \\sim \\text{Poisson}(\\lambda)\\), then
\\[
\\varphi_X(t) = \\sum_{k=0}^{\\infty} e^{itk} \\frac{\\lambda^k e^{-\\lambda}}{k!} = e^{-\\lambda} \\sum_{k=0}^{\\infty} \\frac{(\\lambda e^{it})^k}{k!} = e^{\\lambda(e^{it} - 1)}.
\\]
</div>

<div class="env-block example">
<strong>Example 9.1.5 (Uniform).</strong> If \\(X \\sim \\text{Uniform}[-a, a]\\) for \\(a > 0\\), then
\\[
\\varphi_X(t) = \\frac{1}{2a} \\int_{-a}^{a} e^{itx}\\, dx = \\frac{\\sin(at)}{at} \\quad (t \\neq 0), \\qquad \\varphi_X(0) = 1.
\\]
This is the sinc function, which is real-valued because the uniform distribution on \\([-a, a]\\) is symmetric.
</div>

<div class="viz-placeholder" data-viz="viz-cf-complex-plane"></div>

<div class="viz-placeholder" data-viz="viz-cf-common-distributions"></div>
`,
            visualizations: [
                {
                    id: 'viz-cf-complex-plane',
                    title: 'Characteristic Function in the Complex Plane',
                    description: 'The CF of the standard normal traces a curve in the complex plane. Adjust \\(t\\) to see the real and imaginary parts of \\(\\varphi(t) = e^{-t^2/2}\\).',
                    setup(container, controls) {
                        var viz = new VizEngine(container, { width: 700, height: 400, scale: 150, originX: 350, originY: 200 });

                        var tMax = 3.0;

                        function draw(tVal) {
                            viz.clear();
                            viz.drawGrid(0.5);
                            viz.drawAxes();

                            viz.screenText('Re', viz.width - 20, viz.originY - 10, viz.colors.text, 12);
                            viz.screenText('Im', viz.originX + 12, 14, viz.colors.text, 12);

                            // Draw unit circle
                            var ctx = viz.ctx;
                            var cx = viz.originX, cy = viz.originY, r = 1 * viz.scale;
                            ctx.strokeStyle = viz.colors.axis + '44';
                            ctx.lineWidth = 1;
                            ctx.setLineDash([4, 4]);
                            ctx.beginPath();
                            ctx.arc(cx, cy, r, 0, Math.PI * 2);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Draw CF curve for normal: phi(t) = e^{-t^2/2}, purely real
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            var steps = 300;
                            for (var i = 0; i <= steps; i++) {
                                var t = -tMax + 2 * tMax * i / steps;
                                var re = Math.exp(-t * t / 2);
                                var im = 0;
                                var sx = viz.originX + re * viz.scale;
                                var sy = viz.originY - im * viz.scale;
                                if (i === 0) ctx.moveTo(sx, sy);
                                else ctx.lineTo(sx, sy);
                            }
                            ctx.stroke();

                            // Draw CF curve for Cauchy: phi(t) = e^{-|t|}, also real
                            ctx.strokeStyle = viz.colors.teal;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var i = 0; i <= steps; i++) {
                                var t = -tMax + 2 * tMax * i / steps;
                                var re = Math.exp(-Math.abs(t));
                                var im = 0;
                                var sx = viz.originX + re * viz.scale;
                                var sy = viz.originY - im * viz.scale;
                                if (i === 0) ctx.moveTo(sx, sy);
                                else ctx.lineTo(sx, sy);
                            }
                            ctx.stroke();

                            // Draw CF for N(mu, 1) with mu nonzero: phi(t) = e^{i*mu*t - t^2/2}
                            var mu = 2.0;
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            var started = false;
                            for (var i = 0; i <= steps; i++) {
                                var t = -tMax + 2 * tMax * i / steps;
                                var re = Math.exp(-t * t / 2) * Math.cos(mu * t);
                                var im = Math.exp(-t * t / 2) * Math.sin(mu * t);
                                var sx = viz.originX + re * viz.scale;
                                var sy = viz.originY - im * viz.scale;
                                if (!started) { ctx.moveTo(sx, sy); started = true; }
                                else ctx.lineTo(sx, sy);
                            }
                            ctx.stroke();

                            // Current point marker for N(mu,1)
                            var reP = Math.exp(-tVal * tVal / 2) * Math.cos(mu * tVal);
                            var imP = Math.exp(-tVal * tVal / 2) * Math.sin(mu * tVal);
                            viz.drawPoint(reP, imP, viz.colors.orange, null, 6);

                            // Dashed lines to axes
                            viz.drawSegment(reP, 0, reP, imP, viz.colors.orange, 1, true);
                            viz.drawSegment(0, imP, reP, imP, viz.colors.orange, 1, true);

                            viz.screenText('N(0,1): real-valued', 130, 30, viz.colors.blue, 12, 'left');
                            viz.screenText('Cauchy: real-valued', 130, 48, viz.colors.teal, 12, 'left');
                            viz.screenText('N(2,1): complex spiral', 130, 66, viz.colors.orange, 12, 'left');
                            viz.screenText('t = ' + tVal.toFixed(2), viz.width - 80, 30, viz.colors.white, 13);
                        }

                        draw(0);
                        VizEngine.createSlider(controls, 't', -3, 3, 0, 0.05, function(val) { draw(val); });
                        return viz;
                    }
                },
                {
                    id: 'viz-cf-common-distributions',
                    title: 'Characteristic Functions of Common Distributions',
                    description: 'Compare the real and imaginary parts of CFs. Use the slider to change a parameter and see how the CF responds.',
                    setup(container, controls) {
                        var viz = new VizEngine(container, { width: 700, height: 400, scale: 40, originX: 350, originY: 200 });

                        var sigma = 1.0;
                        var lam = 2.0;
                        var distChoice = 0; // 0=normal, 1=poisson, 2=uniform

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var tMin = -viz.originX / viz.scale;
                            var tMax = (viz.width - viz.originX) / viz.scale;

                            if (distChoice === 0) {
                                // Normal(0, sigma^2)
                                viz.drawFunction(function(t) { return Math.exp(-sigma * sigma * t * t / 2); }, tMin, tMax, viz.colors.blue, 2.5);
                                viz.drawFunction(function(t) { return 0; }, tMin, tMax, viz.colors.teal, 1, 200);
                                viz.screenText('N(0, ' + (sigma * sigma).toFixed(1) + ')', 120, 30, viz.colors.blue, 13, 'left');
                                viz.screenText('Re(phi) = exp(-sigma^2 t^2 / 2)', 120, 50, viz.colors.blue, 11, 'left');
                                viz.screenText('Im(phi) = 0 (symmetric dist.)', 120, 68, viz.colors.teal, 11, 'left');
                            } else if (distChoice === 1) {
                                // Poisson(lambda): phi(t) = exp(lambda(e^{it} - 1))
                                viz.drawFunction(function(t) {
                                    var re = lam * (Math.cos(t) - 1);
                                    var im = lam * Math.sin(t);
                                    return Math.exp(re) * Math.cos(im);
                                }, tMin, tMax, viz.colors.blue, 2.5);
                                viz.drawFunction(function(t) {
                                    var re = lam * (Math.cos(t) - 1);
                                    var im = lam * Math.sin(t);
                                    return Math.exp(re) * Math.sin(im);
                                }, tMin, tMax, viz.colors.teal, 2);
                                viz.screenText('Poisson(' + lam.toFixed(1) + ')', 120, 30, viz.colors.white, 13, 'left');
                                viz.screenText('Re(phi)', 120, 50, viz.colors.blue, 11, 'left');
                                viz.screenText('Im(phi)', 120, 68, viz.colors.teal, 11, 'left');
                            } else {
                                // Uniform[-a, a]: phi(t) = sin(at)/(at)
                                var a = sigma;
                                viz.drawFunction(function(t) {
                                    if (Math.abs(t) < 1e-8) return 1;
                                    return Math.sin(a * t) / (a * t);
                                }, tMin, tMax, viz.colors.blue, 2.5);
                                viz.drawFunction(function(t) { return 0; }, tMin, tMax, viz.colors.teal, 1, 200);
                                viz.screenText('Uniform[-' + a.toFixed(1) + ', ' + a.toFixed(1) + ']', 120, 30, viz.colors.blue, 13, 'left');
                                viz.screenText('Re(phi) = sinc(at)', 120, 50, viz.colors.blue, 11, 'left');
                                viz.screenText('Im(phi) = 0 (symmetric)', 120, 68, viz.colors.teal, 11, 'left');
                            }

                            viz.screenText('Re(phi)', viz.width - 60, viz.originY - 80, viz.colors.blue, 11);
                            viz.screenText('Im(phi)', viz.width - 60, viz.originY - 60, viz.colors.teal, 11);
                        }

                        draw();

                        VizEngine.createButton(controls, 'Normal', function() { distChoice = 0; draw(); });
                        VizEngine.createButton(controls, 'Poisson', function() { distChoice = 1; draw(); });
                        VizEngine.createButton(controls, 'Uniform', function() { distChoice = 2; draw(); });
                        VizEngine.createSlider(controls, 'Parameter', 0.2, 4, 1.0, 0.1, function(val) {
                            sigma = val; lam = val; draw();
                        });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch09-ex01',
                    type: 'proof',
                    difficulty: 2,
                    question: 'Compute the characteristic function of the exponential distribution with rate parameter lambda > 0, i.e., X ~ Exp(lambda) with density f(x) = lambda * exp(-lambda * x) for x >= 0. Show that phi_X(t) = lambda / (lambda - it).',
                    hint: 'Compute the integral directly using the fact that for Re(z) > 0, the integral of exp(-zx) from 0 to infinity equals 1/z.',
                    answer: 'We have phi_X(t) = integral from 0 to infinity of exp(itx) * lambda * exp(-lambda x) dx = lambda * integral from 0 to infinity of exp(-(lambda - it)x) dx. Since Re(lambda - it) = lambda > 0, this converges to lambda / (lambda - it).'
                },
                {
                    id: 'ch09-ex02',
                    type: 'multiple-choice',
                    difficulty: 1,
                    question: 'Which of the following is always true about the characteristic function \\(\\varphi_X(t)\\) of any random variable \\(X\\)?',
                    options: [
                        '\\(\\varphi_X(t) \\geq 0\\) for all \\(t\\)',
                        '\\(|\\varphi_X(t)| \\leq 1\\) for all \\(t\\)',
                        '\\(\\varphi_X(t)\\) is always real-valued',
                        '\\(\\varphi_X(t)\\) is always differentiable'
                    ],
                    correct: 1,
                    explanation: 'By the triangle inequality, |phi_X(t)| = |E[exp(itX)]| <= E[|exp(itX)|] = E[1] = 1. The CF can be complex-valued (when the distribution is not symmetric) and need not be differentiable (e.g., the Cauchy distribution). It can also be negative (consider the uniform distribution).'
                },
                {
                    id: 'ch09-ex03',
                    type: 'proof',
                    difficulty: 2,
                    question: 'Let X have a distribution symmetric about 0. Prove that its characteristic function is real-valued and even.',
                    hint: 'Use the fact that -X has the same distribution as X, so phi_X(t) = phi_{-X}(t) = E[exp(-itX)] = overline{phi_X(t)}.',
                    answer: 'Since X and -X have the same distribution, phi_X(t) = E[exp(itX)] = E[exp(it(-X))] = E[exp(-itX)] = overline{phi_X(t)}. A complex number equal to its conjugate must be real. Also phi_X(-t) = E[exp(-itX)] = E[exp(it(-X))] = phi_{-X}(t) = phi_X(t), so it is even.'
                },
                {
                    id: 'ch09-ex04',
                    type: 'short-answer',
                    difficulty: 1,
                    question: 'The characteristic function of a N(3, 4) random variable at t = 0 equals what value?',
                    answer: '1. For any random variable, phi_X(0) = E[exp(0)] = E[1] = 1.'
                }
            ]
        },
        // ========== SECTION 2: Computing Characteristic Functions ==========
        {
            id: 'ch09-sec02',
            title: 'Computing Characteristic Functions',
            content: `
<h2>9.2 Computing Characteristic Functions</h2>

<p>In this section, we develop techniques for computing characteristic functions, study the crucial property that the CF of a sum of independent random variables is the product of their CFs, and show how moments can be extracted from the CF.</p>

<h3>Affine Transformations</h3>

<div class="env-block theorem">
<strong>Theorem 9.2.1 (CF under Affine Transformation).</strong> If \\(Y = aX + b\\) where \\(a, b \\in \\mathbb{R}\\), then
\\[
\\varphi_Y(t) = e^{ibt}\\, \\varphi_X(at).
\\]
</div>

<div class="env-block proof">
<strong>Proof.</strong> \\(\\varphi_Y(t) = \\mathbb{E}[e^{it(aX+b)}] = e^{ibt}\\, \\mathbb{E}[e^{i(at)X}] = e^{ibt}\\, \\varphi_X(at)\\). \\(\\square\\)
</div>

<div class="env-block remark">
<strong>Remark.</strong> This explains why the CF of \\(N(\\mu, \\sigma^2)\\) is \\(e^{i\\mu t - \\sigma^2 t^2/2}\\): write \\(X = \\sigma Z + \\mu\\) where \\(Z \\sim N(0,1)\\), and apply the theorem with \\(\\varphi_Z(t) = e^{-t^2/2}\\).
</div>

<h3>CFs of Sums of Independent Random Variables</h3>

<div class="env-block theorem">
<strong>Theorem 9.2.2 (Product Formula).</strong> If \\(X_1, X_2, \\ldots, X_n\\) are independent random variables, then
\\[
\\varphi_{X_1 + X_2 + \\cdots + X_n}(t) = \\prod_{k=1}^{n} \\varphi_{X_k}(t).
\\]
</div>

<div class="env-block proof">
<strong>Proof.</strong> By independence,
\\[
\\varphi_{X_1 + \\cdots + X_n}(t) = \\mathbb{E}\\bigl[e^{it(X_1 + \\cdots + X_n)}\\bigr] = \\mathbb{E}\\bigl[\\prod_{k=1}^n e^{itX_k}\\bigr] = \\prod_{k=1}^n \\mathbb{E}[e^{itX_k}] = \\prod_{k=1}^n \\varphi_{X_k}(t). \\quad \\square
\\]
</div>

<div class="env-block example">
<strong>Example 9.2.3.</strong> Let \\(X_1, \\ldots, X_n\\) be i.i.d. \\(N(\\mu, \\sigma^2)\\). Then
\\[
\\varphi_{S_n}(t) = \\bigl(e^{i\\mu t - \\sigma^2 t^2/2}\\bigr)^n = e^{in\\mu t - n\\sigma^2 t^2/2},
\\]
which is the CF of \\(N(n\\mu, n\\sigma^2)\\). This confirms that the sum of independent normals is normal.
</div>

<div class="viz-placeholder" data-viz="viz-product-cfs"></div>

<h3>Moments from Characteristic Functions</h3>

<div class="env-block theorem">
<strong>Theorem 9.2.4 (Moments from CF).</strong> If \\(\\mathbb{E}[|X|^n] < \\infty\\), then \\(\\varphi_X\\) is \\(n\\)-times differentiable and
\\[
\\varphi_X^{(k)}(0) = i^k \\, \\mathbb{E}[X^k] \\quad \\text{for } k = 1, 2, \\ldots, n.
\\]
Equivalently, \\(\\mathbb{E}[X^k] = \\frac{\\varphi_X^{(k)}(0)}{i^k}\\).
</div>

<div class="env-block proof">
<strong>Proof (sketch).</strong> When \\(\\mathbb{E}[|X|^n] < \\infty\\), we can differentiate under the expectation:
\\[
\\varphi_X^{(k)}(t) = \\mathbb{E}\\bigl[(iX)^k e^{itX}\\bigr].
\\]
Setting \\(t = 0\\) gives \\(\\varphi_X^{(k)}(0) = i^k \\mathbb{E}[X^k]\\). The differentiation under the integral is justified by the dominated convergence theorem, since \\(|(iX)^k e^{itX}| = |X|^k\\) and \\(\\mathbb{E}[|X|^k] \\leq \\mathbb{E}[|X|^n] < \\infty\\) for \\(k \\leq n\\). \\(\\square\\)
</div>

<div class="env-block example">
<strong>Example 9.2.5.</strong> For \\(X \\sim N(0,1)\\), \\(\\varphi_X(t) = e^{-t^2/2}\\). Then:
\\[
\\varphi_X'(t) = -t\\, e^{-t^2/2}, \\quad \\varphi_X'(0) = 0 = i\\,\\mathbb{E}[X], \\quad \\Rightarrow \\mathbb{E}[X] = 0.
\\]
\\[
\\varphi_X''(t) = (t^2 - 1) e^{-t^2/2}, \\quad \\varphi_X''(0) = -1 = i^2 \\mathbb{E}[X^2], \\quad \\Rightarrow \\mathbb{E}[X^2] = 1.
\\]
</div>

<div class="env-block corollary">
<strong>Corollary 9.2.6.</strong> When the first two moments exist, the CF has the Taylor expansion
\\[
\\varphi_X(t) = 1 + i\\mu t - \\frac{\\mathbb{E}[X^2]}{2} t^2 + o(t^2)
\\]
where \\(\\mu = \\mathbb{E}[X]\\). This expansion is the starting point for proving the Central Limit Theorem.
</div>

<div class="viz-placeholder" data-viz="viz-cf-moments"></div>
`,
            visualizations: [
                {
                    id: 'viz-product-cfs',
                    title: 'Sum of Independent RVs: Product of CFs',
                    description: 'See how the CF of a sum of independent RVs equals the product of individual CFs. Add more terms to watch the product evolve.',
                    setup(container, controls) {
                        var viz = new VizEngine(container, { width: 700, height: 400, scale: 40, originX: 350, originY: 200 });

                        var n = 1;

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var tMin = -viz.originX / viz.scale;
                            var tMax = (viz.width - viz.originX) / viz.scale;

                            // Individual CF: Uniform[-1,1], phi(t) = sin(t)/t
                            var singleCF = function(t) {
                                if (Math.abs(t) < 1e-10) return 1;
                                return Math.sin(t) / t;
                            };

                            // Product of n copies: phi_{S_n}(t) = (sin(t)/t)^n
                            var productCF = function(t) {
                                var v = singleCF(t);
                                return Math.pow(v, n);
                            };

                            // Draw individual CF
                            viz.drawFunction(singleCF, tMin, tMax, viz.colors.blue + '66', 1.5);

                            // Draw product CF
                            viz.drawFunction(productCF, tMin, tMax, viz.colors.orange, 2.5);

                            // Draw Gaussian approximation for comparison: CF of N(0, n/3) = exp(-nt^2/6)
                            if (n > 1) {
                                viz.drawFunction(function(t) { return Math.exp(-n * t * t / 6); }, tMin, tMax, viz.colors.teal, 1.5, 300);
                                viz.screenText('N(0, n/3) approx', 100, 86, viz.colors.teal, 11, 'left');
                            }

                            viz.screenText('Single: Uniform[-1,1]', 100, 30, viz.colors.blue, 11, 'left');
                            viz.screenText('Product of ' + n + ' CFs', 100, 50, viz.colors.orange, 12, 'left');
                            viz.screenText('Re(phi_{S_n}(t)) = (sin t / t)^' + n, 100, 68, viz.colors.orange, 11, 'left');
                        }

                        draw();
                        VizEngine.createSlider(controls, 'n (# summands)', 1, 12, 1, 1, function(val) { n = Math.round(val); draw(); });
                        return viz;
                    }
                },
                {
                    id: 'viz-cf-moments',
                    title: 'CF Determines Moments: Derivatives at the Origin',
                    description: 'The k-th derivative of the CF at t=0 gives the k-th moment (up to a factor of i^k). Compare the CF with its Taylor approximation.',
                    setup(container, controls) {
                        var viz = new VizEngine(container, { width: 700, height: 400, scale: 40, originX: 350, originY: 200 });

                        var order = 2;
                        var sigma = 1.0;

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var tMin = -viz.originX / viz.scale;
                            var tMax = (viz.width - viz.originX) / viz.scale;

                            // Normal(0, sigma^2): phi(t) = exp(-sigma^2 t^2 / 2)
                            var cfNorm = function(t) { return Math.exp(-sigma * sigma * t * t / 2); };

                            // Taylor approximation up to order 'order'
                            // phi(t) = sum_{k=0}^{order} phi^{(k)}(0)/k! * t^k
                            // For N(0,sigma^2): E[X^k] for k even = sigma^k * (k-1)!!
                            // phi^{(k)}(0) = i^k E[X^k]
                            var taylorCF = function(t) {
                                var sum = 0;
                                for (var k = 0; k <= order; k++) {
                                    // Compute E[X^k] for N(0, sigma^2)
                                    var mk = 0;
                                    if (k % 2 === 0) {
                                        // E[X^{2m}] = sigma^{2m} (2m-1)!!
                                        var m = k / 2;
                                        mk = Math.pow(sigma, k);
                                        var df = 1;
                                        for (var j = 1; j <= 2 * m - 1; j += 2) df *= j;
                                        mk *= df;
                                    }
                                    // phi^{(k)}(0) = i^k E[X^k]
                                    // i^k: k%4=0 -> 1, k%4=1 -> i, k%4=2 -> -1, k%4=3 -> -i
                                    // Since phi is real for symmetric, only even k contribute real part
                                    var ik_re = 0;
                                    if (k % 4 === 0) ik_re = 1;
                                    else if (k % 4 === 2) ik_re = -1;
                                    var coeff = ik_re * mk;
                                    // k! factorial
                                    var fac = 1;
                                    for (var j = 2; j <= k; j++) fac *= j;
                                    sum += coeff / fac * Math.pow(t, k);
                                }
                                return sum;
                            };

                            viz.drawFunction(cfNorm, tMin, tMax, viz.colors.blue, 2.5);
                            viz.drawFunction(taylorCF, tMin, tMax, viz.colors.orange, 2, 300);

                            viz.drawPoint(0, 1, viz.colors.green, null, 5);

                            viz.screenText('Exact CF: exp(-s^2 t^2/2)', 100, 30, viz.colors.blue, 11, 'left');
                            viz.screenText('Taylor order ' + order, 100, 50, viz.colors.orange, 12, 'left');
                            viz.screenText('sigma = ' + sigma.toFixed(1), 100, 70, viz.colors.white, 11, 'left');
                        }

                        draw();
                        VizEngine.createSlider(controls, 'Taylor order', 0, 10, 2, 2, function(val) { order = Math.round(val); draw(); });
                        VizEngine.createSlider(controls, 'sigma', 0.3, 3.0, 1.0, 0.1, function(val) { sigma = val; draw(); });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch09-ex05',
                    type: 'proof',
                    difficulty: 2,
                    question: 'Let X_1 ~ Poisson(lambda_1) and X_2 ~ Poisson(lambda_2) be independent. Use characteristic functions to prove that X_1 + X_2 ~ Poisson(lambda_1 + lambda_2).',
                    hint: 'Multiply the CFs and recognize the result as the CF of a Poisson distribution.',
                    answer: 'phi_{X_1+X_2}(t) = phi_{X_1}(t) * phi_{X_2}(t) = exp(lambda_1(e^{it}-1)) * exp(lambda_2(e^{it}-1)) = exp((lambda_1+lambda_2)(e^{it}-1)), which is the CF of Poisson(lambda_1 + lambda_2). By the uniqueness theorem, X_1 + X_2 ~ Poisson(lambda_1 + lambda_2).'
                },
                {
                    id: 'ch09-ex06',
                    type: 'proof',
                    difficulty: 2,
                    question: 'Let X have characteristic function phi_X. Compute the characteristic function of Y = -X in terms of phi_X. Then compute the CF of the Cauchy distribution with density f(x) = 1/(pi(1+x^2)).',
                    hint: 'For the Cauchy CF, use the known result that the Fourier transform of 1/(pi(1+x^2)) is exp(-|t|), or compute using contour integration.',
                    answer: 'phi_Y(t) = E[exp(it(-X))] = E[exp(-itX)] = overline{phi_X(t)} = phi_X(-t). For the Cauchy distribution, direct computation via contour integration gives phi_X(t) = exp(-|t|). This is real and even, confirming the symmetry of the Cauchy distribution.'
                },
                {
                    id: 'ch09-ex07',
                    type: 'short-answer',
                    difficulty: 2,
                    question: 'If X has characteristic function phi_X(t) = (1 + t^2)^{-1}, what is E[X] and Var(X)?',
                    answer: 'This is the CF of the Cauchy distribution (phi(t) = exp(-|t|) is the standard Cauchy, but (1+t^2)^{-1} is not a valid CF). Actually, the CF exp(-|t|) is the Cauchy CF, and it is not differentiable at 0. The function (1+t^2)^{-1} corresponds to the double exponential (Laplace) distribution with density f(x) = (1/2)exp(-|x|). Then phi\'(t) = -2t/(1+t^2)^2, giving phi\'(0) = 0 so E[X] = 0. phi\'\'(t) has phi\'\'(0) = -2, so E[X^2] = -phi\'\'(0)/i^2 = -(-2)/(-1) = 2 (correction: i^2 = -1, so E[X^2] = phi\'\'(0)/i^2 = -2/(-1) = 2). Hence Var(X) = 2.'
                },
                {
                    id: 'ch09-ex08',
                    type: 'proof',
                    difficulty: 3,
                    question: 'Prove that the characteristic function of any random variable is uniformly continuous on the real line.',
                    hint: 'Show |phi(t+h) - phi(t)| <= E[|exp(ihX) - 1|], which does not depend on t. Then use the dominated convergence theorem.',
                    answer: '|phi(t+h) - phi(t)| = |E[exp(itX)(exp(ihX) - 1)]| <= E[|exp(ihX) - 1|]. The right side does not depend on t. As h -> 0, |exp(ihX) - 1| -> 0 pointwise, and |exp(ihX) - 1| <= 2, which is integrable (the probability measure is finite). By DCT, E[|exp(ihX) - 1|] -> 0. Since the bound is independent of t, the convergence is uniform.'
                }
            ]
        },
        // ========== SECTION 3: The Inversion Formula ==========
        {
            id: 'ch09-sec03',
            title: 'The Inversion Formula',
            content: `
<h2>9.3 The Inversion Formula</h2>

<div class="env-block intuition">
<strong>Key Idea.</strong> The characteristic function encodes a distribution completely. But how do we recover the distribution from the CF? The inversion formula gives the answer: it is the inverse Fourier transform. This is analogous to how the Fourier transform can be inverted in analysis, but the probabilistic setting introduces some subtleties at points of discontinuity of the distribution function.
</div>

<div class="env-block theorem">
<strong>Theorem 9.3.1 (Levy Inversion Formula).</strong> Let \\(X\\) be a random variable with characteristic function \\(\\varphi\\) and distribution function \\(F\\). If \\(a < b\\) are continuity points of \\(F\\), then
\\[
F(b) - F(a) = \\lim_{T \\to \\infty} \\frac{1}{2\\pi} \\int_{-T}^{T} \\frac{e^{-ita} - e^{-itb}}{it} \\, \\varphi(t)\\, dt.
\\]
</div>

<div class="env-block proof">
<strong>Proof (outline).</strong> The idea is to express the indicator \\(\\mathbf{1}_{(a,b]}(x)\\) as a Fourier integral. We use the identity
\\[
\\frac{1}{2\\pi} \\int_{-T}^{T} \\frac{e^{-ita} - e^{-itb}}{it}\\, e^{itx}\\, dt \\to \\mathbf{1}_{(a,b)}(x) + \\frac{1}{2}\\mathbf{1}_{\\{a,b\\}}(x)
\\]
as \\(T \\to \\infty\\) (this is related to the Dirichlet integral). Substituting \\(\\varphi(t) = \\int e^{itx} dF(x)\\) and exchanging the order of integration (justified by Fubini's theorem) gives the result. At continuity points \\(a, b\\), the boundary contributions vanish. \\(\\square\\)
</div>

<div class="env-block remark">
<strong>Remark.</strong> The requirement that \\(a\\) and \\(b\\) be continuity points of \\(F\\) is essential. If \\(F\\) has a jump at \\(b\\), then the inversion formula recovers \\(F(b^-) - F(a)\\) plus half the jump at \\(b\\).
</div>

<div class="env-block corollary">
<strong>Corollary 9.3.2 (Density Recovery).</strong> If \\(\\varphi \\in L^1(\\mathbb{R})\\) (i.e., \\(\\int_{-\\infty}^{\\infty} |\\varphi(t)|\\, dt < \\infty\\)), then \\(X\\) has a continuous density given by
\\[
f(x) = \\frac{1}{2\\pi} \\int_{-\\infty}^{\\infty} e^{-itx}\\, \\varphi(t)\\, dt.
\\]
</div>

<div class="env-block example">
<strong>Example 9.3.3 (Recovering the Normal Density).</strong> For \\(X \\sim N(0,1)\\), \\(\\varphi(t) = e^{-t^2/2}\\), which is integrable. The inversion formula gives
\\[
f(x) = \\frac{1}{2\\pi} \\int_{-\\infty}^{\\infty} e^{-itx} e^{-t^2/2}\\, dt = \\frac{1}{\\sqrt{2\\pi}} e^{-x^2/2},
\\]
recovering the standard normal density (by completing the square in the exponent).
</div>

<div class="env-block example">
<strong>Example 9.3.4 (Cauchy Distribution).</strong> For the standard Cauchy distribution, \\(\\varphi(t) = e^{-|t|}\\), which is integrable. The inversion formula gives
\\[
f(x) = \\frac{1}{2\\pi} \\int_{-\\infty}^{\\infty} e^{-itx} e^{-|t|}\\, dt = \\frac{1}{\\pi(1 + x^2)},
\\]
recovering the Cauchy density.
</div>

<div class="viz-placeholder" data-viz="viz-inversion-formula"></div>

<div class="env-block warning">
<strong>Warning.</strong> Not every CF is integrable. For example, the CF of a discrete distribution (like the Bernoulli) is \\(\\varphi(t) = pe^{it} + (1-p)\\), which has \\(|\\varphi(t)| = |pe^{it} + q|\\) bounded away from 0 periodically. In such cases, we cannot directly apply Corollary 9.3.2, but the Levy inversion formula (Theorem 9.3.1) still works.
</div>
`,
            visualizations: [
                {
                    id: 'viz-inversion-formula',
                    title: 'Levy Inversion: Recovering the Distribution from the CF',
                    description: 'Watch how the inversion integral converges as the truncation T increases. The partial integral oscillates but converges to the true probability F(b) - F(a).',
                    setup(container, controls) {
                        var viz = new VizEngine(container, { width: 700, height: 400, scale: 50, originX: 350, originY: 300 });

                        var T = 5;
                        var a = -1, b = 1;

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var xMin = -viz.originX / viz.scale;
                            var xMax = (viz.width - viz.originX) / viz.scale;

                            // Normal(0,1) density
                            viz.drawFunction(function(x) {
                                return Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI);
                            }, xMin, xMax, viz.colors.blue, 2);

                            // Shade area between a and b
                            viz.shadeBetween(
                                function(x) { return Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI); },
                                function(x) { return 0; },
                                a, b, viz.colors.blue + '33', 100
                            );

                            // Compute the inversion integral numerically for display
                            // F(b) - F(a) via CF inversion
                            var nSteps = 500;
                            var dt = 2 * T / nSteps;
                            var integral = 0;
                            for (var i = 0; i <= nSteps; i++) {
                                var t = -T + i * dt;
                                if (Math.abs(t) < 1e-10) {
                                    // Limit of (e^{-ita} - e^{-itb})/(it) * phi(t) as t->0 is (b-a)*1
                                    integral += (b - a) * dt;
                                    continue;
                                }
                                var phiRe = Math.exp(-t * t / 2);
                                // (e^{-ita} - e^{-itb})/(it) = numerator
                                var numRe = Math.cos(-t * a) - Math.cos(-t * b);
                                var numIm = Math.sin(-t * a) - Math.sin(-t * b);
                                // divide by it: (numRe + i*numIm) / (it) = (numRe + i*numIm) * (-i/t)
                                // = (-i*numRe + numIm) / t = numIm/t + i*(-numRe/t)
                                var quotRe = numIm / t;
                                // multiply by phiRe (phi is real for N(0,1))
                                integral += quotRe * phiRe * dt;
                            }
                            integral /= (2 * Math.PI);

                            // True value
                            function erf(x) {
                                var sign = x >= 0 ? 1 : -1;
                                x = Math.abs(x);
                                var t2 = 1.0 / (1.0 + 0.3275911 * x);
                                var y = 1 - (((((1.061405429 * t2 - 1.453152027) * t2) + 1.421413741) * t2 - 0.284496736) * t2 + 0.254829592) * t2 * Math.exp(-x * x);
                                return sign * y;
                            }
                            function normCDF(x) { return 0.5 * (1 + erf(x / Math.sqrt(2))); }
                            var trueVal = normCDF(b) - normCDF(a);

                            // Draw vertical lines at a and b
                            viz.drawSegment(a, 0, a, 0.5, viz.colors.orange, 1.5, true);
                            viz.drawSegment(b, 0, b, 0.5, viz.colors.orange, 1.5, true);
                            viz.drawText('a=' + a.toFixed(1), a, -0.12, viz.colors.orange, 11);
                            viz.drawText('b=' + b.toFixed(1), b, -0.12, viz.colors.orange, 11);

                            viz.screenText('T = ' + T.toFixed(0), viz.width - 130, 30, viz.colors.white, 13, 'left');
                            viz.screenText('Inversion: ' + integral.toFixed(5), viz.width - 200, 55, viz.colors.teal, 12, 'left');
                            viz.screenText('True P(a<X<b): ' + trueVal.toFixed(5), viz.width - 200, 75, viz.colors.blue, 12, 'left');
                            viz.screenText('Error: ' + Math.abs(integral - trueVal).toFixed(6), viz.width - 200, 95, viz.colors.orange, 11, 'left');
                            viz.screenText('N(0,1) density', 30, 30, viz.colors.blue, 12, 'left');
                        }

                        draw();
                        VizEngine.createSlider(controls, 'T (truncation)', 1, 50, 5, 1, function(val) { T = val; draw(); });
                        VizEngine.createSlider(controls, 'a', -3, 0, -1, 0.1, function(val) { a = val; draw(); });
                        VizEngine.createSlider(controls, 'b', 0, 3, 1, 0.1, function(val) { b = val; draw(); });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch09-ex09',
                    type: 'proof',
                    difficulty: 3,
                    question: 'Use the Levy inversion formula to show that if phi is the CF of a distribution with density f, and phi is integrable (phi in L^1), then f(x) = (1/(2*pi)) * integral of exp(-itx) * phi(t) dt.',
                    hint: 'Start from the Levy formula for F(b) - F(a), divide by b - a, and let b -> a. Use the fundamental theorem of calculus.',
                    answer: 'From the Levy formula, F(b) - F(a) = (1/(2*pi)) integral_{-infty}^{infty} (e^{-ita} - e^{-itb})/(it) * phi(t) dt (the limit T -> infty exists when phi in L^1 by DCT). When F has density f, (F(b) - F(a))/(b-a) -> f(a) as b -> a. Meanwhile, (e^{-ita} - e^{-itb})/((b-a)*it) -> e^{-ita} as b -> a. By DCT (using |phi| as dominating function), the integral converges to (1/(2*pi)) integral exp(-ita) phi(t) dt. Hence f(a) = (1/(2*pi)) integral exp(-ita) phi(t) dt.'
                },
                {
                    id: 'ch09-ex10',
                    type: 'multiple-choice',
                    difficulty: 2,
                    question: 'Which of the following characteristic functions corresponds to a distribution that has a continuous density?',
                    options: [
                        '\\(\\varphi(t) = \\frac{1}{2}(e^{it} + e^{-it}) = \\cos(t)\\)',
                        '\\(\\varphi(t) = e^{-t^2/2}\\)',
                        '\\(\\varphi(t) = e^{it}\\)',
                        '\\(\\varphi(t) = \\frac{1}{3}(1 + e^{it} + e^{2it})\\)'
                    ],
                    correct: 1,
                    explanation: 'phi(t) = exp(-t^2/2) is the CF of N(0,1), which is integrable, so by the inversion formula the distribution has a continuous density. The other options are CFs of discrete distributions: cos(t) is the CF of a symmetric Rademacher variable, exp(it) is the CF of a point mass at 1, and the last is the CF of a uniform distribution on {0,1,2}. None of these discrete CFs are integrable.'
                },
                {
                    id: 'ch09-ex11',
                    type: 'proof',
                    difficulty: 2,
                    question: 'Use the density inversion formula to verify that if phi(t) = exp(-|t|), then the corresponding density is f(x) = 1/(pi(1+x^2)) (the standard Cauchy density).',
                    hint: 'Split the integral at t = 0 and compute each piece using the formula for the integral of exp(at) for complex a with Re(a) < 0.',
                    answer: 'f(x) = (1/(2*pi)) integral_{-infty}^{infty} exp(-itx) exp(-|t|) dt = (1/(2*pi)) [integral_0^{infty} exp(-(1+ix)t) dt + integral_0^{infty} exp(-(1-ix)t) dt] = (1/(2*pi)) [1/(1+ix) + 1/(1-ix)] = (1/(2*pi)) * 2/(1+x^2) = 1/(pi(1+x^2)).'
                }
            ]
        },
        // ========== SECTION 4: Uniqueness and Continuity ==========
        {
            id: 'ch09-sec04',
            title: 'Uniqueness and Continuity',
            content: `
<h2>9.4 Uniqueness and Continuity</h2>

<div class="env-block intuition">
<strong>Why This Matters.</strong> The inversion formula immediately implies that the characteristic function uniquely determines the distribution. But the deeper result is the Levy continuity theorem: convergence of CFs is equivalent to convergence in distribution. This provides the most powerful technique for proving distributional limit theorems, including the Central Limit Theorem.
</div>

<h3>The Uniqueness Theorem</h3>

<div class="env-block theorem">
<strong>Theorem 9.4.1 (Uniqueness).</strong> If two random variables \\(X\\) and \\(Y\\) have the same characteristic function, \\(\\varphi_X(t) = \\varphi_Y(t)\\) for all \\(t \\in \\mathbb{R}\\), then \\(X\\) and \\(Y\\) have the same distribution.
</div>

<div class="env-block proof">
<strong>Proof.</strong> By the Levy inversion formula, for any continuity points \\(a < b\\) of \\(F_X\\) and \\(F_Y\\),
\\[
F_X(b) - F_X(a) = \\lim_{T \\to \\infty} \\frac{1}{2\\pi} \\int_{-T}^{T} \\frac{e^{-ita} - e^{-itb}}{it} \\varphi_X(t)\\, dt = \\lim_{T \\to \\infty} \\frac{1}{2\\pi} \\int_{-T}^{T} \\frac{e^{-ita} - e^{-itb}}{it} \\varphi_Y(t)\\, dt = F_Y(b) - F_Y(a).
\\]
Since continuity points of a distribution function are dense in \\(\\mathbb{R}\\), and both \\(F_X\\) and \\(F_Y\\) are right-continuous with \\(\\lim_{x \\to -\\infty} F(x) = 0\\), we conclude \\(F_X = F_Y\\). \\(\\square\\)
</div>

<div class="env-block remark">
<strong>Remark.</strong> Uniqueness is what makes CFs useful as a proof tool. If we can show that the CFs of a sequence of random variables converge to the CF of some known distribution, then we have proved convergence in distribution. This is exactly the strategy used to prove the CLT.
</div>

<h3>The Levy Continuity Theorem</h3>

<div class="env-block theorem">
<strong>Theorem 9.4.2 (Levy Continuity Theorem).</strong> Let \\(X_1, X_2, \\ldots\\) be random variables with characteristic functions \\(\\varphi_n\\). Then:
<ol>
<li>If \\(X_n \\xrightarrow{d} X\\), then \\(\\varphi_n(t) \\to \\varphi_X(t)\\) for every \\(t \\in \\mathbb{R}\\).</li>
<li>Conversely, if \\(\\varphi_n(t) \\to \\varphi(t)\\) for every \\(t\\), and \\(\\varphi\\) is continuous at \\(t = 0\\), then \\(\\varphi\\) is the characteristic function of some random variable \\(X\\), and \\(X_n \\xrightarrow{d} X\\).</li>
</ol>
</div>

<div class="env-block remark">
<strong>Remark on the Continuity Condition.</strong> The continuity of the limit \\(\\varphi\\) at \\(t = 0\\) is essential. Without it, the limit function need not be a CF. For example, let \\(X_n \\sim N(0, n)\\). Then \\(\\varphi_n(t) = e^{-nt^2/2} \\to \\begin{cases} 1 & t = 0 \\\\ 0 & t \\neq 0 \\end{cases}\\), which is not continuous at 0. Indeed, \\(X_n\\) does not converge in distribution (the mass "escapes to infinity").
</div>

<div class="env-block proof">
<strong>Proof of Part (1) (sketch).</strong> If \\(X_n \\xrightarrow{d} X\\), then for any bounded continuous function \\(g\\), \\(\\mathbb{E}[g(X_n)] \\to \\mathbb{E}[g(X)]\\) (Portmanteau lemma). For fixed \\(t\\), the function \\(x \\mapsto e^{itx}\\) is bounded and continuous, so \\(\\varphi_n(t) = \\mathbb{E}[e^{itX_n}] \\to \\mathbb{E}[e^{itX}] = \\varphi_X(t)\\).
</div>

<div class="env-block proof">
<strong>Proof of Part (2) (sketch).</strong> The key step is to show that the sequence \\(\\{X_n\\}\\) is tight: for every \\(\\varepsilon > 0\\), there exists \\(M\\) such that \\(\\sup_n P(|X_n| > M) < \\varepsilon\\). One uses the identity
\\[
P(|X| > 2/\\delta) \\leq \\frac{1}{\\delta} \\int_0^{\\delta} (1 - \\text{Re}\\, \\varphi_X(t))\\, dt,
\\]
together with the pointwise convergence of \\(\\varphi_n\\) and the continuity of \\(\\varphi\\) at 0 (which ensures \\(\\varphi(0) = 1\\)). Tightness gives subsequential convergence in distribution (Prokhorov's theorem), and the uniqueness theorem ensures the full sequence converges. \\(\\square\\)
</div>

<div class="viz-placeholder" data-viz="viz-cf-convergence"></div>

<div class="viz-placeholder" data-viz="viz-tightness-escape"></div>
`,
            visualizations: [
                {
                    id: 'viz-cf-convergence',
                    title: 'Levy Continuity Theorem: CF Convergence Implies Convergence in Distribution',
                    description: 'Watch the CFs of scaled Poisson variables converge to the normal CF, illustrating the CLT via characteristic functions.',
                    setup(container, controls) {
                        var viz = new VizEngine(container, { width: 700, height: 400, scale: 40, originX: 350, originY: 200 });

                        var n = 1;

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var tMin = -viz.originX / viz.scale;
                            var tMax = (viz.width - viz.originX) / viz.scale;

                            // Standardized Poisson(n): (X - n)/sqrt(n)
                            // CF: exp(-it*sqrt(n)) * exp(n(exp(it/sqrt(n)) - 1))
                            var poissonCF_re = function(t) {
                                var sn = Math.sqrt(n);
                                var u = t / sn;
                                var logRe = n * (Math.cos(u) - 1);
                                var logIm = n * Math.sin(u) - t * sn;
                                // phi_n(t) = exp(logRe) * [cos(logIm) + i*sin(logIm)]
                                // Actually, CF of (S_n - n)/sqrt(n) where S_n ~ Poisson(n):
                                // phi(t) = exp(-it*n/sqrt(n)) * exp(n(exp(it/sqrt(n)) - 1))
                                // = exp(n(exp(it/sqrt(n)) - 1) - it*sqrt(n))
                                var modLogRe = n * (Math.cos(t / sn) - 1);
                                var modLogIm = n * Math.sin(t / sn) - t * sn;
                                return Math.exp(modLogRe) * Math.cos(modLogIm);
                            };
                            var poissonCF_im = function(t) {
                                var sn = Math.sqrt(n);
                                var modLogRe = n * (Math.cos(t / sn) - 1);
                                var modLogIm = n * Math.sin(t / sn) - t * sn;
                                return Math.exp(modLogRe) * Math.sin(modLogIm);
                            };

                            // Normal CF: exp(-t^2/2)
                            viz.drawFunction(function(t) { return Math.exp(-t * t / 2); }, tMin, tMax, viz.colors.teal, 2, 300);

                            // Poisson CF (real part)
                            viz.drawFunction(poissonCF_re, tMin, tMax, viz.colors.orange, 2.5, 500);

                            // Poisson CF (imaginary part)
                            viz.drawFunction(poissonCF_im, tMin, tMax, viz.colors.purple, 1.5, 500);

                            viz.screenText('Standardized Poisson(' + n + ') CF', 80, 30, viz.colors.orange, 12, 'left');
                            viz.screenText('Re(phi_n)', 80, 50, viz.colors.orange, 11, 'left');
                            viz.screenText('Im(phi_n)', 80, 68, viz.colors.purple, 11, 'left');
                            viz.screenText('N(0,1) CF: exp(-t^2/2)', 80, 90, viz.colors.teal, 11, 'left');
                            viz.screenText('n = ' + n, viz.width - 80, 30, viz.colors.white, 14);
                        }

                        draw();
                        VizEngine.createSlider(controls, 'n', 1, 100, 1, 1, function(val) { n = Math.round(val); draw(); });
                        return viz;
                    }
                },
                {
                    id: 'viz-tightness-escape',
                    title: 'When Continuity Fails: Mass Escaping to Infinity',
                    description: 'If X_n ~ N(0, n), the CFs converge pointwise but the limit is discontinuous at 0. The mass spreads out and no limiting distribution exists.',
                    setup(container, controls) {
                        var viz = new VizEngine(container, { width: 700, height: 400, scale: 40, originX: 350, originY: 200 });

                        var n = 1;

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var tMin = -viz.originX / viz.scale;
                            var tMax = (viz.width - viz.originX) / viz.scale;

                            // CF of N(0, n): exp(-n*t^2/2)
                            viz.drawFunction(function(t) {
                                return Math.exp(-n * t * t / 2);
                            }, tMin, tMax, viz.colors.orange, 2.5);

                            // The pointwise limit: indicator at 0
                            viz.drawPoint(0, 1, viz.colors.red, null, 6);
                            viz.drawSegment(-5, 0, -0.05, 0, viz.colors.red, 2);
                            viz.drawSegment(0.05, 0, 5, 0, viz.colors.red, 2);

                            viz.screenText('phi_n(t) = exp(-nt^2/2)', 100, 30, viz.colors.orange, 12, 'left');
                            viz.screenText('n = ' + n, 100, 50, viz.colors.white, 13, 'left');
                            viz.screenText('Pointwise limit (red): discontinuous at 0', 100, 70, viz.colors.red, 11, 'left');
                            viz.screenText('Not a valid CF (tightness fails)', 100, 90, viz.colors.red, 11, 'left');
                        }

                        draw();
                        VizEngine.createSlider(controls, 'n (variance)', 1, 50, 1, 1, function(val) { n = Math.round(val); draw(); });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch09-ex12',
                    type: 'proof',
                    difficulty: 3,
                    question: 'Use the Levy continuity theorem to prove that if X_n ~ Binomial(n, lambda/n) for a fixed lambda > 0, then X_n converges in distribution to a Poisson(lambda) random variable.',
                    hint: 'Compute the CF of Binomial(n, lambda/n), which is (1 - lambda/n + (lambda/n)exp(it))^n. Show this converges to exp(lambda(exp(it) - 1)) as n -> infinity.',
                    answer: 'The CF of Binomial(n, p) is (1 - p + p*exp(it))^n. With p = lambda/n, phi_n(t) = (1 - lambda/n + (lambda/n)*exp(it))^n = (1 + (lambda/n)(exp(it) - 1))^n. As n -> infinity, this converges to exp(lambda(exp(it) - 1)), which is the CF of Poisson(lambda). Since this limit is continuous (everywhere), by the Levy continuity theorem, X_n converges in distribution to Poisson(lambda).'
                },
                {
                    id: 'ch09-ex13',
                    type: 'multiple-choice',
                    difficulty: 2,
                    question: 'Let \\(X_n \\sim N(0, n)\\). The characteristic functions \\(\\varphi_n(t) = e^{-nt^2/2}\\) converge pointwise to a function \\(\\varphi(t)\\). Why does the Levy continuity theorem NOT guarantee convergence in distribution?',
                    options: [
                        'The pointwise limit is not defined for all \\(t\\)',
                        'The pointwise limit is discontinuous at \\(t = 0\\)',
                        'The characteristic functions are not bounded',
                        'The sequence is not independent'
                    ],
                    correct: 1,
                    explanation: 'The pointwise limit is phi(t) = 1 if t=0 and phi(t) = 0 if t != 0. This function is discontinuous at t = 0, which violates the hypothesis of the Levy continuity theorem. The failure of continuity at 0 corresponds to the mass spreading out (tightness fails).'
                },
                {
                    id: 'ch09-ex14',
                    type: 'proof',
                    difficulty: 2,
                    question: 'Prove the uniqueness theorem: if phi_X = phi_Y, then X and Y have the same distribution. You may use the Levy inversion formula.',
                    hint: 'Apply the Levy inversion formula to both X and Y. Argue that F_X(b) - F_X(a) = F_Y(b) - F_Y(a) at continuity points, then use right-continuity.',
                    answer: 'By the Levy inversion formula, for continuity points a < b of F_X and F_Y, F_X(b) - F_X(a) = lim_{T->infty} (1/(2pi)) integral_{-T}^{T} (e^{-ita} - e^{-itb})/(it) phi_X(t) dt = same expression with phi_Y (since phi_X = phi_Y) = F_Y(b) - F_Y(a). Continuity points form a dense set. Sending a -> -infinity (where both CDFs approach 0) gives F_X(b) = F_Y(b) at all continuity points. By right-continuity of CDFs, F_X = F_Y everywhere.'
                }
            ]
        },
        // ========== SECTION 5: Applications ==========
        {
            id: 'ch09-sec05',
            title: 'Applications',
            content: `
<h2>9.5 Applications</h2>

<div class="env-block intuition">
<strong>Overview.</strong> Characteristic functions are not merely an abstract tool; they are the engine behind many of the most important results in probability. In this section, we use CFs to give a clean proof of the Central Limit Theorem, introduce the Cramer-Wold device for multivariate convergence, and briefly discuss multivariate characteristic functions.
</div>

<h3>Proof of the Central Limit Theorem via CFs</h3>

<div class="env-block theorem">
<strong>Theorem 9.5.1 (Central Limit Theorem).</strong> Let \\(X_1, X_2, \\ldots\\) be i.i.d. random variables with \\(\\mathbb{E}[X_1] = \\mu\\) and \\(\\operatorname{Var}(X_1) = \\sigma^2 \\in (0, \\infty)\\). Let \\(S_n = X_1 + \\cdots + X_n\\). Then
\\[
\\frac{S_n - n\\mu}{\\sigma\\sqrt{n}} \\xrightarrow{d} N(0,1).
\\]
</div>

<div class="env-block proof">
<strong>Proof via Characteristic Functions.</strong> Without loss of generality, assume \\(\\mu = 0\\) and \\(\\sigma = 1\\) (otherwise standardize). Let \\(\\varphi = \\varphi_{X_1}\\). By Corollary 9.2.6,
\\[
\\varphi(t) = 1 - \\frac{t^2}{2} + o(t^2) \\quad \\text{as } t \\to 0.
\\]
The CF of \\(S_n / \\sqrt{n}\\) is
\\[
\\varphi_{S_n/\\sqrt{n}}(t) = \\bigl[\\varphi(t/\\sqrt{n})\\bigr]^n = \\Bigl[1 - \\frac{t^2}{2n} + o(t^2/n)\\Bigr]^n.
\\]
Taking logarithms,
\\[
n \\log\\Bigl(1 - \\frac{t^2}{2n} + o(1/n)\\Bigr) = n \\Bigl(-\\frac{t^2}{2n} + o(1/n)\\Bigr) \\to -\\frac{t^2}{2}.
\\]
Therefore \\(\\varphi_{S_n/\\sqrt{n}}(t) \\to e^{-t^2/2}\\), which is the CF of \\(N(0,1)\\). Since \\(e^{-t^2/2}\\) is continuous at \\(t = 0\\), the Levy continuity theorem yields \\(S_n/\\sqrt{n} \\xrightarrow{d} N(0,1)\\). \\(\\square\\)
</div>

<div class="env-block remark">
<strong>Remark.</strong> The beauty of this proof is its simplicity. The Taylor expansion of the CF near the origin captures the mean and variance; the product formula converts the sum of independent variables into a power; and the Levy continuity theorem translates pointwise CF convergence into convergence in distribution. All three pillars of the CF theory come together.
</div>

<div class="viz-placeholder" data-viz="viz-clt-cf-proof"></div>

<h3>The Cramer-Wold Device</h3>

<div class="env-block theorem">
<strong>Theorem 9.5.2 (Cramer-Wold Device).</strong> A sequence of random vectors \\(\\mathbf{X}_n \\in \\mathbb{R}^d\\) converges in distribution to \\(\\mathbf{X}\\) if and only if for every \\(\\mathbf{a} \\in \\mathbb{R}^d\\),
\\[
\\mathbf{a}^\\top \\mathbf{X}_n \\xrightarrow{d} \\mathbf{a}^\\top \\mathbf{X}.
\\]
</div>

<div class="env-block proof">
<strong>Proof sketch.</strong> This follows from the fact that \\(\\varphi_{\\mathbf{X}_n}(\\mathbf{t}) = \\mathbb{E}[e^{i\\mathbf{t}^\\top \\mathbf{X}_n}]\\) is the CF of the one-dimensional random variable \\(\\mathbf{t}^\\top \\mathbf{X}_n\\). Pointwise convergence of CFs in all directions \\(\\mathbf{t}\\) characterizes convergence of the joint distribution by the multivariate uniqueness theorem. \\(\\square\\)
</div>

<div class="env-block remark">
<strong>Remark.</strong> The Cramer-Wold device reduces multivariate convergence in distribution to one-dimensional convergence in distribution. This is enormously useful in applications, since one-dimensional limit theorems (like the CLT) are much easier to verify.
</div>

<h3>Multivariate Characteristic Functions</h3>

<div class="env-block definition">
<strong>Definition 9.5.3.</strong> The <em>characteristic function</em> of a random vector \\(\\mathbf{X} = (X_1, \\ldots, X_d)\\) in \\(\\mathbb{R}^d\\) is the function \\(\\varphi_{\\mathbf{X}} : \\mathbb{R}^d \\to \\mathbb{C}\\) defined by
\\[
\\varphi_{\\mathbf{X}}(\\mathbf{t}) = \\mathbb{E}\\bigl[e^{i\\mathbf{t}^\\top \\mathbf{X}}\\bigr] = \\mathbb{E}\\bigl[e^{i(t_1 X_1 + \\cdots + t_d X_d)}\\bigr].
\\]
</div>

<div class="env-block theorem">
<strong>Theorem 9.5.4 (Independence Characterization).</strong> Random variables \\(X_1, \\ldots, X_d\\) are independent if and only if
\\[
\\varphi_{(X_1, \\ldots, X_d)}(t_1, \\ldots, t_d) = \\prod_{j=1}^{d} \\varphi_{X_j}(t_j) \\quad \\text{for all } (t_1, \\ldots, t_d) \\in \\mathbb{R}^d.
\\]
</div>

<div class="env-block example">
<strong>Example 9.5.5 (Multivariate Normal).</strong> If \\(\\mathbf{X} \\sim N(\\boldsymbol{\\mu}, \\boldsymbol{\\Sigma})\\), then
\\[
\\varphi_{\\mathbf{X}}(\\mathbf{t}) = \\exp\\bigl(i\\mathbf{t}^\\top \\boldsymbol{\\mu} - \\tfrac{1}{2} \\mathbf{t}^\\top \\boldsymbol{\\Sigma}\\, \\mathbf{t}\\bigr).
\\]
This is the multivariate analog of the one-dimensional normal CF. The Cramer-Wold device, combined with the one-dimensional CLT, immediately yields the multivariate CLT: if \\(\\mathbf{X}_1, \\mathbf{X}_2, \\ldots\\) are i.i.d. with mean \\(\\boldsymbol{\\mu}\\) and covariance matrix \\(\\boldsymbol{\\Sigma}\\), then \\(\\sqrt{n}(\\bar{\\mathbf{X}}_n - \\boldsymbol{\\mu}) \\xrightarrow{d} N(\\mathbf{0}, \\boldsymbol{\\Sigma})\\).
</div>

<div class="viz-placeholder" data-viz="viz-clt-various"></div>

<h3>Summary</h3>

<p>Characteristic functions provide a complete and elegant framework for studying distributions and their convergence. The key results of this chapter form a chain:</p>

<ol>
<li><strong>Existence</strong>: Every distribution has a CF (Section 9.1).</li>
<li><strong>Algebra</strong>: CFs of sums factor into products; CFs encode moments (Section 9.2).</li>
<li><strong>Inversion</strong>: The CF determines the distribution uniquely (Section 9.3).</li>
<li><strong>Continuity</strong>: Convergence in distribution is equivalent to pointwise CF convergence (Section 9.4).</li>
<li><strong>Application</strong>: These tools yield clean proofs of the CLT and multivariate limit theorems (Section 9.5).</li>
</ol>
`,
            visualizations: [
                {
                    id: 'viz-clt-cf-proof',
                    title: 'CLT via Characteristic Functions',
                    description: 'Visualize the CF proof of the CLT. The CF of the standardized sum [phi(t/sqrt(n))]^n converges to exp(-t^2/2). Choose different base distributions to see the universality.',
                    setup(container, controls) {
                        var viz = new VizEngine(container, { width: 700, height: 400, scale: 40, originX: 350, originY: 200 });

                        var n = 1;
                        var distType = 0; // 0=uniform, 1=exponential, 2=bernoulli

                        // CFs for standardized versions:
                        // Uniform[-1,1]: mean=0, var=1/3, phi(t)=sin(t)/t
                        // Exponential(1): mean=1, var=1, phi(t)=1/(1-it)
                        // Bernoulli(0.5): mean=0.5, var=0.25, phi(t)=(1+exp(it))/2

                        function baseCF_re(t) {
                            if (distType === 0) {
                                // Uniform[-1,1], already mean 0, var = 1/3
                                // standardize: X/sqrt(1/3) = X*sqrt(3)
                                // phi_{X*sqrt(3)}(t) = sin(sqrt(3)*t)/(sqrt(3)*t)
                                var s = Math.sqrt(3) * t;
                                if (Math.abs(s) < 1e-10) return 1;
                                return Math.sin(s) / s;
                            } else if (distType === 1) {
                                // Exp(1): mean=1, var=1, phi(t)=1/(1-it)
                                // standardize: (X-1)/1, phi(t) = e^{-it}/(1-it)
                                // Re: (cos(t) + t*sin(t))/(1+t^2)
                                return (Math.cos(t) + t * Math.sin(t)) / (1 + t * t);
                            } else {
                                // Bernoulli(0.5): mean=0.5, var=0.25
                                // standardize: (X-0.5)/0.5 = 2X-1
                                // phi_{2X-1}(t) = e^{-it} * (1+e^{2it})/2 = (e^{-it}+e^{it})/2 = cos(t)
                                return Math.cos(t);
                            }
                        }
                        function baseCF_im(t) {
                            if (distType === 0) {
                                return 0;
                            } else if (distType === 1) {
                                return (Math.sin(t) - t * Math.cos(t)) / (1 + t * t);
                            } else {
                                return 0;
                            }
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var tMin = -viz.originX / viz.scale;
                            var tMax = (viz.width - viz.originX) / viz.scale;

                            // [phi(t/sqrt(n))]^n: compute as exp(n * log(phi(t/sqrt(n))))
                            var productCF_re = function(t) {
                                var u = t / Math.sqrt(n);
                                var re = baseCF_re(u);
                                var im = baseCF_im(u);
                                var mod = Math.sqrt(re * re + im * im);
                                if (mod < 1e-15) return 0;
                                var arg = Math.atan2(im, re);
                                var logMod = Math.log(mod);
                                return Math.exp(n * logMod) * Math.cos(n * arg);
                            };

                            // Normal CF
                            viz.drawFunction(function(t) { return Math.exp(-t * t / 2); }, tMin, tMax, viz.colors.teal, 2, 300);

                            // Product CF
                            viz.drawFunction(productCF_re, tMin, tMax, viz.colors.orange, 2.5, 500);

                            var names = ['Uniform[-1,1]', 'Exp(1)', 'Bernoulli(0.5)'];
                            viz.screenText('Base: ' + names[distType], 80, 30, viz.colors.orange, 12, 'left');
                            viz.screenText('[phi(t/sqrt(n))]^n (Re part)', 80, 50, viz.colors.orange, 11, 'left');
                            viz.screenText('N(0,1) CF: exp(-t^2/2)', 80, 70, viz.colors.teal, 11, 'left');
                            viz.screenText('n = ' + n, viz.width - 80, 30, viz.colors.white, 14);
                        }

                        draw();
                        VizEngine.createButton(controls, 'Uniform', function() { distType = 0; draw(); });
                        VizEngine.createButton(controls, 'Exponential', function() { distType = 1; draw(); });
                        VizEngine.createButton(controls, 'Bernoulli', function() { distType = 2; draw(); });
                        VizEngine.createSlider(controls, 'n', 1, 100, 1, 1, function(val) { n = Math.round(val); draw(); });
                        return viz;
                    }
                },
                {
                    id: 'viz-clt-various',
                    title: 'Comparing CFs of Similar Distributions',
                    description: 'See how distributions with the same mean and variance have CFs that agree near t = 0 (same Taylor expansion up to order 2), but differ for large t.',
                    setup(container, controls) {
                        var viz = new VizEngine(container, { width: 700, height: 400, scale: 40, originX: 350, originY: 200 });

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var tMin = -viz.originX / viz.scale;
                            var tMax = (viz.width - viz.originX) / viz.scale;

                            // All have mean 0, variance 1:

                            // N(0,1): phi(t) = exp(-t^2/2)
                            viz.drawFunction(function(t) { return Math.exp(-t * t / 2); }, tMin, tMax, viz.colors.blue, 2.5);

                            // Uniform on [-sqrt(3), sqrt(3)]: phi(t) = sin(sqrt(3)*t)/(sqrt(3)*t)
                            viz.drawFunction(function(t) {
                                var s = Math.sqrt(3) * t;
                                if (Math.abs(s) < 1e-10) return 1;
                                return Math.sin(s) / s;
                            }, tMin, tMax, viz.colors.orange, 2);

                            // Rademacher: P(X=1) = P(X=-1) = 0.5: phi(t) = cos(t)
                            viz.drawFunction(function(t) { return Math.cos(t); }, tMin, tMax, viz.colors.teal, 2);

                            // Laplace (mean 0, var 1): b = 1/sqrt(2), phi(t) = 1/(1+t^2/2)
                            viz.drawFunction(function(t) { return 1 / (1 + t * t / 2); }, tMin, tMax, viz.colors.purple, 2);

                            // Taylor: 1 - t^2/2
                            viz.drawFunction(function(t) { return 1 - t * t / 2; }, tMin, tMax, viz.colors.red, 1, 200);

                            viz.screenText('All have mean 0, variance 1', 80, 25, viz.colors.white, 12, 'left');
                            viz.screenText('N(0,1)', 80, 48, viz.colors.blue, 11, 'left');
                            viz.screenText('Uniform[-sqrt(3), sqrt(3)]', 80, 66, viz.colors.orange, 11, 'left');
                            viz.screenText('Rademacher', 80, 84, viz.colors.teal, 11, 'left');
                            viz.screenText('Laplace', 80, 102, viz.colors.purple, 11, 'left');
                            viz.screenText('Taylor: 1 - t^2/2', 80, 120, viz.colors.red, 11, 'left');
                            viz.screenText('CFs agree near t=0 (same moments)', 350, viz.height - 20, viz.colors.text, 11);
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch09-ex15',
                    type: 'proof',
                    difficulty: 3,
                    question: 'Give a complete proof of the CLT for i.i.d. random variables with mean 0 and variance 1 using characteristic functions.',
                    hint: 'Use the Taylor expansion phi(t) = 1 - t^2/2 + o(t^2), apply the product formula to get [phi(t/sqrt(n))]^n, and take n -> infinity. Apply the Levy continuity theorem.',
                    answer: 'Let phi be the CF of X_1 (with mean 0, variance 1). Then phi(t) = 1 - t^2/2 + o(t^2) as t -> 0. The CF of S_n/sqrt(n) is [phi(t/sqrt(n))]^n. Now phi(t/sqrt(n)) = 1 - t^2/(2n) + o(t^2/n) = 1 - t^2/(2n) + r_n(t) where r_n(t) = o(1/n). Then log phi(t/sqrt(n)) = -t^2/(2n) + O(r_n(t)) + O(1/n^2) (using log(1+x) ~ x for small x). So n*log(phi(t/sqrt(n))) -> -t^2/2. Hence [phi(t/sqrt(n))]^n -> exp(-t^2/2). Since exp(-t^2/2) is continuous at 0 (and equals 1 there), the Levy continuity theorem gives S_n/sqrt(n) -> N(0,1) in distribution.'
                },
                {
                    id: 'ch09-ex16',
                    type: 'proof',
                    difficulty: 3,
                    question: 'Use the Cramer-Wold device to prove the multivariate CLT: if X_1, X_2, ... are i.i.d. random vectors in R^d with mean mu and covariance matrix Sigma, then sqrt(n)(X_bar_n - mu) converges in distribution to N(0, Sigma).',
                    hint: 'For any a in R^d, the random variables a^T X_i are i.i.d. with mean a^T mu and variance a^T Sigma a. Apply the univariate CLT.',
                    answer: 'Fix a in R^d. The random variables Y_i = a^T X_i are i.i.d. with mean a^T mu and variance a^T Sigma a. By the univariate CLT, sqrt(n)(Y_bar_n - a^T mu) = a^T (sqrt(n)(X_bar_n - mu)) converges in distribution to N(0, a^T Sigma a). But a^T Z where Z ~ N(0, Sigma) has distribution N(0, a^T Sigma a). Since this holds for all a in R^d, the Cramer-Wold device gives sqrt(n)(X_bar_n - mu) -> N(0, Sigma) in distribution.'
                },
                {
                    id: 'ch09-ex17',
                    type: 'multiple-choice',
                    difficulty: 2,
                    question: 'In the CF proof of the CLT, which property of the Taylor expansion \\(\\varphi(t) = 1 - t^2/2 + o(t^2)\\) is used?',
                    options: [
                        'The mean is encoded in the first derivative: \\(\\varphi\'(0) = i\\mu\\)',
                        'The variance is encoded in the second derivative: \\(\\varphi\'\'(0) = -\\sigma^2\\)',
                        'Both the mean (zero) and variance (one) are captured in the expansion \\(\\varphi(t) = 1 + 0 \\cdot t - t^2/2 + o(t^2)\\)',
                        'The CF is analytic on the entire real line'
                    ],
                    correct: 2,
                    explanation: 'The CLT proof uses the second-order Taylor expansion phi(t) = 1 + i*mu*t - E[X^2]*t^2/2 + o(t^2). With mu = 0 and E[X^2] = sigma^2 = 1, this becomes 1 - t^2/2 + o(t^2). Both the mean (determining the linear term) and the variance (determining the quadratic term) are essential. The key step is that [1 - t^2/(2n) + o(1/n)]^n -> exp(-t^2/2).'
                }
            ]
        }
    ]
});
