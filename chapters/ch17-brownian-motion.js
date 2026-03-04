window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch17',
    number: 17,
    title: 'Brownian Motion',
    subtitle: 'Construction, path properties, reflection principle, and the maximum process',
    sections: [
        // ============================================================
        // Section 1: Definition and Construction
        // ============================================================
        {
            id: 'ch17-sec01',
            title: 'Definition and Construction',
            content: `
<h2>Definition and Construction</h2>

<div class="env-block intuition">
    <div class="env-title">Chapter Overview</div>
    <div class="env-body">
        <p>Brownian motion is the central object connecting probability theory to analysis, physics, and finance. Originally observed by botanist Robert Brown in 1827 as the erratic motion of pollen grains suspended in water, it was given a mathematical foundation by Bachelier (1900), Einstein (1905), and Wiener (1923). In this chapter, we construct Brownian motion rigorously, study its remarkable path properties, develop the reflection principle for computing distributions of the maximum, and connect Brownian motion to martingale theory.</p>
    </div>
</div>

<p>We begin with the formal definition of Brownian motion (also called the Wiener process), which is specified by four natural properties.</p>

<div class="env-block definition">
    <div class="env-title">Definition 17.1 (Standard Brownian Motion)</div>
    <div class="env-body">
        <p>A stochastic process \\((B_t)_{t \\ge 0}\\) defined on a probability space \\((\\Omega, \\mathcal{F}, \\mathbb{P})\\) is called a <strong>standard Brownian motion</strong> (or Wiener process) if:</p>
        <ol>
            <li>\\(B_0 = 0\\) almost surely.</li>
            <li><strong>Independent increments:</strong> For any \\(0 \\le t_1 < t_2 < \\cdots < t_n\\), the increments \\(B_{t_2} - B_{t_1}, B_{t_3} - B_{t_2}, \\ldots, B_{t_n} - B_{t_{n-1}}\\) are independent.</li>
            <li><strong>Gaussian increments:</strong> For all \\(0 \\le s < t\\), the increment \\(B_t - B_s \\sim \\mathcal{N}(0, t - s)\\).</li>
            <li><strong>Continuous paths:</strong> The map \\(t \\mapsto B_t(\\omega)\\) is continuous for almost every \\(\\omega \\in \\Omega\\).</li>
        </ol>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Remark</div>
    <div class="env-body">
        <p>Properties (1)-(3) determine the finite-dimensional distributions of \\((B_t)\\) uniquely: for any times \\(0 < t_1 < \\cdots < t_n\\), the vector \\((B_{t_1}, \\ldots, B_{t_n})\\) is jointly Gaussian with mean zero and covariance \\(\\text{Cov}(B_s, B_t) = \\min(s, t)\\). Property (4), path continuity, is a regularity condition on the process that does not follow automatically from the finite-dimensional distributions.</p>
    </div>
</div>

<div class="env-block intuition">
    <div class="env-title">Intuition (Brownian Motion as a Gaussian Process)</div>
    <div class="env-body">
        <p>Brownian motion is characterized as a Gaussian process with covariance function \\(C(s,t) = \\min(s,t)\\). This simple covariance structure encodes both the independent increments property and the linear variance growth. The value \\(B_t\\) represents the cumulative effect of infinitely many tiny, independent random perturbations over the time interval \\([0, t]\\).</p>
    </div>
</div>

<h3>Existence: The Kolmogorov Extension Approach</h3>

<p>The existence of Brownian motion is a deep result. We outline two approaches.</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 17.2 (Kolmogorov Extension Theorem)</div>
    <div class="env-body">
        <p>Let \\(\\{\\mu_{t_1, \\ldots, t_n}\\}\\) be a consistent family of finite-dimensional distributions on \\(\\mathbb{R}^n\\), indexed by finite subsets \\(\\{t_1, \\ldots, t_n\\} \\subset [0, \\infty)\\). Then there exists a probability space \\((\\Omega, \\mathcal{F}, \\mathbb{P})\\) and a stochastic process \\((X_t)_{t \\ge 0}\\) such that for every finite collection \\(t_1, \\ldots, t_n\\), the joint distribution of \\((X_{t_1}, \\ldots, X_{t_n})\\) is \\(\\mu_{t_1, \\ldots, t_n}\\).</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Remark</div>
    <div class="env-body">
        <p>The Kolmogorov extension theorem gives us a process with the correct finite-dimensional distributions (properties (1)-(3)), but it does <em>not</em> directly guarantee path continuity. An additional argument is needed, typically via the Kolmogorov continuity theorem or an explicit construction.</p>
    </div>
</div>

<h3>Levy's Construction (Schauder Basis)</h3>

<p>Levy's construction provides an explicit, elegant way to build continuous Brownian paths on \\([0, 1]\\) as a series expansion.</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 17.3 (Levy-Ciesielski Construction)</div>
    <div class="env-body">
        <p>Let \\((Z_n)_{n \\ge 0}\\) be i.i.d. standard normal random variables. Define the <strong>Schauder functions</strong> \\(\\{S_n\\}\\) on \\([0,1]\\) (the integrals of the Haar wavelets). Then the random series</p>
        \\[B_t = Z_0 \\cdot t + \\sum_{n=0}^{\\infty} \\sum_{k=0}^{2^n - 1} Z_{n,k} \\, S_{n,k}(t)\\]
        <p>converges uniformly almost surely to a continuous function on \\([0,1]\\), and the resulting process is a standard Brownian motion on \\([0,1]\\).</p>
    </div>
</div>

<div class="env-block intuition">
    <div class="env-title">Intuition (Building Brownian Motion from Dyadic Refinements)</div>
    <div class="env-body">
        <p>Think of building a Brownian path iteratively. Start with a straight line from \\(B_0 = 0\\) to \\(B_1 = Z_0\\). Then "perturb" at the midpoint \\(t = 1/2\\) by adding a correctly scaled Gaussian. Next, perturb at \\(t = 1/4\\) and \\(t = 3/4\\), and so on. At each level of refinement, you add finer and finer random wiggles. In the limit, the path becomes continuous but extremely rough.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="bm-random-walk-viz"></div>

<h3>Random Walk Approximation (Donsker's Theorem Preview)</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem 17.4 (Donsker's Invariance Principle, Preview)</div>
    <div class="env-body">
        <p>Let \\(X_1, X_2, \\ldots\\) be i.i.d. with \\(\\mathbb{E}[X_i] = 0\\) and \\(\\text{Var}(X_i) = 1\\). Define the rescaled random walk</p>
        \\[W_n(t) = \\frac{1}{\\sqrt{n}} \\sum_{i=1}^{\\lfloor nt \\rfloor} X_i + (nt - \\lfloor nt \\rfloor) \\frac{X_{\\lfloor nt \\rfloor + 1}}{\\sqrt{n}}, \\quad t \\in [0,1].\\]
        <p>Then \\(W_n \\Rightarrow B\\) in \\(C([0,1])\\) (convergence in distribution in the space of continuous functions), where \\(B\\) is a standard Brownian motion on \\([0,1]\\).</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="bm-donsker-viz"></div>

<div class="env-block example">
    <div class="env-title">Example 17.5 (Covariance Computation)</div>
    <div class="env-body">
        <p>For \\(0 \\le s \\le t\\), compute \\(\\text{Cov}(B_s, B_t)\\):</p>
        \\[\\text{Cov}(B_s, B_t) = \\text{Cov}(B_s, B_s + (B_t - B_s)) = \\text{Var}(B_s) + \\text{Cov}(B_s, B_t - B_s).\\]
        <p>Since \\(B_t - B_s\\) is independent of \\(B_s\\) (by independent increments), the cross-covariance vanishes, giving</p>
        \\[\\text{Cov}(B_s, B_t) = \\text{Var}(B_s) = s = \\min(s, t).\\]
    </div>
</div>
            `,
            visualizations: [
                {
                    id: 'bm-random-walk-viz',
                    title: 'Brownian Motion: Multiple Realizations',
                    description: 'Generate and display multiple independent sample paths of Brownian motion, illustrating the random, continuous nature of the process.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, scale: 40, originX: 60, originY: 200});
                        var numPaths = 5;
                        var nSteps = 500;
                        var T = 8;
                        var dt = T / nSteps;
                        var pathColors = [viz.colors.blue, viz.colors.teal, viz.colors.orange, viz.colors.green, viz.colors.purple];
                        var paths = [];

                        function generatePath() {
                            var path = [0];
                            for (var i = 1; i <= nSteps; i++) {
                                var z = 0;
                                for (var j = 0; j < 12; j++) z += Math.random();
                                z -= 6;
                                path.push(path[i - 1] + z * Math.sqrt(dt));
                            }
                            return path;
                        }

                        function generateAllPaths() {
                            paths = [];
                            for (var p = 0; p < numPaths; p++) {
                                paths.push(generatePath());
                            }
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();
                            viz.screenText('t', viz.width - 15, viz.originY - 10, viz.colors.text, 13);
                            viz.screenText('B(t)', viz.originX + 20, 15, viz.colors.text, 13);
                            for (var p = 0; p < paths.length; p++) {
                                var color = pathColors[p % pathColors.length];
                                var ctx = viz.ctx;
                                ctx.strokeStyle = color;
                                ctx.lineWidth = 1.5;
                                ctx.globalAlpha = 0.85;
                                ctx.beginPath();
                                for (var i = 0; i <= nSteps; i++) {
                                    var t = i * dt;
                                    var sx = viz.originX + t * viz.scale;
                                    var sy = viz.originY - paths[p][i] * viz.scale;
                                    if (i === 0) ctx.moveTo(sx, sy);
                                    else ctx.lineTo(sx, sy);
                                }
                                ctx.stroke();
                                ctx.globalAlpha = 1.0;
                            }
                            viz.screenText(numPaths + ' independent Brownian paths on [0, ' + T + ']', viz.width / 2, viz.height - 12, viz.colors.text, 12);
                        }

                        var nSlider = VizEngine.createSlider(controls, 'Paths', 1, 10, numPaths, 1, function(v) {
                            numPaths = Math.round(v);
                            generateAllPaths();
                            draw();
                        });

                        VizEngine.createButton(controls, 'New Paths', function() {
                            generateAllPaths();
                            draw();
                        });

                        generateAllPaths();
                        draw();
                        return viz;
                    }
                },
                {
                    id: 'bm-donsker-viz',
                    title: 'Random Walk to Brownian Motion (Donsker\'s Theorem)',
                    description: 'Watch how a rescaled random walk converges to Brownian motion as n increases.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, scale: 40, originX: 60, originY: 200});
                        var n = 50;
                        var seed = [];

                        function generateSeed(maxN) {
                            seed = [];
                            for (var i = 0; i < maxN; i++) {
                                var z = 0;
                                for (var j = 0; j < 12; j++) z += Math.random();
                                z -= 6;
                                seed.push(z);
                            }
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();
                            viz.screenText('t', viz.width - 15, viz.originY - 10, viz.colors.text, 13);
                            var ctx = viz.ctx;
                            var sqrtN = Math.sqrt(n);
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            var val = 0;
                            var sx0 = viz.originX;
                            var sy0 = viz.originY;
                            ctx.moveTo(sx0, sy0);
                            for (var i = 0; i < n; i++) {
                                val += seed[i] / sqrtN;
                                var t = (i + 1) / n;
                                var sx = viz.originX + t * 8 * viz.scale;
                                var sy = viz.originY - val * viz.scale;
                                ctx.lineTo(sx, sy);
                            }
                            ctx.stroke();
                            viz.screenText('n = ' + n + ': rescaled random walk S(t)/sqrt(n)', viz.width / 2, viz.height - 12, viz.colors.text, 12);
                            viz.screenText('W_n(t)', viz.originX + 25, 15, viz.colors.text, 13);
                        }

                        generateSeed(2000);

                        VizEngine.createSlider(controls, 'n', 10, 2000, n, 10, function(v) {
                            n = Math.round(v);
                            draw();
                        });

                        VizEngine.createButton(controls, 'New Sample', function() {
                            generateSeed(2000);
                            draw();
                        });

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch17-ex01',
                    type: 'proof',
                    difficulty: 2,
                    title: 'Covariance of Brownian Motion',
                    question: 'Prove that for standard Brownian motion, \\(\\text{Cov}(B_s, B_t) = \\min(s,t)\\) for all \\(s, t \\ge 0\\).',
                    hint: 'Write \\(B_t = B_s + (B_t - B_s)\\) for \\(s \\le t\\) and use independence of increments.',
                    solution: 'Without loss of generality, assume \\(s \\le t\\). Then \\(\\text{Cov}(B_s, B_t) = \\text{Cov}(B_s, B_s + (B_t - B_s)) = \\text{Var}(B_s) + \\text{Cov}(B_s, B_t - B_s) = s + 0 = s = \\min(s,t)\\), since \\(B_t - B_s\\) is independent of \\(\\mathcal{F}_s\\) and hence of \\(B_s\\).'
                },
                {
                    id: 'ch17-ex02',
                    type: 'computation',
                    difficulty: 2,
                    title: 'Variance of an Increment',
                    question: 'Let \\(B\\) be a standard Brownian motion. Compute \\(\\text{Var}(B_3 - B_1 + 2B_5 - 2B_3)\\).',
                    hint: 'Combine the increments and use independence.',
                    solution: 'Rewrite as \\((B_3 - B_1) + 2(B_5 - B_3)\\). By independent increments, \\(\\text{Var} = \\text{Var}(B_3 - B_1) + 4\\text{Var}(B_5 - B_3) = 2 + 4 \\cdot 2 = 10\\).'
                },
                {
                    id: 'ch17-ex03',
                    type: 'proof',
                    difficulty: 3,
                    title: 'Finite-Dimensional Distributions are Gaussian',
                    question: 'Show that for any \\(0 < t_1 < \\cdots < t_n\\), the vector \\((B_{t_1}, \\ldots, B_{t_n})\\) is multivariate Gaussian with mean zero and covariance matrix \\(\\Sigma_{ij} = \\min(t_i, t_j)\\).',
                    hint: 'Write \\(B_{t_k} = \\sum_{j=1}^{k} (B_{t_j} - B_{t_{j-1}})\\) and use that a linear transformation of independent Gaussians is Gaussian.',
                    solution: 'Set \\(t_0 = 0\\). The increments \\(\\Delta_j = B_{t_j} - B_{t_{j-1}}\\) are independent with \\(\\Delta_j \\sim \\mathcal{N}(0, t_j - t_{j-1})\\). Since \\(B_{t_k} = \\sum_{j=1}^k \\Delta_j\\), the vector \\((B_{t_1}, \\ldots, B_{t_n}) = A (\\Delta_1, \\ldots, \\Delta_n)^T\\) where \\(A\\) is the lower-triangular matrix with \\(A_{ij} = 1\\) for \\(j \\le i\\). A linear transformation of independent Gaussians is jointly Gaussian. The mean is zero and \\(\\Sigma_{ij} = \\text{Cov}(B_{t_i}, B_{t_j}) = \\min(t_i, t_j)\\).'
                },
                {
                    id: 'ch17-ex04',
                    type: 'computation',
                    difficulty: 2,
                    title: 'Joint Distribution',
                    question: 'Let \\(B\\) be a standard Brownian motion. Find the joint density of \\((B_1, B_3)\\).',
                    hint: 'The pair is bivariate Gaussian with covariance \\(\\min(1,3) = 1\\).',
                    solution: 'The vector \\((B_1, B_3)\\) is bivariate Gaussian with mean \\((0,0)\\), variances \\(\\sigma_1^2 = 1\\), \\(\\sigma_2^2 = 3\\), and covariance \\(\\min(1,3)=1\\), giving correlation \\(\\rho = 1/\\sqrt{3}\\). The joint density is the standard bivariate normal density with these parameters.'
                }
            ]
        },

        // ============================================================
        // Section 2: Basic Properties
        // ============================================================
        {
            id: 'ch17-sec02',
            title: 'Basic Properties',
            content: `
<h2>Basic Properties</h2>

<p>Standard Brownian motion enjoys a number of beautiful symmetry properties that follow from the Gaussian structure and independent increments. These symmetries are powerful tools for computing distributions and proving theorems.</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 17.6 (Symmetry Properties of Brownian Motion)</div>
    <div class="env-body">
        <p>Let \\((B_t)_{t \\ge 0}\\) be a standard Brownian motion. Then each of the following is also a standard Brownian motion:</p>
        <ol>
            <li><strong>Reflection:</strong> \\((-B_t)_{t \\ge 0}\\).</li>
            <li><strong>Scaling (self-similarity):</strong> For any \\(c > 0\\), the process \\((c^{-1/2} B_{ct})_{t \\ge 0}\\).</li>
            <li><strong>Time inversion:</strong> The process \\(\\tilde{B}_t = t B_{1/t}\\) for \\(t > 0\\), with \\(\\tilde{B}_0 = 0\\).</li>
        </ol>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof (Scaling Property)</div>
    <div class="env-body">
        <p>Let \\(c > 0\\) and define \\(\\tilde{B}_t = c^{-1/2} B_{ct}\\). We verify the four defining properties:</p>
        <p>(i) \\(\\tilde{B}_0 = c^{-1/2} B_0 = 0\\).</p>
        <p>(ii) The increments \\(\\tilde{B}_t - \\tilde{B}_s = c^{-1/2}(B_{ct} - B_{cs})\\). Since the increments of \\(B\\) on non-overlapping intervals are independent, so are the increments of \\(\\tilde{B}\\).</p>
        <p>(iii) \\(\\tilde{B}_t - \\tilde{B}_s = c^{-1/2}(B_{ct} - B_{cs}) \\sim c^{-1/2} \\mathcal{N}(0, ct - cs) = \\mathcal{N}(0, t - s)\\).</p>
        <p>(iv) Path continuity of \\(\\tilde{B}\\) follows from that of \\(B\\). \\(\\square\\)</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="bm-scaling-viz"></div>

<div class="env-block theorem">
    <div class="env-title">Theorem 17.7 (Markov Property)</div>
    <div class="env-body">
        <p>Brownian motion has the <strong>Markov property</strong>: for any \\(s \\ge 0\\), conditional on \\(B_s\\), the future process \\((B_{s+t} - B_s)_{t \\ge 0}\\) is a standard Brownian motion independent of \\((B_u)_{0 \\le u \\le s}\\).</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Remark (Strong Markov Property)</div>
    <div class="env-body">
        <p>Brownian motion also satisfies the <strong>strong Markov property</strong>: the Markov property holds not only at deterministic times \\(s\\), but also at stopping times \\(\\tau\\) (with \\(\\tau < \\infty\\)). This is crucial for the reflection principle in Section 4.</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 17.8 (Stationary Increments)</div>
    <div class="env-body">
        <p>Brownian motion has <strong>stationary increments</strong>: for any \\(h > 0\\), the process \\((B_{t+h} - B_h)_{t \\ge 0}\\) has the same distribution as \\((B_t)_{t \\ge 0}\\).</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 17.9 (Distribution of Brownian Motion at a Random Time)</div>
    <div class="env-body">
        <p>Let \\(T \\sim \\text{Exp}(\\lambda)\\) be independent of \\(B\\). Then \\(B_T\\) has a double exponential (Laplace) distribution:</p>
        \\[f_{B_T}(x) = \\frac{\\sqrt{\\lambda}}{\\sqrt{2}} e^{-\\sqrt{2\\lambda}|x|}, \\quad x \\in \\mathbb{R}.\\]
        <p>This follows by conditioning: \\(f_{B_T}(x) = \\int_0^\\infty \\frac{1}{\\sqrt{2\\pi t}} e^{-x^2/(2t)} \\lambda e^{-\\lambda t} \\, dt\\) and evaluating the integral.</p>
    </div>
</div>

<div class="env-block proposition">
    <div class="env-title">Proposition 17.10 (Non-Differentiability in Mean Square)</div>
    <div class="env-body">
        <p>The "derivative" \\((B_{t+h} - B_t)/h\\) does not converge in \\(L^2\\) as \\(h \\to 0\\). Indeed,</p>
        \\[\\mathbb{E}\\left[\\left(\\frac{B_{t+h} - B_t}{h}\\right)^2\\right] = \\frac{1}{h} \\to \\infty \\quad \\text{as } h \\to 0.\\]
        <p>This provides initial evidence that Brownian paths are nowhere differentiable (proven rigorously in Section 3).</p>
    </div>
</div>
            `,
            visualizations: [
                {
                    id: 'bm-scaling-viz',
                    title: 'Scaling Property of Brownian Motion',
                    description: 'Compare a Brownian path B_t with its rescaled version c^{-1/2} B_{ct}, showing they have the same distributional character.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, scale: 40, originX: 60, originY: 200});
                        var nSteps = 1000;
                        var T = 8;
                        var dt = T / nSteps;
                        var c = 2;
                        var path = [];

                        function generatePath() {
                            path = [0];
                            for (var i = 1; i <= nSteps; i++) {
                                var z = 0;
                                for (var j = 0; j < 12; j++) z += Math.random();
                                z -= 6;
                                path.push(path[i - 1] + z * Math.sqrt(dt));
                            }
                        }

                        function getPathValue(tVal) {
                            var idx = Math.min(Math.floor(tVal / dt), nSteps - 1);
                            var frac = (tVal / dt) - idx;
                            if (idx >= nSteps) return path[nSteps];
                            return path[idx] * (1 - frac) + path[Math.min(idx + 1, nSteps)] * frac;
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();
                            var ctx = viz.ctx;

                            // Original path B_t
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var i = 0; i <= nSteps; i++) {
                                var t = i * dt;
                                if (t > T) break;
                                var sx = viz.originX + t * viz.scale;
                                var sy = viz.originY - path[i] * viz.scale;
                                if (i === 0) ctx.moveTo(sx, sy);
                                else ctx.lineTo(sx, sy);
                            }
                            ctx.stroke();

                            // Rescaled path: c^{-1/2} B_{ct}
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            var steps2 = 500;
                            for (var i = 0; i <= steps2; i++) {
                                var t = i * T / steps2;
                                var ct = c * t;
                                if (ct > T) break;
                                var val = getPathValue(ct) / Math.sqrt(c);
                                var sx = viz.originX + t * viz.scale;
                                var sy = viz.originY - val * viz.scale;
                                if (i === 0) ctx.moveTo(sx, sy);
                                else ctx.lineTo(sx, sy);
                            }
                            ctx.stroke();

                            viz.screenText('B_t (blue)   vs   c^{-1/2} B_{ct} (orange),  c = ' + c.toFixed(1), viz.width / 2, viz.height - 12, viz.colors.text, 12);
                        }

                        generatePath();

                        VizEngine.createSlider(controls, 'c', 0.5, 4.0, c, 0.1, function(v) {
                            c = v;
                            draw();
                        });

                        VizEngine.createButton(controls, 'New Path', function() {
                            generatePath();
                            draw();
                        });

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch17-ex05',
                    type: 'proof',
                    difficulty: 2,
                    title: 'Reflection Symmetry',
                    question: 'Prove that if \\(B\\) is a standard Brownian motion, then \\(-B\\) is also a standard Brownian motion.',
                    hint: 'Check each of the four defining properties. For Gaussian increments, use the fact that \\(-Z \\sim \\mathcal{N}(0,\\sigma^2)\\) whenever \\(Z \\sim \\mathcal{N}(0,\\sigma^2)\\).',
                    solution: 'We verify: (i) \\(-B_0 = 0\\). (ii) The increments \\(-B_{t_k} + B_{t_{k-1}} = -(B_{t_k} - B_{t_{k-1}})\\) are independent since negation preserves independence. (iii) \\((-B_t) - (-B_s) = -(B_t - B_s) \\sim \\mathcal{N}(0, t-s)\\) since if \\(X \\sim \\mathcal{N}(0, \\sigma^2)\\) then \\(-X \\sim \\mathcal{N}(0, \\sigma^2)\\). (iv) If \\(t \\mapsto B_t\\) is continuous, so is \\(t \\mapsto -B_t\\).'
                },
                {
                    id: 'ch17-ex06',
                    type: 'proof',
                    difficulty: 3,
                    title: 'Time Inversion',
                    question: 'Prove that the process \\(\\tilde{B}_t = t B_{1/t}\\) for \\(t > 0\\) (with \\(\\tilde{B}_0 = 0\\)) is a standard Brownian motion.',
                    hint: 'Show the process is Gaussian with the correct covariance. For continuity at \\(t = 0\\), use the law of the iterated logarithm or direct arguments.',
                    solution: 'For \\(t > 0\\), \\(\\tilde{B}_t = t B_{1/t}\\) is a linear functional of the Gaussian process \\(B\\), hence Gaussian with \\(\\mathbb{E}[\\tilde{B}_t] = 0\\). For \\(0 < s \\le t\\): \\(\\text{Cov}(\\tilde{B}_s, \\tilde{B}_t) = st \\cdot \\text{Cov}(B_{1/s}, B_{1/t}) = st \\cdot \\min(1/s, 1/t) = st \\cdot (1/t) = s = \\min(s,t)\\). Since a Gaussian process is determined by its mean and covariance, \\(\\tilde{B}\\) has the same finite-dimensional distributions as \\(B\\). Continuity at \\(t = 0\\) follows from the law of the iterated logarithm: \\(|B_u|/\\sqrt{u} \\to 0\\) in probability as \\(u \\to \\infty\\), so \\(|\\tilde{B}_t| = t|B_{1/t}| \\to 0\\).'
                },
                {
                    id: 'ch17-ex07',
                    type: 'computation',
                    difficulty: 2,
                    title: 'Conditional Distribution',
                    question: 'Compute \\(\\mathbb{E}[B_3 \\mid B_1 = 2]\\) and \\(\\text{Var}(B_3 \\mid B_1 = 2)\\).',
                    hint: 'Write \\(B_3 = B_1 + (B_3 - B_1)\\) and use independence of \\(B_3 - B_1\\) and \\(B_1\\).',
                    solution: '\\(B_3 = B_1 + (B_3 - B_1)\\). Given \\(B_1 = 2\\), the increment \\(B_3 - B_1 \\sim \\mathcal{N}(0, 2)\\) is independent of \\(B_1\\). So \\(\\mathbb{E}[B_3 \\mid B_1 = 2] = 2 + 0 = 2\\) and \\(\\text{Var}(B_3 \\mid B_1 = 2) = \\text{Var}(B_3 - B_1) = 2\\).'
                }
            ]
        },

        // ============================================================
        // Section 3: Path Properties
        // ============================================================
        {
            id: 'ch17-sec03',
            title: 'Path Properties',
            content: `
<h2>Path Properties</h2>

<p>The paths of Brownian motion are continuous (by definition) but exhibit extreme roughness. This section quantifies this roughness through nowhere differentiability, Holder continuity, and quadratic variation.</p>

<h3>Nowhere Differentiability</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem 17.11 (Paley-Wiener-Zygmund)</div>
    <div class="env-body">
        <p>Almost surely, the sample paths of Brownian motion are <strong>nowhere differentiable</strong>. That is,</p>
        \\[\\mathbb{P}\\left(\\exists \\, t \\ge 0 : \\lim_{h \\to 0} \\frac{B_{t+h} - B_t}{h} \\text{ exists and is finite}\\right) = 0.\\]
    </div>
</div>

<div class="env-block intuition">
    <div class="env-title">Intuition (Why Paths are Nowhere Differentiable)</div>
    <div class="env-body">
        <p>If \\(B\\) were differentiable at time \\(t\\), the increment \\(B_{t+h} - B_t\\) would be approximately \\(B'(t) \\cdot h\\) for small \\(h\\), meaning the variance of the increment would be \\(O(h^2)\\). But by definition, \\(\\text{Var}(B_{t+h} - B_t) = h\\), which is much larger than \\(h^2\\). The path oscillates too wildly on every scale to admit a tangent line anywhere.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="bm-zoom-viz"></div>

<h3>Holder Continuity</h3>

<div class="env-block definition">
    <div class="env-title">Definition 17.12 (Holder Continuity)</div>
    <div class="env-body">
        <p>A function \\(f: [0,T] \\to \\mathbb{R}\\) is <strong>Holder continuous with exponent \\(\\alpha\\)</strong> (written \\(f \\in C^{0,\\alpha}\\)) if there exists a constant \\(C > 0\\) such that</p>
        \\[|f(t) - f(s)| \\le C |t - s|^\\alpha \\quad \\text{for all } s, t \\in [0,T].\\]
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 17.13 (Holder Regularity of Brownian Paths)</div>
    <div class="env-body">
        <p>Almost surely, Brownian paths are Holder continuous with any exponent \\(\\alpha < 1/2\\), but <strong>not</strong> Holder continuous with exponent \\(\\alpha = 1/2\\). More precisely, for every \\(\\alpha < 1/2\\) and \\(T > 0\\), almost surely there exists \\(C(\\omega) < \\infty\\) such that</p>
        \\[|B_t - B_s| \\le C(\\omega) |t - s|^\\alpha \\quad \\text{for all } s, t \\in [0, T].\\]
        <p>However, for \\(\\alpha \\ge 1/2\\), no such constant exists.</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Remark</div>
    <div class="env-body">
        <p>The critical exponent \\(1/2\\) separates regularity from irregularity. Holder continuity with exponent \\(\\alpha = 1\\) would mean Lipschitz continuity (and hence differentiability almost everywhere by Rademacher's theorem). Brownian motion "just barely" fails to be \\(1/2\\)-Holder, and this critical roughness is what makes it so useful in stochastic analysis.</p>
    </div>
</div>

<h3>Quadratic Variation</h3>

<div class="env-block definition">
    <div class="env-title">Definition 17.14 (Quadratic Variation)</div>
    <div class="env-body">
        <p>Let \\(\\Pi_n = \\{0 = t_0^n < t_1^n < \\cdots < t_{k_n}^n = T\\}\\) be a sequence of partitions of \\([0, T]\\) with mesh \\(|\\Pi_n| \\to 0\\). The <strong>quadratic variation</strong> of a process \\(X\\) over \\([0,T]\\) is</p>
        \\[[X]_T = \\lim_{n \\to \\infty} \\sum_{i=0}^{k_n - 1} (X_{t_{i+1}^n} - X_{t_i^n})^2\\]
        <p>when this limit exists (in probability or almost surely).</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 17.15 (Quadratic Variation of Brownian Motion)</div>
    <div class="env-body">
        <p>For standard Brownian motion and any sequence of partitions \\(\\Pi_n\\) of \\([0,T]\\) with \\(|\\Pi_n| \\to 0\\),</p>
        \\[[B]_T = T \\quad \\text{(in } L^2 \\text{ and in probability)}.\\]
        <p>More generally, \\([B]_t = t\\) for all \\(t \\ge 0\\), so the quadratic variation of Brownian motion grows linearly.</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof Sketch</div>
    <div class="env-body">
        <p>Let \\(Q_n = \\sum_{i=0}^{k_n-1} (B_{t_{i+1}} - B_{t_i})^2\\). Then:</p>
        <p>\\(\\mathbb{E}[Q_n] = \\sum_{i} \\mathbb{E}[(B_{t_{i+1}} - B_{t_i})^2] = \\sum_i (t_{i+1} - t_i) = T.\\)</p>
        <p>For the variance: \\(\\text{Var}(Q_n) = \\sum_i \\text{Var}((B_{t_{i+1}} - B_{t_i})^2)\\). Since \\(B_{t_{i+1}} - B_{t_i} \\sim \\mathcal{N}(0, \\Delta t_i)\\), we have \\(\\text{Var}((B_{t_{i+1}} - B_{t_i})^2) = 2(\\Delta t_i)^2\\), so</p>
        \\[\\text{Var}(Q_n) = 2 \\sum_i (\\Delta t_i)^2 \\le 2 |\\Pi_n| \\sum_i \\Delta t_i = 2T |\\Pi_n| \\to 0.\\]
        <p>Hence \\(Q_n \\to T\\) in \\(L^2\\). \\(\\square\\)</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="bm-qv-viz"></div>

<div class="env-block corollary">
    <div class="env-title">Corollary 17.16 (Infinite First Variation)</div>
    <div class="env-body">
        <p>Almost surely, the <strong>first variation</strong> (total variation) of Brownian motion over any interval \\([0, T]\\) with \\(T > 0\\) is infinite:</p>
        \\[\\sum_{i=0}^{k_n - 1} |B_{t_{i+1}} - B_{t_i}| \\to \\infty \\quad \\text{a.s.}\\]
        <p>This means Brownian paths are of unbounded variation, which is why classical Riemann-Stieltjes integration fails and Ito calculus is needed.</p>
    </div>
</div>

<div class="env-block warning">
    <div class="env-title">Warning</div>
    <div class="env-body">
        <p>Do not confuse quadratic variation (which equals \\(T\\)) with first variation (which is \\(\\infty\\)). For smooth functions, the quadratic variation is zero and the first variation is finite. Brownian motion flips this: finite quadratic variation but infinite first variation. This is the fundamental reason that stochastic calculus differs from ordinary calculus.</p>
    </div>
</div>
            `,
            visualizations: [
                {
                    id: 'bm-zoom-viz',
                    title: 'Nowhere Differentiability: Zooming into Brownian Paths',
                    description: 'Zoom into a Brownian path at finer and finer scales. No matter how much you zoom, the path remains rough and irregular.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, scale: 1, originX: 50, originY: 200});
                        var nPoints = 4096;
                        var path = [0];
                        var dtBase = 1.0 / nPoints;

                        function generateFinePath() {
                            path = [0];
                            for (var i = 1; i <= nPoints; i++) {
                                var z = 0;
                                for (var j = 0; j < 12; j++) z += Math.random();
                                z -= 6;
                                path.push(path[i - 1] + z * Math.sqrt(dtBase));
                            }
                        }

                        var centerT = 0.5;
                        var windowSize = 1.0;

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var tMin = centerT - windowSize / 2;
                            var tMax = centerT + windowSize / 2;
                            tMin = Math.max(0, tMin);
                            tMax = Math.min(1, tMax);

                            var iMin = Math.floor(tMin / dtBase);
                            var iMax = Math.ceil(tMax / dtBase);
                            iMin = Math.max(0, iMin);
                            iMax = Math.min(nPoints, iMax);

                            var yMin = Infinity, yMax = -Infinity;
                            for (var i = iMin; i <= iMax; i++) {
                                if (path[i] < yMin) yMin = path[i];
                                if (path[i] > yMax) yMax = path[i];
                            }
                            var yPad = (yMax - yMin) * 0.15 + 0.001;
                            yMin -= yPad;
                            yMax += yPad;

                            var plotW = viz.width - 80;
                            var plotH = viz.height - 60;
                            var plotX = 60;
                            var plotY = 20;

                            // Background
                            ctx.fillStyle = '#0a0a1a';
                            ctx.fillRect(plotX, plotY, plotW, plotH);

                            // Grid
                            ctx.strokeStyle = '#1a1a3a';
                            ctx.lineWidth = 0.5;
                            for (var g = 0; g <= 4; g++) {
                                var gx = plotX + g * plotW / 4;
                                ctx.beginPath(); ctx.moveTo(gx, plotY); ctx.lineTo(gx, plotY + plotH); ctx.stroke();
                                var gy = plotY + g * plotH / 4;
                                ctx.beginPath(); ctx.moveTo(plotX, gy); ctx.lineTo(plotX + plotW, gy); ctx.stroke();
                            }

                            // Draw path
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 1.8;
                            ctx.beginPath();
                            var started = false;
                            for (var i = iMin; i <= iMax; i++) {
                                var t = i * dtBase;
                                var px = plotX + (t - tMin) / (tMax - tMin) * plotW;
                                var py = plotY + plotH - (path[i] - yMin) / (yMax - yMin) * plotH;
                                if (!started) { ctx.moveTo(px, py); started = true; }
                                else ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            // Axis labels
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText(tMin.toFixed(4), plotX, plotY + plotH + 15);
                            ctx.fillText(tMax.toFixed(4), plotX + plotW, plotY + plotH + 15);
                            ctx.fillText('t', plotX + plotW / 2, plotY + plotH + 30);
                            ctx.textAlign = 'right';
                            ctx.fillText(yMin.toFixed(3), plotX - 5, plotY + plotH);
                            ctx.fillText(yMax.toFixed(3), plotX - 5, plotY + 10);

                            viz.screenText('Window: [' + tMin.toFixed(4) + ', ' + tMax.toFixed(4) + ']  width = ' + windowSize.toFixed(5), viz.width / 2, viz.height - 8, viz.colors.text, 11);
                        }

                        generateFinePath();

                        VizEngine.createSlider(controls, 'Zoom (log scale)', -3, 0, 0, 0.1, function(v) {
                            windowSize = Math.pow(10, v);
                            draw();
                        });

                        VizEngine.createSlider(controls, 'Center t', 0.05, 0.95, 0.5, 0.01, function(v) {
                            centerT = v;
                            draw();
                        });

                        VizEngine.createButton(controls, 'New Path', function() {
                            generateFinePath();
                            draw();
                        });

                        draw();
                        return viz;
                    }
                },
                {
                    id: 'bm-qv-viz',
                    title: 'Quadratic Variation Convergence',
                    description: 'Watch the quadratic variation sum converge to T as the partition becomes finer, while the first variation diverges.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, scale: 1, originX: 50, originY: 200});
                        var T = 1.0;
                        var nFine = 2048;
                        var dtFine = T / nFine;
                        var path = [];

                        function generatePath() {
                            path = [0];
                            for (var i = 1; i <= nFine; i++) {
                                var z = 0;
                                for (var j = 0; j < 12; j++) z += Math.random();
                                z -= 6;
                                path.push(path[i - 1] + z * Math.sqrt(dtFine));
                            }
                        }

                        function computeVariations(nPart) {
                            var step = Math.max(1, Math.floor(nFine / nPart));
                            var qv = 0;
                            var fv = 0;
                            for (var i = 0; i < nFine; i += step) {
                                var j = Math.min(i + step, nFine);
                                var inc = path[j] - path[i];
                                qv += inc * inc;
                                fv += Math.abs(inc);
                            }
                            return {qv: qv, fv: fv};
                        }

                        var nPartition = 8;

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var plotW = viz.width - 100;
                            var plotH = 150;
                            var plotX = 70;
                            var plotY = 20;

                            // Top: show path with partition points
                            var step = Math.max(1, Math.floor(nFine / nPartition));
                            var yMinP = Infinity, yMaxP = -Infinity;
                            for (var i = 0; i <= nFine; i++) {
                                if (path[i] < yMinP) yMinP = path[i];
                                if (path[i] > yMaxP) yMaxP = path[i];
                            }
                            var yPadP = (yMaxP - yMinP) * 0.1 + 0.01;
                            yMinP -= yPadP;
                            yMaxP += yPadP;

                            ctx.fillStyle = '#0a0a1a';
                            ctx.fillRect(plotX, plotY, plotW, plotH);

                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            for (var i = 0; i <= nFine; i++) {
                                var px = plotX + (i / nFine) * plotW;
                                var py = plotY + plotH - (path[i] - yMinP) / (yMaxP - yMinP) * plotH;
                                if (i === 0) ctx.moveTo(px, py);
                                else ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            // Partition points
                            for (var i = 0; i <= nFine; i += step) {
                                var idx = Math.min(i, nFine);
                                var px = plotX + (idx / nFine) * plotW;
                                var py = plotY + plotH - (path[idx] - yMinP) / (yMaxP - yMinP) * plotH;
                                ctx.fillStyle = viz.colors.orange;
                                ctx.beginPath();
                                ctx.arc(px, py, 3, 0, Math.PI * 2);
                                ctx.fill();
                            }

                            viz.screenText('Brownian path with ' + nPartition + ' partition points', plotX + plotW / 2, plotY + plotH + 18, viz.colors.text, 11);

                            // Bottom: QV and FV vs partition size
                            var partSizes = [];
                            var qvs = [];
                            var fvs = [];
                            for (var k = 2; k <= 512; k = Math.round(k * 1.3)) {
                                partSizes.push(k);
                                var v = computeVariations(k);
                                qvs.push(v.qv);
                                fvs.push(v.fv);
                            }

                            var plotY2 = plotY + plotH + 40;
                            var plotH2 = viz.height - plotY2 - 30;

                            ctx.fillStyle = '#0a0a1a';
                            ctx.fillRect(plotX, plotY2, plotW, plotH2);

                            // QV line
                            var maxFV = 0;
                            for (var i = 0; i < fvs.length; i++) { if (fvs[i] > maxFV) maxFV = fvs[i]; }
                            var yScale = plotH2 / (maxFV * 1.1 + 0.1);

                            ctx.strokeStyle = viz.colors.teal;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var i = 0; i < partSizes.length; i++) {
                                var px = plotX + (i / (partSizes.length - 1)) * plotW;
                                var py = plotY2 + plotH2 - qvs[i] * yScale;
                                if (i === 0) ctx.moveTo(px, py);
                                else ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            // Reference line at T=1
                            ctx.strokeStyle = viz.colors.yellow;
                            ctx.lineWidth = 1;
                            ctx.setLineDash([4, 4]);
                            var refY = plotY2 + plotH2 - T * yScale;
                            ctx.beginPath();
                            ctx.moveTo(plotX, refY);
                            ctx.lineTo(plotX + plotW, refY);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // FV line
                            ctx.strokeStyle = viz.colors.red;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var i = 0; i < partSizes.length; i++) {
                                var px = plotX + (i / (partSizes.length - 1)) * plotW;
                                var py = plotY2 + plotH2 - fvs[i] * yScale;
                                py = Math.max(plotY2, py);
                                if (i === 0) ctx.moveTo(px, py);
                                else ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            // Current partition indicator
                            var curV = computeVariations(nPartition);
                            viz.screenText('n = ' + nPartition + ':  QV = ' + curV.qv.toFixed(4) + ' (target T = 1)   FV = ' + curV.fv.toFixed(3) + ' (diverges)', plotX + plotW / 2, plotY2 + plotH2 + 15, viz.colors.text, 11);

                            // Legend
                            ctx.fillStyle = viz.colors.teal;
                            ctx.fillRect(plotX + plotW - 160, plotY2 + 8, 12, 3);
                            viz.screenText('QV', plotX + plotW - 140, plotY2 + 10, viz.colors.teal, 11, 'left');
                            ctx.fillStyle = viz.colors.red;
                            ctx.fillRect(plotX + plotW - 100, plotY2 + 8, 12, 3);
                            viz.screenText('FV', plotX + plotW - 80, plotY2 + 10, viz.colors.red, 11, 'left');
                            ctx.fillStyle = viz.colors.yellow;
                            ctx.fillRect(plotX + plotW - 50, plotY2 + 8, 12, 3);
                            viz.screenText('T', plotX + plotW - 30, plotY2 + 10, viz.colors.yellow, 11, 'left');
                        }

                        generatePath();

                        VizEngine.createSlider(controls, 'Partition n', 2, 512, nPartition, 1, function(v) {
                            nPartition = Math.round(v);
                            draw();
                        });

                        VizEngine.createButton(controls, 'New Path', function() {
                            generatePath();
                            draw();
                        });

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch17-ex08',
                    type: 'proof',
                    difficulty: 3,
                    title: 'Quadratic Variation L2 Convergence',
                    question: 'Let \\(\\Pi_n\\) be the uniform partition of \\([0, T]\\) into \\(n\\) subintervals. Show that \\(Q_n = \\sum_{i=0}^{n-1} (B_{t_{i+1}} - B_{t_i})^2 \\to T\\) in \\(L^2\\).',
                    hint: 'Compute \\(\\mathbb{E}[Q_n] = T\\) and \\(\\text{Var}(Q_n) = 2T^2/n \\to 0\\).',
                    solution: 'With \\(\\Delta t = T/n\\) and increments \\(\\Delta B_i = B_{t_{i+1}} - B_{t_i} \\sim \\mathcal{N}(0, \\Delta t)\\) independent, \\(\\mathbb{E}[Q_n] = \\sum_i \\mathbb{E}[(\\Delta B_i)^2] = n \\Delta t = T\\). For the variance, \\(\\text{Var}((\\Delta B_i)^2) = \\mathbb{E}[(\\Delta B_i)^4] - (\\mathbb{E}[(\\Delta B_i)^2])^2 = 3(\\Delta t)^2 - (\\Delta t)^2 = 2(\\Delta t)^2\\). By independence, \\(\\text{Var}(Q_n) = n \\cdot 2(T/n)^2 = 2T^2/n \\to 0\\). So \\(Q_n \\to T\\) in \\(L^2\\).'
                },
                {
                    id: 'ch17-ex09',
                    type: 'proof',
                    difficulty: 3,
                    title: 'Infinite First Variation',
                    question: 'Show that the first variation \\(V_n = \\sum_{i=0}^{n-1} |B_{t_{i+1}} - B_{t_i}|\\) diverges to \\(\\infty\\) in probability as \\(n \\to \\infty\\).',
                    hint: 'Use the Cauchy-Schwarz inequality: \\(Q_n \\le V_n \\cdot \\max_i |\\Delta B_i|\\). Show \\(\\max_i |\\Delta B_i| \\to 0\\) while \\(Q_n \\to T > 0\\).',
                    solution: 'By Cauchy-Schwarz, \\(Q_n = \\sum |\\Delta B_i|^2 \\le (\\max_i |\\Delta B_i|) \\sum |\\Delta B_i| = \\max_i |\\Delta B_i| \\cdot V_n\\). Since \\(\\max_i |\\Delta B_i| \\to 0\\) in probability (the maximum of \\(n\\) iid \\(|\\mathcal{N}(0, T/n)|\\) variables vanishes) and \\(Q_n \\to T > 0\\) in probability, we need \\(V_n \\to \\infty\\) in probability to maintain the inequality.'
                },
                {
                    id: 'ch17-ex10',
                    type: 'computation',
                    difficulty: 2,
                    title: 'Holder Exponent Heuristic',
                    question: 'Explain heuristically why Brownian motion is \\(\\alpha\\)-Holder continuous for \\(\\alpha < 1/2\\) but not for \\(\\alpha = 1/2\\).',
                    hint: 'Consider the typical size of \\(|B_{t+h} - B_t|\\) relative to \\(h^\\alpha\\).',
                    solution: 'The increment \\(B_{t+h} - B_t \\sim \\mathcal{N}(0, h)\\) has typical magnitude \\(\\sqrt{h} = h^{1/2}\\). For \\(\\alpha < 1/2\\), \\(|B_{t+h} - B_t|/h^\\alpha\\) behaves like \\(h^{1/2 - \\alpha} \\to 0\\) as \\(h \\to 0\\), suggesting boundedness. For \\(\\alpha = 1/2\\), the ratio \\(|B_{t+h} - B_t|/h^{1/2}\\) is standard normal and fluctuates without bound as we take suprema over all pairs, so the Holder norm is infinite. This can be made rigorous using Kolmogorov continuity and the law of the iterated logarithm.'
                }
            ]
        },

        // ============================================================
        // Section 4: Reflection Principle and Maximum
        // ============================================================
        {
            id: 'ch17-sec04',
            title: 'Reflection Principle and Maximum',
            content: `
<h2>Reflection Principle and Maximum</h2>

<p>The reflection principle is a powerful technique for computing distributions involving the maximum (or minimum) of Brownian motion. It exploits the strong Markov property and the symmetry of Brownian motion under reflection.</p>

<h3>Running Maximum</h3>

<div class="env-block definition">
    <div class="env-title">Definition 17.17 (Running Maximum)</div>
    <div class="env-body">
        <p>The <strong>running maximum</strong> of Brownian motion up to time \\(t\\) is</p>
        \\[M_t = \\max_{0 \\le s \\le t} B_s.\\]
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition 17.18 (First Passage Time)</div>
    <div class="env-body">
        <p>For \\(a > 0\\), the <strong>first passage time</strong> to level \\(a\\) is</p>
        \\[\\tau_a = \\inf\\{t \\ge 0 : B_t = a\\}.\\]
        <p>By continuity of paths, \\(\\{\\tau_a \\le t\\} = \\{M_t \\ge a\\}\\).</p>
    </div>
</div>

<h3>The Reflection Principle</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem 17.19 (Reflection Principle)</div>
    <div class="env-body">
        <p>Let \\(a > 0\\) and \\(t > 0\\). Define the reflected process</p>
        \\[\\tilde{B}_s = \\begin{cases} B_s & \\text{if } s \\le \\tau_a \\\\ 2a - B_s & \\text{if } s > \\tau_a \\end{cases}\\]
        <p>Then \\(\\tilde{B}\\) is also a standard Brownian motion. In particular, for \\(b \\le a\\),</p>
        \\[\\mathbb{P}(M_t \\ge a, \\, B_t \\le b) = \\mathbb{P}(B_t \\ge 2a - b).\\]
    </div>
</div>

<div class="env-block intuition">
    <div class="env-title">Intuition (Reflection Principle)</div>
    <div class="env-body">
        <p>Once the Brownian motion hits level \\(a\\), by the strong Markov property the future evolution is a fresh Brownian motion started at \\(a\\). By reflection symmetry, reflecting the post-hitting path about level \\(a\\) yields another valid Brownian motion. This creates a one-to-one correspondence between paths that hit \\(a\\) and end below \\(b\\), and paths that end above \\(2a - b\\).</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="bm-reflection-viz"></div>

<div class="env-block theorem">
    <div class="env-title">Theorem 17.20 (Distribution of the Maximum)</div>
    <div class="env-body">
        <p>For \\(a > 0\\) and \\(t > 0\\),</p>
        \\[\\mathbb{P}(M_t \\ge a) = 2\\mathbb{P}(B_t \\ge a) = 2\\left(1 - \\Phi\\left(\\frac{a}{\\sqrt{t}}\\right)\\right)\\]
        <p>where \\(\\Phi\\) is the standard normal CDF. Equivalently, \\(M_t\\) has the same distribution as \\(|B_t|\\):</p>
        \\[\\mathbb{P}(M_t \\le a) = 2\\Phi\\left(\\frac{a}{\\sqrt{t}}\\right) - 1 = \\mathbb{P}(|B_t| \\le a).\\]
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>Setting \\(b = a\\) in the reflection principle (so \\(2a - b = a\\)):</p>
        \\[\\mathbb{P}(M_t \\ge a) = \\mathbb{P}(M_t \\ge a, B_t \\ge a) + \\mathbb{P}(M_t \\ge a, B_t < a).\\]
        <p>The first term equals \\(\\mathbb{P}(B_t \\ge a)\\) since \\(\\{B_t \\ge a\\} \\subseteq \\{M_t \\ge a\\}\\). For the second term, the reflection principle gives \\(\\mathbb{P}(M_t \\ge a, B_t \\le a) = \\mathbb{P}(B_t \\ge a)\\). Therefore \\(\\mathbb{P}(M_t \\ge a) = 2\\mathbb{P}(B_t \\ge a)\\). \\(\\square\\)</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="bm-max-process-viz"></div>

<h3>First Passage Time Distribution</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem 17.21 (First Passage Time Density)</div>
    <div class="env-body">
        <p>For \\(a > 0\\), the first passage time \\(\\tau_a\\) has density</p>
        \\[f_{\\tau_a}(t) = \\frac{a}{\\sqrt{2\\pi t^3}} \\exp\\left(-\\frac{a^2}{2t}\\right), \\quad t > 0.\\]
        <p>This is a special case of the <strong>inverse Gaussian distribution</strong>. Note that \\(\\mathbb{E}[\\tau_a] = \\infty\\), even though \\(\\mathbb{P}(\\tau_a < \\infty) = 1\\).</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>From the distribution of \\(M_t\\):</p>
        \\[\\mathbb{P}(\\tau_a \\le t) = \\mathbb{P}(M_t \\ge a) = 2\\left(1 - \\Phi\\left(\\frac{a}{\\sqrt{t}}\\right)\\right).\\]
        <p>Differentiating with respect to \\(t\\):</p>
        \\[f_{\\tau_a}(t) = \\frac{d}{dt} \\mathbb{P}(\\tau_a \\le t) = 2 \\phi\\left(\\frac{a}{\\sqrt{t}}\\right) \\cdot \\frac{a}{2t^{3/2}} = \\frac{a}{\\sqrt{2\\pi t^3}} e^{-a^2/(2t)}.\\]
        <p>where \\(\\phi\\) is the standard normal density. \\(\\square\\)</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 17.22 (Joint Density of \\((M_t, B_t)\\))</div>
    <div class="env-body">
        <p>The joint density of \\((M_t, B_t)\\) on the region \\(m > 0, x < m\\) is</p>
        \\[f_{M_t, B_t}(m, x) = \\frac{2(2m - x)}{\\sqrt{2\\pi t^3}} \\exp\\left(-\\frac{(2m - x)^2}{2t}\\right), \\quad m > 0, \\; x < m.\\]
        <p>This is obtained by differentiating the reflection principle identity with respect to both \\(a\\) and \\(b\\).</p>
    </div>
</div>
            `,
            visualizations: [
                {
                    id: 'bm-reflection-viz',
                    title: 'Reflection Principle Visualization',
                    description: 'See how a Brownian path reflected at its first passage time to level a creates a valid Brownian path, establishing the distributional identity.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, scale: 40, originX: 60, originY: 280});
                        var nSteps = 800;
                        var T = 8;
                        var dt = T / nSteps;
                        var a = 2.0;
                        var path = [];

                        function generatePath() {
                            path = [0];
                            for (var i = 1; i <= nSteps; i++) {
                                var z = 0;
                                for (var j = 0; j < 12; j++) z += Math.random();
                                z -= 6;
                                path.push(path[i - 1] + z * Math.sqrt(dt));
                            }
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var ctx = viz.ctx;

                            // Draw barrier level
                            var barrierY = viz.originY - a * viz.scale;
                            ctx.strokeStyle = viz.colors.yellow;
                            ctx.lineWidth = 1.5;
                            ctx.setLineDash([6, 4]);
                            ctx.beginPath();
                            ctx.moveTo(0, barrierY);
                            ctx.lineTo(viz.width, barrierY);
                            ctx.stroke();
                            ctx.setLineDash([]);
                            viz.screenText('a = ' + a.toFixed(1), viz.width - 40, barrierY - 10, viz.colors.yellow, 12);

                            // Find first passage time
                            var hitIdx = -1;
                            for (var i = 0; i <= nSteps; i++) {
                                if (path[i] >= a) { hitIdx = i; break; }
                            }

                            // Draw original path
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var i = 0; i <= nSteps; i++) {
                                var t = i * dt;
                                var sx = viz.originX + t * viz.scale;
                                var sy = viz.originY - path[i] * viz.scale;
                                if (i === 0) ctx.moveTo(sx, sy);
                                else ctx.lineTo(sx, sy);
                            }
                            ctx.stroke();

                            // Draw reflected path after hitting time
                            if (hitIdx >= 0) {
                                ctx.strokeStyle = viz.colors.red;
                                ctx.lineWidth = 2;
                                ctx.globalAlpha = 0.8;
                                ctx.beginPath();
                                for (var i = hitIdx; i <= nSteps; i++) {
                                    var t = i * dt;
                                    var reflected = 2 * a - path[i];
                                    var sx = viz.originX + t * viz.scale;
                                    var sy = viz.originY - reflected * viz.scale;
                                    if (i === hitIdx) ctx.moveTo(sx, sy);
                                    else ctx.lineTo(sx, sy);
                                }
                                ctx.stroke();
                                ctx.globalAlpha = 1.0;

                                // Mark hitting point
                                var hitT = hitIdx * dt;
                                viz.drawPoint(hitT, a, viz.colors.green, null, 5);
                                viz.screenText('tau_a', viz.originX + hitT * viz.scale, viz.originY - a * viz.scale - 14, viz.colors.green, 11);
                            }

                            var label = hitIdx >= 0 ? 'Blue: original   Red: reflected after tau_a' : 'Path has not reached level a';
                            viz.screenText(label, viz.width / 2, viz.height - 10, viz.colors.text, 11);
                        }

                        generatePath();

                        VizEngine.createSlider(controls, 'Level a', 0.5, 4.0, a, 0.1, function(v) {
                            a = v;
                            draw();
                        });

                        VizEngine.createButton(controls, 'New Path', function() {
                            generatePath();
                            draw();
                        });

                        draw();
                        return viz;
                    }
                },
                {
                    id: 'bm-max-process-viz',
                    title: 'Running Maximum Process',
                    description: 'Display a Brownian path together with its running maximum M_t and observe the distribution P(M_t >= a) = 2P(B_t >= a).',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, scale: 40, originX: 60, originY: 280});
                        var nSteps = 800;
                        var T = 8;
                        var dt = T / nSteps;
                        var path = [];
                        var maxPath = [];

                        function generatePath() {
                            path = [0];
                            maxPath = [0];
                            for (var i = 1; i <= nSteps; i++) {
                                var z = 0;
                                for (var j = 0; j < 12; j++) z += Math.random();
                                z -= 6;
                                path.push(path[i - 1] + z * Math.sqrt(dt));
                                maxPath.push(Math.max(maxPath[i - 1], path[i]));
                            }
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();
                            var ctx = viz.ctx;

                            // Draw running maximum
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var i = 0; i <= nSteps; i++) {
                                var t = i * dt;
                                var sx = viz.originX + t * viz.scale;
                                var sy = viz.originY - maxPath[i] * viz.scale;
                                if (i === 0) ctx.moveTo(sx, sy);
                                else ctx.lineTo(sx, sy);
                            }
                            ctx.stroke();

                            // Draw path
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            for (var i = 0; i <= nSteps; i++) {
                                var t = i * dt;
                                var sx = viz.originX + t * viz.scale;
                                var sy = viz.originY - path[i] * viz.scale;
                                if (i === 0) ctx.moveTo(sx, sy);
                                else ctx.lineTo(sx, sy);
                            }
                            ctx.stroke();

                            // Labels
                            viz.screenText('B_t (blue)   M_t = max B_s (orange)', viz.width / 2, viz.height - 10, viz.colors.text, 11);
                            viz.screenText('M_T = ' + maxPath[nSteps].toFixed(3) + ',  B_T = ' + path[nSteps].toFixed(3), viz.width / 2, 15, viz.colors.text, 12);
                        }

                        generatePath();

                        VizEngine.createButton(controls, 'New Path', function() {
                            generatePath();
                            draw();
                        });

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch17-ex11',
                    type: 'computation',
                    difficulty: 2,
                    title: 'Maximum Distribution',
                    question: 'Compute \\(\\mathbb{P}(\\max_{0 \\le s \\le 4} B_s \\ge 3)\\).',
                    hint: 'Use the formula \\(\\mathbb{P}(M_t \\ge a) = 2(1 - \\Phi(a/\\sqrt{t}))\\).',
                    solution: '\\(\\mathbb{P}(M_4 \\ge 3) = 2(1 - \\Phi(3/\\sqrt{4})) = 2(1 - \\Phi(3/2)) = 2(1 - \\Phi(1.5)) \\approx 2(1 - 0.9332) = 2(0.0668) = 0.1336\\).'
                },
                {
                    id: 'ch17-ex12',
                    type: 'proof',
                    difficulty: 3,
                    title: 'Reflection Principle Derivation',
                    question: 'Prove that \\(\\mathbb{P}(M_t \\ge a, B_t \\le b) = \\mathbb{P}(B_t \\ge 2a - b)\\) for \\(a > 0\\) and \\(b \\le a\\), using the strong Markov property.',
                    hint: 'At time \\(\\tau_a\\), reflect the post-hitting path about level \\(a\\). Show the reflected path is still a Brownian motion.',
                    solution: 'On the event \\(\\{M_t \\ge a\\}\\), the stopping time \\(\\tau_a \\le t\\). By the strong Markov property, \\((B_{\\tau_a + s} - a)_{s \\ge 0}\\) is a BM independent of \\(\\mathcal{F}_{\\tau_a}\\). By reflection symmetry, \\((a - B_{\\tau_a + s})_{s \\ge 0}\\) has the same law. Define \\(\\tilde{B}_s = 2a - B_{\\tau_a + s}\\) for \\(s \\ge 0\\). Then \\(\\{B_t \\le b\\} \\cap \\{\\tau_a \\le t\\}\\) corresponds to \\(\\{\\tilde{B}_{t - \\tau_a} \\ge 2a - b\\} \\cap \\{\\tau_a \\le t\\}\\). Since the reflected process has the same law: \\(\\mathbb{P}(M_t \\ge a, B_t \\le b) = \\mathbb{P}(M_t \\ge a, \\tilde{B}_t \\ge 2a - b) = \\mathbb{P}(\\tilde{B}_t \\ge 2a - b, M_t \\ge a)\\). But \\(\\{\\tilde{B}_t \\ge 2a - b\\}\\) with \\(2a - b \\ge a\\) implies \\(\\tilde{M}_t \\ge 2a - b \\ge a\\), so the constraint \\(M_t \\ge a\\) is automatic. Result: \\(\\mathbb{P}(M_t \\ge a, B_t \\le b) = \\mathbb{P}(B_t \\ge 2a - b)\\).'
                },
                {
                    id: 'ch17-ex13',
                    type: 'computation',
                    difficulty: 3,
                    title: 'First Passage Time',
                    question: 'Show that \\(\\mathbb{E}[\\tau_a] = \\infty\\) for all \\(a > 0\\), even though \\(\\mathbb{P}(\\tau_a < \\infty) = 1\\).',
                    hint: 'Compute \\(\\mathbb{P}(\\tau_a < \\infty) = \\lim_{t \\to \\infty} \\mathbb{P}(M_t \\ge a) = 1\\), and show the density \\(f_{\\tau_a}(t)\\) decays like \\(t^{-3/2}\\).',
                    solution: '\\(\\mathbb{P}(\\tau_a < \\infty) = \\lim_{t \\to \\infty} \\mathbb{P}(M_t \\ge a) = \\lim_{t \\to \\infty} 2(1 - \\Phi(a/\\sqrt{t})) = 2(1 - \\Phi(0)) = 2 \\cdot 1/2 = 1\\). So \\(\\tau_a\\) is a.s. finite. However, \\(f_{\\tau_a}(t) = \\frac{a}{\\sqrt{2\\pi}} t^{-3/2} e^{-a^2/(2t)} \\sim \\frac{a}{\\sqrt{2\\pi}} t^{-3/2}\\) for large \\(t\\). Thus \\(\\mathbb{E}[\\tau_a] = \\int_0^\\infty t \\cdot f_{\\tau_a}(t) dt \\sim \\int^\\infty t \\cdot t^{-3/2} dt = \\int^\\infty t^{-1/2} dt = \\infty\\).'
                }
            ]
        },

        // ============================================================
        // Section 5: Brownian Motion as a Martingale
        // ============================================================
        {
            id: 'ch17-sec05',
            title: 'Brownian Motion as a Martingale',
            content: `
<h2>Brownian Motion as a Martingale</h2>

<p>Brownian motion provides the most natural and important family of continuous-time martingales. We establish three fundamental martingale identities and explore their consequences.</p>

<h3>The Natural Filtration</h3>

<div class="env-block definition">
    <div class="env-title">Definition 17.23 (Natural Filtration)</div>
    <div class="env-body">
        <p>The <strong>natural filtration</strong> of Brownian motion is \\(\\mathcal{F}_t = \\sigma(B_s : 0 \\le s \\le t)\\), the sigma-algebra generated by the process up to time \\(t\\). We work with the filtration \\((\\mathcal{F}_t)_{t \\ge 0}\\), which satisfies the usual conditions after augmentation.</p>
    </div>
</div>

<h3>Three Fundamental Martingales</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem 17.24 (Brownian Motion is a Martingale)</div>
    <div class="env-body">
        <p>The process \\((B_t)_{t \\ge 0}\\) is a martingale with respect to \\((\\mathcal{F}_t)\\). That is, for \\(s \\le t\\),</p>
        \\[\\mathbb{E}[B_t \\mid \\mathcal{F}_s] = B_s.\\]
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>Write \\(B_t = B_s + (B_t - B_s)\\). Since \\(B_t - B_s\\) is independent of \\(\\mathcal{F}_s\\) and has mean zero:</p>
        \\[\\mathbb{E}[B_t \\mid \\mathcal{F}_s] = B_s + \\mathbb{E}[B_t - B_s \\mid \\mathcal{F}_s] = B_s + \\mathbb{E}[B_t - B_s] = B_s + 0 = B_s. \\quad \\square\\]
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 17.25 (Quadratic Compensation Martingale)</div>
    <div class="env-body">
        <p>The process \\((B_t^2 - t)_{t \\ge 0}\\) is a martingale with respect to \\((\\mathcal{F}_t)\\).</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>We compute \\(\\mathbb{E}[B_t^2 - t \\mid \\mathcal{F}_s]\\) for \\(s \\le t\\). Write \\(B_t = B_s + (B_t - B_s)\\):</p>
        \\[B_t^2 = B_s^2 + 2B_s(B_t - B_s) + (B_t - B_s)^2.\\]
        <p>Taking conditional expectations (using independence of \\(B_t - B_s\\) from \\(\\mathcal{F}_s\\)):</p>
        \\[\\mathbb{E}[B_t^2 \\mid \\mathcal{F}_s] = B_s^2 + 2B_s \\cdot 0 + (t - s) = B_s^2 + t - s.\\]
        <p>Therefore \\(\\mathbb{E}[B_t^2 - t \\mid \\mathcal{F}_s] = B_s^2 + t - s - t = B_s^2 - s\\). \\(\\square\\)</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 17.26 (Exponential Martingale)</div>
    <div class="env-body">
        <p>For any \\(\\theta \\in \\mathbb{R}\\), the process</p>
        \\[E_t(\\theta) = \\exp\\left(\\theta B_t - \\frac{\\theta^2 t}{2}\\right)\\]
        <p>is a martingale with respect to \\((\\mathcal{F}_t)\\).</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>For \\(s \\le t\\), write \\(B_t = B_s + (B_t - B_s)\\):</p>
        \\[E_t(\\theta) = \\exp\\left(\\theta B_s - \\frac{\\theta^2 s}{2}\\right) \\cdot \\exp\\left(\\theta(B_t - B_s) - \\frac{\\theta^2(t-s)}{2}\\right).\\]
        <p>The first factor is \\(\\mathcal{F}_s\\)-measurable. The second factor is independent of \\(\\mathcal{F}_s\\), so:</p>
        \\[\\mathbb{E}[E_t(\\theta) \\mid \\mathcal{F}_s] = E_s(\\theta) \\cdot \\mathbb{E}\\left[\\exp\\left(\\theta(B_t - B_s) - \\frac{\\theta^2(t-s)}{2}\\right)\\right].\\]
        <p>Since \\(B_t - B_s \\sim \\mathcal{N}(0, t-s)\\), the MGF gives \\(\\mathbb{E}[e^{\\theta(B_t - B_s)}] = e^{\\theta^2(t-s)/2}\\). The expectation equals 1, so \\(\\mathbb{E}[E_t(\\theta) \\mid \\mathcal{F}_s] = E_s(\\theta)\\). \\(\\square\\)</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Remark (Exponential Martingale and Girsanov)</div>
    <div class="env-body">
        <p>The exponential martingale \\(E_t(\\theta)\\) is the building block for the <strong>Girsanov theorem</strong>, which allows changing the drift of Brownian motion by a change of measure. Under the new measure \\(d\\mathbb{Q}/d\\mathbb{P}|_{\\mathcal{F}_t} = E_t(\\theta)\\), the process \\(\\tilde{B}_t = B_t - \\theta t\\) is a \\(\\mathbb{Q}\\)-Brownian motion. This is fundamental in mathematical finance for risk-neutral pricing.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="bm-bridge-viz"></div>

<h3>Connection to Harmonic Functions</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem 17.27 (Brownian Motion and Harmonic Functions)</div>
    <div class="env-body">
        <p>Let \\(D \\subset \\mathbb{R}^d\\) be a bounded domain and \\(f: \\partial D \\to \\mathbb{R}\\) continuous. If \\(B_t\\) is a \\(d\\)-dimensional Brownian motion started at \\(x \\in D\\), and \\(\\tau_D = \\inf\\{t \\ge 0 : B_t \\notin D\\}\\) is the exit time, then</p>
        \\[u(x) = \\mathbb{E}_x[f(B_{\\tau_D})]\\]
        <p>is the unique solution to the Dirichlet problem: \\(\\Delta u = 0\\) in \\(D\\), \\(u = f\\) on \\(\\partial D\\).</p>
    </div>
</div>

<div class="env-block intuition">
    <div class="env-title">Intuition (Probabilistic Interpretation of Harmonic Functions)</div>
    <div class="env-body">
        <p>A harmonic function at a point \\(x\\) equals the expected value of its boundary data, averaged over all possible Brownian escape routes from \\(x\\) to the boundary. This probabilistic representation connects PDE theory (Laplace equation) with stochastic processes, and is the starting point for the rich interplay between probability and potential theory.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 17.28 (Optional Stopping and Wald's Equation)</div>
    <div class="env-body">
        <p>Let \\(\\tau\\) be a stopping time with \\(\\mathbb{E}[\\tau] < \\infty\\). Since \\(B_t^2 - t\\) is a martingale, optional stopping gives (under appropriate integrability conditions):</p>
        \\[\\mathbb{E}[B_\\tau^2 - \\tau] = \\mathbb{E}[B_0^2 - 0] = 0,\\]
        <p>so \\(\\mathbb{E}[B_\\tau^2] = \\mathbb{E}[\\tau]\\). This is the continuous-time analog of Wald's second equation.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 17.29 (Gambler's Ruin via Brownian Motion)</div>
    <div class="env-body">
        <p>Let \\(\\tau = \\inf\\{t : B_t \\notin (-a, b)\\}\\) for \\(a, b > 0\\). Since \\(B_t\\) is a bounded martingale on \\([0, \\tau]\\), optional stopping gives \\(\\mathbb{E}[B_\\tau] = 0\\). Since \\(B_\\tau \\in \\{-a, b\\}\\):</p>
        \\[(-a) \\mathbb{P}(B_\\tau = -a) + b \\mathbb{P}(B_\\tau = b) = 0.\\]
        <p>Combined with \\(\\mathbb{P}(B_\\tau = -a) + \\mathbb{P}(B_\\tau = b) = 1\\), we get \\(\\mathbb{P}(B_\\tau = b) = \\frac{a}{a+b}\\).</p>
        <p>From the \\(B_t^2 - t\\) martingale: \\(\\mathbb{E}[\\tau] = \\mathbb{E}[B_\\tau^2] = a^2 \\cdot \\frac{b}{a+b} + b^2 \\cdot \\frac{a}{a+b} = ab\\).</p>
    </div>
</div>
            `,
            visualizations: [
                {
                    id: 'bm-bridge-viz',
                    title: 'Brownian Bridge and Martingale Properties',
                    description: 'Visualize the Brownian bridge (Brownian motion conditioned to return to 0 at time T) and observe the martingale behavior of B_t, B_t^2 - t, and the exponential martingale.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, scale: 40, originX: 60, originY: 200});
                        var nSteps = 500;
                        var T = 8;
                        var dt = T / nSteps;
                        var mode = 'bridge';

                        function gaussRandom() {
                            var z = 0;
                            for (var j = 0; j < 12; j++) z += Math.random();
                            return z - 6;
                        }

                        function generateBM() {
                            var p = [0];
                            for (var i = 1; i <= nSteps; i++) {
                                p.push(p[i - 1] + gaussRandom() * Math.sqrt(dt));
                            }
                            return p;
                        }

                        function generateBridge() {
                            var bm = generateBM();
                            var bridge = [];
                            var bT = bm[nSteps];
                            for (var i = 0; i <= nSteps; i++) {
                                var t = i * dt;
                                bridge.push(bm[i] - (t / T) * bT);
                            }
                            return bridge;
                        }

                        var path = [];
                        var secondPath = [];

                        function regenerate() {
                            if (mode === 'bridge') {
                                path = generateBridge();
                                secondPath = generateBridge();
                            } else if (mode === 'martingale') {
                                path = generateBM();
                                secondPath = [];
                                for (var i = 0; i <= nSteps; i++) {
                                    secondPath.push(path[i] * path[i] - i * dt);
                                }
                            } else {
                                path = generateBM();
                                var theta = 0.5;
                                secondPath = [];
                                for (var i = 0; i <= nSteps; i++) {
                                    var t = i * dt;
                                    secondPath.push(Math.exp(theta * path[i] - 0.5 * theta * theta * t));
                                }
                            }
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();
                            var ctx = viz.ctx;

                            // Draw first path
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var i = 0; i <= nSteps; i++) {
                                var t = i * dt;
                                var sx = viz.originX + t * viz.scale;
                                var sy = viz.originY - path[i] * viz.scale;
                                if (i === 0) ctx.moveTo(sx, sy);
                                else ctx.lineTo(sx, sy);
                            }
                            ctx.stroke();

                            // Draw second path if applicable
                            if (secondPath.length > 0) {
                                ctx.strokeStyle = viz.colors.orange;
                                ctx.lineWidth = 1.5;
                                ctx.beginPath();
                                for (var i = 0; i <= nSteps; i++) {
                                    var t = i * dt;
                                    var sx = viz.originX + t * viz.scale;
                                    var val = secondPath[i];
                                    if (Math.abs(val) > 10) { break; }
                                    var sy = viz.originY - val * viz.scale;
                                    if (i === 0) ctx.moveTo(sx, sy);
                                    else ctx.lineTo(sx, sy);
                                }
                                ctx.stroke();
                            }

                            var label = '';
                            if (mode === 'bridge') {
                                label = 'Brownian Bridge: B_t - (t/T)B_T  (two independent samples)';
                            } else if (mode === 'martingale') {
                                label = 'Blue: B_t   Orange: B_t^2 - t  (both martingales)';
                            } else {
                                label = 'Blue: B_t   Orange: exp(0.5 B_t - 0.125 t)  (exponential martingale)';
                            }
                            viz.screenText(label, viz.width / 2, viz.height - 10, viz.colors.text, 11);
                        }

                        VizEngine.createButton(controls, 'Brownian Bridge', function() {
                            mode = 'bridge';
                            regenerate();
                            draw();
                        });

                        VizEngine.createButton(controls, 'B_t^2 - t Martingale', function() {
                            mode = 'martingale';
                            regenerate();
                            draw();
                        });

                        VizEngine.createButton(controls, 'Exp Martingale', function() {
                            mode = 'exponential';
                            regenerate();
                            draw();
                        });

                        VizEngine.createButton(controls, 'New Sample', function() {
                            regenerate();
                            draw();
                        });

                        regenerate();
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch17-ex14',
                    type: 'proof',
                    difficulty: 2,
                    title: 'B_t is a Martingale',
                    question: 'Give a complete proof that \\((B_t)_{t \\ge 0}\\) is a martingale with respect to its natural filtration.',
                    hint: 'Decompose \\(B_t = B_s + (B_t - B_s)\\), use independence of increments, and verify the integrability condition.',
                    solution: 'First, \\(\\mathbb{E}[|B_t|] \\le \\sqrt{\\mathbb{E}[B_t^2]} = \\sqrt{t} < \\infty\\), so \\(B_t \\in L^1\\). For adaptedness, \\(B_t\\) is \\(\\mathcal{F}_t\\)-measurable by definition. For the martingale property with \\(s \\le t\\): \\(\\mathbb{E}[B_t | \\mathcal{F}_s] = \\mathbb{E}[B_s + (B_t - B_s) | \\mathcal{F}_s] = B_s + \\mathbb{E}[B_t - B_s | \\mathcal{F}_s]\\). Since \\(B_t - B_s\\) is independent of \\(\\mathcal{F}_s\\): \\(= B_s + \\mathbb{E}[B_t - B_s] = B_s + 0 = B_s\\).'
                },
                {
                    id: 'ch17-ex15',
                    type: 'proof',
                    difficulty: 3,
                    title: 'Exponential Martingale Verification',
                    question: 'Verify that \\(E_t(\\theta) = \\exp(\\theta B_t - \\theta^2 t/2)\\) is a martingale by computing \\(\\mathbb{E}[E_t(\\theta) | \\mathcal{F}_s]\\) directly.',
                    hint: 'Factor \\(E_t(\\theta) = E_s(\\theta) \\cdot \\exp(\\theta(B_t - B_s) - \\theta^2(t-s)/2)\\) and use the MGF of the normal distribution.',
                    solution: '\\(E_t(\\theta) = e^{\\theta B_s - \\theta^2 s/2} \\cdot e^{\\theta(B_t - B_s) - \\theta^2(t-s)/2}\\). The first factor is \\(\\mathcal{F}_s\\)-measurable. The second is independent of \\(\\mathcal{F}_s\\). So \\(\\mathbb{E}[E_t | \\mathcal{F}_s] = E_s(\\theta) \\cdot \\mathbb{E}[e^{\\theta(B_t - B_s) - \\theta^2(t-s)/2}] = E_s(\\theta) \\cdot e^{-\\theta^2(t-s)/2} \\cdot \\mathbb{E}[e^{\\theta Z \\sqrt{t-s}}]\\) where \\(Z \\sim \\mathcal{N}(0,1)\\). The MGF gives \\(\\mathbb{E}[e^{\\theta Z \\sqrt{t-s}}] = e^{\\theta^2(t-s)/2}\\). Thus the product equals 1 and \\(\\mathbb{E}[E_t | \\mathcal{F}_s] = E_s(\\theta)\\).'
                },
                {
                    id: 'ch17-ex16',
                    type: 'computation',
                    difficulty: 3,
                    title: 'Gambler\'s Ruin for Brownian Motion',
                    question: 'A Brownian motion starts at \\(B_0 = 0\\). Let \\(\\tau = \\inf\\{t : B_t = -2 \\text{ or } B_t = 5\\}\\). Find \\(\\mathbb{P}(B_\\tau = 5)\\) and \\(\\mathbb{E}[\\tau]\\).',
                    hint: 'Use optional stopping for \\(B_t\\) and \\(B_t^2 - t\\).',
                    solution: 'By optional stopping applied to the martingale \\(B_t\\): \\(0 = \\mathbb{E}[B_\\tau] = (-2)(1-p) + 5p\\), giving \\(p = \\mathbb{P}(B_\\tau = 5) = 2/7\\). By optional stopping applied to \\(B_t^2 - t\\): \\(0 = \\mathbb{E}[B_\\tau^2 - \\tau] = \\mathbb{E}[B_\\tau^2] - \\mathbb{E}[\\tau]\\). \\(\\mathbb{E}[B_\\tau^2] = 4 \\cdot 5/7 + 25 \\cdot 2/7 = 20/7 + 50/7 = 70/7 = 10\\). So \\(\\mathbb{E}[\\tau] = 10\\).'
                },
                {
                    id: 'ch17-ex17',
                    type: 'proof',
                    difficulty: 4,
                    title: 'Brownian Bridge Distribution',
                    question: 'Show that the Brownian bridge \\(X_t = B_t - t B_1\\) for \\(t \\in [0,1]\\) is a Gaussian process with \\(\\mathbb{E}[X_t] = 0\\) and \\(\\text{Cov}(X_s, X_t) = s(1-t)\\) for \\(0 \\le s \\le t \\le 1\\).',
                    hint: 'Compute the covariance using \\(\\text{Cov}(B_s, B_t) = \\min(s,t)\\) and linearity.',
                    solution: 'Since \\(X_t = B_t - tB_1\\) is a linear functional of the Gaussian process \\(B\\), it is Gaussian with mean \\(\\mathbb{E}[X_t] = 0 - t \\cdot 0 = 0\\). For \\(0 \\le s \\le t \\le 1\\): \\(\\text{Cov}(X_s, X_t) = \\text{Cov}(B_s - sB_1, B_t - tB_1) = \\text{Cov}(B_s, B_t) - t\\text{Cov}(B_s, B_1) - s\\text{Cov}(B_1, B_t) + st\\text{Var}(B_1) = \\min(s,t) - ts - st + st = s - st = s(1-t)\\).'
                }
            ]
        }
    ]
});
