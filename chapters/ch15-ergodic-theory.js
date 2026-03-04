// === Chapter 15: Stationary Distributions & Ergodic Theory ===
window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch15',
    number: 15,
    title: 'Stationary Distributions & Ergodic Theory',
    subtitle: 'Stationary measures, the ergodic theorem, mixing times, and convergence to equilibrium',
    sections: [
        // ========== SECTION 1: Stationary Distributions ==========
        {
            id: 'ch15-sec01',
            title: 'Stationary Distributions',
            content: `
<div class="env-block intuition">
    <div class="env-title">The Long-Run Balance</div>
    <div class="env-body">
        <p>When a Markov chain runs for a long time, does it settle into a predictable pattern? A <em>stationary distribution</em> captures the idea of a probability distribution that, once reached, remains unchanged by the chain's dynamics. Understanding when such distributions exist and when they are unique is the gateway to ergodic theory.</p>
    </div>
</div>

<p class="section-roadmap"><strong>Section goal:</strong> Define stationary distributions for Markov chains, prove existence for finite irreducible chains, and establish uniqueness conditions.</p>

<h2>15.1 Stationary Distributions</h2>

<p>Recall from Chapter 14 that a (time-homogeneous) Markov chain on a countable state space \\(S\\) is characterized by its transition matrix \\(P = (p_{ij})_{i,j \\in S}\\), where \\(p_{ij} = \\mathbb{P}(X_{n+1} = j \\mid X_n = i)\\). A row vector \\(\\mu\\) representing a distribution over \\(S\\) evolves as \\(\\mu P\\) after one step.</p>

<div class="env-block definition">
<strong>Definition 15.1.1 (Stationary Distribution).</strong> A probability distribution \\(\\pi = (\\pi_j)_{j \\in S}\\) on the state space \\(S\\) is called a <em>stationary distribution</em> (or <em>invariant distribution</em>) for the transition matrix \\(P\\) if
\\[
\\pi = \\pi P, \\quad \\text{i.e., } \\pi_j = \\sum_{i \\in S} \\pi_i \\, p_{ij} \\quad \\text{for all } j \\in S.
\\]
Equivalently, \\(\\pi\\) is a left eigenvector of \\(P\\) corresponding to eigenvalue 1, normalized to be a probability distribution.
</div>

<div class="env-block remark">
<strong>Remark 15.1.2.</strong> The equation \\(\\pi = \\pi P\\) says that if the chain starts with distribution \\(\\pi\\), then after one step (and hence after any number of steps) the distribution remains \\(\\pi\\). In this sense, \\(\\pi\\) represents a "steady state" or "equilibrium" of the chain.
</div>

<div class="env-block example">
<strong>Example 15.1.3 (Two-State Chain).</strong> Consider the chain on \\(S = \\{0, 1\\}\\) with transition matrix
\\[
P = \\begin{pmatrix} 1 - \\alpha & \\alpha \\\\ \\beta & 1 - \\beta \\end{pmatrix}, \\quad \\alpha, \\beta \\in (0,1).
\\]
The stationary distribution solves \\(\\pi_0(1-\\alpha) + \\pi_1 \\beta = \\pi_0\\) and \\(\\pi_0 + \\pi_1 = 1\\). This gives \\(\\pi_0 \\alpha = \\pi_1 \\beta\\), so
\\[
\\pi_0 = \\frac{\\beta}{\\alpha + \\beta}, \\qquad \\pi_1 = \\frac{\\alpha}{\\alpha + \\beta}.
\\]
When \\(\\alpha = \\beta\\), the stationary distribution is uniform: \\(\\pi = (1/2, 1/2)\\).
</div>

<div class="viz-placeholder" data-viz="viz-stationary-2state"></div>

<h3>Existence for Finite Chains</h3>

<div class="env-block theorem">
<strong>Theorem 15.1.4 (Existence of Stationary Distributions).</strong> Every finite irreducible Markov chain possesses at least one stationary distribution.
</div>

<div class="env-block proof">
<strong>Proof sketch.</strong> The set of probability distributions on a finite state space \\(S = \\{1, \\ldots, N\\}\\) forms a compact convex subset of \\(\\mathbb{R}^N\\) (the probability simplex \\(\\Delta_N\\)). The map \\(\\mu \\mapsto \\mu P\\) is a continuous affine map from \\(\\Delta_N\\) to \\(\\Delta_N\\). By the Brouwer fixed-point theorem, this map has a fixed point, which is a stationary distribution. \\(\\square\\)
</div>

<h3>Uniqueness for Irreducible Chains</h3>

<div class="env-block theorem">
<strong>Theorem 15.1.5 (Uniqueness).</strong> If the Markov chain is irreducible, then the stationary distribution is unique (if it exists). Moreover, for an irreducible chain on a finite state space, the unique stationary distribution satisfies \\(\\pi_j > 0\\) for all \\(j \\in S\\).
</div>

<div class="env-block proof">
<strong>Proof sketch.</strong> Suppose \\(\\pi\\) and \\(\\pi'\\) are both stationary. Define \\(r = \\min_j \\pi_j / \\pi'_j\\). Then \\(\\nu = \\pi - r\\pi'\\) satisfies \\(\\nu P = \\nu\\) and \\(\\nu \\ge 0\\) with some component equal to zero. By irreducibility, if \\(\\nu\\) is not identically zero, iterating \\(\\nu = \\nu P^n\\) leads to a contradiction since the chain can reach any state. Hence \\(\\nu = 0\\), giving \\(\\pi = r \\pi'\\). Normalization forces \\(r = 1\\). \\(\\square\\)
</div>

<div class="env-block theorem">
<strong>Theorem 15.1.6 (Mean Return Time Formula).</strong> For an irreducible positive recurrent Markov chain, the unique stationary distribution is given by
\\[
\\pi_j = \\frac{1}{\\mathbb{E}_j[T_j]},
\\]
where \\(T_j = \\inf\\{n \\ge 1 : X_n = j\\}\\) is the first return time to state \\(j\\).
</div>

<div class="env-block remark">
<strong>Remark 15.1.7.</strong> This formula provides deep intuition: states with short mean return times have high stationary probability. The chain "spends more time" near states it returns to quickly.
</div>

<div class="viz-placeholder" data-viz="viz-stationary-convergence"></div>
`,
            visualizations: [
                {
                    id: 'viz-stationary-2state',
                    title: 'Two-State Chain: Stationary Distribution',
                    setup(body, controls) {
                        var viz = new VizEngine(body, { width: 700, height: 380, scale: 40, originX: 350, originY: 190 });
                        var alpha = 0.3;
                        var beta = 0.5;

                        VizEngine.createSlider(controls, 'alpha', 0.01, 0.99, 0.3, 0.01, function(v) { alpha = v; });
                        VizEngine.createSlider(controls, 'beta', 0.01, 0.99, 0.5, 0.01, function(v) { beta = v; });

                        viz.animate(function() {
                            viz.clear();
                            var ctx = viz.ctx;

                            viz.screenText('Two-State Markov Chain', viz.width / 2, 20, viz.colors.white, 16);

                            // Draw two state circles
                            var cx0 = 200, cy0 = 160, cx1 = 500, cy1 = 160, r = 40;
                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 3;
                            ctx.beginPath(); ctx.arc(cx0, cy0, r, 0, Math.PI * 2); ctx.stroke();
                            ctx.strokeStyle = viz.colors.teal;
                            ctx.beginPath(); ctx.arc(cx1, cy1, r, 0, Math.PI * 2); ctx.stroke();

                            viz.screenText('State 0', cx0, cy0, viz.colors.blue, 14);
                            viz.screenText('State 1', cx1, cy1, viz.colors.teal, 14);

                            // Arrows
                            ctx.strokeStyle = viz.colors.orange; ctx.lineWidth = 2;
                            // 0 -> 1
                            ctx.beginPath(); ctx.moveTo(cx0 + r + 5, cy0 - 15); ctx.lineTo(cx1 - r - 5, cy1 - 15); ctx.stroke();
                            viz.screenText('alpha=' + alpha.toFixed(2), (cx0 + cx1) / 2, cy0 - 35, viz.colors.orange, 12);
                            // 1 -> 0
                            ctx.strokeStyle = viz.colors.green;
                            ctx.beginPath(); ctx.moveTo(cx1 - r - 5, cy1 + 15); ctx.lineTo(cx0 + r + 5, cy0 + 15); ctx.stroke();
                            viz.screenText('beta=' + beta.toFixed(2), (cx0 + cx1) / 2, cy0 + 45, viz.colors.green, 12);

                            // Stationary distribution
                            var pi0 = beta / (alpha + beta);
                            var pi1 = alpha / (alpha + beta);
                            var barW = 120, barH = 100;
                            var barX0 = cx0 - barW / 2, barX1 = cx1 - barW / 2;
                            var barBase = 340;

                            ctx.fillStyle = viz.colors.blue + '66';
                            ctx.fillRect(barX0, barBase - pi0 * barH, barW, pi0 * barH);
                            ctx.fillStyle = viz.colors.teal + '66';
                            ctx.fillRect(barX1, barBase - pi1 * barH, barW, pi1 * barH);

                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2;
                            ctx.strokeRect(barX0, barBase - pi0 * barH, barW, pi0 * barH);
                            ctx.strokeStyle = viz.colors.teal;
                            ctx.strokeRect(barX1, barBase - pi1 * barH, barW, pi1 * barH);

                            viz.screenText('pi_0 = ' + pi0.toFixed(3), cx0, barBase + 18, viz.colors.blue, 13);
                            viz.screenText('pi_1 = ' + pi1.toFixed(3), cx1, barBase + 18, viz.colors.teal, 13);
                            viz.screenText('Stationary Distribution', viz.width / 2, barBase - barH - 15, viz.colors.white, 14);
                        });
                        return viz;
                    }
                },
                {
                    id: 'viz-stationary-convergence',
                    title: 'Convergence to Stationary Distribution',
                    setup(body, controls) {
                        var viz = new VizEngine(body, { width: 700, height: 400, scale: 40, originX: 60, originY: 370 });
                        var numStates = 3;
                        var step = 0;
                        var maxSteps = 40;
                        var dist = [1, 0, 0];

                        // Transition matrix for 3-state chain
                        var P = [
                            [0.2, 0.5, 0.3],
                            [0.4, 0.1, 0.5],
                            [0.3, 0.4, 0.3]
                        ];

                        function multiplyVecMat(v, M) {
                            var n = v.length;
                            var result = new Array(n).fill(0);
                            for (var i = 0; i < n; i++) {
                                for (var j = 0; j < n; j++) {
                                    result[j] += v[i] * M[i][j];
                                }
                            }
                            return result;
                        }

                        var history = [dist.slice()];

                        VizEngine.createButton(controls, 'Step Forward', function() {
                            if (step < maxSteps) {
                                dist = multiplyVecMat(dist, P);
                                step++;
                                history.push(dist.slice());
                            }
                        });
                        VizEngine.createButton(controls, 'Reset', function() {
                            step = 0;
                            dist = [1, 0, 0];
                            history = [dist.slice()];
                        });

                        var stateColors;
                        viz.animate(function() {
                            viz.clear();
                            var ctx = viz.ctx;
                            stateColors = [viz.colors.blue, viz.colors.teal, viz.colors.orange];

                            viz.screenText('Distribution Over States (step ' + step + ')', viz.width / 2, 20, viz.colors.white, 15);

                            // Stationary distribution (computed)
                            var piStat = [0.293, 0.345, 0.362];

                            // Plot history as lines
                            var plotX = 60, plotW = 580, plotY = 50, plotH = 260;

                            // Draw axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(plotX, plotY); ctx.lineTo(plotX, plotY + plotH); ctx.lineTo(plotX + plotW, plotY + plotH); ctx.stroke();

                            // Y-axis labels
                            for (var tick = 0; tick <= 1; tick += 0.2) {
                                var ty = plotY + plotH - tick * plotH;
                                ctx.fillStyle = viz.colors.text; ctx.font = '10px -apple-system,sans-serif';
                                ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
                                ctx.fillText(tick.toFixed(1), plotX - 5, ty);
                                ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 0.5;
                                ctx.beginPath(); ctx.moveTo(plotX, ty); ctx.lineTo(plotX + plotW, ty); ctx.stroke();
                            }
                            viz.screenText('Step n', plotX + plotW / 2, plotY + plotH + 25, viz.colors.text, 11);

                            // Draw stationary lines
                            for (var s = 0; s < numStates; s++) {
                                var sy = plotY + plotH - piStat[s] * plotH;
                                ctx.strokeStyle = stateColors[s]; ctx.lineWidth = 1; ctx.setLineDash([4, 4]);
                                ctx.beginPath(); ctx.moveTo(plotX, sy); ctx.lineTo(plotX + plotW, sy); ctx.stroke();
                                ctx.setLineDash([]);
                            }

                            // Draw paths
                            for (var s2 = 0; s2 < numStates; s2++) {
                                ctx.strokeStyle = stateColors[s2]; ctx.lineWidth = 2;
                                ctx.beginPath();
                                for (var t = 0; t < history.length; t++) {
                                    var px = plotX + (t / maxSteps) * plotW;
                                    var py = plotY + plotH - history[t][s2] * plotH;
                                    if (t === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
                                }
                                ctx.stroke();
                            }

                            // Legend
                            var labels = ['State 0', 'State 1', 'State 2'];
                            for (var s3 = 0; s3 < numStates; s3++) {
                                ctx.fillStyle = stateColors[s3];
                                ctx.fillRect(plotX + plotW + 15, plotY + 20 + s3 * 22, 12, 12);
                                ctx.fillStyle = viz.colors.text; ctx.font = '11px -apple-system,sans-serif';
                                ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
                                ctx.fillText(labels[s3], plotX + plotW + 32, plotY + 26 + s3 * 22);
                            }
                            viz.screenText('Dashed = stationary', plotX + plotW / 2, plotY + plotH + 42, viz.colors.text, 10);
                        });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch15-ex01',
                    type: 'computation',
                    question: 'Find the stationary distribution of the Markov chain on \\(S = \\{1, 2, 3\\}\\) with transition matrix \\(P = \\begin{pmatrix} 0 & 1/2 & 1/2 \\\\ 1/3 & 1/3 & 1/3 \\\\ 1/2 & 1/4 & 1/4 \\end{pmatrix}\\).',
                    hint: 'Set up the system \\(\\pi P = \\pi\\) along with \\(\\pi_1 + \\pi_2 + \\pi_3 = 1\\). You get three equations (one is redundant); solve the resulting linear system.',
                    solution: 'From \\(\\pi = \\pi P\\): \\(\\pi_1 = \\pi_2/3 + \\pi_3/2\\), \\(\\pi_2 = \\pi_1/2 + \\pi_2/3 + \\pi_3/4\\), \\(\\pi_3 = \\pi_1/2 + \\pi_2/3 + \\pi_3/4\\). Note equations for \\(\\pi_2\\) and \\(\\pi_3\\) are identical, so \\(\\pi_2 = \\pi_3\\). Substituting: \\(\\pi_1 = 5\\pi_2/6\\). With \\(\\pi_1 + 2\\pi_2 = 1\\): \\(\\pi_2 = 6/17\\), \\(\\pi_1 = 5/17\\), \\(\\pi_3 = 6/17\\). So \\(\\pi = (5/17, 6/17, 6/17)\\).'
                },
                {
                    id: 'ch15-ex02',
                    type: 'proof',
                    question: 'Prove that if \\(\\pi\\) is a stationary distribution for \\(P\\), then \\(\\pi\\) is also stationary for \\(P^n\\) for every \\(n \\ge 1\\).',
                    hint: 'Use induction. The base case \\(n=1\\) is the definition. For the inductive step, use \\(\\pi P^{n+1} = (\\pi P^n) P\\).',
                    solution: 'By induction. Base: \\(\\pi P = \\pi\\) by assumption. Inductive step: assume \\(\\pi P^n = \\pi\\). Then \\(\\pi P^{n+1} = (\\pi P^n)P = \\pi P = \\pi\\). Hence \\(\\pi\\) is stationary for \\(P^n\\) for all \\(n \\ge 1\\).'
                },
                {
                    id: 'ch15-ex03',
                    type: 'proof',
                    question: 'Show that a doubly stochastic matrix (where both rows and columns sum to 1) on a finite state space \\(S = \\{1, \\ldots, N\\}\\) has the uniform distribution \\(\\pi_j = 1/N\\) as its stationary distribution.',
                    hint: 'Check that \\(\\pi = (1/N, \\ldots, 1/N)\\) satisfies \\(\\pi P = \\pi\\) using the column-sum condition.',
                    solution: 'Let \\(\\pi_j = 1/N\\) for all \\(j\\). Then \\((\\pi P)_j = \\sum_i \\pi_i p_{ij} = \\frac{1}{N} \\sum_i p_{ij} = \\frac{1}{N} \\cdot 1 = \\frac{1}{N} = \\pi_j\\), where the last equality uses the doubly stochastic condition \\(\\sum_i p_{ij} = 1\\). By uniqueness for irreducible chains, this is the only stationary distribution when the chain is irreducible.'
                },
                {
                    id: 'ch15-ex04',
                    type: 'computation',
                    question: 'A particle moves on \\(\\{0, 1, 2\\}\\) with \\(p_{01} = 1\\), \\(p_{10} = p_{12} = 1/2\\), \\(p_{21} = 1\\). Find the stationary distribution and the mean return time to state 0.',
                    hint: 'This is a "birth-death" chain on three states. Solve \\(\\pi = \\pi P\\). Use the formula \\(\\mathbb{E}_0[T_0] = 1/\\pi_0\\).',
                    solution: 'The chain is 0 -> 1 -> 0 or 2 -> 1 -> ... From \\(\\pi = \\pi P\\): \\(\\pi_0 = \\pi_1/2\\), \\(\\pi_1 = \\pi_0 + \\pi_2\\), \\(\\pi_2 = \\pi_1/2\\). So \\(\\pi_0 = \\pi_2 = \\pi_1/2\\). With \\(\\pi_0 + \\pi_1 + \\pi_2 = 1\\): \\(2\\pi_1 = 1\\), giving \\(\\pi = (1/4, 1/2, 1/4)\\). Mean return time to state 0: \\(\\mathbb{E}_0[T_0] = 1/\\pi_0 = 4\\).'
                }
            ]
        },

        // ========== SECTION 2: Convergence to Stationarity ==========
        {
            id: 'ch15-sec02',
            title: 'Convergence to Stationarity',
            content: `
<p class="section-bridge"><em>Having established the existence of stationary distributions, we now ask the fundamental dynamical question: does the chain actually converge to its stationary distribution? The answer involves the interplay of irreducibility, aperiodicity, and positive recurrence.</em></p>

<p class="section-roadmap"><strong>Section goal:</strong> State and prove the ergodic theorem for Markov chains, introduce total variation distance, and characterize convergence.</p>

<h2>15.2 Convergence to Stationarity</h2>

<div class="env-block definition">
<strong>Definition 15.2.1 (Total Variation Distance).</strong> For two probability distributions \\(\\mu\\) and \\(\\nu\\) on a countable space \\(S\\), the <em>total variation distance</em> is
\\[
\\|\\mu - \\nu\\|_{\\mathrm{TV}} = \\frac{1}{2} \\sum_{x \\in S} |\\mu(x) - \\nu(x)| = \\max_{A \\subseteq S} |\\mu(A) - \\nu(A)|.
\\]
</div>

<div class="env-block remark">
<strong>Remark 15.2.2.</strong> The total variation distance ranges from 0 (identical distributions) to 1 (mutually singular distributions). It quantifies the maximum difference in probability that \\(\\mu\\) and \\(\\nu\\) can assign to any event.
</div>

<div class="env-block definition">
<strong>Definition 15.2.3 (Aperiodicity).</strong> A state \\(i\\) has <em>period</em> \\(d_i = \\gcd\\{n \\ge 1 : p_{ii}^{(n)} > 0\\}\\). If \\(d_i = 1\\), state \\(i\\) is <em>aperiodic</em>. An irreducible chain is aperiodic if all its states are aperiodic (equivalently, if any one state is).
</div>

<div class="env-block theorem">
<strong>Theorem 15.2.4 (Convergence Theorem for Markov Chains).</strong> Let \\(P\\) be the transition matrix of an irreducible, aperiodic, positive recurrent Markov chain with stationary distribution \\(\\pi\\). Then for every initial distribution \\(\\mu\\),
\\[
\\lim_{n \\to \\infty} \\|\\mu P^n - \\pi\\|_{\\mathrm{TV}} = 0.
\\]
In particular, \\(p_{ij}^{(n)} \\to \\pi_j\\) as \\(n \\to \\infty\\) for all \\(i, j \\in S\\).
</div>

<div class="env-block proof">
<strong>Proof sketch.</strong> The proof uses the <em>coupling method</em>. Construct two copies \\((X_n)\\) and \\((Y_n)\\) of the chain, where \\(X_0 \\sim \\mu\\) and \\(Y_0 \\sim \\pi\\), and arrange them to meet (couple) as soon as possible. Once \\(X_n = Y_n\\), keep them together forever. By irreducibility and aperiodicity, the coupling time \\(\\tau = \\inf\\{n : X_n = Y_n\\}\\) is almost surely finite. The coupling inequality gives
\\[
\\|\\mu P^n - \\pi\\|_{\\mathrm{TV}} \\le \\mathbb{P}(\\tau > n) \\to 0.
\\]
\\(\\square\\)
</div>

<div class="env-block warning">
<strong>Warning.</strong> Aperiodicity is essential. For a periodic chain with period \\(d > 1\\), the distribution \\(\\mu P^n\\) does not converge; instead it cycles among \\(d\\) distributions. For example, simple random walk on \\(\\mathbb{Z}/(2k)\\) alternates between even and odd states.
</div>

<div class="env-block example">
<strong>Example 15.2.5 (Convergence Rate of the Two-State Chain).</strong> For the chain in Example 15.1.3 with \\(\\alpha, \\beta \\in (0,1)\\), the eigenvalues of \\(P\\) are \\(1\\) and \\(1 - \\alpha - \\beta\\). Since \\(|1 - \\alpha - \\beta| < 1\\), we get exponential convergence:
\\[
\\|\\mu P^n - \\pi\\|_{\\mathrm{TV}} \\le C \\cdot |1 - \\alpha - \\beta|^n.
\\]
The rate is governed by the <em>spectral gap</em> \\(\\gamma = 1 - |\\lambda_2| = \\alpha + \\beta\\) (when \\(\\alpha + \\beta \\le 1\\)).
</div>

<div class="viz-placeholder" data-viz="viz-tv-distance-decay"></div>

<div class="env-block definition">
<strong>Definition 15.2.6 (Spectral Gap).</strong> For a finite irreducible aperiodic chain with transition matrix \\(P\\) having eigenvalues \\(1 = \\lambda_1 > |\\lambda_2| \\ge \\cdots \\ge |\\lambda_N|\\), the <em>spectral gap</em> is
\\[
\\gamma = 1 - \\max_{i \\ge 2} |\\lambda_i|.
\\]
Larger spectral gap means faster convergence to stationarity.
</div>

<div class="env-block corollary">
<strong>Corollary 15.2.7.</strong> For a finite irreducible aperiodic chain, there exist constants \\(C > 0\\) and \\(\\rho \\in (0,1)\\) such that
\\[
\\max_i \\|P^n(i, \\cdot) - \\pi\\|_{\\mathrm{TV}} \\le C \\rho^n.
\\]
The optimal \\(\\rho\\) is the absolute value of the second-largest eigenvalue of \\(P\\).
</div>
`,
            visualizations: [
                {
                    id: 'viz-tv-distance-decay',
                    title: 'Total Variation Distance Decay',
                    setup(body, controls) {
                        var viz = new VizEngine(body, { width: 700, height: 400, scale: 40, originX: 70, originY: 360 });
                        var alpha = 0.3;
                        var beta = 0.4;

                        VizEngine.createSlider(controls, 'alpha', 0.05, 0.95, 0.3, 0.05, function(v) { alpha = v; });
                        VizEngine.createSlider(controls, 'beta', 0.05, 0.95, 0.4, 0.05, function(v) { beta = v; });

                        viz.animate(function() {
                            viz.clear();
                            var ctx = viz.ctx;

                            viz.screenText('TV Distance: ||mu*P^n - pi||', viz.width / 2, 20, viz.colors.white, 15);

                            var plotX = 70, plotW = 570, plotY = 45, plotH = 280;
                            var maxN = 30;

                            // Axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(plotX, plotY); ctx.lineTo(plotX, plotY + plotH); ctx.lineTo(plotX + plotW, plotY + plotH); ctx.stroke();

                            // Y-axis
                            for (var tick = 0; tick <= 1; tick += 0.25) {
                                var ty = plotY + plotH - tick * plotH;
                                ctx.fillStyle = viz.colors.text; ctx.font = '10px -apple-system,sans-serif';
                                ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
                                ctx.fillText(tick.toFixed(2), plotX - 5, ty);
                                ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 0.5;
                                ctx.beginPath(); ctx.moveTo(plotX, ty); ctx.lineTo(plotX + plotW, ty); ctx.stroke();
                            }

                            // X-axis labels
                            for (var xt = 0; xt <= maxN; xt += 5) {
                                var xp = plotX + (xt / maxN) * plotW;
                                ctx.fillStyle = viz.colors.text; ctx.font = '10px -apple-system,sans-serif';
                                ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                                ctx.fillText(xt.toString(), xp, plotY + plotH + 4);
                            }
                            viz.screenText('n (steps)', plotX + plotW / 2, plotY + plotH + 25, viz.colors.text, 11);
                            viz.screenText('TV dist', plotX - 40, plotY + plotH / 2, viz.colors.text, 11);

                            // Compute TV distances
                            var lam2 = 1 - alpha - beta;
                            var pi0 = beta / (alpha + beta);

                            // From state 0 start: mu = (1,0)
                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var n = 0; n <= maxN; n++) {
                                var tv = Math.abs(1 - pi0) * Math.pow(Math.abs(lam2), n);
                                tv = Math.min(tv, 1);
                                var px = plotX + (n / maxN) * plotW;
                                var py = plotY + plotH - tv * plotH;
                                if (n === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            // From state 1 start: mu = (0,1)
                            ctx.strokeStyle = viz.colors.teal; ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var n2 = 0; n2 <= maxN; n2++) {
                                var tv2 = Math.abs(pi0) * Math.pow(Math.abs(lam2), n2);
                                tv2 = Math.min(tv2, 1);
                                var px2 = plotX + (n2 / maxN) * plotW;
                                var py2 = plotY + plotH - tv2 * plotH;
                                if (n2 === 0) ctx.moveTo(px2, py2); else ctx.lineTo(px2, py2);
                            }
                            ctx.stroke();

                            // Info
                            var gap = alpha + beta;
                            viz.screenText('Spectral gap = ' + gap.toFixed(2) + ',  |lam_2| = ' + Math.abs(lam2).toFixed(3), viz.width / 2, plotY + plotH + 48, viz.colors.yellow, 12);

                            // Legend
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillRect(plotX + plotW - 140, plotY + 10, 12, 12);
                            ctx.fillStyle = viz.colors.text; ctx.font = '11px -apple-system,sans-serif'; ctx.textAlign = 'left';
                            ctx.fillText('Start at state 0', plotX + plotW - 124, plotY + 18);
                            ctx.fillStyle = viz.colors.teal;
                            ctx.fillRect(plotX + plotW - 140, plotY + 30, 12, 12);
                            ctx.fillStyle = viz.colors.text;
                            ctx.fillText('Start at state 1', plotX + plotW - 124, plotY + 38);
                        });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch15-ex05',
                    type: 'proof',
                    question: 'Show that the total variation distance satisfies \\(\\|\\mu - \\nu\\|_{\\mathrm{TV}} = \\max_{A \\subseteq S} |\\mu(A) - \\nu(A)| = \\frac{1}{2}\\sum_{x}|\\mu(x) - \\nu(x)|\\). Prove both equalities.',
                    hint: 'For the second equality, split \\(S\\) into \\(B = \\{x : \\mu(x) \\ge \\nu(x)\\}\\) and its complement. Note \\(\\sum_B (\\mu(x) - \\nu(x)) = \\mu(B) - \\nu(B) = \\nu(B^c) - \\mu(B^c)\\).',
                    solution: 'Let \\(B = \\{x : \\mu(x) \\ge \\nu(x)\\}\\). Then \\(\\sum_x |\\mu(x) - \\nu(x)| = \\sum_B (\\mu(x)-\\nu(x)) + \\sum_{B^c}(\\nu(x)-\\mu(x)) = 2(\\mu(B)-\\nu(B))\\). For any \\(A \\subseteq S\\), \\(|\\mu(A)-\\nu(A)| = |\\sum_{x \\in A}(\\mu(x)-\\nu(x))| \\le \\sum_{x \\in A}|\\mu(x)-\\nu(x)| \\le \\frac{1}{2}\\sum_x|\\mu(x)-\\nu(x)|\\). The maximum is achieved at \\(A = B\\).'
                },
                {
                    id: 'ch15-ex06',
                    type: 'computation',
                    question: 'For the two-state chain with \\(\\alpha = 0.2\\), \\(\\beta = 0.3\\), starting from state 0, compute \\(\\|\\mu P^n - \\pi\\|_{\\mathrm{TV}}\\) for \\(n = 1, 2, 5, 10\\).',
                    hint: 'Use \\(\\lambda_2 = 1 - \\alpha - \\beta = 0.5\\). The TV distance from state 0 is \\((1 - \\pi_0)|\\lambda_2|^n\\).',
                    solution: 'We have \\(\\pi_0 = 0.3/0.5 = 0.6\\), \\(\\lambda_2 = 0.5\\). TV distance \\(= 0.4 \\cdot 0.5^n\\). For \\(n=1\\): \\(0.2\\). For \\(n=2\\): \\(0.1\\). For \\(n=5\\): \\(0.4/32 = 0.0125\\). For \\(n=10\\): \\(0.4/1024 \\approx 0.00039\\).'
                },
                {
                    id: 'ch15-ex07',
                    type: 'proof',
                    question: 'Give an example of an irreducible periodic chain on \\(\\{0,1\\}\\) and show that \\(P^n(0, \\cdot)\\) does not converge as \\(n \\to \\infty\\).',
                    hint: 'Consider the deterministic chain \\(p_{01} = p_{10} = 1\\). What happens to \\(P^n\\)?',
                    solution: 'Let \\(P = \\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}\\). Then \\(P^{2k} = I\\) and \\(P^{2k+1} = P\\). So \\(P^n(0,0)\\) alternates between 1 and 0, hence does not converge. The chain has period 2. The stationary distribution \\(\\pi = (1/2, 1/2)\\) exists but \\(P^n(0,\\cdot)\\) fails to converge to it, illustrating the necessity of aperiodicity.'
                }
            ]
        },

        // ========== SECTION 3: The Ergodic Theorem ==========
        {
            id: 'ch15-sec03',
            title: 'The Ergodic Theorem',
            content: `
<p class="section-bridge"><em>Convergence in distribution tells us about the chain's long-run behavior "at a single time." The ergodic theorem makes an even stronger statement: time averages converge to space averages almost surely.</em></p>

<p class="section-roadmap"><strong>Section goal:</strong> State and interpret Birkhoff's ergodic theorem, prove the Markov chain version, and explore the connection between time averages and expectations under the stationary distribution.</p>

<h2>15.3 The Ergodic Theorem</h2>

<div class="env-block intuition">
    <div class="env-title">Time Averages Equal Space Averages</div>
    <div class="env-body">
        <p>Imagine observing a single trajectory of a Markov chain over a very long time. The fraction of time spent in state \\(j\\) converges to \\(\\pi_j\\). More generally, the time average of any function \\(f\\) along the trajectory converges to the expectation of \\(f\\) under \\(\\pi\\). This is the essence of ergodicity: a single long trajectory "explores" the entire state space in a statistically representative way.</p>
    </div>
</div>

<div class="env-block theorem">
<strong>Theorem 15.3.1 (Ergodic Theorem for Markov Chains).</strong> Let \\((X_n)_{n \\ge 0}\\) be an irreducible positive recurrent Markov chain with stationary distribution \\(\\pi\\). Then for any bounded function \\(f: S \\to \\mathbb{R}\\) and any initial state \\(X_0 = i\\),
\\[
\\frac{1}{n} \\sum_{k=0}^{n-1} f(X_k) \\xrightarrow{a.s.} \\sum_{j \\in S} f(j) \\, \\pi_j = \\mathbb{E}_\\pi[f(X)]
\\]
as \\(n \\to \\infty\\).
</div>

<div class="env-block proof">
<strong>Proof sketch.</strong> The key idea uses <em>renewal theory</em>. Let \\(T_i^{(0)} = 0\\) and \\(T_i^{(k)}\\) be the \\(k\\)-th return time to state \\(i\\). The "excursion" between the \\((k-1)\\)-th and \\(k\\)-th returns forms an i.i.d. sequence. By the strong law of large numbers applied to the sum of \\(f\\) over each excursion,
\\[
\\frac{\\sum_{m=0}^{T_i^{(k)}-1} f(X_m)}{k} \\xrightarrow{a.s.} \\mathbb{E}_i\\!\\left[\\sum_{m=0}^{T_i - 1} f(X_m)\\right].
\\]
Since \\(T_i^{(k)}/k \\to \\mathbb{E}_i[T_i] = 1/\\pi_i\\) by SLLN, combining gives the result. \\(\\square\\)
</div>

<div class="env-block corollary">
<strong>Corollary 15.3.2 (Frequency Interpretation).</strong> Taking \\(f = \\mathbf{1}_{\\{j\\}}\\) in the ergodic theorem,
\\[
\\frac{1}{n} \\sum_{k=0}^{n-1} \\mathbf{1}_{\\{X_k = j\\}} \\xrightarrow{a.s.} \\pi_j.
\\]
The long-run fraction of time spent in state \\(j\\) converges almost surely to \\(\\pi_j\\).
</div>

<div class="viz-placeholder" data-viz="viz-ergodic-time-avg"></div>

<h3>Birkhoff's Ergodic Theorem (General Form)</h3>

<p>The Markov chain ergodic theorem is a special case of a far more general result in ergodic theory, due to Birkhoff (1931).</p>

<div class="env-block definition">
<strong>Definition 15.3.3 (Measure-Preserving Transformation).</strong> Let \\((\\Omega, \\mathcal{F}, \\mathbb{P})\\) be a probability space. A measurable map \\(T: \\Omega \\to \\Omega\\) is <em>measure-preserving</em> if \\(\\mathbb{P}(T^{-1}(A)) = \\mathbb{P}(A)\\) for all \\(A \\in \\mathcal{F}\\). The transformation is <em>ergodic</em> if every invariant set (i.e., \\(T^{-1}(A) = A\\)) has probability 0 or 1.
</div>

<div class="env-block theorem">
<strong>Theorem 15.3.4 (Birkhoff's Pointwise Ergodic Theorem).</strong> Let \\(T\\) be a measure-preserving transformation on \\((\\Omega, \\mathcal{F}, \\mathbb{P})\\) and let \\(f \\in L^1(\\mathbb{P})\\). Then the limit
\\[
\\bar{f}(\\omega) = \\lim_{n \\to \\infty} \\frac{1}{n} \\sum_{k=0}^{n-1} f(T^k \\omega)
\\]
exists \\(\\mathbb{P}\\)-a.s. and satisfies \\(\\bar{f} \\circ T = \\bar{f}\\) a.s. If additionally \\(T\\) is ergodic, then \\(\\bar{f} = \\mathbb{E}[f]\\) a.s.
</div>

<div class="env-block remark">
<strong>Remark 15.3.5.</strong> The ergodic theorem is one of the most fundamental results in dynamical systems and probability. It justifies the use of Monte Carlo simulation: to estimate \\(\\mathbb{E}_\\pi[f]\\), simply run the chain and compute the time average of \\(f\\) along a single trajectory.
</div>

<div class="env-block example">
<strong>Example 15.3.6 (Irrational Rotation).</strong> Let \\(\\Omega = [0,1)\\) with Lebesgue measure, and \\(T(x) = x + \\alpha \\pmod{1}\\) for irrational \\(\\alpha\\). Then \\(T\\) is ergodic, and by Birkhoff's theorem, for any \\(f \\in L^1\\),
\\[
\\frac{1}{n} \\sum_{k=0}^{n-1} f(x + k\\alpha \\bmod 1) \\to \\int_0^1 f(t) \\, dt \\quad \\text{a.s.}
\\]
This recovers Weyl's equidistribution theorem: the sequence \\(\\{n\\alpha\\}\\) is equidistributed modulo 1.
</div>

<div class="viz-placeholder" data-viz="viz-birkhoff-irrational"></div>
`,
            visualizations: [
                {
                    id: 'viz-ergodic-time-avg',
                    title: 'Ergodic Theorem: Time Average Converges',
                    setup(body, controls) {
                        var viz = new VizEngine(body, { width: 700, height: 400, scale: 40, originX: 60, originY: 360 });

                        var trajectory = [];
                        var nSteps = 500;
                        var running = false;

                        // 4-state chain
                        var P = [
                            [0.1, 0.4, 0.3, 0.2],
                            [0.3, 0.2, 0.1, 0.4],
                            [0.2, 0.3, 0.3, 0.2],
                            [0.4, 0.1, 0.2, 0.3]
                        ];
                        var fVals = [1, 3, 2, 5]; // f(state)

                        function sampleNext(state) {
                            var u = Math.random();
                            var cumul = 0;
                            for (var j = 0; j < 4; j++) {
                                cumul += P[state][j];
                                if (u < cumul) return j;
                            }
                            return 3;
                        }

                        function generate() {
                            trajectory = [];
                            var state = 0;
                            for (var i = 0; i < nSteps; i++) {
                                trajectory.push(state);
                                state = sampleNext(state);
                            }
                        }

                        generate();

                        VizEngine.createButton(controls, 'New Trajectory', function() { generate(); });
                        VizEngine.createSlider(controls, 'Steps', 50, 1000, 500, 50, function(v) { nSteps = Math.round(v); generate(); });

                        viz.animate(function() {
                            viz.clear();
                            var ctx = viz.ctx;

                            viz.screenText('Time Average of f(X_k) Converging to E_pi[f]', viz.width / 2, 18, viz.colors.white, 14);

                            // Compute stationary distribution numerically
                            var piStat = [0.25, 0.25, 0.25, 0.25];
                            // Power iteration
                            for (var iter = 0; iter < 200; iter++) {
                                var newPi = [0, 0, 0, 0];
                                for (var j = 0; j < 4; j++) {
                                    for (var i = 0; i < 4; i++) {
                                        newPi[j] += piStat[i] * P[i][j];
                                    }
                                }
                                piStat = newPi;
                            }
                            var Ef = 0;
                            for (var s = 0; s < 4; s++) Ef += piStat[s] * fVals[s];

                            var plotX = 60, plotW = 590, plotY = 40, plotH = 280;
                            var maxY = 6;

                            // Axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(plotX, plotY); ctx.lineTo(plotX, plotY + plotH); ctx.lineTo(plotX + plotW, plotY + plotH); ctx.stroke();

                            // Horizontal line for E_pi[f]
                            var efY = plotY + plotH - (Ef / maxY) * plotH;
                            ctx.strokeStyle = viz.colors.yellow; ctx.lineWidth = 2; ctx.setLineDash([6, 4]);
                            ctx.beginPath(); ctx.moveTo(plotX, efY); ctx.lineTo(plotX + plotW, efY); ctx.stroke();
                            ctx.setLineDash([]);
                            viz.screenText('E_pi[f] = ' + Ef.toFixed(3), plotX + plotW - 60, efY - 12, viz.colors.yellow, 11);

                            // Plot running average
                            var runSum = 0;
                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2;
                            ctx.beginPath();
                            var len = Math.min(trajectory.length, nSteps);
                            for (var k = 0; k < len; k++) {
                                runSum += fVals[trajectory[k]];
                                var avg = runSum / (k + 1);
                                var px = plotX + (k / nSteps) * plotW;
                                var py = plotY + plotH - (avg / maxY) * plotH;
                                if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            viz.screenText('n', plotX + plotW / 2, plotY + plotH + 20, viz.colors.text, 11);
                            viz.screenText('Running avg of f', plotX - 10, plotY + plotH / 2, viz.colors.text, 10);

                            // Final average
                            if (len > 0) {
                                var finalAvg = runSum / len;
                                viz.screenText('Final avg: ' + finalAvg.toFixed(3) + ' (n=' + len + ')', viz.width / 2, plotY + plotH + 45, viz.colors.blue, 12);
                            }
                        });
                        return viz;
                    }
                },
                {
                    id: 'viz-birkhoff-irrational',
                    title: 'Birkhoff Ergodic Theorem: Irrational Rotation',
                    setup(body, controls) {
                        var viz = new VizEngine(body, { width: 700, height: 400, scale: 40, originX: 60, originY: 370 });
                        var alphaVal = 0.4142; // sqrt(2)-1 approx
                        var nPoints = 100;

                        VizEngine.createSlider(controls, 'alpha', 0.01, 0.99, 0.41, 0.01, function(v) { alphaVal = v; });
                        VizEngine.createSlider(controls, 'Points n', 10, 500, 100, 10, function(v) { nPoints = Math.round(v); });

                        viz.animate(function() {
                            viz.clear();
                            var ctx = viz.ctx;

                            viz.screenText('Irrational Rotation: {k*alpha mod 1} on [0,1)', viz.width / 2, 18, viz.colors.white, 14);

                            // Top: plot the points on a circle
                            var ccx = 200, ccy = 180, cr = 100;
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.arc(ccx, ccy, cr, 0, Math.PI * 2); ctx.stroke();

                            // Plot points on circle
                            for (var k = 0; k < nPoints; k++) {
                                var val = (k * alphaVal) % 1;
                                var angle = 2 * Math.PI * val - Math.PI / 2;
                                var px = ccx + cr * Math.cos(angle);
                                var py = ccy + cr * Math.sin(angle);
                                var alpha2 = Math.max(0.2, 1 - k / nPoints);
                                ctx.fillStyle = 'rgba(88,166,255,' + alpha2 + ')';
                                ctx.beginPath(); ctx.arc(px, py, 2.5, 0, Math.PI * 2); ctx.fill();
                            }

                            // Right: histogram
                            var nBins = 10;
                            var bins = new Array(nBins).fill(0);
                            for (var k2 = 0; k2 < nPoints; k2++) {
                                var val2 = (k2 * alphaVal) % 1;
                                var bin = Math.min(Math.floor(val2 * nBins), nBins - 1);
                                bins[bin]++;
                            }
                            var maxBin = Math.max.apply(null, bins);

                            var hx = 380, hw = 270, hy = 60, hh = 250;
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(hx, hy + hh); ctx.lineTo(hx + hw, hy + hh); ctx.stroke();

                            var binW = hw / nBins;
                            for (var b = 0; b < nBins; b++) {
                                var barH = maxBin > 0 ? (bins[b] / maxBin) * (hh - 20) : 0;
                                ctx.fillStyle = viz.colors.teal + '88';
                                ctx.fillRect(hx + b * binW + 2, hy + hh - barH, binW - 4, barH);
                                ctx.strokeStyle = viz.colors.teal;
                                ctx.strokeRect(hx + b * binW + 2, hy + hh - barH, binW - 4, barH);
                            }

                            // Uniform reference line
                            var uniformH = maxBin > 0 ? ((nPoints / nBins) / maxBin) * (hh - 20) : 0;
                            ctx.strokeStyle = viz.colors.yellow; ctx.lineWidth = 1.5; ctx.setLineDash([4, 4]);
                            ctx.beginPath(); ctx.moveTo(hx, hy + hh - uniformH); ctx.lineTo(hx + hw, hy + hh - uniformH); ctx.stroke();
                            ctx.setLineDash([]);

                            viz.screenText('Histogram of orbit', hx + hw / 2, hy - 10, viz.colors.white, 13);
                            viz.screenText('Dashed = uniform', hx + hw / 2, hy + hh + 20, viz.colors.yellow, 10);
                            viz.screenText('n = ' + nPoints + ', alpha = ' + alphaVal.toFixed(4), viz.width / 2, viz.height - 15, viz.colors.text, 11);
                        });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch15-ex08',
                    type: 'proof',
                    question: 'Let \\((X_n)\\) be an irreducible positive recurrent chain on \\(S = \\{1, 2, 3\\}\\) with stationary distribution \\(\\pi\\). Prove that \\(\\frac{1}{n}\\sum_{k=0}^{n-1}\\mathbf{1}_{\\{X_k = j\\}} \\to \\pi_j\\) a.s. using the renewal argument outlined in the proof of Theorem 15.3.1.',
                    hint: 'Identify the i.i.d. excursions between returns to state \\(j\\). Apply SLLN to the numerator (number of returns by time \\(n\\)) and note that the length of each excursion has finite mean \\(1/\\pi_j\\).',
                    solution: 'Let \\(N_j(n) = \\sum_{k=0}^{n-1}\\mathbf{1}_{\\{X_k=j\\}}\\) count visits to \\(j\\) by time \\(n\\). Between successive returns to \\(j\\), the chain makes i.i.d. excursions of mean length \\(\\mu_j = \\mathbb{E}_j[T_j]\\). By SLLN, the \\(k\\)-th return time \\(T_j^{(k)}/k \\to \\mu_j\\) a.s. Since \\(N_j(n) \\to \\infty\\) a.s. and \\(n/N_j(n) \\to \\mu_j\\), we get \\(N_j(n)/n \\to 1/\\mu_j = \\pi_j\\) a.s.'
                },
                {
                    id: 'ch15-ex09',
                    type: 'computation',
                    question: 'A weather model has states Sunny (S), Cloudy (C), Rainy (R) with transition probabilities: S->S 0.7, S->C 0.2, S->R 0.1; C->S 0.3, C->C 0.4, C->R 0.3; R->S 0.2, R->C 0.3, R->R 0.5. Find the long-run fraction of sunny days.',
                    hint: 'Find the stationary distribution by solving \\(\\pi = \\pi P\\) with \\(\\pi_S + \\pi_C + \\pi_R = 1\\). The ergodic theorem says the long-run fraction of sunny days equals \\(\\pi_S\\).',
                    solution: 'Solving \\(\\pi = \\pi P\\): \\(\\pi_S = 0.7\\pi_S + 0.3\\pi_C + 0.2\\pi_R\\), \\(\\pi_C = 0.2\\pi_S + 0.4\\pi_C + 0.3\\pi_R\\), plus normalization. From the first equation: \\(0.3\\pi_S = 0.3\\pi_C + 0.2\\pi_R\\). From the second: \\(0.6\\pi_C = 0.2\\pi_S + 0.3\\pi_R\\). Solving with normalization gives \\(\\pi_S = 18/47 \\approx 0.383\\), \\(\\pi_C = 14/47 \\approx 0.298\\), \\(\\pi_R = 15/47 \\approx 0.319\\). The long-run fraction of sunny days is about 38.3%.'
                },
                {
                    id: 'ch15-ex10',
                    type: 'proof',
                    question: 'Let \\(T: [0,1) \\to [0,1)\\) be an irrational rotation \\(T(x) = x + \\alpha \\pmod{1}\\). Prove that \\(T\\) preserves Lebesgue measure. Then use Birkhoff\'s theorem to show \\(\\frac{1}{n}\\#\\{0 \\le k < n : k\\alpha \\bmod 1 \\in [a,b]\\} \\to b - a\\).',
                    hint: 'For measure preservation, show \\(T^{-1}([c,d)) = [(c-\\alpha) \\bmod 1, (d-\\alpha) \\bmod 1)\\) and this has the same Lebesgue measure. Apply Birkhoff with \\(f = \\mathbf{1}_{[a,b]}\\).',
                    solution: 'Measure preservation: \\(T^{-1}([c,d)) = \\{x : x + \\alpha \\bmod 1 \\in [c,d)\\}\\). This is a translate of \\([c,d)\\) modulo 1, which has the same Lebesgue measure \\(d-c\\). Since Borel sets are generated by intervals, \\(T\\) preserves Lebesgue measure. \\(T\\) is ergodic (standard result for irrational rotations). By Birkhoff, \\(\\frac{1}{n}\\sum_{k=0}^{n-1}\\mathbf{1}_{[a,b]}(T^k x) \\to \\int_0^1 \\mathbf{1}_{[a,b]}\\,dt = b-a\\) for a.e. \\(x\\).'
                }
            ]
        },

        // ========== SECTION 4: Mixing Times ==========
        {
            id: 'ch15-sec04',
            title: 'Mixing Times',
            content: `
<p class="section-bridge"><em>We know that ergodic chains converge to stationarity, but how fast? The mixing time quantifies the number of steps needed for the chain's distribution to be close to equilibrium. This concept is central to the theory of Markov chain Monte Carlo.</em></p>

<p class="section-roadmap"><strong>Section goal:</strong> Define the mixing time, explore its relationship with the spectral gap, and introduce the cutoff phenomenon.</p>

<h2>15.4 Mixing Times</h2>

<div class="env-block definition">
<strong>Definition 15.4.1 (Mixing Time).</strong> For an ergodic (irreducible, aperiodic, positive recurrent) Markov chain with transition matrix \\(P\\) and stationary distribution \\(\\pi\\), define the <em>worst-case distance to stationarity</em> at time \\(n\\) as
\\[
d(n) = \\max_{i \\in S} \\|P^n(i, \\cdot) - \\pi\\|_{\\mathrm{TV}}.
\\]
The <em>mixing time</em> (at threshold \\(\\varepsilon\\)) is
\\[
t_{\\mathrm{mix}}(\\varepsilon) = \\min\\{n \\ge 0 : d(n) \\le \\varepsilon\\}.
\\]
When \\(\\varepsilon\\) is omitted, the convention is \\(t_{\\mathrm{mix}} = t_{\\mathrm{mix}}(1/4)\\).
</div>

<div class="env-block remark">
<strong>Remark 15.4.2.</strong> The choice of threshold \\(1/4\\) is somewhat arbitrary but convenient: by the submultiplicativity property \\(d(m + n) \\le d(m) \\cdot d(n) \\cdot \\text{(correction)}\\), different thresholds lead to mixing times that differ by at most a constant factor.
</div>

<div class="env-block theorem">
<strong>Theorem 15.4.3 (Submultiplicativity).</strong> For an ergodic chain,
\\[
d(m + n) \\le d(m) \\cdot d(n) \\cdot \\frac{1}{\\min_j \\pi_j}.
\\]
In particular, for a chain on \\(N\\) states with uniform stationary distribution,
\\[
d(k \\cdot t_{\\mathrm{mix}}) \\le \\left(\\frac{1}{4}\\right)^k \\cdot N.
\\]
</div>

<h3>Spectral Gap and Mixing Time</h3>

<div class="env-block theorem">
<strong>Theorem 15.4.4 (Spectral Gap Bound on Mixing Time).</strong> For a finite ergodic reversible chain with spectral gap \\(\\gamma\\),
\\[
\\frac{1}{\\gamma} \\left(\\ln \\frac{1}{2\\varepsilon}\\right) - 1 \\le t_{\\mathrm{mix}}(\\varepsilon) \\le \\frac{1}{\\gamma} \\ln\\!\\left(\\frac{1}{\\varepsilon \\, \\pi_{\\min}}\\right),
\\]
where \\(\\pi_{\\min} = \\min_j \\pi_j\\).
</div>

<div class="env-block remark">
<strong>Remark 15.4.5.</strong> For a chain with uniform stationary distribution on \\(N\\) states, \\(\\pi_{\\min} = 1/N\\), so the upper bound becomes \\(t_{\\mathrm{mix}}(\\varepsilon) \\le \\gamma^{-1} \\ln(N / \\varepsilon)\\). The mixing time is of order \\(\\gamma^{-1} \\log N\\) when the spectral gap is bounded away from zero.
</div>

<div class="env-block example">
<strong>Example 15.4.6 (Random Walk on the Cycle).</strong> Consider simple random walk on \\(\\mathbb{Z}/N\\mathbb{Z}\\) (move left or right with probability \\(1/2\\) each, with a lazy step to ensure aperiodicity). The spectral gap is \\(\\gamma = 1 - \\cos(2\\pi/N) \\approx 2\\pi^2/N^2\\) for large \\(N\\). The mixing time is of order \\(N^2\\), which is slow: the chain must perform a diffusive exploration of the cycle.
</div>

<div class="env-block example">
<strong>Example 15.4.7 (Random Walk on the Hypercube).</strong> Consider a lazy random walk on \\(\\{0,1\\}^d\\): at each step, with probability \\(1/2\\) stay put; with probability \\(1/2\\), pick a coordinate uniformly and flip it. The spectral gap is \\(\\gamma = 1/d\\) and the mixing time is \\(t_{\\mathrm{mix}} = \\Theta(d \\log d)\\).
</div>

<div class="viz-placeholder" data-viz="viz-mixing-time"></div>

<h3>The Cutoff Phenomenon</h3>

<div class="env-block definition">
<strong>Definition 15.4.8 (Cutoff).</strong> A family of Markov chains \\((P_N)\\) indexed by a parameter \\(N\\) (typically the state space size) exhibits <em>cutoff</em> at time \\(t_N\\) with <em>window</em> \\(w_N \\ll t_N\\) if
\\[
d_N(t_N - c \\, w_N) \\to 1 \\quad \\text{and} \\quad d_N(t_N + c \\, w_N) \\to 0
\\]
for every constant \\(c > 0\\), as \\(N \\to \\infty\\).
</div>

<div class="env-block intuition">
<strong>Intuition.</strong> A chain with cutoff transitions abruptly from "far from equilibrium" to "essentially at equilibrium" over a time window that is negligible compared to the mixing time. The TV distance plot looks like a step function.
</div>

<div class="env-block example">
<strong>Example 15.4.9 (Card Shuffling).</strong> The famous result of Diaconis and Shahshahani (1981) shows that riffle shuffling a deck of \\(N\\) cards exhibits cutoff at \\(t_N = \\frac{3}{2} \\log_2 N\\) shuffles. For a standard 52-card deck, about 7 shuffles suffice; 6 are far from random, 8 are indistinguishable from random.
</div>

<div class="viz-placeholder" data-viz="viz-cutoff"></div>
`,
            visualizations: [
                {
                    id: 'viz-mixing-time',
                    title: 'Mixing Time: TV Distance Decay',
                    setup(body, controls) {
                        var viz = new VizEngine(body, { width: 700, height: 400, scale: 40, originX: 70, originY: 360 });
                        var chainSize = 10;

                        VizEngine.createSlider(controls, 'Chain size N', 3, 30, 10, 1, function(v) { chainSize = Math.round(v); });

                        viz.animate(function() {
                            viz.clear();
                            var ctx = viz.ctx;

                            viz.screenText('Mixing Time for Lazy Random Walk on Cycle Z/NZ', viz.width / 2, 18, viz.colors.white, 14);

                            var N = chainSize;
                            var plotX = 70, plotW = 570, plotY = 40, plotH = 280;
                            var maxN2 = Math.max(N * N * 2, 50);

                            // Axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(plotX, plotY); ctx.lineTo(plotX, plotY + plotH); ctx.lineTo(plotX + plotW, plotY + plotH); ctx.stroke();

                            // Y-axis
                            for (var tick = 0; tick <= 1; tick += 0.25) {
                                var ty = plotY + plotH - tick * plotH;
                                ctx.fillStyle = viz.colors.text; ctx.font = '10px -apple-system,sans-serif';
                                ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
                                ctx.fillText(tick.toFixed(2), plotX - 5, ty);
                            }

                            // Compute TV distance numerically via eigenvalues
                            // Eigenvalues of lazy RW on Z/NZ: lambda_k = (1 + cos(2*pi*k/N))/2
                            var nPlotPoints = 200;
                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            var tmix = -1;
                            for (var step = 0; step <= nPlotPoints; step++) {
                                var t = (step / nPlotPoints) * maxN2;
                                // Upper bound on TV using spectral method
                                var tvUpper = 0;
                                for (var k = 1; k < N; k++) {
                                    var lam = (1 + Math.cos(2 * Math.PI * k / N)) / 2;
                                    tvUpper += Math.pow(Math.abs(lam), t);
                                }
                                tvUpper = Math.min(tvUpper / 2, 1);
                                if (tmix < 0 && tvUpper <= 0.25) tmix = t;
                                var px = plotX + (step / nPlotPoints) * plotW;
                                var py = plotY + plotH - tvUpper * plotH;
                                if (step === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            // 1/4 threshold line
                            var threshY = plotY + plotH - 0.25 * plotH;
                            ctx.strokeStyle = viz.colors.orange; ctx.lineWidth = 1.5; ctx.setLineDash([6, 4]);
                            ctx.beginPath(); ctx.moveTo(plotX, threshY); ctx.lineTo(plotX + plotW, threshY); ctx.stroke();
                            ctx.setLineDash([]);
                            viz.screenText('epsilon = 1/4', plotX + plotW - 50, threshY - 10, viz.colors.orange, 10);

                            // Mark mixing time
                            if (tmix > 0) {
                                var tmixX = plotX + (tmix / maxN2) * plotW;
                                ctx.strokeStyle = viz.colors.green; ctx.lineWidth = 1.5; ctx.setLineDash([4, 3]);
                                ctx.beginPath(); ctx.moveTo(tmixX, plotY); ctx.lineTo(tmixX, plotY + plotH); ctx.stroke();
                                ctx.setLineDash([]);
                                viz.screenText('t_mix ~ ' + Math.round(tmix), tmixX, plotY + plotH + 18, viz.colors.green, 11);
                            }

                            viz.screenText('N = ' + N + ', t_mix ~ O(N^2) = O(' + (N * N) + ')', viz.width / 2, plotY + plotH + 45, viz.colors.teal, 12);
                            viz.screenText('Steps', plotX + plotW / 2, plotY + plotH + 25, viz.colors.text, 11);
                        });
                        return viz;
                    }
                },
                {
                    id: 'viz-cutoff',
                    title: 'The Cutoff Phenomenon',
                    setup(body, controls) {
                        var viz = new VizEngine(body, { width: 700, height: 400, scale: 40, originX: 70, originY: 360 });

                        viz.animate(function() {
                            viz.clear();
                            var ctx = viz.ctx;

                            viz.screenText('Cutoff Phenomenon: Sharp Transition to Equilibrium', viz.width / 2, 18, viz.colors.white, 14);

                            var plotX = 70, plotW = 570, plotY = 40, plotH = 280;

                            // Axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(plotX, plotY); ctx.lineTo(plotX, plotY + plotH); ctx.lineTo(plotX + plotW, plotY + plotH); ctx.stroke();

                            for (var tick = 0; tick <= 1; tick += 0.25) {
                                var ty = plotY + plotH - tick * plotH;
                                ctx.fillStyle = viz.colors.text; ctx.font = '10px -apple-system,sans-serif';
                                ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
                                ctx.fillText(tick.toFixed(2), plotX - 5, ty);
                            }

                            // Plot TV distance for several N values (card shuffling model)
                            var Ns = [20, 40, 80, 160];
                            var colors = [viz.colors.blue, viz.colors.teal, viz.colors.orange, viz.colors.purple];
                            var maxT = 30;

                            for (var ni = 0; ni < Ns.length; ni++) {
                                var NN = Ns[ni];
                                var tCutoff = 1.5 * Math.log(NN) / Math.log(2);
                                ctx.strokeStyle = colors[ni]; ctx.lineWidth = 2;
                                ctx.beginPath();
                                for (var step = 0; step <= 200; step++) {
                                    var t = (step / 200) * maxT;
                                    // Approximate TV distance for riffle shuffle: sigmoid-like around t_cutoff
                                    var u = (t - tCutoff) / Math.sqrt(tCutoff * 0.3);
                                    var tv = 1 / (1 + Math.exp(1.5 * u));
                                    tv = Math.min(Math.max(tv, 0), 1);
                                    var px = plotX + (step / 200) * plotW;
                                    var py = plotY + plotH - tv * plotH;
                                    if (step === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
                                }
                                ctx.stroke();
                            }

                            // Legend
                            for (var li = 0; li < Ns.length; li++) {
                                ctx.fillStyle = colors[li];
                                ctx.fillRect(plotX + plotW - 110, plotY + 10 + li * 20, 12, 12);
                                ctx.fillStyle = viz.colors.text; ctx.font = '11px -apple-system,sans-serif'; ctx.textAlign = 'left';
                                ctx.fillText('N = ' + Ns[li], plotX + plotW - 94, plotY + 18 + li * 20);
                            }

                            viz.screenText('Number of shuffles', plotX + plotW / 2, plotY + plotH + 22, viz.colors.text, 11);
                            viz.screenText('d(n)', plotX - 40, plotY + plotH / 2, viz.colors.text, 11);
                            viz.screenText('As N grows, the transition becomes sharper (cutoff)', viz.width / 2, plotY + plotH + 48, viz.colors.yellow, 11);
                        });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch15-ex11',
                    type: 'computation',
                    question: 'For the lazy random walk on \\(\\mathbb{Z}/N\\mathbb{Z}\\) (stay with probability 1/2, move left or right each with probability 1/4), compute the spectral gap \\(\\gamma\\) as a function of \\(N\\). Estimate \\(t_{\\mathrm{mix}}\\) for \\(N = 100\\).',
                    hint: 'The eigenvalues are \\(\\lambda_k = (1 + \\cos(2\\pi k/N))/2\\). The spectral gap is \\(\\gamma = 1 - \\lambda_1 = 1 - (1+\\cos(2\\pi/N))/2\\).',
                    solution: 'The eigenvalues are \\(\\lambda_k = (1 + \\cos(2\\pi k/N))/2\\) for \\(k = 0, 1, \\ldots, N-1\\). The largest non-trivial eigenvalue is \\(\\lambda_1 = (1 + \\cos(2\\pi/N))/2\\). The spectral gap is \\(\\gamma = 1 - \\lambda_1 = (1 - \\cos(2\\pi/N))/2 \\approx \\pi^2/N^2\\) for large \\(N\\). For \\(N = 100\\): \\(\\gamma \\approx \\pi^2/10000 \\approx 0.000987\\). Then \\(t_{\\mathrm{mix}} \\approx \\gamma^{-1}\\ln(N/\\varepsilon) \\approx 10000/\\pi^2 \\cdot \\ln(400) \\approx 1013 \\cdot 5.99 \\approx 6068\\).'
                },
                {
                    id: 'ch15-ex12',
                    type: 'proof',
                    question: 'Prove the submultiplicativity property: \\(d(m+n) \\le 2 \\, d(m) \\cdot d(n)\\) for a chain with uniform stationary distribution.',
                    hint: 'Write \\(P^{m+n}(i,\\cdot) - \\pi = \\sum_k (P^m(i,k) - \\pi_k) P^n(k,\\cdot) + \\sum_k \\pi_k(P^n(k,\\cdot) - \\pi)\\) and use the triangle inequality.',
                    solution: 'For any \\(i\\) and event \\(A\\): \\(P^{m+n}(i,A) - \\pi(A) = \\sum_k P^m(i,k)(P^n(k,A) - \\pi(A)) + \\sum_k P^m(i,k)\\pi(A) - \\pi(A) = \\sum_k P^m(i,k)(P^n(k,A)-\\pi(A))\\). Taking absolute values: \\(|P^{m+n}(i,A)-\\pi(A)| \\le \\sum_k P^m(i,k) \\cdot d(n)\\). Then \\(\\|P^{m+n}(i,\\cdot)-\\pi\\|_{TV} \\le d(n)\\). Wait, this gives \\(d(m+n) \\le d(n)\\), which is just monotonicity. For the tighter bound: \\(P^{m+n}(i,A) = \\sum_k P^m(i,k)P^n(k,A) = \\sum_k [\\pi_k + (P^m(i,k)-\\pi_k)]P^n(k,A)\\). So \\(P^{m+n}(i,A)-\\pi(A) = \\sum_k(P^m(i,k)-\\pi_k)P^n(k,A)\\). Since \\(|P^n(k,A)-\\pi(A)| \\le d(n)\\), we get \\(|\\sum_k(P^m(i,k)-\\pi_k)P^n(k,A)| \\le d(n)\\sum_k|P^m(i,k)-\\pi_k| = 2d(n)d(m)\\) using \\(\\pi_k = 1/N\\) uniform. Taking max over \\(i,A\\) yields \\(d(m+n) \\le 2d(m)d(n)\\).'
                },
                {
                    id: 'ch15-ex13',
                    type: 'computation',
                    question: 'For riffle shuffling of a deck of 52 cards, the cutoff occurs at approximately \\(\\frac{3}{2}\\log_2(52)\\) shuffles. Compute this value and explain why "7 shuffles suffice" is the common recommendation.',
                    hint: 'Compute \\(\\frac{3}{2}\\log_2(52)\\) directly. The cutoff window is narrow, so rounding up gives the practical recommendation.',
                    solution: 'We compute \\(\\frac{3}{2}\\log_2(52) = \\frac{3}{2} \\cdot \\frac{\\ln 52}{\\ln 2} = \\frac{3}{2} \\cdot \\frac{3.951}{0.693} = \\frac{3}{2} \\cdot 5.70 = 8.55\\). However, the result of Bayer and Diaconis (1992) refined this to show that the TV distance drops below 1/2 at about 7 shuffles (it is approximately 1 at 5 shuffles and drops to about 0.33 at 7 shuffles). The cutoff window is about 1-2 shuffles wide. Hence "7 shuffles" is the standard recommendation, with 6 being noticeably non-random and 8 being essentially random.'
                }
            ]
        },

        // ========== SECTION 5: Reversibility and Detailed Balance ==========
        {
            id: 'ch15-sec05',
            title: 'Reversibility and Detailed Balance',
            content: `
<p class="section-bridge"><em>Among all Markov chains, those satisfying "detailed balance" enjoy a special symmetry that makes them particularly tractable. Reversible chains are the workhorses of Markov chain Monte Carlo methods.</em></p>

<p class="section-roadmap"><strong>Section goal:</strong> Introduce the detailed balance equations, characterize reversible chains, and motivate MCMC through the Metropolis-Hastings algorithm.</p>

<h2>15.5 Reversibility and Detailed Balance</h2>

<div class="env-block definition">
<strong>Definition 15.5.1 (Detailed Balance).</strong> A Markov chain with transition matrix \\(P\\) and distribution \\(\\pi\\) satisfies <em>detailed balance</em> if
\\[
\\pi_i \\, p_{ij} = \\pi_j \\, p_{ji} \\quad \\text{for all } i, j \\in S.
\\]
A chain satisfying detailed balance with respect to its stationary distribution is called <em>reversible</em>.
</div>

<div class="env-block proposition">
<strong>Proposition 15.5.2.</strong> If \\(\\pi\\) and \\(P\\) satisfy detailed balance, then \\(\\pi\\) is a stationary distribution for \\(P\\).
</div>

<div class="env-block proof">
<strong>Proof.</strong> Sum detailed balance over \\(i\\):
\\[
\\sum_i \\pi_i \\, p_{ij} = \\sum_i \\pi_j \\, p_{ji} = \\pi_j \\sum_i p_{ji} = \\pi_j \\cdot 1 = \\pi_j.
\\]
This is exactly \\(\\pi P = \\pi\\). \\(\\square\\)
</div>

<div class="env-block remark">
<strong>Remark 15.5.3.</strong> Detailed balance is a sufficient condition for stationarity, but not necessary. The converse fails: there exist stationary distributions that do not satisfy detailed balance (e.g., random walk on a directed cycle). Detailed balance is a stronger "microscopic" condition, while stationarity is a "macroscopic" condition.
</div>

<div class="env-block intuition">
    <div class="env-title">Why "Reversible"?</div>
    <div class="env-body">
        <p>If \\((X_n)\\) is a stationary reversible chain, then the time-reversed process \\((X_{N-n})_{0 \\le n \\le N}\\) has the same finite-dimensional distributions as the original. In other words, a movie of the chain played backwards looks statistically identical to the forward movie. The "flow" of probability from \\(i\\) to \\(j\\) exactly balances the flow from \\(j\\) to \\(i\\), weighted by the stationary probabilities.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-detailed-balance"></div>

<h3>Constructing Reversible Chains: The Metropolis-Hastings Algorithm</h3>

<p>One of the most important applications of reversibility is in Markov chain Monte Carlo (MCMC). Given a target distribution \\(\\pi\\) that may be difficult to sample from directly, the Metropolis-Hastings algorithm constructs a reversible chain whose stationary distribution is exactly \\(\\pi\\).</p>

<div class="env-block theorem">
<strong>Theorem 15.5.4 (Metropolis-Hastings).</strong> Let \\(\\pi\\) be a target distribution on \\(S\\) with \\(\\pi_j > 0\\) for all \\(j\\). Let \\(Q = (q_{ij})\\) be the transition matrix of an irreducible "proposal chain." Define the acceptance probability
\\[
\\alpha_{ij} = \\min\\!\\left(1, \\frac{\\pi_j \\, q_{ji}}{\\pi_i \\, q_{ij}}\\right) \\quad \\text{for } i \\neq j,
\\]
and the Metropolis-Hastings chain by
\\[
p_{ij} = \\begin{cases} q_{ij} \\, \\alpha_{ij} & \\text{if } j \\neq i, \\\\ 1 - \\sum_{k \\neq i} q_{ik} \\, \\alpha_{ik} & \\text{if } j = i. \\end{cases}
\\]
Then the resulting chain satisfies detailed balance with respect to \\(\\pi\\).
</div>

<div class="env-block proof">
<strong>Proof.</strong> For \\(i \\neq j\\), without loss of generality suppose \\(\\pi_i q_{ij} \\ge \\pi_j q_{ji}\\). Then \\(\\alpha_{ij} = \\pi_j q_{ji}/(\\pi_i q_{ij})\\) and \\(\\alpha_{ji} = 1\\). Check:
\\[
\\pi_i p_{ij} = \\pi_i q_{ij} \\cdot \\frac{\\pi_j q_{ji}}{\\pi_i q_{ij}} = \\pi_j q_{ji} = \\pi_j q_{ji} \\cdot 1 = \\pi_j p_{ji}. \\quad \\square
\\]
</div>

<div class="env-block example">
<strong>Example 15.5.5 (Metropolis Algorithm for a Discrete Distribution).</strong> Suppose \\(\\pi\\) is a distribution on \\(\\{1, 2, \\ldots, N\\}\\) and we use the symmetric proposal \\(q_{ij} = q_{ji}\\) (e.g., propose uniformly among neighbors). Then the acceptance ratio simplifies to \\(\\alpha_{ij} = \\min(1, \\pi_j / \\pi_i)\\). We always accept moves to states with higher probability; moves to less probable states are accepted with probability equal to the ratio.
</div>

<div class="viz-placeholder" data-viz="viz-mcmc-sampling"></div>

<div class="env-block example">
<strong>Example 15.5.6 (PageRank).</strong> Google's PageRank algorithm models a "random surfer" on the web graph. At each step, with probability \\(\\alpha\\) follow a random outgoing link; with probability \\(1 - \\alpha\\) jump to a uniformly random page. The stationary distribution of this chain assigns the PageRank score to each page. While this chain is not reversible in general (the web graph is directed), the stationary distribution exists by irreducibility and aperiodicity guaranteed by the random jump component.
</div>

<div class="env-block remark">
<strong>Remark 15.5.7.</strong> The theory of this chapter forms the mathematical foundation for MCMC methods used throughout Bayesian statistics, statistical physics, and computational biology. The key insight is that we can sample from complex distributions by running an appropriately designed Markov chain, trusting convergence guaranteed by the theorems of this chapter.
</div>
`,
            visualizations: [
                {
                    id: 'viz-detailed-balance',
                    title: 'Detailed Balance: Flow Equilibrium',
                    setup(body, controls) {
                        var viz = new VizEngine(body, { width: 700, height: 400, scale: 40, originX: 350, originY: 200 });

                        viz.animate(function() {
                            viz.clear();
                            var ctx = viz.ctx;

                            viz.screenText('Detailed Balance: Probability Flow Between States', viz.width / 2, 18, viz.colors.white, 15);

                            // 3-state reversible chain
                            // pi = (0.5, 0.3, 0.2), detailed balance
                            var pi = [0.5, 0.3, 0.2];
                            var states = [
                                { x: 200, y: 130, label: 'A' },
                                { x: 500, y: 130, label: 'B' },
                                { x: 350, y: 310, label: 'C' }
                            ];
                            // Transition rates satisfying DB: pi_i * p_ij = pi_j * p_ji
                            var pAB = 0.3, pBA = 0.5; // 0.5*0.3 = 0.15, 0.3*0.5 = 0.15 check
                            var pAC = 0.2, pCA = 0.5; // 0.5*0.2 = 0.1, 0.2*0.5 = 0.1 check
                            var pBC = 0.2, pCB = 0.3; // 0.3*0.2 = 0.06, 0.2*0.3 = 0.06 check

                            var flows = [
                                { from: 0, to: 1, flow: pi[0] * pAB },
                                { from: 1, to: 0, flow: pi[1] * pBA },
                                { from: 0, to: 2, flow: pi[0] * pAC },
                                { from: 2, to: 0, flow: pi[2] * pCA },
                                { from: 1, to: 2, flow: pi[1] * pBC },
                                { from: 2, to: 1, flow: pi[2] * pCB }
                            ];

                            // Draw state circles sized by pi
                            var stateColors = [viz.colors.blue, viz.colors.teal, viz.colors.orange];
                            for (var s = 0; s < 3; s++) {
                                var r = 25 + pi[s] * 40;
                                ctx.fillStyle = stateColors[s] + '33';
                                ctx.beginPath(); ctx.arc(states[s].x, states[s].y, r, 0, Math.PI * 2); ctx.fill();
                                ctx.strokeStyle = stateColors[s]; ctx.lineWidth = 2.5;
                                ctx.beginPath(); ctx.arc(states[s].x, states[s].y, r, 0, Math.PI * 2); ctx.stroke();
                                viz.screenText(states[s].label, states[s].x, states[s].y - 5, stateColors[s], 18);
                                viz.screenText('pi=' + pi[s].toFixed(1), states[s].x, states[s].y + 16, viz.colors.text, 11);
                            }

                            // Draw flow arrows with thickness proportional to flow
                            var pairs = [[0, 1, 10], [0, 2, -10], [1, 2, 10]];
                            for (var p = 0; p < pairs.length; p++) {
                                var i = pairs[p][0], j = pairs[p][1], offset = pairs[p][2];
                                var fx = states[i].x, fy = states[i].y;
                                var tx = states[j].x, ty = states[j].y;
                                var dx = tx - fx, dy = ty - fy;
                                var len = Math.sqrt(dx * dx + dy * dy);
                                var nx = -dy / len * offset, ny = dx / len * offset;

                                // Forward flow i -> j
                                var fflow = pi[i] * (i === 0 && j === 1 ? pAB : i === 0 && j === 2 ? pAC : pBC);
                                ctx.strokeStyle = viz.colors.green; ctx.lineWidth = 1 + fflow * 20;
                                ctx.beginPath();
                                ctx.moveTo(fx + nx + dx * 0.2, fy + ny + dy * 0.2);
                                ctx.lineTo(fx + nx + dx * 0.8, fy + ny + dy * 0.8);
                                ctx.stroke();
                                viz.screenText(fflow.toFixed(3), fx + nx + dx * 0.5 + nx * 0.8, fy + ny + dy * 0.5 + ny * 0.8, viz.colors.green, 10);

                                // Reverse flow j -> i
                                var rflow = pi[j] * (i === 0 && j === 1 ? pBA : i === 0 && j === 2 ? pCA : pCB);
                                ctx.strokeStyle = viz.colors.yellow; ctx.lineWidth = 1 + rflow * 20;
                                ctx.beginPath();
                                ctx.moveTo(tx - nx - dx * 0.2, ty - ny - dy * 0.2);
                                ctx.lineTo(tx - nx - dx * 0.8, ty - ny - dy * 0.8);
                                ctx.stroke();
                                viz.screenText(rflow.toFixed(3), tx - nx - dx * 0.5 - nx * 0.8, ty - ny - dy * 0.5 - ny * 0.8, viz.colors.yellow, 10);
                            }

                            viz.screenText('Green arrows = forward flow pi_i * p_ij', viz.width / 2, viz.height - 40, viz.colors.green, 11);
                            viz.screenText('Yellow arrows = reverse flow pi_j * p_ji (equal by detailed balance)', viz.width / 2, viz.height - 20, viz.colors.yellow, 11);
                        });
                        return viz;
                    }
                },
                {
                    id: 'viz-mcmc-sampling',
                    title: 'MCMC: Metropolis-Hastings Sampling',
                    setup(body, controls) {
                        var viz = new VizEngine(body, { width: 700, height: 400, scale: 40, originX: 60, originY: 370 });

                        // Target distribution on {0,...,9}
                        var targetUnnorm = [1, 3, 5, 8, 6, 4, 7, 9, 2, 3];
                        var Z = 0;
                        for (var i = 0; i < 10; i++) Z += targetUnnorm[i];
                        var target = targetUnnorm.map(function(v) { return v / Z; });

                        var samples = [];
                        var state = 0;
                        var maxSamples = 2000;

                        function mhStep() {
                            // Symmetric proposal: move +-1 with wraparound
                            var proposal = Math.random() < 0.5 ? (state + 1) % 10 : (state + 9) % 10;
                            var acceptRatio = target[proposal] / target[state];
                            if (Math.random() < Math.min(1, acceptRatio)) {
                                state = proposal;
                            }
                            samples.push(state);
                        }

                        // Generate initial samples
                        for (var s = 0; s < maxSamples; s++) mhStep();

                        VizEngine.createButton(controls, 'Reset & Resample', function() {
                            samples = [];
                            state = 0;
                            for (var s2 = 0; s2 < maxSamples; s2++) mhStep();
                        });

                        viz.animate(function() {
                            viz.clear();
                            var ctx = viz.ctx;

                            viz.screenText('Metropolis-Hastings: Sampling from a Target Distribution', viz.width / 2, 18, viz.colors.white, 14);

                            var plotX = 60, plotW = 580, plotY = 45, plotH = 280;

                            // Compute empirical histogram
                            var counts = new Array(10).fill(0);
                            for (var k = 0; k < samples.length; k++) counts[samples[k]]++;
                            var emp = counts.map(function(c) { return c / samples.length; });
                            var maxP = Math.max.apply(null, target) * 1.3;

                            // Draw axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(plotX, plotY); ctx.lineTo(plotX, plotY + plotH); ctx.lineTo(plotX + plotW, plotY + plotH); ctx.stroke();

                            var barW = plotW / 10;
                            for (var b = 0; b < 10; b++) {
                                var bx = plotX + b * barW;

                                // Target bar
                                var tH = (target[b] / maxP) * plotH;
                                ctx.fillStyle = viz.colors.blue + '44';
                                ctx.fillRect(bx + 4, plotY + plotH - tH, barW / 2 - 4, tH);
                                ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 1.5;
                                ctx.strokeRect(bx + 4, plotY + plotH - tH, barW / 2 - 4, tH);

                                // Empirical bar
                                var eH = (emp[b] / maxP) * plotH;
                                ctx.fillStyle = viz.colors.orange + '44';
                                ctx.fillRect(bx + barW / 2, plotY + plotH - eH, barW / 2 - 4, eH);
                                ctx.strokeStyle = viz.colors.orange; ctx.lineWidth = 1.5;
                                ctx.strokeRect(bx + barW / 2, plotY + plotH - eH, barW / 2 - 4, eH);

                                // State label
                                ctx.fillStyle = viz.colors.text; ctx.font = '11px -apple-system,sans-serif';
                                ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                                ctx.fillText(b.toString(), bx + barW / 2, plotY + plotH + 4);
                            }

                            // Legend
                            ctx.fillStyle = viz.colors.blue + '88';
                            ctx.fillRect(plotX + plotW - 160, plotY + 10, 14, 14);
                            ctx.fillStyle = viz.colors.text; ctx.font = '11px -apple-system,sans-serif'; ctx.textAlign = 'left';
                            ctx.fillText('Target pi', plotX + plotW - 142, plotY + 20);
                            ctx.fillStyle = viz.colors.orange + '88';
                            ctx.fillRect(plotX + plotW - 160, plotY + 32, 14, 14);
                            ctx.fillStyle = viz.colors.text;
                            ctx.fillText('MCMC empirical', plotX + plotW - 142, plotY + 42);

                            viz.screenText(samples.length + ' samples', viz.width / 2, plotY + plotH + 40, viz.colors.teal, 12);
                        });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch15-ex14',
                    type: 'proof',
                    question: 'Prove that if a Markov chain satisfies detailed balance with respect to \\(\\pi\\), then the chain run in reverse (i.e., with transition matrix \\(\\hat{P}\\) where \\(\\hat{p}_{ij} = \\pi_j p_{ji}/\\pi_i\\)) is identical to the forward chain: \\(\\hat{P} = P\\).',
                    hint: 'The time-reversed chain has \\(\\hat{p}_{ij} = \\pi_j p_{ji}/\\pi_i\\). Use detailed balance \\(\\pi_i p_{ij} = \\pi_j p_{ji}\\) to simplify.',
                    solution: 'By definition, \\(\\hat{p}_{ij} = \\pi_j p_{ji}/\\pi_i\\). Detailed balance states \\(\\pi_j p_{ji} = \\pi_i p_{ij}\\). Substituting: \\(\\hat{p}_{ij} = \\pi_i p_{ij}/\\pi_i = p_{ij}\\). Hence \\(\\hat{P} = P\\), meaning the reversed chain is identical to the forward chain. This is precisely what "reversible" means: the chain looks the same running forwards and backwards.'
                },
                {
                    id: 'ch15-ex15',
                    type: 'computation',
                    question: 'Consider the Metropolis algorithm with target \\(\\pi = (0.1, 0.2, 0.3, 0.4)\\) on \\(\\{0,1,2,3\\}\\) and symmetric nearest-neighbor proposal (with wraparound). Compute the full transition matrix \\(P\\).',
                    hint: 'For neighbors \\(i,j\\): \\(q_{ij} = 1/2\\) and \\(\\alpha_{ij} = \\min(1, \\pi_j/\\pi_i)\\). Then \\(p_{ij} = q_{ij}\\alpha_{ij}\\) and \\(p_{ii} = 1 - \\sum_{j \\neq i}p_{ij}\\).',
                    solution: 'Proposal: \\(q_{i,i \\pm 1} = 1/2\\) (mod 4). Acceptance ratios: \\(\\alpha_{01} = \\min(1,0.2/0.1) = 1\\), \\(\\alpha_{10} = \\min(1,0.1/0.2) = 0.5\\), \\(\\alpha_{12} = \\min(1,0.3/0.2) = 1\\), \\(\\alpha_{21} = \\min(1,0.2/0.3) = 2/3\\), \\(\\alpha_{23} = \\min(1,0.4/0.3) = 1\\), \\(\\alpha_{32} = \\min(1,0.3/0.4) = 3/4\\), \\(\\alpha_{30} = \\min(1,0.1/0.4) = 1/4\\), \\(\\alpha_{03} = \\min(1,0.4/0.1) = 1\\). So: \\(p_{01}=1/2, p_{03}=1/2, p_{00}=0\\); \\(p_{10}=1/4, p_{12}=1/2, p_{11}=1/4\\); \\(p_{21}=1/3, p_{23}=1/2, p_{22}=1/6\\); \\(p_{32}=3/8, p_{30}=1/8, p_{33}=1/2\\).'
                },
                {
                    id: 'ch15-ex16',
                    type: 'proof',
                    question: 'Show that not every irreducible Markov chain with a unique stationary distribution is reversible. Give an explicit 3-state counterexample.',
                    hint: 'Consider a "directed cycle" chain: \\(p_{01}=1, p_{12}=1, p_{20}=1\\). Find its stationary distribution and check whether detailed balance holds.',
                    solution: 'Consider the deterministic cycle: \\(p_{01}=p_{12}=p_{20}=1\\), all other \\(p_{ij}=0\\). This is irreducible with \\(\\pi = (1/3,1/3,1/3)\\). Check detailed balance: \\(\\pi_0 p_{01} = (1/3)(1) = 1/3\\), but \\(\\pi_1 p_{10} = (1/3)(0) = 0\\). Since \\(1/3 \\neq 0\\), detailed balance fails. The chain is not reversible: running it backwards gives the reverse cycle \\(0 \\to 2 \\to 1 \\to 0\\), which is a different chain.'
                },
                {
                    id: 'ch15-ex17',
                    type: 'proof',
                    question: 'In the Metropolis-Hastings algorithm, verify that the acceptance probability \\(\\alpha_{ij} = \\min(1, \\pi_j q_{ji}/(\\pi_i q_{ij}))\\) indeed makes the chain satisfy detailed balance with respect to \\(\\pi\\). Then explain why we only need to know \\(\\pi\\) up to a normalizing constant.',
                    hint: 'Check \\(\\pi_i p_{ij} = \\pi_j p_{ji}\\) by considering the two cases depending on which of \\(\\pi_i q_{ij}\\) and \\(\\pi_j q_{ji}\\) is larger. For the normalizing constant, observe that \\(\\alpha_{ij}\\) involves a ratio of \\(\\pi\\) values.',
                    solution: 'Case 1: \\(\\pi_i q_{ij} \\ge \\pi_j q_{ji}\\). Then \\(\\alpha_{ij} = \\pi_j q_{ji}/(\\pi_i q_{ij})\\) and \\(\\alpha_{ji} = 1\\). So \\(\\pi_i p_{ij} = \\pi_i q_{ij} \\cdot \\pi_j q_{ji}/(\\pi_i q_{ij}) = \\pi_j q_{ji} = \\pi_j q_{ji} \\cdot 1 = \\pi_j p_{ji}\\). Case 2 is symmetric. For the normalizing constant: if \\(\\pi_j = c \\cdot \\tilde{\\pi}_j\\) for some unknown \\(c > 0\\), then \\(\\alpha_{ij} = \\min(1, c\\tilde{\\pi}_j q_{ji}/(c\\tilde{\\pi}_i q_{ij})) = \\min(1, \\tilde{\\pi}_j q_{ji}/(\\tilde{\\pi}_i q_{ij}))\\). The \\(c\\) cancels, so we only need \\(\\pi\\) up to proportionality. This is crucial in Bayesian statistics where the posterior is known only up to a normalizing constant.'
                }
            ]
        }
    ]
});
