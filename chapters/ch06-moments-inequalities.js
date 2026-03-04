window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch06',
    number: 6,
    title: 'Moments & Inequalities',
    subtitle: 'Variance, moment generating functions, and the classical probability inequalities',
    sections: [
        // ===== Section 1: Moments and Variance =====
        {
            id: 'ch06-sec01',
            title: 'Moments and Variance',
            content: `
<h2>Moments and Variance</h2>

<div class="env-block intuition">
    <div class="env-title">Chapter Overview</div>
    <div class="env-body">
        <p>The expectation \\(E[X]\\) tells us the "center" of a distribution, but says nothing about how spread out the distribution is. Two random variables can share the same mean yet behave very differently. This chapter develops the theory of moments, which quantify the shape of a distribution, and the classical inequalities that let us convert moment information into probabilistic bounds.</p>
    </div>
</div>

<p>Having established the Lebesgue integral and expectation in previous chapters, we now study the <strong>moments</strong> of a random variable, which capture increasingly fine information about the shape of a distribution.</p>

<div class="env-block definition">
    <div class="env-title">Definition 6.1 (k-th Moment)</div>
    <div class="env-body">
        <p>Let \\(X\\) be a random variable on \\((\\Omega, \\mathcal{F}, P)\\). The <strong>\\(k\\)-th moment</strong> of \\(X\\) (when it exists) is</p>
        \\[\\mu_k = E[X^k], \\quad k = 1, 2, 3, \\ldots\\]
        <p>The <strong>\\(k\\)-th central moment</strong> is</p>
        \\[\\mu_k' = E[(X - E[X])^k].\\]
        <p>We say "\\(X\\) has a finite \\(k\\)-th moment" if \\(E[|X|^k] < \\infty\\).</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Remark</div>
    <div class="env-body">
        <p>If \\(E[|X|^k] < \\infty\\) for some \\(k \\geq 1\\), then \\(E[|X|^j] < \\infty\\) for all \\(1 \\leq j \\leq k\\). This follows from Jensen's inequality (Section 4) applied to the convex function \\(t \\mapsto |t|^{k/j}\\), or simply from the inequality \\(|x|^j \\leq 1 + |x|^k\\).</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition 6.2 (Variance and Standard Deviation)</div>
    <div class="env-body">
        <p>The <strong>variance</strong> of \\(X\\) with \\(E[X^2] < \\infty\\) is the second central moment:</p>
        \\[\\operatorname{Var}(X) = E[(X - E[X])^2] = E[X^2] - (E[X])^2.\\]
        <p>The <strong>standard deviation</strong> is \\(\\sigma(X) = \\sqrt{\\operatorname{Var}(X)}\\).</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 6.3 (Properties of Variance)</div>
    <div class="env-body">
        <p>Let \\(X, Y\\) have finite second moments. Then:</p>
        <ol>
            <li>\\(\\operatorname{Var}(X) \\geq 0\\), with equality iff \\(X = E[X]\\) a.s.</li>
            <li>\\(\\operatorname{Var}(aX + b) = a^2 \\operatorname{Var}(X)\\) for constants \\(a, b\\).</li>
            <li>\\(\\operatorname{Var}(X + Y) = \\operatorname{Var}(X) + \\operatorname{Var}(Y) + 2\\operatorname{Cov}(X, Y)\\).</li>
            <li>If \\(X\\) and \\(Y\\) are independent, \\(\\operatorname{Var}(X + Y) = \\operatorname{Var}(X) + \\operatorname{Var}(Y)\\).</li>
        </ol>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>(1) Since \\((X - E[X])^2 \\geq 0\\), we have \\(E[(X-E[X])^2] \\geq 0\\). If \\(\\operatorname{Var}(X) = 0\\), then \\((X-E[X])^2 = 0\\) a.s., so \\(X = E[X]\\) a.s.</p>
        <p>(2) \\(\\operatorname{Var}(aX+b) = E[(aX+b - aE[X]-b)^2] = a^2 E[(X-E[X])^2]\\).</p>
        <p>(3) Expand \\(E[((X-E[X])+(Y-E[Y]))^2]\\) and use linearity of expectation.</p>
        <p>(4) If \\(X, Y\\) are independent, \\(\\operatorname{Cov}(X,Y) = E[XY] - E[X]E[Y] = 0\\). \\(\\square\\)</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition 6.4 (Covariance and Correlation)</div>
    <div class="env-body">
        <p>The <strong>covariance</strong> of \\(X\\) and \\(Y\\) is</p>
        \\[\\operatorname{Cov}(X, Y) = E[(X - E[X])(Y - E[Y])] = E[XY] - E[X]E[Y].\\]
        <p>The <strong>correlation coefficient</strong> (when \\(\\operatorname{Var}(X), \\operatorname{Var}(Y) > 0\\)) is</p>
        \\[\\rho(X, Y) = \\frac{\\operatorname{Cov}(X, Y)}{\\sqrt{\\operatorname{Var}(X)\\operatorname{Var}(Y)}}.\\]
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 6.5 (Cauchy-Schwarz Inequality for Expectations)</div>
    <div class="env-body">
        <p>If \\(E[X^2] < \\infty\\) and \\(E[Y^2] < \\infty\\), then</p>
        \\[(E[XY])^2 \\leq E[X^2] \\cdot E[Y^2],\\]
        <p>with equality iff \\(Y = aX\\) a.s. for some constant \\(a\\). As a consequence, \\(-1 \\leq \\rho(X,Y) \\leq 1\\).</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>For any \\(t \\in \\mathbb{R}\\), the quadratic \\(0 \\leq E[(X + tY)^2] = E[X^2] + 2tE[XY] + t^2E[Y^2]\\) is non-negative. A non-negative quadratic \\(at^2 + bt + c \\geq 0\\) requires \\(b^2 - 4ac \\leq 0\\), giving \\((2E[XY])^2 \\leq 4E[X^2]E[Y^2]\\). \\(\\square\\)</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 6.6 (Moments of Common Distributions)</div>
    <div class="env-body">
        <ul>
            <li><strong>Bernoulli(p):</strong> \\(E[X] = p\\), \\(\\operatorname{Var}(X) = p(1-p)\\).</li>
            <li><strong>Poisson(\\(\\lambda\\)):</strong> \\(E[X] = \\lambda\\), \\(\\operatorname{Var}(X) = \\lambda\\).</li>
            <li><strong>Normal(\\(\\mu, \\sigma^2\\)):</strong> \\(E[X] = \\mu\\), \\(\\operatorname{Var}(X) = \\sigma^2\\), skewness = 0, kurtosis = 3.</li>
            <li><strong>Exponential(\\(\\lambda\\)):</strong> \\(E[X] = 1/\\lambda\\), \\(\\operatorname{Var}(X) = 1/\\lambda^2\\).</li>
        </ul>
    </div>
</div>

<div class="viz-placeholder" data-viz="variance-spread-viz"></div>

<div class="viz-placeholder" data-viz="correlation-viz"></div>
            `,
            visualizations: [
                {
                    id: 'variance-spread-viz',
                    title: 'Variance as Spread',
                    description: 'Compare two normal distributions with the same mean but different variances. Adjust the variance to see how the spread changes.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, scale: 50, originX: 350, originY: 300});
                        var sigma1 = 0.5;
                        var sigma2 = 1.5;

                        function gaussPdf(x, mu, sigma) {
                            return Math.exp(-0.5 * ((x - mu) / sigma) * ((x - mu) / sigma)) / (sigma * Math.sqrt(2 * Math.PI));
                        }

                        function draw() {
                            viz.clear();
                            viz.screenText('Variance Controls the Spread', viz.width / 2, 20, viz.colors.white, 15);

                            var ctx = viz.ctx;
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.moveTo(20, viz.originY);
                            ctx.lineTo(viz.width - 20, viz.originY);
                            ctx.stroke();

                            for (var tick = -3; tick <= 3; tick++) {
                                var sx = viz.originX + tick * viz.scale;
                                ctx.fillStyle = viz.colors.text;
                                ctx.font = '11px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.textBaseline = 'top';
                                ctx.fillText(tick.toString(), sx, viz.originY + 5);
                            }

                            // Draw first distribution
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            var started = false;
                            for (var i = 0; i <= 300; i++) {
                                var x = -4 + 8 * i / 300;
                                var y = gaussPdf(x, 0, sigma1);
                                var sx = viz.originX + x * viz.scale;
                                var sy = viz.originY - y * viz.scale * 5;
                                if (!started) { ctx.moveTo(sx, sy); started = true; }
                                else { ctx.lineTo(sx, sy); }
                            }
                            ctx.stroke();

                            // Shade first distribution
                            ctx.fillStyle = viz.colors.blue + '25';
                            ctx.beginPath();
                            ctx.moveTo(viz.originX - 4 * viz.scale, viz.originY);
                            for (var i = 0; i <= 300; i++) {
                                var x = -4 + 8 * i / 300;
                                var y = gaussPdf(x, 0, sigma1);
                                ctx.lineTo(viz.originX + x * viz.scale, viz.originY - y * viz.scale * 5);
                            }
                            ctx.lineTo(viz.originX + 4 * viz.scale, viz.originY);
                            ctx.closePath();
                            ctx.fill();

                            // Draw second distribution
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            started = false;
                            for (var i = 0; i <= 300; i++) {
                                var x = -4 + 8 * i / 300;
                                var y = gaussPdf(x, 0, sigma2);
                                var sx = viz.originX + x * viz.scale;
                                var sy = viz.originY - y * viz.scale * 5;
                                if (!started) { ctx.moveTo(sx, sy); started = true; }
                                else { ctx.lineTo(sx, sy); }
                            }
                            ctx.stroke();

                            // Shade second distribution
                            ctx.fillStyle = viz.colors.orange + '25';
                            ctx.beginPath();
                            ctx.moveTo(viz.originX - 4 * viz.scale, viz.originY);
                            for (var i = 0; i <= 300; i++) {
                                var x = -4 + 8 * i / 300;
                                var y = gaussPdf(x, 0, sigma2);
                                ctx.lineTo(viz.originX + x * viz.scale, viz.originY - y * viz.scale * 5);
                            }
                            ctx.lineTo(viz.originX + 4 * viz.scale, viz.originY);
                            ctx.closePath();
                            ctx.fill();

                            // Labels
                            viz.screenText('N(0, ' + (sigma1 * sigma1).toFixed(2) + ')', viz.width / 2 - 120, 55, viz.colors.blue, 13);
                            viz.screenText('N(0, ' + (sigma2 * sigma2).toFixed(2) + ')', viz.width / 2 + 120, 55, viz.colors.orange, 13);
                            viz.screenText('Var = ' + (sigma1 * sigma1).toFixed(2), viz.width / 2 - 120, 75, viz.colors.blue, 12);
                            viz.screenText('Var = ' + (sigma2 * sigma2).toFixed(2), viz.width / 2 + 120, 75, viz.colors.orange, 12);
                        }

                        VizEngine.createSlider(controls, 'sigma1', 0.2, 2.5, sigma1, 0.1, function(v) { sigma1 = v; draw(); });
                        VizEngine.createSlider(controls, 'sigma2', 0.2, 2.5, sigma2, 0.1, function(v) { sigma2 = v; draw(); });
                        draw();
                        return viz;
                    }
                },
                {
                    id: 'correlation-viz',
                    title: 'Correlation Coefficient',
                    description: 'Visualize how the correlation coefficient rho measures linear dependence. Adjust rho to see the joint scatter change from negative to positive correlation.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, scale: 60, originX: 350, originY: 200});
                        var rho = 0.7;
                        var nPoints = 200;
                        var points = [];

                        function generatePoints() {
                            points = [];
                            for (var i = 0; i < nPoints; i++) {
                                var u1 = Math.random();
                                var u2 = Math.random();
                                var z1 = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
                                var z2 = Math.sqrt(-2 * Math.log(u1)) * Math.sin(2 * Math.PI * u2);
                                var x = z1;
                                var y = rho * z1 + Math.sqrt(1 - rho * rho) * z2;
                                points.push([x, y]);
                            }
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();
                            viz.screenText('Correlation: rho = ' + rho.toFixed(2), viz.width / 2, 20, viz.colors.white, 15);

                            for (var i = 0; i < points.length; i++) {
                                var c = rho > 0 ? viz.colors.blue : (rho < 0 ? viz.colors.red : viz.colors.text);
                                viz.drawPoint(points[i][0], points[i][1], c + '88', null, 3);
                            }

                            // Draw regression line
                            if (Math.abs(rho) > 0.01) {
                                viz.drawFunction(function(x) { return rho * x; }, -3, 3, viz.colors.teal, 2);
                                viz.screenText('y = ' + rho.toFixed(2) + 'x', viz.width - 80, viz.originY - 40, viz.colors.teal, 12);
                            }
                        }

                        VizEngine.createSlider(controls, 'rho', -0.99, 0.99, rho, 0.01, function(v) {
                            rho = v;
                            generatePoints();
                            draw();
                        });
                        VizEngine.createButton(controls, 'Resample', function() {
                            generatePoints();
                            draw();
                        });

                        generatePoints();
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch06-ex01',
                    type: 'proof',
                    difficulty: 2,
                    title: 'Variance Shortcut Formula',
                    question: 'Prove that Var(X) = E[X^2] - (E[X])^2 directly from the definition Var(X) = E[(X - E[X])^2].',
                    hint: 'Expand the square and use linearity of expectation.',
                    solution: 'Var(X) = E[(X - mu)^2] = E[X^2 - 2mu X + mu^2] = E[X^2] - 2mu E[X] + mu^2 = E[X^2] - 2mu^2 + mu^2 = E[X^2] - mu^2.'
                },
                {
                    id: 'ch06-ex02',
                    type: 'calculation',
                    difficulty: 2,
                    title: 'Variance of a Uniform Random Variable',
                    question: 'Let X ~ Uniform[a, b]. Compute E[X], E[X^2], and Var(X).',
                    hint: 'Use the density f(x) = 1/(b-a) on [a,b].',
                    solution: 'E[X] = (a+b)/2, E[X^2] = (a^2 + ab + b^2)/3, Var(X) = (b-a)^2/12.'
                },
                {
                    id: 'ch06-ex03',
                    type: 'proof',
                    difficulty: 3,
                    title: 'Cauchy-Schwarz for Covariance',
                    question: 'Using the Cauchy-Schwarz inequality, show that |Cov(X,Y)| <= sqrt(Var(X)) sqrt(Var(Y)), and hence |rho(X,Y)| <= 1.',
                    hint: 'Apply Cauchy-Schwarz to the centered variables X - E[X] and Y - E[Y].',
                    solution: 'Let U = X - E[X], V = Y - E[Y]. By Cauchy-Schwarz, (E[UV])^2 <= E[U^2] E[V^2], which gives |Cov(X,Y)|^2 <= Var(X) Var(Y).'
                },
                {
                    id: 'ch06-ex04',
                    type: 'calculation',
                    difficulty: 2,
                    title: 'Covariance Under Independence',
                    question: 'Let X ~ Bernoulli(1/2) and Y = 2X - 1. Are X and Y uncorrelated? Are they independent?',
                    hint: 'Compute Cov(X,Y) directly. Then check whether P(X=1, Y=1) = P(X=1)P(Y=1).',
                    solution: 'Cov(X,Y) = Cov(X, 2X-1) = 2Var(X) = 2(1/4) = 1/2 != 0. So they are correlated (and therefore not independent either).'
                }
            ]
        },

        // ===== Section 2: Moment Generating Functions =====
        {
            id: 'ch06-sec02',
            title: 'Moment Generating Functions',
            content: `
<h2>Moment Generating Functions</h2>

<p>While individual moments describe specific features of a distribution, the <strong>moment generating function</strong> (MGF) packages all moments into a single analytic object. When it exists, the MGF uniquely determines the distribution and provides a powerful computational tool.</p>

<div class="env-block definition">
    <div class="env-title">Definition 6.7 (Moment Generating Function)</div>
    <div class="env-body">
        <p>The <strong>moment generating function</strong> of a random variable \\(X\\) is</p>
        \\[M_X(t) = E[e^{tX}], \\quad t \\in \\mathbb{R},\\]
        <p>defined on the set \\(\\{t \\in \\mathbb{R} : E[e^{tX}] < \\infty\\}\\). We say the MGF <em>exists</em> if there is some \\(\\delta > 0\\) such that \\(M_X(t) < \\infty\\) for all \\(|t| < \\delta\\).</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 6.8 (MGF Generates Moments)</div>
    <div class="env-body">
        <p>If the MGF of \\(X\\) exists in a neighborhood of 0, then all moments of \\(X\\) are finite, and</p>
        \\[E[X^k] = M_X^{(k)}(0) = \\left.\\frac{d^k}{dt^k} M_X(t)\\right|_{t=0}.\\]
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof (sketch)</div>
    <div class="env-body">
        <p>Since \\(e^{tX} = \\sum_{k=0}^\\infty \\frac{(tX)^k}{k!}\\), and the series converges in a neighborhood of \\(t=0\\), we can differentiate under the expectation (justified by dominated convergence, since \\(M_X\\) is finite in a neighborhood). The \\(k\\)-th derivative at \\(t=0\\) picks out the \\(k\\)-th moment:</p>
        \\[M_X^{(k)}(0) = E\\left[\\left.\\frac{d^k}{dt^k} e^{tX}\\right|_{t=0}\\right] = E[X^k]. \\quad \\square\\]
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 6.9 (Uniqueness of the MGF)</div>
    <div class="env-body">
        <p>If \\(M_X(t) = M_Y(t)\\) for all \\(t\\) in some open interval containing 0, then \\(X\\) and \\(Y\\) have the same distribution, i.e., \\(F_X = F_Y\\).</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Remark</div>
    <div class="env-body">
        <p>The uniqueness theorem fails if the MGF only exists at \\(t = 0\\). The log-normal distribution is a classic example of a distribution that is not determined by its moments (although its MGF does not exist for \\(t \\neq 0\\)).</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 6.10 (MGF of Independent Sums)</div>
    <div class="env-body">
        <p>If \\(X\\) and \\(Y\\) are independent random variables with MGFs that exist in a neighborhood of 0, then</p>
        \\[M_{X+Y}(t) = M_X(t) \\cdot M_Y(t).\\]
        <p>More generally, for independent \\(X_1, \\ldots, X_n\\):</p>
        \\[M_{X_1 + \\cdots + X_n}(t) = \\prod_{i=1}^n M_{X_i}(t).\\]
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 6.11 (MGFs of Common Distributions)</div>
    <div class="env-body">
        <ul>
            <li><strong>Bernoulli(p):</strong> \\(M_X(t) = 1 - p + pe^t\\).</li>
            <li><strong>Poisson(\\(\\lambda\\)):</strong> \\(M_X(t) = \\exp(\\lambda(e^t - 1))\\).</li>
            <li><strong>Normal(\\(\\mu, \\sigma^2\\)):</strong> \\(M_X(t) = \\exp(\\mu t + \\sigma^2 t^2 / 2)\\).</li>
            <li><strong>Exponential(\\(\\lambda\\)):</strong> \\(M_X(t) = \\frac{\\lambda}{\\lambda - t}\\) for \\(t < \\lambda\\).</li>
        </ul>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 6.12 (Sum of Independent Normals via MGF)</div>
    <div class="env-body">
        <p>Let \\(X \\sim N(\\mu_1, \\sigma_1^2)\\) and \\(Y \\sim N(\\mu_2, \\sigma_2^2)\\) be independent. Then:</p>
        \\[M_{X+Y}(t) = e^{\\mu_1 t + \\sigma_1^2 t^2/2} \\cdot e^{\\mu_2 t + \\sigma_2^2 t^2/2} = e^{(\\mu_1+\\mu_2)t + (\\sigma_1^2+\\sigma_2^2)t^2/2}.\\]
        <p>By uniqueness, \\(X + Y \\sim N(\\mu_1 + \\mu_2, \\sigma_1^2 + \\sigma_2^2)\\).</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="mgf-viz"></div>
            `,
            visualizations: [
                {
                    id: 'mgf-viz',
                    title: 'Moment Generating Function and Its Derivatives',
                    description: 'Explore the MGF of a normal distribution. The value of the k-th derivative at t=0 gives the k-th moment.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, scale: 40, originX: 350, originY: 280});
                        var mu = 1.0;
                        var sigma = 1.0;

                        function mgf(t) {
                            return Math.exp(mu * t + sigma * sigma * t * t / 2);
                        }

                        function mgfPrime(t) {
                            return (mu + sigma * sigma * t) * mgf(t);
                        }

                        function mgfDoublePrime(t) {
                            return (sigma * sigma + (mu + sigma * sigma * t) * (mu + sigma * sigma * t)) * mgf(t);
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();
                            viz.screenText('MGF of N(' + mu.toFixed(1) + ', ' + (sigma * sigma).toFixed(1) + ')', viz.width / 2, 20, viz.colors.white, 15);

                            // Draw MGF
                            viz.drawFunction(mgf, -3, 2.5, viz.colors.blue, 2.5);

                            // Mark M(0) = 1
                            viz.drawPoint(0, mgf(0), viz.colors.green, 'M(0) = 1', 5);

                            // Mark M\'(0) = mu = E[X]
                            var m1 = mgfPrime(0);
                            viz.drawPoint(0, 0, viz.colors.orange, null, 0);
                            viz.screenText("M'(0) = E[X] = " + m1.toFixed(2), viz.width - 120, 60, viz.colors.orange, 12);

                            // Mark M\'\'(0) = E[X^2]
                            var m2 = mgfDoublePrime(0);
                            viz.screenText("M''(0) = E[X^2] = " + m2.toFixed(2), viz.width - 120, 80, viz.colors.teal, 12);
                            viz.screenText("Var = E[X^2] - (E[X])^2 = " + (m2 - m1 * m1).toFixed(2), viz.width - 150, 100, viz.colors.purple, 12);

                            // Draw tangent at t=0
                            viz.drawFunction(function(t) { return 1 + m1 * t; }, -2, 2, viz.colors.orange, 1.5);

                            // Legend
                            viz.screenText('Blue: M(t) = E[e^tX]', 100, 360, viz.colors.blue, 11);
                            viz.screenText('Orange: tangent at t=0 (slope = E[X])', 100, 378, viz.colors.orange, 11);
                        }

                        VizEngine.createSlider(controls, 'mu', -2, 3, mu, 0.1, function(v) { mu = v; draw(); });
                        VizEngine.createSlider(controls, 'sigma', 0.3, 2.5, sigma, 0.1, function(v) { sigma = v; draw(); });
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch06-ex05',
                    type: 'calculation',
                    difficulty: 2,
                    title: 'MGF of the Bernoulli',
                    question: 'Let X ~ Bernoulli(p). Derive the MGF M_X(t) and use it to verify E[X] = p and Var(X) = p(1-p).',
                    hint: 'M_X(t) = E[e^tX] = (1-p)e^0 + p e^t. Differentiate.',
                    solution: 'M_X(t) = 1-p+pe^t. M\'(t) = pe^t, so E[X] = M\'(0) = p. M\'\'(t) = pe^t, so E[X^2] = p. Var = p - p^2 = p(1-p).'
                },
                {
                    id: 'ch06-ex06',
                    type: 'calculation',
                    difficulty: 3,
                    title: 'MGF of a Sum of Poissons',
                    question: 'Let X_1 ~ Poisson(lambda_1) and X_2 ~ Poisson(lambda_2) be independent. Use MGFs to show X_1 + X_2 ~ Poisson(lambda_1 + lambda_2).',
                    hint: 'Multiply the MGFs and use uniqueness.',
                    solution: 'M_{X_1+X_2}(t) = exp(lambda_1(e^t-1)) exp(lambda_2(e^t-1)) = exp((lambda_1+lambda_2)(e^t-1)), which is the MGF of Poisson(lambda_1+lambda_2). By uniqueness, X_1+X_2 ~ Poisson(lambda_1+lambda_2).'
                },
                {
                    id: 'ch06-ex07',
                    type: 'proof',
                    difficulty: 3,
                    title: 'Cumulant Generating Function',
                    question: 'The cumulant generating function is K_X(t) = log M_X(t). Show that K\'(0) = E[X] and K\'\'(0) = Var(X). (Thus the cumulant generating function separates mean and variance more cleanly than the MGF.)',
                    hint: 'Use the chain rule: K\'(t) = M\'(t)/M(t), and differentiate again.',
                    solution: 'K\'(t) = M\'(t)/M(t). At t=0: K\'(0) = M\'(0)/M(0) = E[X]/1 = E[X]. Then K\'\'(t) = [M\'\'(t)M(t) - (M\'(t))^2]/M(t)^2. At t=0: K\'\'(0) = E[X^2] - (E[X])^2 = Var(X).'
                }
            ]
        },

        // ===== Section 3: Markov and Chebyshev Inequalities =====
        {
            id: 'ch06-sec03',
            title: 'Markov and Chebyshev Inequalities',
            content: `
<h2>Markov and Chebyshev Inequalities</h2>

<p>We now turn to the classical <strong>probability inequalities</strong>, which allow us to bound tail probabilities using moment information. These inequalities are fundamental tools throughout probability and statistics.</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 6.13 (Markov's Inequality)</div>
    <div class="env-body">
        <p>Let \\(X\\) be a non-negative random variable with \\(E[X] < \\infty\\). Then for any \\(a > 0\\),</p>
        \\[P(X \\geq a) \\leq \\frac{E[X]}{a}.\\]
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>Since \\(X \\geq 0\\), we have \\(X \\geq a \\cdot \\mathbf{1}_{\\{X \\geq a\\}}\\). Taking expectations:</p>
        \\[E[X] \\geq E[a \\cdot \\mathbf{1}_{\\{X \\geq a\\}}] = a \\cdot P(X \\geq a).\\]
        <p>Dividing by \\(a > 0\\) gives the result. \\(\\square\\)</p>
    </div>
</div>

<div class="env-block intuition">
    <div class="env-title">Intuition</div>
    <div class="env-body">
        <p>Markov's inequality says: a non-negative random variable cannot be "large" too often, because that would inflate its expectation. If \\(E[X] = 1\\), then \\(P(X \\geq 100) \\leq 1/100\\). The bound uses only the first moment, so it is very general but often loose.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 6.14 (Tightness of Markov)</div>
    <div class="env-body">
        <p>Let \\(X\\) take value \\(a\\) with probability \\(E[X]/a\\) and value 0 otherwise. Then \\(P(X \\geq a) = E[X]/a\\), achieving equality in Markov's inequality. So the bound is tight: no improvement is possible using only the first moment.</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 6.15 (Chebyshev's Inequality)</div>
    <div class="env-body">
        <p>Let \\(X\\) have finite variance. Then for any \\(k > 0\\),</p>
        \\[P(|X - E[X]| \\geq k) \\leq \\frac{\\operatorname{Var}(X)}{k^2}.\\]
        <p>Equivalently, \\(P(|X - \\mu| \\geq k\\sigma) \\leq 1/k^2\\), where \\(\\mu = E[X]\\) and \\(\\sigma^2 = \\operatorname{Var}(X)\\).</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>Apply Markov's inequality to the non-negative random variable \\((X - E[X])^2\\):</p>
        \\[P(|X - E[X]| \\geq k) = P((X - E[X])^2 \\geq k^2) \\leq \\frac{E[(X - E[X])^2]}{k^2} = \\frac{\\operatorname{Var}(X)}{k^2}. \\quad \\square\\]
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Remark (One-Sided Chebyshev: Cantelli's Inequality)</div>
    <div class="env-body">
        <p>For a one-sided bound, Cantelli's inequality gives: for \\(t > 0\\),</p>
        \\[P(X - E[X] \\geq t) \\leq \\frac{\\sigma^2}{\\sigma^2 + t^2}.\\]
        <p>This is tighter than Chebyshev/2 because it uses the one-sided structure.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 6.16 (Weak Law via Chebyshev)</div>
    <div class="env-body">
        <p>Let \\(X_1, X_2, \\ldots\\) be i.i.d. with mean \\(\\mu\\) and variance \\(\\sigma^2 < \\infty\\). Set \\(\\bar{X}_n = \\frac{1}{n}\\sum_{i=1}^n X_i\\). By Chebyshev:</p>
        \\[P(|\\bar{X}_n - \\mu| \\geq \\epsilon) \\leq \\frac{\\operatorname{Var}(\\bar{X}_n)}{\\epsilon^2} = \\frac{\\sigma^2}{n\\epsilon^2} \\to 0 \\text{ as } n \\to \\infty.\\]
        <p>This proves the <strong>Weak Law of Large Numbers</strong> under the finite-variance assumption.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="markov-viz"></div>

<div class="viz-placeholder" data-viz="chebyshev-viz"></div>
            `,
            visualizations: [
                {
                    id: 'markov-viz',
                    title: 'Markov Inequality: Bound vs Reality',
                    description: 'Compare the Markov bound E[X]/a with the actual tail probability P(X >= a) for an exponential distribution.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, scale: 50, originX: 80, originY: 300});
                        var lambda = 1.0;

                        function draw() {
                            viz.clear();
                            viz.screenText("Markov's Inequality: P(X >= a) <= E[X]/a", viz.width / 2, 20, viz.colors.white, 15);
                            viz.screenText('X ~ Exp(' + lambda.toFixed(1) + '),  E[X] = ' + (1 / lambda).toFixed(2), viz.width / 2, 42, viz.colors.text, 12);

                            var ctx = viz.ctx;
                            // Draw axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.moveTo(viz.originX, viz.originY);
                            ctx.lineTo(viz.width - 20, viz.originY);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(viz.originX, viz.originY);
                            ctx.lineTo(viz.originX, 55);
                            ctx.stroke();

                            // Axis labels
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var tick = 1; tick <= 10; tick++) {
                                var sx = viz.originX + tick * viz.scale;
                                if (sx < viz.width - 20) {
                                    ctx.fillText(tick.toString(), sx, viz.originY + 5);
                                }
                            }
                            ctx.textAlign = 'right';
                            ctx.textBaseline = 'middle';
                            for (var y = 0.2; y <= 1.01; y += 0.2) {
                                var sy = viz.originY - y * 240;
                                ctx.fillText(y.toFixed(1), viz.originX - 6, sy);
                                ctx.strokeStyle = viz.colors.grid;
                                ctx.lineWidth = 0.5;
                                ctx.beginPath();
                                ctx.moveTo(viz.originX, sy);
                                ctx.lineTo(viz.width - 20, sy);
                                ctx.stroke();
                            }

                            // Actual tail probability P(X >= a) = e^{-lambda*a}
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            var started = false;
                            for (var i = 0; i <= 300; i++) {
                                var a = 0.01 + 10 * i / 300;
                                var p = Math.exp(-lambda * a);
                                var sx = viz.originX + a * viz.scale;
                                var sy = viz.originY - p * 240;
                                if (sx > viz.width - 20) break;
                                if (!started) { ctx.moveTo(sx, sy); started = true; }
                                else { ctx.lineTo(sx, sy); }
                            }
                            ctx.stroke();

                            // Markov bound: E[X]/a = 1/(lambda * a)
                            ctx.strokeStyle = viz.colors.red;
                            ctx.lineWidth = 2.5;
                            ctx.setLineDash([6, 4]);
                            ctx.beginPath();
                            started = false;
                            for (var i = 0; i <= 300; i++) {
                                var a = 0.01 + 10 * i / 300;
                                var bound = 1 / (lambda * a);
                                if (bound > 1.1) continue;
                                var sx = viz.originX + a * viz.scale;
                                var sy = viz.originY - Math.min(bound, 1.0) * 240;
                                if (sx > viz.width - 20) break;
                                if (!started) { ctx.moveTo(sx, sy); started = true; }
                                else { ctx.lineTo(sx, sy); }
                            }
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Legend
                            viz.screenText('Actual: P(X >= a)', viz.width - 130, viz.originY - 260, viz.colors.blue, 12);
                            viz.screenText('Markov bound: E[X]/a', viz.width - 130, viz.originY - 242, viz.colors.red, 12);
                            viz.screenText('a', viz.width - 30, viz.originY + 5, viz.colors.text, 12);
                        }

                        VizEngine.createSlider(controls, 'lambda', 0.3, 3.0, lambda, 0.1, function(v) { lambda = v; draw(); });
                        draw();
                        return viz;
                    }
                },
                {
                    id: 'chebyshev-viz',
                    title: 'Chebyshev Inequality with Adjustable Distribution',
                    description: 'Compare the Chebyshev bound 1/k^2 with the actual probability P(|X - mu| >= k sigma) for various distributions.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, scale: 50, originX: 100, originY: 300});

                        function draw() {
                            viz.clear();
                            viz.screenText("Chebyshev: P(|X - mu| >= k sigma) <= 1/k^2", viz.width / 2, 20, viz.colors.white, 15);

                            var ctx = viz.ctx;
                            // Axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.moveTo(viz.originX, viz.originY);
                            ctx.lineTo(viz.width - 20, viz.originY);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(viz.originX, viz.originY);
                            ctx.lineTo(viz.originX, 50);
                            ctx.stroke();

                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var tick = 1; tick <= 6; tick++) {
                                var sx = viz.originX + tick * 80;
                                if (sx < viz.width - 20) {
                                    ctx.fillText(tick.toString(), sx, viz.originY + 5);
                                }
                            }
                            ctx.textAlign = 'right';
                            ctx.textBaseline = 'middle';
                            for (var y = 0.2; y <= 1.01; y += 0.2) {
                                var sy = viz.originY - y * 230;
                                ctx.fillText(y.toFixed(1), viz.originX - 6, sy);
                            }
                            viz.screenText('k (in units of sigma)', viz.width / 2, viz.originY + 22, viz.colors.text, 11);

                            // Chebyshev bound: 1/k^2
                            ctx.strokeStyle = viz.colors.red;
                            ctx.lineWidth = 2.5;
                            ctx.setLineDash([6, 4]);
                            ctx.beginPath();
                            var started = false;
                            for (var i = 0; i <= 300; i++) {
                                var k = 1 + 5 * i / 300;
                                var bound = 1 / (k * k);
                                var sx = viz.originX + k * 80;
                                var sy = viz.originY - bound * 230;
                                if (sx > viz.width - 20) break;
                                if (!started) { ctx.moveTo(sx, sy); started = true; }
                                else { ctx.lineTo(sx, sy); }
                            }
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Actual for Normal: P(|Z| >= k) = 2(1 - Phi(k))
                            // Use approximation: erfc
                            function normalTail(k) {
                                // Approximation of 2*(1 - Phi(k))
                                var t = 1 / (1 + 0.2316419 * k);
                                var d = 0.3989422804014327;
                                var p = d * Math.exp(-k * k / 2) * (0.319381530 * t - 0.356563782 * t * t + 1.781477937 * t * t * t - 1.821255978 * t * t * t * t + 1.330274429 * t * t * t * t * t);
                                return 2 * p;
                            }

                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            started = false;
                            for (var i = 0; i <= 300; i++) {
                                var k = 1 + 5 * i / 300;
                                var p = normalTail(k);
                                var sx = viz.originX + k * 80;
                                var sy = viz.originY - p * 230;
                                if (sx > viz.width - 20) break;
                                if (!started) { ctx.moveTo(sx, sy); started = true; }
                                else { ctx.lineTo(sx, sy); }
                            }
                            ctx.stroke();

                            // Actual for Uniform[-1,1]: P(|X|>=k*sigma), sigma=1/sqrt(3)
                            // |X| >= k/sqrt(3). If k/sqrt(3) >= 1, probability is 0.
                            ctx.strokeStyle = viz.colors.teal;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            started = false;
                            var sigU = 1 / Math.sqrt(3);
                            for (var i = 0; i <= 300; i++) {
                                var k = 1 + 5 * i / 300;
                                var threshold = k * sigU;
                                var p2 = threshold >= 1 ? 0 : 1 - threshold;
                                var sx = viz.originX + k * 80;
                                var sy = viz.originY - p2 * 230;
                                if (sx > viz.width - 20) break;
                                if (!started) { ctx.moveTo(sx, sy); started = true; }
                                else { ctx.lineTo(sx, sy); }
                            }
                            ctx.stroke();

                            // Legend
                            viz.screenText('Chebyshev bound: 1/k^2', viz.width - 130, 60, viz.colors.red, 12);
                            viz.screenText('Normal (exact)', viz.width - 130, 78, viz.colors.blue, 12);
                            viz.screenText('Uniform[-1,1] (exact)', viz.width - 130, 96, viz.colors.teal, 12);
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch06-ex08',
                    type: 'proof',
                    difficulty: 2,
                    title: 'Markov for Higher Moments',
                    question: 'Show that for any random variable X and p > 0, P(|X| >= a) <= E[|X|^p] / a^p. (This is the "generalized Markov inequality.")',
                    hint: 'Apply the standard Markov inequality to the non-negative random variable |X|^p.',
                    solution: 'P(|X| >= a) = P(|X|^p >= a^p) <= E[|X|^p]/a^p by Markov applied to the non-negative r.v. |X|^p with threshold a^p.'
                },
                {
                    id: 'ch06-ex09',
                    type: 'calculation',
                    difficulty: 2,
                    title: 'Chebyshev for the Sample Mean',
                    question: 'Suppose X_1, ..., X_n are i.i.d. with E[X_i] = 5 and Var(X_i) = 4. Use Chebyshev to bound P(|X_bar_n - 5| >= 1) for n = 100.',
                    hint: 'Var(X_bar_n) = Var(X_i)/n.',
                    solution: 'Var(X_bar_100) = 4/100 = 0.04. By Chebyshev: P(|X_bar - 5| >= 1) <= 0.04/1 = 0.04.'
                },
                {
                    id: 'ch06-ex10',
                    type: 'proof',
                    difficulty: 3,
                    title: 'Cantelli (One-Sided Chebyshev)',
                    question: 'Prove Cantelli\'s inequality: if E[X] = 0 and Var(X) = sigma^2, then P(X >= t) <= sigma^2/(sigma^2 + t^2) for t > 0.',
                    hint: 'For any c > 0, P(X >= t) = P(X + c >= t + c) <= P((X+c)^2 >= (t+c)^2) <= E[(X+c)^2]/(t+c)^2. Optimize over c.',
                    solution: 'P(X >= t) <= E[(X+c)^2]/(t+c)^2 = (sigma^2 + c^2)/(t+c)^2 for c > 0. Minimizing over c: derivative is [2c(t+c)^2 - 2(t+c)(sigma^2+c^2)]/(t+c)^4 = 0 gives c = sigma^2/t. Substituting: sigma^2(1 + sigma^2/t^2)/(t + sigma^2/t)^2 = sigma^2(t^2+sigma^2)/t^2 * t^2/(t^2+sigma^2)^2 = sigma^2/(t^2+sigma^2).'
                },
                {
                    id: 'ch06-ex11',
                    type: 'calculation',
                    difficulty: 3,
                    title: 'Exponential Markov (Chernoff Method)',
                    question: 'Let X ~ N(0,1). Use the bound P(X >= a) <= inf_{t>0} e^{-ta} M_X(t) (the Chernoff bound) to show P(X >= a) <= e^{-a^2/2}.',
                    hint: 'M_X(t) = e^{t^2/2} for a standard normal. Minimize e^{-ta + t^2/2} over t > 0.',
                    solution: 'P(X >= a) <= e^{-ta} e^{t^2/2} = exp(t^2/2 - ta). Minimize: d/dt(t^2/2 - ta) = t - a = 0, so t* = a. The minimum value is a^2/2 - a^2 = -a^2/2. Hence P(X >= a) <= e^{-a^2/2}.'
                }
            ]
        },

        // ===== Section 4: Jensen's Inequality =====
        {
            id: 'ch06-sec04',
            title: "Jensen's Inequality",
            content: `
<h2>Jensen's Inequality</h2>

<p>Jensen's inequality is one of the most versatile tools in probability. It relates the expectation of a transformed random variable to the transform of the expectation, provided the transform is convex.</p>

<div class="env-block definition">
    <div class="env-title">Definition 6.17 (Convex and Concave Functions)</div>
    <div class="env-body">
        <p>A function \\(\\varphi: \\mathbb{R} \\to \\mathbb{R}\\) is <strong>convex</strong> if for all \\(x, y \\in \\mathbb{R}\\) and \\(\\lambda \\in [0,1]\\):</p>
        \\[\\varphi(\\lambda x + (1-\\lambda) y) \\leq \\lambda \\varphi(x) + (1-\\lambda) \\varphi(y).\\]
        <p>Geometrically, the graph of \\(\\varphi\\) lies below (or on) every chord. A function is <strong>concave</strong> if \\(-\\varphi\\) is convex, equivalently if the inequality above is reversed.</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Remark (Supporting Hyperplane Characterization)</div>
    <div class="env-body">
        <p>A key fact: \\(\\varphi\\) is convex if and only if at every point \\(x_0\\) in its domain, there exists a constant \\(c\\) (a <strong>subgradient</strong>) such that</p>
        \\[\\varphi(x) \\geq \\varphi(x_0) + c(x - x_0) \\quad \\text{for all } x.\\]
        <p>If \\(\\varphi\\) is differentiable, we can take \\(c = \\varphi'(x_0)\\), so \\(\\varphi\\) lies above every tangent line.</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 6.18 (Jensen's Inequality)</div>
    <div class="env-body">
        <p>Let \\(X\\) be a random variable with \\(E[|X|] < \\infty\\), and let \\(\\varphi\\) be a convex function such that \\(E[|\\varphi(X)|] < \\infty\\). Then</p>
        \\[\\varphi(E[X]) \\leq E[\\varphi(X)].\\]
        <p>If \\(\\varphi\\) is strictly convex, equality holds iff \\(X = E[X]\\) a.s. (i.e., \\(X\\) is a constant). If \\(\\varphi\\) is concave, the inequality reverses: \\(\\varphi(E[X]) \\geq E[\\varphi(X)]\\).</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>Let \\(\\mu = E[X]\\). By the supporting hyperplane property, there exists a subgradient \\(c\\) at \\(\\mu\\) such that</p>
        \\[\\varphi(x) \\geq \\varphi(\\mu) + c(x - \\mu) \\quad \\text{for all } x.\\]
        <p>Substituting \\(x = X\\) and taking expectations:</p>
        \\[E[\\varphi(X)] \\geq \\varphi(\\mu) + c \\cdot E[X - \\mu] = \\varphi(\\mu) + 0 = \\varphi(E[X]). \\quad \\square\\]
    </div>
</div>

<div class="env-block intuition">
    <div class="env-title">Geometric Intuition</div>
    <div class="env-body">
        <p>Jensen's inequality says: for a convex function, the function of the average is at most the average of the function. Imagine the graph of a convex function and a collection of points on it. Their center of mass lies above the graph. This is because the chord connecting any two points on a convex curve lies above the curve.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 6.19 (AM-GM Inequality from Jensen)</div>
    <div class="env-body">
        <p>Since \\(\\varphi(x) = -\\log x\\) is convex on \\((0, \\infty)\\), Jensen gives</p>
        \\[-\\log(E[X]) \\leq E[-\\log X],\\]
        <p>i.e., \\(\\log(E[X]) \\geq E[\\log X]\\). For \\(X\\) uniform on \\(\\{a_1, \\ldots, a_n\\}\\) with \\(a_i > 0\\):</p>
        \\[\\log\\left(\\frac{a_1 + \\cdots + a_n}{n}\\right) \\geq \\frac{\\log a_1 + \\cdots + \\log a_n}{n} = \\log\\left((a_1 \\cdots a_n)^{1/n}\\right).\\]
        <p>Exponentiating: \\(\\frac{a_1 + \\cdots + a_n}{n} \\geq (a_1 \\cdots a_n)^{1/n}\\). This is the <strong>AM-GM inequality</strong>.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 6.20 (Lyapunov's Inequality from Jensen)</div>
    <div class="env-body">
        <p>For \\(0 < r < s\\), the function \\(\\varphi(x) = |x|^{s/r}\\) is convex. Applying Jensen to \\(|X|^r\\):</p>
        \\[(E[|X|^r])^{s/r} \\leq E[|X|^s],\\]
        <p>which gives \\((E[|X|^r])^{1/r} \\leq (E[|X|^s])^{1/s}\\). This is <strong>Lyapunov's inequality</strong>: the \\(L^p\\) "norms" are non-decreasing in \\(p\\).</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="jensen-viz"></div>
            `,
            visualizations: [
                {
                    id: 'jensen-viz',
                    title: "Jensen's Inequality: Geometric Proof",
                    description: 'See Jensen\'s inequality in action. The convex function evaluated at the mean (green point) is always below the mean of the function values (orange point). Drag the distribution weights to explore.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, scale: 40, originX: 120, originY: 340});
                        var x1 = -1.5;
                        var x2 = 3.0;
                        var w = 0.5; // weight on x1

                        function phi(x) {
                            return x * x * 0.25; // convex: x^2/4
                        }

                        function draw() {
                            viz.clear();
                            viz.screenText("Jensen's Inequality: phi(E[X]) <= E[phi(X)]", viz.width / 2, 20, viz.colors.white, 15);

                            var ctx = viz.ctx;
                            // Draw convex function
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            var started = false;
                            for (var i = 0; i <= 400; i++) {
                                var x = -3 + 8 * i / 400;
                                var y = phi(x);
                                var sx = viz.originX + x * viz.scale;
                                var sy = viz.originY - y * viz.scale;
                                if (sx < 20 || sx > viz.width - 20) continue;
                                if (sy < 20) continue;
                                if (!started) { ctx.moveTo(sx, sy); started = true; }
                                else { ctx.lineTo(sx, sy); }
                            }
                            ctx.stroke();

                            // Draw x-axis
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(20, viz.originY);
                            ctx.lineTo(viz.width - 20, viz.originY);
                            ctx.stroke();

                            // Points on curve
                            var y1 = phi(x1);
                            var y2 = phi(x2);
                            var sx1 = viz.originX + x1 * viz.scale;
                            var sy1 = viz.originY - y1 * viz.scale;
                            var sx2 = viz.originX + x2 * viz.scale;
                            var sy2 = viz.originY - y2 * viz.scale;

                            // Draw chord (secant line between the two points)
                            ctx.strokeStyle = viz.colors.red + '88';
                            ctx.lineWidth = 1.5;
                            ctx.setLineDash([5, 3]);
                            ctx.beginPath();
                            ctx.moveTo(sx1, sy1);
                            ctx.lineTo(sx2, sy2);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Draw vertical dashed lines from x1, x2 to curve
                            ctx.strokeStyle = viz.colors.text + '66';
                            ctx.lineWidth = 1;
                            ctx.setLineDash([3, 3]);
                            ctx.beginPath();
                            ctx.moveTo(sx1, viz.originY);
                            ctx.lineTo(sx1, sy1);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(sx2, viz.originY);
                            ctx.lineTo(sx2, sy2);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // E[X] = w*x1 + (1-w)*x2
                            var exVal = w * x1 + (1 - w) * x2;
                            var phiEx = phi(exVal); // phi(E[X])
                            var ePhiX = w * y1 + (1 - w) * y2; // E[phi(X)]

                            var sxm = viz.originX + exVal * viz.scale;
                            var sym1 = viz.originY - phiEx * viz.scale; // phi(E[X]) on curve
                            var sym2 = viz.originY - ePhiX * viz.scale; // E[phi(X)] on chord

                            // Vertical line at E[X]
                            ctx.strokeStyle = viz.colors.text + '44';
                            ctx.lineWidth = 1;
                            ctx.setLineDash([3, 3]);
                            ctx.beginPath();
                            ctx.moveTo(sxm, viz.originY);
                            ctx.lineTo(sxm, Math.min(sym1, sym2) - 10);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Gap between the two
                            if (ePhiX - phiEx > 0.05) {
                                ctx.fillStyle = viz.colors.yellow + '33';
                                ctx.fillRect(sxm - 8, sym1, 16, sym2 - sym1);
                            }

                            // Points
                            viz.drawPoint(x1, y1, viz.colors.purple, null, 6);
                            viz.drawPoint(x2, y2, viz.colors.purple, null, 6);

                            // phi(E[X]) on curve - green
                            ctx.fillStyle = viz.colors.green;
                            ctx.beginPath();
                            ctx.arc(sxm, sym1, 6, 0, Math.PI * 2);
                            ctx.fill();

                            // E[phi(X)] on chord - orange
                            ctx.fillStyle = viz.colors.orange;
                            ctx.beginPath();
                            ctx.arc(sxm, sym2, 6, 0, Math.PI * 2);
                            ctx.fill();

                            // Labels
                            viz.screenText('x1 = ' + x1.toFixed(1), sx1, viz.originY + 18, viz.colors.purple, 11);
                            viz.screenText('x2 = ' + x2.toFixed(1), sx2, viz.originY + 18, viz.colors.purple, 11);
                            viz.screenText('E[X] = ' + exVal.toFixed(2), sxm, viz.originY + 18, viz.colors.text, 11);

                            viz.screenText('phi(E[X]) = ' + phiEx.toFixed(2), sxm + 80, sym1, viz.colors.green, 12);
                            viz.screenText('E[phi(X)] = ' + ePhiX.toFixed(2), sxm + 80, sym2, viz.colors.orange, 12);

                            var gap = ePhiX - phiEx;
                            viz.screenText('Gap = ' + gap.toFixed(3) + ' >= 0', viz.width / 2, viz.originY - 250, viz.colors.yellow, 13);
                            viz.screenText('phi(x) = x^2/4', 80, 55, viz.colors.blue, 12);
                            viz.screenText('w = ' + w.toFixed(2) + ' (weight on x1)', viz.width / 2, 55, viz.colors.text, 12);
                        }

                        VizEngine.createSlider(controls, 'x1', -3, 1, x1, 0.1, function(v) { x1 = v; draw(); });
                        VizEngine.createSlider(controls, 'x2', 0, 5, x2, 0.1, function(v) { x2 = v; draw(); });
                        VizEngine.createSlider(controls, 'weight w', 0.05, 0.95, w, 0.05, function(v) { w = v; draw(); });
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch06-ex12',
                    type: 'proof',
                    difficulty: 2,
                    title: 'Variance is Non-Negative via Jensen',
                    question: 'Use Jensen\'s inequality with phi(x) = x^2 to give an alternative proof that Var(X) >= 0.',
                    hint: 'phi(x) = x^2 is convex. Apply Jensen: (E[X])^2 <= E[X^2].',
                    solution: 'Since x^2 is convex, Jensen gives (E[X])^2 <= E[X^2]. Therefore Var(X) = E[X^2] - (E[X])^2 >= 0.'
                },
                {
                    id: 'ch06-ex13',
                    type: 'proof',
                    difficulty: 3,
                    title: 'Power Mean Inequality',
                    question: 'For positive random variable X and 0 < r < s, show that (E[X^r])^{1/r} <= (E[X^s])^{1/s} using Jensen\'s inequality.',
                    hint: 'Apply Jensen to the convex function phi(t) = t^{s/r} (with s/r > 1) and the random variable X^r.',
                    solution: 'The function phi(t) = t^{s/r} is convex on (0,inf) since s/r > 1. By Jensen applied to X^r: phi(E[X^r]) <= E[phi(X^r)], i.e., (E[X^r])^{s/r} <= E[X^s]. Taking the 1/s power: (E[X^r])^{1/r} <= (E[X^s])^{1/s}.'
                },
                {
                    id: 'ch06-ex14',
                    type: 'calculation',
                    difficulty: 2,
                    title: 'Jensen for Entropy',
                    question: 'Let X be a discrete random variable with P(X = x_i) = p_i, and let phi(t) = -log(t), which is convex. Use Jensen to show that H(X) = -sum p_i log p_i <= log n, where n is the number of outcomes.',
                    hint: 'Consider Y = 1/p_i with P(Y = 1/p_i) = p_i, and apply Jensen to phi(y) = log(y).',
                    solution: 'H(X) = E[log(1/p(X))] = E[phi(p(X))] where phi = -log is convex. By Jensen: E[-log(p(X))] = sum p_i log(1/p_i). Since -log is convex: E[-log(p(X))] <= -log(E[p(X)]) is wrong direction. Instead: log is concave, so E[log(1/p(X))] <= log(E[1/p(X)]) = log(sum p_i (1/p_i)) = log(n). Hence H(X) <= log n.'
                }
            ]
        },

        // ===== Section 5: Holder and Minkowski Inequalities =====
        {
            id: 'ch06-sec05',
            title: 'Holder and Minkowski Inequalities',
            content: `
<h2>Holder and Minkowski Inequalities</h2>

<p>The Cauchy-Schwarz inequality from Section 1 is a special case of a much more general family of inequalities. The <strong>Holder</strong> and <strong>Minkowski</strong> inequalities are the workhorses of \\(L^p\\) space theory, and they play a central role in functional analysis, probability, and statistics.</p>

<div class="env-block definition">
    <div class="env-title">Definition 6.21 (L^p Spaces)</div>
    <div class="env-body">
        <p>For \\(1 \\leq p < \\infty\\), the \\(L^p\\) space on \\((\\Omega, \\mathcal{F}, P)\\) is</p>
        \\[L^p(\\Omega, \\mathcal{F}, P) = \\left\\{ X : \\Omega \\to \\mathbb{R} \\;\\middle|\\; E[|X|^p] < \\infty \\right\\},\\]
        <p>with the <strong>\\(L^p\\) norm</strong></p>
        \\[\\|X\\|_p = (E[|X|^p])^{1/p}.\\]
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition 6.22 (Conjugate Exponents)</div>
    <div class="env-body">
        <p>We say \\(p\\) and \\(q\\) are <strong>conjugate exponents</strong> (or Holder conjugates) if</p>
        \\[\\frac{1}{p} + \\frac{1}{q} = 1, \\quad 1 < p, q < \\infty.\\]
        <p>The case \\(p = q = 2\\) recovers Cauchy-Schwarz. When \\(p = 1\\), the conjugate is \\(q = \\infty\\).</p>
    </div>
</div>

<div class="env-block lemma">
    <div class="env-title">Lemma 6.23 (Young's Inequality)</div>
    <div class="env-body">
        <p>For conjugate exponents \\(p, q\\) and non-negative reals \\(a, b\\):</p>
        \\[ab \\leq \\frac{a^p}{p} + \\frac{b^q}{q}.\\]
        <p>Equality holds iff \\(a^p = b^q\\).</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>Since \\(\\log\\) is concave, for \\(\\alpha = 1/p\\) and \\(\\beta = 1/q\\) with \\(\\alpha + \\beta = 1\\):</p>
        \\[\\log(\\alpha u + \\beta v) \\geq \\alpha \\log u + \\beta \\log v \\quad \\text{for } u, v > 0.\\]
        <p>Set \\(u = a^p\\), \\(v = b^q\\): \\(\\log(a^p/p + b^q/q) \\geq \\log(a^p)^{1/p} + \\log(b^q)^{1/q} = \\log(ab)\\). Exponentiating gives Young's inequality. \\(\\square\\)</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 6.24 (Holder's Inequality)</div>
    <div class="env-body">
        <p>Let \\(p, q\\) be conjugate exponents (\\(1/p + 1/q = 1\\)), and let \\(X \\in L^p\\), \\(Y \\in L^q\\). Then \\(XY \\in L^1\\) and</p>
        \\[E[|XY|] \\leq \\|X\\|_p \\cdot \\|Y\\|_q = (E[|X|^p])^{1/p} \\cdot (E[|Y|^q])^{1/q}.\\]
        <p>When \\(p = q = 2\\), this is the Cauchy-Schwarz inequality.</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>If \\(\\|X\\|_p = 0\\) or \\(\\|Y\\|_q = 0\\), the result is trivial. Otherwise, let \\(\\tilde{X} = |X|/\\|X\\|_p\\) and \\(\\tilde{Y} = |Y|/\\|Y\\|_q\\). By Young's inequality applied pointwise:</p>
        \\[\\tilde{X}\\tilde{Y} \\leq \\frac{\\tilde{X}^p}{p} + \\frac{\\tilde{Y}^q}{q}.\\]
        <p>Taking expectations:</p>
        \\[\\frac{E[|XY|]}{\\|X\\|_p\\|Y\\|_q} \\leq \\frac{1}{p} + \\frac{1}{q} = 1. \\quad \\square\\]
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 6.25 (Minkowski's Inequality)</div>
    <div class="env-body">
        <p>For \\(1 \\leq p < \\infty\\) and \\(X, Y \\in L^p\\):</p>
        \\[\\|X + Y\\|_p \\leq \\|X\\|_p + \\|Y\\|_p.\\]
        <p>This is the <strong>triangle inequality</strong> for \\(L^p\\), showing that \\(\\|\\cdot\\|_p\\) is indeed a norm (modulo identifying functions that agree a.s.).</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof (for p > 1)</div>
    <div class="env-body">
        <p>Write \\(|X + Y|^p = |X + Y|^{p-1} \\cdot |X + Y| \\leq |X + Y|^{p-1}(|X| + |Y|)\\). Taking expectations:</p>
        \\[E[|X+Y|^p] \\leq E[|X+Y|^{p-1}|X|] + E[|X+Y|^{p-1}|Y|].\\]
        <p>Apply Holder to each term with exponents \\(p\\) and \\(q = p/(p-1)\\). Note \\(|X+Y|^{p-1} \\in L^q\\) since \\((p-1)q = p\\). This gives:</p>
        \\[E[|X+Y|^p] \\leq \\|X+Y\\|_p^{p-1}(\\|X\\|_p + \\|Y\\|_p).\\]
        <p>Dividing both sides by \\(\\|X+Y\\|_p^{p-1}\\) yields the result. \\(\\square\\)</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 6.26 (Application: Convergence in L^p implies Convergence in L^r)</div>
    <div class="env-body">
        <p>For \\(1 \\leq r < p\\) and a probability space \\((\\Omega, \\mathcal{F}, P)\\) (with \\(P(\\Omega) = 1\\)), Holder's inequality with exponents \\(p/r\\) and \\(p/(p-r)\\) gives:</p>
        \\[E[|X|^r] = E[|X|^r \\cdot 1] \\leq (E[|X|^p])^{r/p} \\cdot 1^{(p-r)/p} = \\|X\\|_p^r.\\]
        <p>Hence \\(\\|X\\|_r \\leq \\|X\\|_p\\), which means \\(L^p \\subseteq L^r\\) on probability spaces. This is the \\(L^p\\) nesting theorem.</p>
    </div>
</div>

<div class="env-block corollary">
    <div class="env-title">Corollary 6.27 (Summary of the Inequality Hierarchy)</div>
    <div class="env-body">
        <p>The inequalities of this chapter are ordered by the information they require:</p>
        <table style="width:100%; border-collapse: collapse; margin-top: 8px;">
            <tr style="border-bottom: 1px solid #30363d;">
                <th style="text-align:left; padding:4px 8px;">Inequality</th>
                <th style="text-align:left; padding:4px 8px;">Requires</th>
                <th style="text-align:left; padding:4px 8px;">Gives</th>
            </tr>
            <tr style="border-bottom: 1px solid #1a1a40;">
                <td style="padding:4px 8px;">Markov</td>
                <td style="padding:4px 8px;">\\(E[|X|]\\)</td>
                <td style="padding:4px 8px;">\\(P(|X| \\geq a) \\leq E[|X|]/a\\)</td>
            </tr>
            <tr style="border-bottom: 1px solid #1a1a40;">
                <td style="padding:4px 8px;">Chebyshev</td>
                <td style="padding:4px 8px;">\\(E[X], \\operatorname{Var}(X)\\)</td>
                <td style="padding:4px 8px;">\\(P(|X-\\mu| \\geq k) \\leq \\sigma^2/k^2\\)</td>
            </tr>
            <tr style="border-bottom: 1px solid #1a1a40;">
                <td style="padding:4px 8px;">Jensen</td>
                <td style="padding:4px 8px;">Convexity of \\(\\varphi\\)</td>
                <td style="padding:4px 8px;">\\(\\varphi(E[X]) \\leq E[\\varphi(X)]\\)</td>
            </tr>
            <tr style="border-bottom: 1px solid #1a1a40;">
                <td style="padding:4px 8px;">Holder</td>
                <td style="padding:4px 8px;">\\(L^p, L^q\\) integrability</td>
                <td style="padding:4px 8px;">\\(E[|XY|] \\leq \\|X\\|_p\\|Y\\|_q\\)</td>
            </tr>
            <tr>
                <td style="padding:4px 8px;">Minkowski</td>
                <td style="padding:4px 8px;">\\(L^p\\) integrability</td>
                <td style="padding:4px 8px;">\\(\\|X+Y\\|_p \\leq \\|X\\|_p + \\|Y\\|_p\\)</td>
            </tr>
        </table>
    </div>
</div>

<div class="viz-placeholder" data-viz="holder-viz"></div>

<div class="viz-placeholder" data-viz="inequality-comparison-viz"></div>
            `,
            visualizations: [
                {
                    id: 'holder-viz',
                    title: "Young's Inequality and Holder's Inequality",
                    description: "Visualize Young's inequality ab <= a^p/p + b^q/q geometrically. Adjust p and the values of a, b to see the bound.",
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, scale: 50, originX: 100, originY: 350});
                        var pVal = 2.0;
                        var aVal = 1.5;
                        var bVal = 1.2;

                        function draw() {
                            viz.clear();
                            var qVal = pVal / (pVal - 1);
                            viz.screenText("Young's Inequality: ab <= a^p/p + b^q/q", viz.width / 2, 20, viz.colors.white, 15);
                            viz.screenText('p = ' + pVal.toFixed(2) + ', q = ' + qVal.toFixed(2) + '  (1/p + 1/q = 1)', viz.width / 2, 42, viz.colors.text, 12);

                            var ctx = viz.ctx;

                            // Draw axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.moveTo(viz.originX, viz.originY);
                            ctx.lineTo(viz.width - 20, viz.originY);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(viz.originX, viz.originY);
                            ctx.lineTo(viz.originX, 55);
                            ctx.stroke();

                            // Draw the curve t^{p-1} and its inverse s^{q-1}
                            // Young's inequality has a nice geometric proof:
                            // ab <= integral_0^a t^{p-1} dt + integral_0^b s^{q-1} ds = a^p/p + b^q/q

                            // Draw the curve y = x^{p-1}
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            var started = false;
                            for (var i = 0; i <= 200; i++) {
                                var x = 3.5 * i / 200;
                                var y = Math.pow(x, pVal - 1);
                                var sx = viz.originX + x * viz.scale;
                                var sy = viz.originY - y * viz.scale;
                                if (sy < 55 || sx > viz.width - 20) break;
                                if (!started) { ctx.moveTo(sx, sy); started = true; }
                                else { ctx.lineTo(sx, sy); }
                            }
                            ctx.stroke();

                            // Shade area under curve from 0 to a (= a^p/p)
                            ctx.fillStyle = viz.colors.teal + '44';
                            ctx.beginPath();
                            ctx.moveTo(viz.originX, viz.originY);
                            for (var i = 0; i <= 100; i++) {
                                var x = aVal * i / 100;
                                var y = Math.pow(x, pVal - 1);
                                var sx = viz.originX + x * viz.scale;
                                var sy = viz.originY - y * viz.scale;
                                ctx.lineTo(sx, sy);
                            }
                            ctx.lineTo(viz.originX + aVal * viz.scale, viz.originY);
                            ctx.closePath();
                            ctx.fill();

                            // Shade area to the left of curve from 0 to b (= b^q/q)
                            // This is the area between x-axis (rotated) and curve, i.e., integral_0^b s^{q-1} ds on the y-axis
                            ctx.fillStyle = viz.colors.orange + '44';
                            ctx.beginPath();
                            ctx.moveTo(viz.originX, viz.originY);
                            for (var i = 0; i <= 100; i++) {
                                var y = bVal * i / 100;
                                // Inverse: x = y^{1/(p-1)} = y^{q-1}
                                var x = Math.pow(y, qVal - 1);
                                var sx = viz.originX + x * viz.scale;
                                var sy = viz.originY - y * viz.scale;
                                ctx.lineTo(sx, sy);
                            }
                            ctx.lineTo(viz.originX, viz.originY - bVal * viz.scale);
                            ctx.lineTo(viz.originX, viz.originY);
                            ctx.closePath();
                            ctx.fill();

                            // Draw the rectangle a*b
                            var sa = viz.originX + aVal * viz.scale;
                            var sb = viz.originY - bVal * viz.scale;
                            ctx.strokeStyle = viz.colors.yellow;
                            ctx.lineWidth = 2;
                            ctx.setLineDash([5, 3]);
                            ctx.strokeRect(viz.originX, sb, aVal * viz.scale, bVal * viz.scale);
                            ctx.setLineDash([]);

                            // Mark points
                            viz.screenText('a = ' + aVal.toFixed(1), sa, viz.originY + 18, viz.colors.teal, 11);
                            viz.screenText('b = ' + bVal.toFixed(1), viz.originX - 25, sb, viz.colors.orange, 11);

                            var product = aVal * bVal;
                            var bound = Math.pow(aVal, pVal) / pVal + Math.pow(bVal, qVal) / qVal;

                            viz.screenText('ab = ' + product.toFixed(3), viz.width - 140, 80, viz.colors.yellow, 13);
                            viz.screenText('a^p/p + b^q/q = ' + bound.toFixed(3), viz.width - 140, 100, viz.colors.white, 13);
                            viz.screenText('Gap = ' + (bound - product).toFixed(3) + ' >= 0', viz.width - 140, 120, viz.colors.green, 13);

                            viz.screenText('y = x^(p-1)', viz.width - 120, 160, viz.colors.blue, 11);
                            viz.screenText('Teal: a^p/p', viz.width - 120, 178, viz.colors.teal, 11);
                            viz.screenText('Orange: b^q/q', viz.width - 120, 196, viz.colors.orange, 11);
                            viz.screenText('Dashed rect: ab', viz.width - 120, 214, viz.colors.yellow, 11);
                        }

                        VizEngine.createSlider(controls, 'p', 1.1, 5.0, pVal, 0.1, function(v) { pVal = v; draw(); });
                        VizEngine.createSlider(controls, 'a', 0.2, 3.0, aVal, 0.1, function(v) { aVal = v; draw(); });
                        VizEngine.createSlider(controls, 'b', 0.2, 3.0, bVal, 0.1, function(v) { bVal = v; draw(); });
                        draw();
                        return viz;
                    }
                },
                {
                    id: 'inequality-comparison-viz',
                    title: 'Inequality Comparison: Which Bound Is Tightest?',
                    description: 'Compare Markov, Chebyshev, and Chernoff bounds for the tail probability of a standard normal distribution.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, scale: 1, originX: 80, originY: 320});

                        function draw() {
                            viz.clear();
                            viz.screenText('Tail Bounds: P(X >= a) for X ~ N(0,1)', viz.width / 2, 20, viz.colors.white, 15);

                            var ctx = viz.ctx;

                            // Axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.moveTo(viz.originX, viz.originY);
                            ctx.lineTo(viz.width - 20, viz.originY);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(viz.originX, viz.originY);
                            ctx.lineTo(viz.originX, 50);
                            ctx.stroke();

                            // Scales
                            var xScale = 100; // pixels per unit of a
                            var yScale = 260; // height for probability 1

                            // X-axis labels
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var a = 1; a <= 5; a++) {
                                var sx = viz.originX + a * xScale;
                                if (sx < viz.width - 20) {
                                    ctx.fillText(a.toString(), sx, viz.originY + 5);
                                }
                            }
                            viz.screenText('a', viz.width - 30, viz.originY + 5, viz.colors.text, 11);

                            // Y-axis labels (log-ish scale, but we use linear for clarity)
                            ctx.textAlign = 'right';
                            ctx.textBaseline = 'middle';
                            for (var y = 0.2; y <= 1.01; y += 0.2) {
                                var sy = viz.originY - y * yScale;
                                if (sy > 50) {
                                    ctx.fillText(y.toFixed(1), viz.originX - 6, sy);
                                }
                            }

                            // Normal tail approximation
                            function normalTail(a) {
                                if (a <= 0) return 0.5;
                                var t = 1 / (1 + 0.2316419 * a);
                                var d = 0.3989422804014327;
                                var p = d * Math.exp(-a * a / 2) * (0.319381530 * t - 0.356563782 * t * t + 1.781477937 * t * t * t - 1.821255978 * t * t * t * t + 1.330274429 * t * t * t * t * t);
                                return p;
                            }

                            // Actual tail
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            var started = false;
                            for (var i = 0; i <= 400; i++) {
                                var a = 0.5 + 4.5 * i / 400;
                                var p = normalTail(a);
                                var sx = viz.originX + a * xScale;
                                var sy = viz.originY - Math.min(p, 1) * yScale;
                                if (sx > viz.width - 20) break;
                                if (!started) { ctx.moveTo(sx, sy); started = true; }
                                else { ctx.lineTo(sx, sy); }
                            }
                            ctx.stroke();

                            // Markov: P(X >= a) <= E[|X|]/a = sqrt(2/pi)/a for X ~ N(0,1), |X| has mean sqrt(2/pi)
                            var eAbsX = Math.sqrt(2 / Math.PI);
                            ctx.strokeStyle = viz.colors.red;
                            ctx.lineWidth = 2;
                            ctx.setLineDash([8, 4]);
                            ctx.beginPath();
                            started = false;
                            for (var i = 0; i <= 400; i++) {
                                var a = 0.5 + 4.5 * i / 400;
                                var bound = eAbsX / a;
                                if (bound > 1.05) continue;
                                var sx = viz.originX + a * xScale;
                                var sy = viz.originY - Math.min(bound, 1) * yScale;
                                if (sx > viz.width - 20) break;
                                if (!started) { ctx.moveTo(sx, sy); started = true; }
                                else { ctx.lineTo(sx, sy); }
                            }
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Chebyshev: P(|X| >= a) <= 1/a^2
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 2;
                            ctx.setLineDash([5, 3]);
                            ctx.beginPath();
                            started = false;
                            for (var i = 0; i <= 400; i++) {
                                var a = 0.5 + 4.5 * i / 400;
                                var bound = 1 / (a * a);
                                if (bound > 1.05) continue;
                                var sx = viz.originX + a * xScale;
                                var sy = viz.originY - Math.min(bound, 1) * yScale;
                                if (sx > viz.width - 20) break;
                                if (!started) { ctx.moveTo(sx, sy); started = true; }
                                else { ctx.lineTo(sx, sy); }
                            }
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Chernoff: e^{-a^2/2}
                            ctx.strokeStyle = viz.colors.green;
                            ctx.lineWidth = 2;
                            ctx.setLineDash([3, 3]);
                            ctx.beginPath();
                            started = false;
                            for (var i = 0; i <= 400; i++) {
                                var a = 0.5 + 4.5 * i / 400;
                                var bound = Math.exp(-a * a / 2);
                                var sx = viz.originX + a * xScale;
                                var sy = viz.originY - bound * yScale;
                                if (sx > viz.width - 20) break;
                                if (!started) { ctx.moveTo(sx, sy); started = true; }
                                else { ctx.lineTo(sx, sy); }
                            }
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Legend
                            var ly = 70;
                            viz.screenText('Actual P(X >= a)', viz.width - 120, ly, viz.colors.blue, 12);
                            viz.screenText('Markov bound', viz.width - 120, ly + 18, viz.colors.red, 12);
                            viz.screenText('Chebyshev bound', viz.width - 120, ly + 36, viz.colors.orange, 12);
                            viz.screenText('Chernoff bound', viz.width - 120, ly + 54, viz.colors.green, 12);

                            viz.screenText('The Chernoff (MGF) bound is tightest for large a', viz.width / 2, viz.originY + 30, viz.colors.text, 11);
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch06-ex15',
                    type: 'proof',
                    difficulty: 3,
                    title: "Young's Inequality from Convexity",
                    question: "Prove Young's inequality ab <= a^p/p + b^q/q (for 1/p + 1/q = 1, a,b >= 0) using the fact that f(x) = e^x is convex.",
                    hint: 'Write ab = exp(log a + log b) = exp((1/p)(p log a) + (1/q)(q log b)) and use convexity of exp.',
                    solution: 'ab = exp(log(ab)) = exp((1/p) log(a^p) + (1/q) log(b^q)). Since exp is convex and 1/p + 1/q = 1: exp((1/p) log(a^p) + (1/q) log(b^q)) <= (1/p) exp(log(a^p)) + (1/q) exp(log(b^q)) = a^p/p + b^q/q.'
                },
                {
                    id: 'ch06-ex16',
                    type: 'proof',
                    difficulty: 3,
                    title: 'Holder Implies Cauchy-Schwarz',
                    question: 'Show that Holder\'s inequality with p = q = 2 reduces to the Cauchy-Schwarz inequality (E[|XY|])^2 <= E[X^2] E[Y^2].',
                    hint: 'Simply substitute p = q = 2 into the statement of Holder.',
                    solution: 'With p = q = 2, Holder gives E[|XY|] <= (E[|X|^2])^{1/2} (E[|Y|^2])^{1/2} = sqrt(E[X^2]) sqrt(E[Y^2]). Squaring both sides: (E[|XY|])^2 <= E[X^2] E[Y^2], which is Cauchy-Schwarz.'
                },
                {
                    id: 'ch06-ex17',
                    type: 'proof',
                    difficulty: 4,
                    title: 'L^p Completeness (Preview)',
                    question: 'Using Minkowski\'s inequality, show that if (X_n) is a Cauchy sequence in L^p (i.e., ||X_n - X_m||_p -> 0 as n,m -> infinity), then there exists a subsequence (X_{n_k}) and a random variable X in L^p such that X_{n_k} -> X a.s. and in L^p. (You may use the Borel-Cantelli lemma and Fatou\'s lemma.)',
                    hint: 'Choose n_k such that ||X_{n_{k+1}} - X_{n_k}||_p <= 2^{-k}. Show sum |X_{n_{k+1}} - X_{n_k}| converges in L^p (by Minkowski) and hence a.s. (by Markov + Borel-Cantelli). The partial sums telescope.',
                    solution: 'Choose n_k with ||X_{n_{k+1}} - X_{n_k}||_p < 2^{-k}. Let S = sum_{k=1}^infty |X_{n_{k+1}} - X_{n_k}|. By Minkowski, ||S||_p <= sum 2^{-k} = 1 < infty, so S < infty a.s. The telescoping sum X_{n_1} + sum_{k=1}^K (X_{n_{k+1}} - X_{n_k}) converges a.s. to some X. By Fatou: ||X - X_n||_p -> 0. Thus L^p is complete.'
                }
            ]
        }
    ]
});
