window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch14',
    number: 14,
    title: 'Markov Chains',
    subtitle: 'Transition matrices, state classification, recurrence, transience, and the strong Markov property',
    sections: [
        // ===== Section 1: Definition and Transition Matrices =====
        {
            id: 'ch14-sec01',
            title: 'Definition and Transition Matrices',
            content: `
<h2>Definition and Transition Matrices</h2>

<div class="env-block motivation">
    <div class="env-title">Chapter Overview</div>
    <div class="env-body">
        <p>Markov chains are the simplest and most fundamental class of stochastic processes with dependence. The defining feature, the Markov property, says that the future evolution of the process depends on the past only through the present state. Despite this simplicity, Markov chains model an extraordinary range of phenomena: random walks, queuing systems, population genetics, web page ranking, and card shuffling, to name a few. In this chapter we develop the core theory of discrete-time Markov chains on countable state spaces, building toward classification of states, long-run behavior, and the powerful strong Markov property.</p>
    </div>
</div>

<div class="env-block intuition">
    <div class="env-title">Intuition</div>
    <div class="env-body">
        <p>Imagine a particle hopping among the vertices of a graph. At each time step, the particle chooses its next vertex based only on where it currently sits, not on the path it took to get there. This "memoryless" property is the essence of a Markov chain. The entire probabilistic structure is encoded in a single matrix of transition probabilities.</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition 14.1 (Markov Chain)</div>
    <div class="env-body">
        <p>Let \\(S\\) be a countable set (the <strong>state space</strong>). A sequence of random variables \\((X_n)_{n \\geq 0}\\) taking values in \\(S\\) is a <strong>Markov chain</strong> if for all \\(n \\geq 0\\) and all \\(i_0, i_1, \\ldots, i_{n+1} \\in S\\),</p>
        \\[P(X_{n+1} = i_{n+1} \\mid X_n = i_n, X_{n-1} = i_{n-1}, \\ldots, X_0 = i_0) = P(X_{n+1} = i_{n+1} \\mid X_n = i_n),\\]
        <p>whenever the conditioning event has positive probability. This is the <strong>Markov property</strong>.</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition 14.2 (Transition Matrix)</div>
    <div class="env-body">
        <p>If the conditional probabilities \\(P(X_{n+1} = j \\mid X_n = i) = p_{ij}\\) do not depend on \\(n\\), we say the chain is <strong>time-homogeneous</strong>. The matrix \\(\\mathbf{P} = (p_{ij})_{i,j \\in S}\\) is called the <strong>transition matrix</strong>. It satisfies:</p>
        <ol>
            <li>\\(p_{ij} \\geq 0\\) for all \\(i, j \\in S\\);</li>
            <li>\\(\\sum_{j \\in S} p_{ij} = 1\\) for all \\(i \\in S\\) (rows sum to 1).</li>
        </ol>
        <p>A matrix with these properties is called a <strong>stochastic matrix</strong>.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 14.3 (Two-State Chain)</div>
    <div class="env-body">
        <p>Consider a weather model with states \\(S = \\{\\text{Sunny}, \\text{Rainy}\\}\\) and transition matrix</p>
        \\[\\mathbf{P} = \\begin{pmatrix} 0.8 & 0.2 \\\\ 0.4 & 0.6 \\end{pmatrix}.\\]
        <p>If today is Sunny, there is a 0.8 probability of staying Sunny and 0.2 of switching to Rainy. If today is Rainy, there is a 0.4 probability of switching to Sunny and 0.6 of staying Rainy.</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition 14.4 (\\(n\\)-Step Transition Probabilities)</div>
    <div class="env-body">
        <p>The <strong>\\(n\\)-step transition probability</strong> is</p>
        \\[p_{ij}^{(n)} = P(X_{m+n} = j \\mid X_m = i),\\]
        <p>which is the \\((i,j)\\)-entry of the matrix power \\(\\mathbf{P}^n\\). By convention, \\(p_{ij}^{(0)} = \\delta_{ij}\\) (the Kronecker delta).</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 14.5 (Chapman-Kolmogorov Equations)</div>
    <div class="env-body">
        <p>For all \\(m, n \\geq 0\\) and \\(i, j \\in S\\),</p>
        \\[p_{ij}^{(m+n)} = \\sum_{k \\in S} p_{ik}^{(m)} \\, p_{kj}^{(n)}.\\]
        <p>In matrix notation, \\(\\mathbf{P}^{m+n} = \\mathbf{P}^m \\mathbf{P}^n\\).</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>By the law of total probability and the Markov property:</p>
        \\[p_{ij}^{(m+n)} = P(X_{m+n} = j \\mid X_0 = i) = \\sum_{k \\in S} P(X_{m+n} = j \\mid X_m = k) \\, P(X_m = k \\mid X_0 = i) = \\sum_{k \\in S} p_{kj}^{(n)} \\, p_{ik}^{(m)}.\\]
        <p>This is precisely the \\((i,j)\\)-entry of the matrix product \\(\\mathbf{P}^m \\mathbf{P}^n\\).</p>
        <div class="qed">∎</div>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Remark</div>
    <div class="env-body">
        <p>The Chapman-Kolmogorov equations are the fundamental bookkeeping identities for Markov chains. They say that to go from \\(i\\) to \\(j\\) in \\(m+n\\) steps, we sum over all possible intermediate states \\(k\\) visited at the "midpoint" time \\(m\\). The matrix-power formulation makes computation straightforward: to find the distribution after \\(n\\) steps from initial distribution \\(\\boldsymbol{\\mu}_0\\), compute \\(\\boldsymbol{\\mu}_n = \\boldsymbol{\\mu}_0 \\mathbf{P}^n\\).</p>
    </div>
</div>

<p>The visualization below shows a state transition diagram. Click states to set them as the starting state, and observe how the probability distribution evolves as you step forward in time. The Chapman-Kolmogorov equation is computed by matrix multiplication at each step.</p>

<div class="viz-placeholder" data-viz="ch14-transition-diagram"></div>

<p>The next visualization lets you see multi-step transition probabilities computed via the Chapman-Kolmogorov equations. Set the number of steps and observe how \\(\\mathbf{P}^n\\) changes.</p>

<div class="viz-placeholder" data-viz="ch14-chapman-kolmogorov"></div>
            `,
            visualizations: [
                {
                    id: 'ch14-transition-diagram',
                    title: 'Interactive State Transition Diagram',
                    description: 'Click states to select a starting state, then step forward to see probability flow',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, scale: 40});

                        // 3-state Markov chain
                        var P = [
                            [0.5, 0.3, 0.2],
                            [0.1, 0.6, 0.3],
                            [0.4, 0.1, 0.5]
                        ];
                        var stateLabels = ['A', 'B', 'C'];
                        var statePositions = [
                            [200, 120],
                            [500, 120],
                            [350, 320]
                        ];
                        var dist = [1, 0, 0];
                        var step = 0;

                        function matVecMul(M, v) {
                            var result = [];
                            for (var i = 0; i < M.length; i++) {
                                var s = 0;
                                for (var j = 0; j < v.length; j++) { s += M[j][i] * v[j]; }
                                result.push(s);
                            }
                            return result;
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            // Title
                            viz.screenText('3-State Markov Chain   |   Step: ' + step, 350, 20, viz.colors.white, 14);

                            // Draw edges (arrows between states)
                            for (var i = 0; i < 3; i++) {
                                for (var j = 0; j < 3; j++) {
                                    if (i === j) continue;
                                    if (P[i][j] < 0.01) continue;
                                    var sx = statePositions[i][0];
                                    var sy = statePositions[i][1];
                                    var ex = statePositions[j][0];
                                    var ey = statePositions[j][1];
                                    var dx = ex - sx;
                                    var dy = ey - sy;
                                    var len = Math.sqrt(dx * dx + dy * dy);
                                    var ux = dx / len;
                                    var uy = dy / len;
                                    // offset to avoid overlap with reverse arrow
                                    var perpX = -uy * 8;
                                    var perpY = ux * 8;
                                    var startX = sx + ux * 30 + perpX;
                                    var startY = sy + uy * 30 + perpY;
                                    var endX = ex - ux * 30 + perpX;
                                    var endY = ey - uy * 30 + perpY;

                                    var alpha = Math.min(1, P[i][j] * 2);
                                    ctx.strokeStyle = 'rgba(88, 166, 255, ' + alpha + ')';
                                    ctx.lineWidth = 1 + P[i][j] * 3;
                                    ctx.beginPath();
                                    ctx.moveTo(startX, startY);
                                    ctx.lineTo(endX, endY);
                                    ctx.stroke();

                                    // arrowhead
                                    var angle = Math.atan2(endY - startY, endX - startX);
                                    ctx.fillStyle = 'rgba(88, 166, 255, ' + alpha + ')';
                                    ctx.beginPath();
                                    ctx.moveTo(endX, endY);
                                    ctx.lineTo(endX - 10 * Math.cos(angle - 0.3), endY - 10 * Math.sin(angle - 0.3));
                                    ctx.lineTo(endX - 10 * Math.cos(angle + 0.3), endY - 10 * Math.sin(angle + 0.3));
                                    ctx.closePath();
                                    ctx.fill();

                                    // label
                                    var midX = (startX + endX) / 2 + perpX * 0.8;
                                    var midY = (startY + endY) / 2 + perpY * 0.8;
                                    ctx.fillStyle = viz.colors.text;
                                    ctx.font = '11px -apple-system,sans-serif';
                                    ctx.textAlign = 'center';
                                    ctx.textBaseline = 'middle';
                                    ctx.fillText(P[i][j].toFixed(1), midX, midY);
                                }
                            }

                            // Draw self-loops
                            for (var s = 0; s < 3; s++) {
                                if (P[s][s] < 0.01) continue;
                                var cx = statePositions[s][0];
                                var cy = statePositions[s][1];
                                var loopY = (s < 2) ? cy - 40 : cy + 40;
                                ctx.strokeStyle = 'rgba(188, 140, 255, 0.6)';
                                ctx.lineWidth = 1.5;
                                ctx.beginPath();
                                ctx.arc(cx, loopY, 18, 0, Math.PI * 1.7);
                                ctx.stroke();
                                ctx.fillStyle = viz.colors.text;
                                ctx.font = '10px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.fillText(P[s][s].toFixed(1), cx + 25, loopY);
                            }

                            // Draw states
                            var stateColors = [viz.colors.blue, viz.colors.teal, viz.colors.orange];
                            for (var k = 0; k < 3; k++) {
                                var px = statePositions[k][0];
                                var py = statePositions[k][1];
                                var radius = 22 + dist[k] * 20;
                                ctx.beginPath();
                                ctx.arc(px, py, radius, 0, Math.PI * 2);
                                var probAlpha = 0.15 + dist[k] * 0.7;
                                ctx.fillStyle = stateColors[k] + Math.round(probAlpha * 255).toString(16).padStart(2, '0');
                                ctx.fill();
                                ctx.strokeStyle = stateColors[k];
                                ctx.lineWidth = 2;
                                ctx.stroke();

                                ctx.fillStyle = viz.colors.white;
                                ctx.font = 'bold 16px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.textBaseline = 'middle';
                                ctx.fillText(stateLabels[k], px, py);

                                ctx.fillStyle = stateColors[k];
                                ctx.font = '12px -apple-system,sans-serif';
                                ctx.fillText('P=' + dist[k].toFixed(3), px, py + radius + 14);
                            }
                        }

                        // Click to select starting state
                        viz.canvas.addEventListener('click', function(e) {
                            var rect = viz.canvas.getBoundingClientRect();
                            var mx = e.clientX - rect.left;
                            var my = e.clientY - rect.top;
                            for (var i = 0; i < 3; i++) {
                                var dx = mx - statePositions[i][0];
                                var dy = my - statePositions[i][1];
                                if (dx * dx + dy * dy < 900) {
                                    dist = [0, 0, 0];
                                    dist[i] = 1;
                                    step = 0;
                                    draw();
                                    return;
                                }
                            }
                        });

                        VizEngine.createButton(controls, 'Step Forward', function() {
                            dist = matVecMul(P, dist);
                            step++;
                            draw();
                        });

                        VizEngine.createButton(controls, 'Reset', function() {
                            dist = [1, 0, 0];
                            step = 0;
                            draw();
                        });

                        draw();
                        return viz;
                    }
                },
                {
                    id: 'ch14-chapman-kolmogorov',
                    title: 'Chapman-Kolmogorov: Multi-Step Transitions',
                    description: 'Visualize how the transition matrix power P^n evolves with n',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, scale: 40});
                        var P = [
                            [0.5, 0.3, 0.2],
                            [0.1, 0.6, 0.3],
                            [0.4, 0.1, 0.5]
                        ];

                        function matMul3(A, B) {
                            var C = [[0,0,0],[0,0,0],[0,0,0]];
                            for (var i = 0; i < 3; i++) {
                                for (var j = 0; j < 3; j++) {
                                    for (var k = 0; k < 3; k++) {
                                        C[i][j] += A[i][k] * B[k][j];
                                    }
                                }
                            }
                            return C;
                        }

                        function matPow(M, n) {
                            var result = [[1,0,0],[0,1,0],[0,0,1]];
                            for (var i = 0; i < n; i++) { result = matMul3(result, M); }
                            return result;
                        }

                        var nSteps = 1;

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var Pn = matPow(P, nSteps);

                            viz.screenText('Transition Matrix P^' + nSteps, 350, 25, viz.colors.white, 16);

                            var labels = ['A', 'B', 'C'];
                            var startX = 180;
                            var startY = 70;
                            var cellW = 120;
                            var cellH = 40;

                            // Header
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'middle';
                            for (var j = 0; j < 3; j++) {
                                ctx.fillText('to ' + labels[j], startX + (j + 1) * cellW, startY);
                            }
                            for (var i = 0; i < 3; i++) {
                                ctx.fillText('from ' + labels[i], startX, startY + (i + 1) * cellH);
                            }

                            // Matrix entries with color coding
                            for (var ii = 0; ii < 3; ii++) {
                                for (var jj = 0; jj < 3; jj++) {
                                    var val = Pn[ii][jj];
                                    var x = startX + (jj + 1) * cellW;
                                    var y = startY + (ii + 1) * cellH;

                                    // Background bar
                                    var barW = val * (cellW - 10);
                                    ctx.fillStyle = viz.colors.blue + '44';
                                    ctx.fillRect(x - cellW / 2 + 5, y - 12, barW, 24);

                                    ctx.fillStyle = viz.colors.white;
                                    ctx.font = '13px -apple-system,sans-serif';
                                    ctx.textAlign = 'center';
                                    ctx.fillText(val.toFixed(4), x, y);
                                }
                            }

                            // Show convergence info
                            viz.screenText('As n grows, rows converge to the stationary distribution', 350, startY + 4.5 * cellH + 10, viz.colors.teal, 12);

                            // Bar chart of row 0
                            var barStartY = 280;
                            var barColors = [viz.colors.blue, viz.colors.teal, viz.colors.orange];
                            viz.screenText('Distribution starting from A after ' + nSteps + ' steps:', 350, barStartY, viz.colors.white, 13);
                            for (var b = 0; b < 3; b++) {
                                var bx = 200 + b * 130;
                                var bh = Pn[0][b] * 80;
                                ctx.fillStyle = barColors[b] + '88';
                                ctx.fillRect(bx - 25, barStartY + 80 - bh + 10, 50, bh);
                                ctx.strokeStyle = barColors[b];
                                ctx.lineWidth = 1.5;
                                ctx.strokeRect(bx - 25, barStartY + 80 - bh + 10, 50, bh);
                                ctx.fillStyle = viz.colors.white;
                                ctx.font = '12px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.fillText(labels[b] + ': ' + Pn[0][b].toFixed(3), bx, barStartY + 100);
                            }
                        }

                        VizEngine.createSlider(controls, 'Steps n', 1, 50, 1, 1, function(v) {
                            nSteps = Math.round(v);
                            draw();
                        });

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Let \\(S = \\{1, 2, 3\\}\\) and \\(\\mathbf{P} = \\begin{pmatrix} 0 & 1 & 0 \\\\ 0.5 & 0 & 0.5 \\\\ 0 & 1 & 0 \\end{pmatrix}\\). Compute \\(\\mathbf{P}^2\\) and find \\(p_{13}^{(2)}\\).',
                    hint: 'Use matrix multiplication: \\(p_{13}^{(2)} = \\sum_k p_{1k} p_{k3}\\). Only \\(k=2\\) contributes since \\(p_{11} = p_{13} = 0\\).',
                    solution: '\\(p_{13}^{(2)} = p_{11}p_{13} + p_{12}p_{23} + p_{13}p_{33} = 0 \\cdot 0 + 1 \\cdot 0.5 + 0 \\cdot 0 = 0.5\\). The full matrix is \\(\\mathbf{P}^2 = \\begin{pmatrix} 0.5 & 0 & 0.5 \\\\ 0 & 1 & 0 \\\\ 0.5 & 0 & 0.5 \\end{pmatrix}\\).'
                },
                {
                    question: 'Verify the Chapman-Kolmogorov equation for the two-state chain \\(\\mathbf{P} = \\begin{pmatrix} 0.8 & 0.2 \\\\ 0.4 & 0.6 \\end{pmatrix}\\) by computing \\(p_{11}^{(3)}\\) in two ways: directly as \\((\\mathbf{P}^3)_{11}\\) and via \\(\\sum_k p_{1k}^{(1)} p_{k1}^{(2)}\\).',
                    hint: 'First compute \\(\\mathbf{P}^2\\) to find \\(p_{k1}^{(2)}\\), then use the Chapman-Kolmogorov sum.',
                    solution: '\\(\\mathbf{P}^2 = \\begin{pmatrix} 0.72 & 0.28 \\\\ 0.56 & 0.44 \\end{pmatrix}\\). Then \\(p_{11}^{(3)} = p_{11}p_{11}^{(2)} + p_{12}p_{21}^{(2)} = 0.8 \\times 0.72 + 0.2 \\times 0.56 = 0.576 + 0.112 = 0.688\\). Direct computation of \\(\\mathbf{P}^3\\) yields \\((\\mathbf{P}^3)_{11} = 0.688\\), confirming consistency.'
                },
                {
                    question: 'Prove that if \\(\\boldsymbol{\\mu}\\) is the initial distribution (a row vector), then the distribution at time \\(n\\) is \\(\\boldsymbol{\\mu} \\mathbf{P}^n\\).',
                    hint: 'Use the law of total probability: \\(P(X_n = j) = \\sum_i P(X_0 = i) P(X_n = j \\mid X_0 = i)\\).',
                    solution: '\\(P(X_n = j) = \\sum_{i \\in S} P(X_0 = i) P(X_n = j \\mid X_0 = i) = \\sum_i \\mu_i p_{ij}^{(n)}\\), which is the \\(j\\)-th component of the row vector \\(\\boldsymbol{\\mu} \\mathbf{P}^n\\).'
                },
                {
                    question: 'Show that the product of two stochastic matrices is again a stochastic matrix.',
                    hint: 'If \\(\\mathbf{A}\\) and \\(\\mathbf{B}\\) are stochastic, verify that \\(\\mathbf{C} = \\mathbf{A}\\mathbf{B}\\) has nonnegative entries and rows summing to 1.',
                    solution: 'Each entry \\(c_{ij} = \\sum_k a_{ik} b_{kj}\\) is a sum of products of nonnegative numbers, so \\(c_{ij} \\geq 0\\). The row sum is \\(\\sum_j c_{ij} = \\sum_j \\sum_k a_{ik} b_{kj} = \\sum_k a_{ik} \\sum_j b_{kj} = \\sum_k a_{ik} \\cdot 1 = 1\\).'
                }
            ]
        },

        // ===== Section 2: State Classification =====
        {
            id: 'ch14-sec02',
            title: 'State Classification',
            content: `
<h2>State Classification</h2>

<div class="env-block intuition">
    <div class="env-title">Intuition</div>
    <div class="env-body">
        <p>Not all states in a Markov chain behave alike. Some states communicate freely with each other, forming tightly connected clusters. Others are isolated or can only be reached one-way. Classifying states according to their communication structure reveals the skeleton of the chain's long-run behavior.</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition 14.6 (Accessibility and Communication)</div>
    <div class="env-body">
        <p>State \\(j\\) is <strong>accessible</strong> from state \\(i\\) (written \\(i \\to j\\)) if \\(p_{ij}^{(n)} > 0\\) for some \\(n \\geq 0\\). States \\(i\\) and \\(j\\) <strong>communicate</strong> (written \\(i \\leftrightarrow j\\)) if \\(i \\to j\\) and \\(j \\to i\\).</p>
    </div>
</div>

<div class="env-block proposition">
    <div class="env-title">Proposition 14.7</div>
    <div class="env-body">
        <p>Communication is an equivalence relation on \\(S\\). That is, for all \\(i, j, k \\in S\\):</p>
        <ol>
            <li><strong>Reflexivity:</strong> \\(i \\leftrightarrow i\\) (since \\(p_{ii}^{(0)} = 1\\));</li>
            <li><strong>Symmetry:</strong> \\(i \\leftrightarrow j \\Longrightarrow j \\leftrightarrow i\\) (by definition);</li>
            <li><strong>Transitivity:</strong> \\(i \\leftrightarrow j\\) and \\(j \\leftrightarrow k \\Longrightarrow i \\leftrightarrow k\\) (by Chapman-Kolmogorov).</li>
        </ol>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof (Transitivity)</div>
    <div class="env-body">
        <p>Suppose \\(i \\to j\\) via \\(p_{ij}^{(m)} > 0\\) and \\(j \\to k\\) via \\(p_{jk}^{(n)} > 0\\). By Chapman-Kolmogorov,</p>
        \\[p_{ik}^{(m+n)} = \\sum_{\\ell \\in S} p_{i\\ell}^{(m)} p_{\\ell k}^{(n)} \\geq p_{ij}^{(m)} p_{jk}^{(n)} > 0,\\]
        <p>so \\(i \\to k\\). The reverse direction \\(k \\to i\\) follows symmetrically.</p>
        <div class="qed">∎</div>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition 14.8 (Communication Classes, Irreducibility)</div>
    <div class="env-body">
        <p>The equivalence classes under \\(\\leftrightarrow\\) are called <strong>communication classes</strong>. A Markov chain is <strong>irreducible</strong> if there is only one communication class, i.e., every state communicates with every other state.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 14.9</div>
    <div class="env-body">
        <p>Consider \\(S = \\{1,2,3,4,5\\}\\) with transition matrix having the following nonzero structure: \\(1 \\to 2 \\to 1\\) (so \\(\\{1,2\\}\\) communicate), \\(3 \\to 4 \\to 5 \\to 3\\) (so \\(\\{3,4,5\\}\\) communicate), and \\(2 \\to 3\\) (one-way). Then the communication classes are \\(\\{1,2\\}\\) and \\(\\{3,4,5\\}\\). The chain is not irreducible.</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition 14.10 (Period of a State)</div>
    <div class="env-body">
        <p>The <strong>period</strong> of state \\(i\\) is</p>
        \\[d(i) = \\gcd\\{n \\geq 1 : p_{ii}^{(n)} > 0\\}.\\]
        <p>If \\(d(i) = 1\\), state \\(i\\) is called <strong>aperiodic</strong>. If \\(d(i) > 1\\), the state is <strong>periodic</strong> with period \\(d(i)\\).</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 14.11 (Period is a Class Property)</div>
    <div class="env-body">
        <p>If \\(i \\leftrightarrow j\\), then \\(d(i) = d(j)\\). In particular, either all states in a communication class are aperiodic, or they all share the same period \\(d \\geq 2\\).</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>Since \\(i \\leftrightarrow j\\), there exist \\(r, s\\) such that \\(p_{ij}^{(r)} > 0\\) and \\(p_{ji}^{(s)} > 0\\). For any \\(n\\) with \\(p_{jj}^{(n)} > 0\\), we have by Chapman-Kolmogorov:</p>
        \\[p_{ii}^{(r+n+s)} \\geq p_{ij}^{(r)} p_{jj}^{(n)} p_{ji}^{(s)} > 0.\\]
        <p>So \\(d(i) \\mid (r+n+s)\\). Also \\(p_{ii}^{(r+s)} \\geq p_{ij}^{(r)} p_{ji}^{(s)} > 0\\), so \\(d(i) \\mid (r+s)\\). Therefore \\(d(i) \\mid n\\) for every \\(n\\) with \\(p_{jj}^{(n)} > 0\\), giving \\(d(i) \\mid d(j)\\). By symmetry, \\(d(j) \\mid d(i)\\), hence \\(d(i) = d(j)\\).</p>
        <div class="qed">∎</div>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 14.12</div>
    <div class="env-body">
        <p>A random walk on a bipartite graph (e.g., a chain alternating between even and odd states) has period \\(d = 2\\). Adding a self-loop \\(p_{ii} > 0\\) to any state makes the entire communicating class aperiodic, since \\(d(i) \\mid 1\\).</p>
    </div>
</div>

<p>The visualization below illustrates communication classes. States in the same class share the same color. Toggle between different example chains to see how the class structure changes.</p>

<div class="viz-placeholder" data-viz="ch14-communication-classes"></div>

<p>The next visualization demonstrates periodicity. Watch how a periodic chain cycles through subsets of states, while an aperiodic chain "spreads out" over time.</p>

<div class="viz-placeholder" data-viz="ch14-periodicity"></div>
            `,
            visualizations: [
                {
                    id: 'ch14-communication-classes',
                    title: 'Communication Classes',
                    description: 'States colored by communication class; toggle between example chains',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, scale: 40});

                        var examples = [
                            {
                                name: 'Irreducible (one class)',
                                states: ['1','2','3'],
                                pos: [[200,200],[500,200],[350,100]],
                                edges: [[0,1],[1,0],[1,2],[2,1],[2,0],[0,2]],
                                classes: [0,0,0]
                            },
                            {
                                name: 'Two classes',
                                states: ['1','2','3','4','5'],
                                pos: [[120,150],[250,150],[420,100],[500,220],[350,300]],
                                edges: [[0,1],[1,0],[1,2],[2,3],[3,4],[4,2]],
                                classes: [0,0,1,1,1]
                            },
                            {
                                name: 'Three classes (absorbing)',
                                states: ['1','2','3','4'],
                                pos: [[150,100],[400,100],[150,300],[400,300]],
                                edges: [[0,1],[1,0],[0,2],[1,3]],
                                classes: [0,0,1,2]
                            }
                        ];

                        var classColors = ['#58a6ff', '#3fb950', '#f0883e', '#bc8cff', '#f85149'];
                        var currentExample = 0;

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var ex = examples[currentExample];

                            viz.screenText(ex.name, 350, 25, viz.colors.white, 15);

                            // Draw edges
                            for (var e = 0; e < ex.edges.length; e++) {
                                var from = ex.edges[e][0];
                                var to = ex.edges[e][1];
                                var sx = ex.pos[from][0];
                                var sy = ex.pos[from][1];
                                var ex2 = ex.pos[to][0];
                                var ey = ex.pos[to][1];
                                var dx = ex2 - sx;
                                var dy = ey - sy;
                                var len = Math.sqrt(dx * dx + dy * dy);
                                if (len < 1) continue;
                                var ux = dx / len;
                                var uy = dy / len;
                                var perpX = -uy * 6;
                                var perpY = ux * 6;
                                var ax = sx + ux * 25 + perpX;
                                var ay = sy + uy * 25 + perpY;
                                var bx = ex2 - ux * 25 + perpX;
                                var by = ey - uy * 25 + perpY;

                                ctx.strokeStyle = '#4a4a7a';
                                ctx.lineWidth = 1.5;
                                ctx.beginPath();
                                ctx.moveTo(ax, ay);
                                ctx.lineTo(bx, by);
                                ctx.stroke();

                                var angle = Math.atan2(by - ay, bx - ax);
                                ctx.fillStyle = '#4a4a7a';
                                ctx.beginPath();
                                ctx.moveTo(bx, by);
                                ctx.lineTo(bx - 9 * Math.cos(angle - 0.3), by - 9 * Math.sin(angle - 0.3));
                                ctx.lineTo(bx - 9 * Math.cos(angle + 0.3), by - 9 * Math.sin(angle + 0.3));
                                ctx.closePath();
                                ctx.fill();
                            }

                            // Draw states
                            for (var i = 0; i < ex.states.length; i++) {
                                var px = ex.pos[i][0];
                                var py = ex.pos[i][1];
                                var col = classColors[ex.classes[i]];

                                ctx.beginPath();
                                ctx.arc(px, py, 22, 0, Math.PI * 2);
                                ctx.fillStyle = col + '33';
                                ctx.fill();
                                ctx.strokeStyle = col;
                                ctx.lineWidth = 2.5;
                                ctx.stroke();

                                ctx.fillStyle = viz.colors.white;
                                ctx.font = 'bold 15px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.textBaseline = 'middle';
                                ctx.fillText(ex.states[i], px, py);
                            }

                            // Legend
                            var uniqueClasses = [];
                            var seen = {};
                            for (var c = 0; c < ex.classes.length; c++) {
                                if (!seen[ex.classes[c]]) { uniqueClasses.push(ex.classes[c]); seen[ex.classes[c]] = true; }
                            }
                            for (var u = 0; u < uniqueClasses.length; u++) {
                                ctx.fillStyle = classColors[uniqueClasses[u]];
                                ctx.fillRect(20, 360 - u * 22, 14, 14);
                                ctx.fillStyle = viz.colors.text;
                                ctx.font = '12px -apple-system,sans-serif';
                                ctx.textAlign = 'left';
                                ctx.textBaseline = 'middle';
                                ctx.fillText('Class ' + (uniqueClasses[u] + 1), 40, 367 - u * 22);
                            }
                        }

                        VizEngine.createButton(controls, 'Next Example', function() {
                            currentExample = (currentExample + 1) % examples.length;
                            draw();
                        });

                        draw();
                        return viz;
                    }
                },
                {
                    id: 'ch14-periodicity',
                    title: 'Periodicity Visualization',
                    description: 'Compare periodic vs aperiodic chains; watch probability mass cycle or spread',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, scale: 40});

                        // Periodic chain (period 2): bipartite
                        var Pperiodic = [
                            [0, 0.5, 0.5, 0],
                            [0.5, 0, 0, 0.5],
                            [0.3, 0, 0, 0.7],
                            [0, 0.6, 0.4, 0]
                        ];

                        // Aperiodic chain: add self-loops
                        var Paperiodic = [
                            [0.2, 0.4, 0.4, 0],
                            [0.3, 0.2, 0, 0.5],
                            [0.2, 0, 0.3, 0.5],
                            [0, 0.4, 0.3, 0.3]
                        ];

                        var distP = [1, 0, 0, 0];
                        var distA = [1, 0, 0, 0];
                        var step = 0;

                        function matVecMul4(M, v) {
                            var r = [0, 0, 0, 0];
                            for (var i = 0; i < 4; i++) {
                                for (var j = 0; j < 4; j++) { r[i] += M[j][i] * v[j]; }
                            }
                            return r;
                        }

                        function drawBars(label, dist, y, colors) {
                            var ctx = viz.ctx;
                            viz.screenText(label, 350, y - 10, viz.colors.white, 13);
                            for (var i = 0; i < 4; i++) {
                                var bx = 140 + i * 140;
                                var bh = dist[i] * 100;
                                ctx.fillStyle = colors[i] + '88';
                                ctx.fillRect(bx - 30, y + 90 - bh, 60, bh);
                                ctx.strokeStyle = colors[i];
                                ctx.lineWidth = 1.5;
                                ctx.strokeRect(bx - 30, y + 90 - bh, 60, bh);
                                ctx.fillStyle = viz.colors.white;
                                ctx.font = '11px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.fillText('S' + (i + 1) + ': ' + dist[i].toFixed(3), bx, y + 106);
                            }
                        }

                        var colorsP = [viz.colors.blue, viz.colors.orange, viz.colors.blue, viz.colors.orange];
                        var colorsA = [viz.colors.teal, viz.colors.green, viz.colors.teal, viz.colors.green];

                        function draw() {
                            viz.clear();
                            viz.screenText('Step ' + step, 350, 18, viz.colors.white, 14);
                            drawBars('Periodic chain (d=2): Even/odd states colored', distP, 40, colorsP);
                            drawBars('Aperiodic chain: self-loops break periodicity', distA, 220, colorsA);
                        }

                        VizEngine.createButton(controls, 'Step', function() {
                            distP = matVecMul4(Pperiodic, distP);
                            distA = matVecMul4(Paperiodic, distA);
                            step++;
                            draw();
                        });

                        VizEngine.createButton(controls, 'Reset', function() {
                            distP = [1, 0, 0, 0];
                            distA = [1, 0, 0, 0];
                            step = 0;
                            draw();
                        });

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Identify the communication classes and determine irreducibility for the chain with \\(\\mathbf{P} = \\begin{pmatrix} 0 & 1 & 0 \\\\ 0 & 0 & 1 \\\\ 1 & 0 & 0 \\end{pmatrix}\\).',
                    hint: 'Trace the transitions: from state 1 the chain must go to 2, then to 3, then back to 1.',
                    solution: 'State 1 goes to 2 in one step, 2 goes to 3 in one step, 3 goes to 1 in one step. So \\(1 \\to 2 \\to 3 \\to 1\\), meaning all states communicate. There is a single class \\(\\{1,2,3\\}\\) and the chain is irreducible. The period is \\(d = \\gcd(3, 6, 9, \\ldots) = 3\\).'
                },
                {
                    question: 'Prove that if \\(p_{ii} > 0\\) for some state \\(i\\) in an irreducible chain, then every state is aperiodic.',
                    hint: 'Since \\(p_{ii} > 0\\), state \\(i\\) is aperiodic. Use Theorem 14.11 (period is a class property).',
                    solution: 'Since \\(p_{ii}^{(1)} > 0\\), we have \\(1 \\in \\{n : p_{ii}^{(n)} > 0\\}\\), so \\(d(i) \\mid 1\\), giving \\(d(i) = 1\\). By Theorem 14.11, period is a class property, and since the chain is irreducible (one class), every state has period 1.'
                },
                {
                    question: 'Find the period of each state in the chain on \\(\\{0, 1, 2, 3\\}\\) where state \\(i\\) transitions to \\((i+1) \\bmod 4\\) with probability 1.',
                    hint: 'The chain is a deterministic cycle of length 4. When does the chain first return to its starting state?',
                    solution: 'The chain cycles \\(0 \\to 1 \\to 2 \\to 3 \\to 0 \\to \\cdots\\). Returns to any state occur exactly at multiples of 4: \\(p_{ii}^{(n)} > 0\\) iff \\(n\\) is a multiple of 4. So \\(d(i) = \\gcd\\{4, 8, 12, \\ldots\\} = 4\\) for every state \\(i\\).'
                }
            ]
        },

        // ===== Section 3: Recurrence and Transience =====
        {
            id: 'ch14-sec03',
            title: 'Recurrence and Transience',
            content: `
<h2>Recurrence and Transience</h2>

<div class="env-block intuition">
    <div class="env-title">Intuition</div>
    <div class="env-body">
        <p>When a Markov chain starts at state \\(i\\), will it ever return? A <strong>recurrent</strong> state is one that the chain revisits infinitely often; a <strong>transient</strong> state is one the chain eventually leaves and never comes back to. The dichotomy is absolute: a state is either recurrent or transient, with no middle ground.</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition 14.13 (First Return Time)</div>
    <div class="env-body">
        <p>For state \\(i\\), define the <strong>first return time</strong> to \\(i\\) as</p>
        \\[T_i = \\inf\\{n \\geq 1 : X_n = i\\},\\]
        <p>with the convention \\(\\inf \\emptyset = +\\infty\\). The <strong>return probability</strong> is</p>
        \\[f_i = P_i(T_i < \\infty) = P(T_i < \\infty \\mid X_0 = i).\\]
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition 14.14 (Recurrence and Transience)</div>
    <div class="env-body">
        <p>State \\(i\\) is <strong>recurrent</strong> if \\(f_i = 1\\) (certain return). State \\(i\\) is <strong>transient</strong> if \\(f_i < 1\\) (positive probability of never returning).</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 14.15 (Recurrence Criterion)</div>
    <div class="env-body">
        <p>State \\(i\\) is recurrent if and only if</p>
        \\[\\sum_{n=0}^{\\infty} p_{ii}^{(n)} = \\infty.\\]
        <p>Equivalently, state \\(i\\) is transient if and only if \\(\\sum_{n=0}^{\\infty} p_{ii}^{(n)} < \\infty\\).</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof sketch</div>
    <div class="env-body">
        <p>Let \\(N_i = \\sum_{n=1}^{\\infty} \\mathbf{1}_{\\{X_n = i\\}}\\) be the number of returns to \\(i\\). Starting from \\(i\\), by the strong Markov property each return "resets" the process, so \\(N_i\\) has a geometric distribution:</p>
        \\[P_i(N_i \\geq k) = f_i^k.\\]
        <p>Therefore \\(E_i[N_i] = \\sum_{k=1}^{\\infty} f_i^k = f_i / (1 - f_i)\\) if \\(f_i < 1\\), and \\(E_i[N_i] = \\infty\\) if \\(f_i = 1\\). On the other hand,</p>
        \\[E_i[N_i] = \\sum_{n=1}^{\\infty} P_i(X_n = i) = \\sum_{n=1}^{\\infty} p_{ii}^{(n)}.\\]
        <p>Hence \\(\\sum_n p_{ii}^{(n)} = \\infty\\) iff \\(f_i = 1\\) (recurrence).</p>
        <div class="qed">∎</div>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 14.16 (Recurrence/Transience is a Class Property)</div>
    <div class="env-body">
        <p>If \\(i \\leftrightarrow j\\), then \\(i\\) is recurrent if and only if \\(j\\) is recurrent. In particular, in an irreducible chain, either all states are recurrent or all are transient.</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition 14.17 (Positive Recurrence and Null Recurrence)</div>
    <div class="env-body">
        <p>A recurrent state \\(i\\) is <strong>positive recurrent</strong> if \\(E_i[T_i] < \\infty\\) (finite expected return time) and <strong>null recurrent</strong> if \\(E_i[T_i] = \\infty\\).</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 14.18 (Simple Random Walk on \\(\\mathbb{Z}\\))</div>
    <div class="env-body">
        <p>The symmetric random walk on \\(\\mathbb{Z}\\) (step right or left with probability \\(1/2\\) each) is <strong>recurrent</strong>. By Stirling's approximation:</p>
        \\[p_{00}^{(2n)} = \\binom{2n}{n} \\left(\\frac{1}{2}\\right)^{2n} \\sim \\frac{1}{\\sqrt{\\pi n}},\\]
        <p>and \\(\\sum_{n=1}^{\\infty} \\frac{1}{\\sqrt{\\pi n}} = \\infty\\), so the return probability is 1. However, \\(E_0[T_0] = \\infty\\), so the walk is <strong>null recurrent</strong>.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 14.19 (Random Walk on \\(\\mathbb{Z}^d\\))</div>
    <div class="env-body">
        <p>Polya's theorem (1921): The symmetric simple random walk on \\(\\mathbb{Z}^d\\) is recurrent for \\(d = 1, 2\\) and transient for \\(d \\geq 3\\). The key calculation for \\(d = 3\\):</p>
        \\[p_{\\mathbf{0}\\mathbf{0}}^{(2n)} \\sim \\left(\\frac{3}{2\\pi n}\\right)^{3/2},\\]
        <p>and \\(\\sum_n n^{-3/2} < \\infty\\). Intuitively, "a drunk person will always find their way home in 1D or 2D, but a drunk bird in 3D may never return."</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Remark</div>
    <div class="env-body">
        <p>For any irreducible chain on a <strong>finite</strong> state space, all states are positive recurrent. Null recurrence and transience can only occur on infinite state spaces.</p>
    </div>
</div>

<p>The following visualization compares the simple random walk in 1D (recurrent) with its analogue in higher dimensions. Watch how the particle returns to the origin in 1D but drifts away in 3D.</p>

<div class="viz-placeholder" data-viz="ch14-recurrence-rw"></div>
            `,
            visualizations: [
                {
                    id: 'ch14-recurrence-rw',
                    title: 'Random Walk: Recurrence vs Transience',
                    description: 'Compare return behavior of random walks in 1D (recurrent) and 3D (transient)',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, scale: 40});

                        var path1D = [0];
                        var returns1D = 0;
                        var path3D_dist = [0]; // track distance from origin
                        var returns3D = 0;
                        var pos3D = [0, 0, 0];
                        var maxSteps = 200;
                        var running = false;
                        var stepCount = 0;

                        function reset() {
                            path1D = [0];
                            returns1D = 0;
                            path3D_dist = [0];
                            returns3D = 0;
                            pos3D = [0, 0, 0];
                            stepCount = 0;
                            draw();
                        }

                        function step() {
                            stepCount++;

                            // 1D step
                            var last1D = path1D[path1D.length - 1];
                            var s1 = Math.random() < 0.5 ? 1 : -1;
                            var new1D = last1D + s1;
                            path1D.push(new1D);
                            if (new1D === 0) returns1D++;
                            if (path1D.length > maxSteps) path1D.shift();

                            // 3D step: random axis, random direction
                            var axis = Math.floor(Math.random() * 3);
                            var dir = Math.random() < 0.5 ? 1 : -1;
                            pos3D[axis] += dir;
                            var dist = Math.sqrt(pos3D[0] * pos3D[0] + pos3D[1] * pos3D[1] + pos3D[2] * pos3D[2]);
                            path3D_dist.push(dist);
                            if (pos3D[0] === 0 && pos3D[1] === 0 && pos3D[2] === 0) returns3D++;
                            if (path3D_dist.length > maxSteps) path3D_dist.shift();
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            // 1D panel (top half)
                            viz.screenText('1D Random Walk (Recurrent)', 200, 18, viz.colors.blue, 13);
                            viz.screenText('Returns to 0: ' + returns1D, 550, 18, viz.colors.teal, 12);

                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 0.5;
                            ctx.beginPath();
                            ctx.moveTo(30, 110);
                            ctx.lineTo(670, 110);
                            ctx.stroke();

                            if (path1D.length > 1) {
                                ctx.strokeStyle = viz.colors.blue;
                                ctx.lineWidth = 1.5;
                                ctx.beginPath();
                                var n = path1D.length;
                                for (var i = 0; i < n; i++) {
                                    var x = 30 + (640 * i / maxSteps);
                                    var y = 110 - path1D[i] * 3;
                                    if (i === 0) ctx.moveTo(x, y);
                                    else ctx.lineTo(x, y);
                                }
                                ctx.stroke();
                            }

                            // 3D panel (bottom half)
                            viz.screenText('3D Random Walk distance from origin (Transient)', 250, 215, viz.colors.orange, 13);
                            viz.screenText('Returns to origin: ' + returns3D, 570, 215, viz.colors.teal, 12);

                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 0.5;
                            ctx.beginPath();
                            ctx.moveTo(30, 310);
                            ctx.lineTo(670, 310);
                            ctx.stroke();

                            if (path3D_dist.length > 1) {
                                ctx.strokeStyle = viz.colors.orange;
                                ctx.lineWidth = 1.5;
                                ctx.beginPath();
                                var n2 = path3D_dist.length;
                                for (var j = 0; j < n2; j++) {
                                    var x2 = 30 + (640 * j / maxSteps);
                                    var y2 = 310 - path3D_dist[j] * 3;
                                    if (y2 < 220) y2 = 220;
                                    if (j === 0) ctx.moveTo(x2, y2);
                                    else ctx.lineTo(x2, y2);
                                }
                                ctx.stroke();
                            }

                            viz.screenText('Steps: ' + stepCount, 350, 385, viz.colors.text, 12);
                        }

                        VizEngine.createButton(controls, 'Step x50', function() {
                            for (var i = 0; i < 50; i++) step();
                            draw();
                        });

                        VizEngine.createButton(controls, 'Run / Pause', function() {
                            running = !running;
                            if (running) {
                                viz.animate(function() {
                                    if (!running) { viz.stopAnimation(); return; }
                                    for (var i = 0; i < 5; i++) step();
                                    draw();
                                });
                            } else {
                                viz.stopAnimation();
                            }
                        });

                        VizEngine.createButton(controls, 'Reset', function() {
                            running = false;
                            viz.stopAnimation();
                            reset();
                        });

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Show that the asymmetric random walk on \\(\\mathbb{Z}\\) with \\(P(X_1 = 1) = p \\neq 1/2\\) is transient.',
                    hint: 'For \\(p \\neq 1/2\\), by the law of large numbers \\(X_n / n \\to 2p - 1 \\neq 0\\) a.s., so \\(|X_n| \\to \\infty\\).',
                    solution: 'By the strong law of large numbers, \\(X_n / n \\to E[X_1] = 2p - 1 \\neq 0\\) a.s. Therefore \\(|X_n| \\to \\infty\\), meaning the walk visits any particular state only finitely many times. Alternatively, \\(p_{00}^{(2n)} = \\binom{2n}{n} p^n (1-p)^n \\sim \\frac{(4p(1-p))^n}{\\sqrt{\\pi n}}\\) and \\(4p(1-p) < 1\\) for \\(p \\neq 1/2\\), so \\(\\sum_n p_{00}^{(2n)} < \\infty\\).'
                },
                {
                    question: 'An irreducible Markov chain on the finite state space \\(S = \\{1, 2, \\ldots, N\\}\\) must be positive recurrent. Prove this.',
                    hint: 'All states are recurrent by the divergence of \\(\\sum_n p_{ii}^{(n)}\\). Use \\(\\sum_{i \\in S} E_i[T_i]^{-1} \\leq N\\) or argue via finiteness of the state space.',
                    solution: 'Since \\(S\\) is finite, the chain cannot "escape to infinity." Formally, for any \\(i\\), \\(\\sum_{n=0}^{\\infty} p_{ii}^{(n)} = \\infty\\) because the chain must keep revisiting states in the finite set. So every state is recurrent. For positive recurrence, note that the stationary distribution \\(\\pi\\) exists for a finite irreducible chain (by Perron-Frobenius), and \\(\\pi_i = 1/E_i[T_i]\\). Since \\(\\pi_i > 0\\) and \\(\\sum_i \\pi_i = 1\\), we get \\(E_i[T_i] = 1/\\pi_i < \\infty\\).'
                },
                {
                    question: 'Consider the "birth-death chain" on \\(\\{0, 1, 2, \\ldots\\}\\) with \\(p_{i,i+1} = p\\), \\(p_{i,i-1} = q = 1-p\\) for \\(i \\geq 1\\), and \\(p_{0,1} = 1\\). Show that the chain is recurrent iff \\(p \\leq 1/2\\).',
                    hint: 'The probability of ever reaching 0 from state 1 satisfies \\(f = q + p f^2\\). Solve the quadratic.',
                    solution: 'Let \\(f\\) be the probability of returning to 0 starting from 1. Conditioning on the first step: \\(f = q + p f^2\\), giving \\(p f^2 - f + q = 0\\). The solutions are \\(f = 1\\) and \\(f = q/p\\). For \\(p \\leq 1/2\\), \\(q/p \\geq 1\\), so the relevant root is \\(f = 1\\) (recurrent). For \\(p > 1/2\\), \\(f = q/p < 1\\) (transient).'
                },
                {
                    question: 'Prove that if state \\(i\\) is transient, then \\(p_{ii}^{(n)} \\to 0\\) as \\(n \\to \\infty\\).',
                    hint: 'If \\(\\sum_n p_{ii}^{(n)} < \\infty\\), then the general term of a convergent series must tend to zero.',
                    solution: 'If state \\(i\\) is transient, \\(\\sum_{n=0}^{\\infty} p_{ii}^{(n)} < \\infty\\). For any convergent series of nonnegative terms, the general term must converge to 0. Therefore \\(p_{ii}^{(n)} \\to 0\\) as \\(n \\to \\infty\\).'
                }
            ]
        },

        // ===== Section 4: The Strong Markov Property =====
        {
            id: 'ch14-sec04',
            title: 'The Strong Markov Property',
            content: `
<h2>The Strong Markov Property</h2>

<div class="env-block intuition">
    <div class="env-title">Intuition</div>
    <div class="env-body">
        <p>The Markov property says the chain "restarts" at every <em>fixed</em> time. The <strong>strong Markov property</strong> extends this to <em>random</em> times, specifically stopping times. This is the tool that makes virtually every recursive argument about Markov chains rigorous: whenever the chain hits a particular state, regardless of when that happens, the future behaves as a fresh chain started from that state.</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition 14.20 (Stopping Time for a Discrete-Time Process)</div>
    <div class="env-body">
        <p>A random variable \\(\\tau: \\Omega \\to \\{0, 1, 2, \\ldots\\} \\cup \\{+\\infty\\}\\) is a <strong>stopping time</strong> with respect to the natural filtration \\((\\mathcal{F}_n)\\) of \\((X_n)\\) if for every \\(n \\geq 0\\),</p>
        \\[\\{\\tau = n\\} \\in \\mathcal{F}_n = \\sigma(X_0, X_1, \\ldots, X_n).\\]
        <p>That is, the decision "has \\(\\tau\\) occurred by time \\(n\\)?" depends only on information available at time \\(n\\).</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 14.21</div>
    <div class="env-body">
        <p>The first hitting time \\(T_A = \\inf\\{n \\geq 0 : X_n \\in A\\}\\) for any set \\(A \\subseteq S\\) is a stopping time, since \\(\\{T_A = n\\} = \\{X_0 \\notin A, \\ldots, X_{n-1} \\notin A, X_n \\in A\\} \\in \\mathcal{F}_n\\).</p>
        <p>The "last visit" time \\(L_A = \\sup\\{n : X_n \\in A\\}\\) is <strong>not</strong> a stopping time, because determining whether the current visit is the last one requires knowledge of the future.</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 14.22 (Strong Markov Property)</div>
    <div class="env-body">
        <p>Let \\((X_n)\\) be a Markov chain with transition matrix \\(\\mathbf{P}\\) and let \\(\\tau\\) be a stopping time with \\(P(\\tau < \\infty) > 0\\). Then, conditional on \\(\\{\\tau < \\infty\\}\\) and \\(X_{\\tau} = i\\), the post-\\(\\tau\\) process \\((X_{\\tau + n})_{n \\geq 0}\\) is a Markov chain with transition matrix \\(\\mathbf{P}\\) started at \\(i\\), independent of \\((X_0, X_1, \\ldots, X_{\\tau})\\).</p>
        <p>Formally, for any bounded measurable function \\(g\\) of the post-\\(\\tau\\) process and any event \\(B \\in \\mathcal{F}_{\\tau}\\) with \\(B \\subseteq \\{\\tau < \\infty, X_{\\tau} = i\\}\\):</p>
        \\[E[g(X_{\\tau}, X_{\\tau+1}, \\ldots) \\mathbf{1}_B] = E_i[g(X_0, X_1, \\ldots)] \\cdot P(B).\\]
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof sketch</div>
    <div class="env-body">
        <p>The idea is to condition on \\(\\{\\tau = n\\}\\) for each \\(n\\), apply the ordinary Markov property at the fixed time \\(n\\), and then sum over \\(n\\). Since \\(\\{\\tau = n\\} \\in \\mathcal{F}_n\\) and the Markov property at time \\(n\\) ensures that \\((X_n, X_{n+1}, \\ldots)\\) given \\(X_n = i\\) is independent of \\(\\mathcal{F}_n\\), the result follows by summing over all possible values of \\(\\tau\\).</p>
        <div class="qed">∎</div>
    </div>
</div>

<div class="env-block corollary">
    <div class="env-title">Corollary 14.23</div>
    <div class="env-body">
        <p>If \\(T_i\\) is the first return time to state \\(i\\), then under \\(P_i\\), the successive return times \\(T_i^{(1)}, T_i^{(2)} - T_i^{(1)}, T_i^{(3)} - T_i^{(2)}, \\ldots\\) are i.i.d. This is the basis for the renewal-theoretic analysis of Markov chains.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 14.24 (Gambler's Ruin via Strong Markov)</div>
    <div class="env-body">
        <p>A gambler starts with \\(k\\) dollars and plays a fair game (win or lose \\$1 with equal probability). Let \\(\\tau\\) be the first time the gambler's fortune hits 0 or \\(N\\). By the strong Markov property at the first step, the probability \\(h(k) = P_k(X_{\\tau} = N)\\) satisfies</p>
        \\[h(k) = \\frac{1}{2} h(k-1) + \\frac{1}{2} h(k+1), \\quad 1 \\leq k \\leq N-1,\\]
        <p>with \\(h(0) = 0\\), \\(h(N) = 1\\). The solution is \\(h(k) = k/N\\).</p>
    </div>
</div>

<div class="env-block warning">
    <div class="env-title">Warning</div>
    <div class="env-body">
        <p>The strong Markov property does <strong>not</strong> hold for arbitrary random times. For instance, if \\(\\tau\\) is defined using future information (e.g., "the last time before the chain enters state \\(j\\)"), the post-\\(\\tau\\) process is generally not independent of the past. The stopping time condition \\(\\{\\tau = n\\} \\in \\mathcal{F}_n\\) is essential.</p>
    </div>
</div>

<p>The visualization below demonstrates the Gambler's Ruin problem. Watch sample paths of the random walk between barriers at 0 and \\(N\\), and verify that the ruin probability matches the theoretical formula \\(h(k) = k/N\\).</p>

<div class="viz-placeholder" data-viz="ch14-gamblers-ruin"></div>
            `,
            visualizations: [
                {
                    id: 'ch14-gamblers-ruin',
                    title: 'Gambler\'s Ruin: Strong Markov in Action',
                    description: 'Simulate sample paths of the gambler\'s ruin; verify ruin probability h(k) = k/N',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, scale: 40});

                        var N = 10;
                        var k0 = 5;
                        var wins = 0;
                        var losses = 0;
                        var trials = 0;
                        var currentPath = [k0];
                        var pathDone = false;

                        function simulatePath() {
                            currentPath = [k0];
                            pathDone = false;
                            var pos = k0;
                            while (pos > 0 && pos < N) {
                                pos += Math.random() < 0.5 ? 1 : -1;
                                currentPath.push(pos);
                                if (currentPath.length > 500) break;
                            }
                            pathDone = true;
                            trials++;
                            if (pos >= N) wins++;
                            else losses++;
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            viz.screenText('Gambler\'s Ruin: Fair Game, N=' + N + ', Start=' + k0, 350, 18, viz.colors.white, 14);

                            // Draw barriers
                            var leftX = 50;
                            var rightX = 650;
                            var topY = 50;
                            var bottomY = 350;

                            // Y scale: 0 at bottom, N at top
                            function yOf(val) { return bottomY - (val / N) * (bottomY - topY); }

                            // Barrier lines
                            ctx.strokeStyle = viz.colors.red;
                            ctx.lineWidth = 1.5;
                            ctx.setLineDash([5, 5]);
                            ctx.beginPath();
                            ctx.moveTo(leftX, yOf(0));
                            ctx.lineTo(rightX, yOf(0));
                            ctx.stroke();
                            ctx.strokeStyle = viz.colors.green;
                            ctx.beginPath();
                            ctx.moveTo(leftX, yOf(N));
                            ctx.lineTo(rightX, yOf(N));
                            ctx.stroke();
                            ctx.setLineDash([]);

                            viz.screenText('0 (ruin)', leftX + 30, yOf(0) + 14, viz.colors.red, 11);
                            viz.screenText(N + ' (win)', leftX + 30, yOf(N) - 10, viz.colors.green, 11);

                            // Draw path
                            if (currentPath.length > 1) {
                                ctx.strokeStyle = viz.colors.blue;
                                ctx.lineWidth = 1.5;
                                ctx.beginPath();
                                for (var i = 0; i < currentPath.length; i++) {
                                    var x = leftX + (rightX - leftX) * i / Math.max(currentPath.length - 1, 1);
                                    var y = yOf(currentPath[i]);
                                    if (i === 0) ctx.moveTo(x, y);
                                    else ctx.lineTo(x, y);
                                }
                                ctx.stroke();

                                // Mark endpoint
                                var endVal = currentPath[currentPath.length - 1];
                                var endX = rightX;
                                var endY = yOf(endVal);
                                ctx.beginPath();
                                ctx.arc(endX, endY, 5, 0, Math.PI * 2);
                                ctx.fillStyle = endVal >= N ? viz.colors.green : viz.colors.red;
                                ctx.fill();
                            }

                            // Statistics
                            var empProb = trials > 0 ? (wins / trials).toFixed(3) : '---';
                            var theoProb = (k0 / N).toFixed(3);
                            viz.screenText('Trials: ' + trials + '  |  Wins: ' + wins + '  |  Losses: ' + losses, 350, bottomY + 20, viz.colors.text, 12);
                            viz.screenText('Empirical P(win) = ' + empProb + '  |  Theoretical k/N = ' + theoProb, 350, bottomY + 38, viz.colors.teal, 12);
                        }

                        VizEngine.createButton(controls, 'New Path', function() {
                            simulatePath();
                            draw();
                        });

                        VizEngine.createButton(controls, 'Run 100 Trials', function() {
                            for (var i = 0; i < 100; i++) simulatePath();
                            draw();
                        });

                        VizEngine.createButton(controls, 'Reset Stats', function() {
                            wins = 0;
                            losses = 0;
                            trials = 0;
                            currentPath = [k0];
                            draw();
                        });

                        VizEngine.createSlider(controls, 'Start k', 1, 9, k0, 1, function(v) {
                            k0 = Math.round(v);
                            wins = 0;
                            losses = 0;
                            trials = 0;
                            currentPath = [k0];
                            draw();
                        });

                        simulatePath();
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Verify that the first hitting time \\(T_A = \\inf\\{n \\geq 0 : X_n \\in A\\}\\) is indeed a stopping time with respect to the natural filtration of \\((X_n)\\).',
                    hint: 'Show that \\(\\{T_A = n\\}\\) can be expressed purely in terms of \\(X_0, \\ldots, X_n\\).',
                    solution: '\\(\\{T_A = n\\} = \\{X_0 \\notin A, X_1 \\notin A, \\ldots, X_{n-1} \\notin A, X_n \\in A\\}\\). Each event \\(\\{X_k \\in A\\}\\) or \\(\\{X_k \\notin A\\}\\) belongs to \\(\\sigma(X_k) \\subseteq \\mathcal{F}_n\\) for \\(k \\leq n\\). The intersection of finitely many \\(\\mathcal{F}_n\\)-measurable sets is in \\(\\mathcal{F}_n\\), so \\(\\{T_A = n\\} \\in \\mathcal{F}_n\\).'
                },
                {
                    question: 'Using the strong Markov property, derive the gambler\'s ruin probability \\(h(k)\\) for the unfair case \\(p \\neq 1/2\\), where \\(p\\) is the probability of stepping up.',
                    hint: 'Set up the recurrence \\(h(k) = p \\, h(k+1) + q \\, h(k-1)\\) with \\(q = 1 - p\\). Try \\(h(k) = r^k\\).',
                    solution: 'The recurrence \\(h(k) = p \\, h(k+1) + q \\, h(k-1)\\) with \\(h(0) = 0, h(N) = 1\\) has characteristic equation \\(p r^2 - r + q = 0\\) with roots \\(r = 1\\) and \\(r = q/p\\). The general solution is \\(h(k) = A + B (q/p)^k\\). Applying boundary conditions: \\(A + B = 0\\) and \\(A + B(q/p)^N = 1\\), giving \\(h(k) = \\frac{1 - (q/p)^k}{1 - (q/p)^N}\\).'
                },
                {
                    question: 'Explain why \\(L = \\sup\\{n \\geq 0 : X_n = 0\\}\\) (the last time the chain visits state 0) is not a stopping time.',
                    hint: 'Consider whether \\(\\{L = n\\}\\) can be determined from \\(X_0, \\ldots, X_n\\) alone.',
                    solution: 'The event \\(\\{L = n\\}\\) means \\(X_n = 0\\) and \\(X_m \\neq 0\\) for all \\(m > n\\). The condition "\\(X_m \\neq 0\\) for all \\(m > n\\)" depends on the entire future trajectory \\(X_{n+1}, X_{n+2}, \\ldots\\), which is not \\(\\mathcal{F}_n\\)-measurable. Therefore \\(\\{L = n\\} \\notin \\mathcal{F}_n\\) in general, so \\(L\\) is not a stopping time.'
                }
            ]
        },

        // ===== Section 5: Absorption and Hitting Probabilities =====
        {
            id: 'ch14-sec05',
            title: 'Absorption and Hitting Probabilities',
            content: `
<h2>Absorption and Hitting Probabilities</h2>

<div class="env-block intuition">
    <div class="env-title">Intuition</div>
    <div class="env-body">
        <p>Many questions about Markov chains boil down to: "Starting from state \\(i\\), what is the probability of reaching a target set \\(A\\) before a forbidden set \\(B\\)?" or "How long does it take on average to reach a given state?" These are hitting and absorption problems, and they reduce to solving systems of linear equations, courtesy of the Markov property.</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition 14.25 (Absorbing State)</div>
    <div class="env-body">
        <p>A state \\(a\\) is <strong>absorbing</strong> if \\(p_{aa} = 1\\). Once the chain enters an absorbing state, it remains there forever. More generally, a set \\(A\\) is <strong>absorbing</strong> (or <strong>closed</strong>) if \\(p_{ij} = 0\\) for all \\(i \\in A, j \\notin A\\).</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition 14.26 (Hitting Time and Hitting Probability)</div>
    <div class="env-body">
        <p>For a set \\(A \\subseteq S\\), the <strong>hitting time</strong> of \\(A\\) is \\(T_A = \\inf\\{n \\geq 0 : X_n \\in A\\}\\). The <strong>hitting probability</strong> from state \\(i\\) is</p>
        \\[h_i^A = P_i(T_A < \\infty).\\]
        <p>The <strong>mean hitting time</strong> is \\(k_i^A = E_i[T_A]\\) (which may be infinite).</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 14.27 (Hitting Probability Equations)</div>
    <div class="env-body">
        <p>The vector \\(\\mathbf{h} = (h_i^A)_{i \\in S}\\) is the <strong>minimal nonnegative solution</strong> of the system:</p>
        \\[h_i^A = \\begin{cases} 1 & \\text{if } i \\in A, \\\\ \\displaystyle\\sum_{j \\in S} p_{ij} \\, h_j^A & \\text{if } i \\notin A. \\end{cases}\\]
        <p>"Minimal" means: if \\(\\mathbf{g}\\) is any other nonnegative solution, then \\(g_i \\geq h_i^A\\) for all \\(i\\).</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof sketch</div>
    <div class="env-body">
        <p>For \\(i \\in A\\), \\(h_i^A = 1\\) is immediate. For \\(i \\notin A\\), conditioning on the first step via the Markov property:</p>
        \\[h_i^A = P_i(T_A < \\infty) = \\sum_j p_{ij} P_j(T_A < \\infty) = \\sum_j p_{ij} h_j^A.\\]
        <p>To show minimality, let \\(\\mathbf{g}\\) be any nonneg solution. By induction on \\(n\\), one shows \\(g_i \\geq P_i(T_A \\leq n)\\) for all \\(n\\), and taking \\(n \\to \\infty\\) gives \\(g_i \\geq h_i^A\\).</p>
        <div class="qed">∎</div>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 14.28 (Mean Hitting Time Equations)</div>
    <div class="env-body">
        <p>The mean hitting times \\(\\mathbf{k} = (k_i^A)_{i \\in S}\\) satisfy the <strong>minimal nonnegative solution</strong> of:</p>
        \\[k_i^A = \\begin{cases} 0 & \\text{if } i \\in A, \\\\ 1 + \\displaystyle\\sum_{j \\in S} p_{ij} \\, k_j^A & \\text{if } i \\notin A. \\end{cases}\\]
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 14.29</div>
    <div class="env-body">
        <p>Consider the chain on \\(\\{0, 1, 2, 3\\}\\) where 0 and 3 are absorbing, \\(p_{12} = p_{10} = 1/2\\), and \\(p_{23} = p_{21} = 1/2\\). What is the probability of absorption at state 3 starting from state 1?</p>
        <p>Let \\(h_i = P_i(\\text{reach } 3)\\). Then \\(h_0 = 0\\), \\(h_3 = 1\\), and:</p>
        \\[h_1 = \\tfrac{1}{2} h_0 + \\tfrac{1}{2} h_2 = \\tfrac{1}{2} h_2, \\qquad h_2 = \\tfrac{1}{2} h_1 + \\tfrac{1}{2} h_3 = \\tfrac{1}{2} h_1 + \\tfrac{1}{2}.\\]
        <p>Solving: \\(h_1 = \\tfrac{1}{2}(\\tfrac{1}{2} h_1 + \\tfrac{1}{2}) = \\tfrac{1}{4} h_1 + \\tfrac{1}{4}\\), so \\(h_1 = 1/3\\) and \\(h_2 = 2/3\\).</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 14.30 (Expected Hitting Time)</div>
    <div class="env-body">
        <p>Using the same chain, find the expected time to absorption (reaching \\(\\{0, 3\\}\\)) from state 1. Let \\(k_i = E_i[T_{\\{0,3\\}}]\\). Then \\(k_0 = k_3 = 0\\) and:</p>
        \\[k_1 = 1 + \\tfrac{1}{2} k_0 + \\tfrac{1}{2} k_2 = 1 + \\tfrac{1}{2} k_2, \\qquad k_2 = 1 + \\tfrac{1}{2} k_1 + \\tfrac{1}{2} k_3 = 1 + \\tfrac{1}{2} k_1.\\]
        <p>Solving: \\(k_1 = 1 + \\tfrac{1}{2}(1 + \\tfrac{1}{2} k_1) = \\tfrac{3}{2} + \\tfrac{1}{4} k_1\\), so \\(k_1 = 2\\) and \\(k_2 = 2\\).</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Remark (Fundamental Matrix)</div>
    <div class="env-body">
        <p>For a finite chain with transient states \\(T\\) and absorbing states \\(A\\), reorder the states so the transition matrix has the form</p>
        \\[\\mathbf{P} = \\begin{pmatrix} \\mathbf{Q} & \\mathbf{R} \\\\ \\mathbf{0} & \\mathbf{I} \\end{pmatrix},\\]
        <p>where \\(\\mathbf{Q}\\) is the sub-matrix for transitions among transient states. The <strong>fundamental matrix</strong> is \\(\\mathbf{N} = (\\mathbf{I} - \\mathbf{Q})^{-1}\\), and:</p>
        <ul>
            <li>\\(N_{ij}\\) = expected number of visits to transient state \\(j\\) starting from \\(i\\);</li>
            <li>Mean absorption time from \\(i\\) = \\(\\sum_j N_{ij}\\) = \\(i\\)-th row sum of \\(\\mathbf{N}\\);</li>
            <li>Absorption probabilities: \\(\\mathbf{B} = \\mathbf{N}\\mathbf{R}\\), where \\(B_{ia}\\) = probability of absorption in state \\(a\\) from \\(i\\).</li>
        </ul>
    </div>
</div>

<p>The visualization below lets you build a small chain with absorbing states and compute hitting probabilities by solving the linear system. Adjust the transition probabilities and see the absorption probabilities update in real time.</p>

<div class="viz-placeholder" data-viz="ch14-absorption"></div>

<p>The final visualization shows how the first passage time distribution concentrates for various chain structures. Observe how the mean hitting time relates to the shape of the distribution.</p>

<div class="viz-placeholder" data-viz="ch14-hitting-time-dist"></div>
            `,
            visualizations: [
                {
                    id: 'ch14-absorption',
                    title: 'Absorption Probabilities',
                    description: 'Compute absorption probabilities for a chain with absorbing barriers via the linear system',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, scale: 40});

                        // Chain: 0(absorbing) -- 1 -- 2 -- 3 -- 4(absorbing)
                        var pRight = 0.5; // P(step right) from transient states

                        function solve() {
                            // h_i = P(reach state 4) from state i
                            // h_0 = 0, h_4 = 1
                            // h_i = (1-p)*h_{i-1} + p*h_{i+1}
                            // System for h1, h2, h3:
                            // h1 = (1-p)*0 + p*h2 = p*h2
                            // h2 = (1-p)*h1 + p*h3
                            // h3 = (1-p)*h2 + p*1 = (1-p)*h2 + p
                            // From eq 3: h3 = (1-p)*h2 + p
                            // From eq 2: h2 = (1-p)*h1 + p*h3 = (1-p)*p*h2 + p*((1-p)*h2 + p)
                            //           = (1-p)*p*h2 + p*(1-p)*h2 + p^2
                            //           = 2p(1-p)*h2 + p^2
                            // h2(1 - 2p(1-p)) = p^2
                            // h2 = p^2 / (1 - 2p + 2p^2)
                            var q = 1 - pRight;
                            var denom = 1 - 2 * pRight * q;
                            if (Math.abs(denom) < 1e-10) {
                                // p = 0.5 case: linear
                                return [0, 0.25, 0.5, 0.75, 1];
                            }
                            var h2 = pRight * pRight / denom;
                            var h1 = pRight * h2;
                            var h3 = q * h2 + pRight;
                            return [0, h1, h2, h3, 1];
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var h = solve();

                            viz.screenText('Chain: 0(abs) - 1 - 2 - 3 - 4(abs)   p(right)=' + pRight.toFixed(2), 350, 20, viz.colors.white, 13);

                            var stateX = [100, 220, 340, 460, 580];
                            var stateY = 140;

                            // Draw edges
                            for (var i = 0; i < 4; i++) {
                                // Right arrow
                                ctx.strokeStyle = viz.colors.blue;
                                ctx.lineWidth = 1 + pRight * 2;
                                ctx.beginPath();
                                ctx.moveTo(stateX[i] + 28, stateY - 8);
                                ctx.lineTo(stateX[i + 1] - 28, stateY - 8);
                                ctx.stroke();
                                // arrowhead
                                ctx.fillStyle = viz.colors.blue;
                                ctx.beginPath();
                                ctx.moveTo(stateX[i + 1] - 28, stateY - 8);
                                ctx.lineTo(stateX[i + 1] - 38, stateY - 14);
                                ctx.lineTo(stateX[i + 1] - 38, stateY - 2);
                                ctx.closePath();
                                ctx.fill();

                                // Left arrow
                                if (i > 0 && i < 4) {
                                    ctx.strokeStyle = viz.colors.orange;
                                    ctx.lineWidth = 1 + (1 - pRight) * 2;
                                    ctx.beginPath();
                                    ctx.moveTo(stateX[i + 1] - 28, stateY + 8);
                                    ctx.lineTo(stateX[i] + 28, stateY + 8);
                                    ctx.stroke();
                                    ctx.fillStyle = viz.colors.orange;
                                    ctx.beginPath();
                                    ctx.moveTo(stateX[i] + 28, stateY + 8);
                                    ctx.lineTo(stateX[i] + 38, stateY + 2);
                                    ctx.lineTo(stateX[i] + 38, stateY + 14);
                                    ctx.closePath();
                                    ctx.fill();
                                }
                            }

                            // Draw states
                            var absColor = viz.colors.red;
                            var transColor = viz.colors.teal;
                            for (var s = 0; s < 5; s++) {
                                var isAbs = (s === 0 || s === 4);
                                var col = isAbs ? absColor : transColor;
                                ctx.beginPath();
                                ctx.arc(stateX[s], stateY, 24, 0, Math.PI * 2);
                                ctx.fillStyle = col + '33';
                                ctx.fill();
                                ctx.strokeStyle = col;
                                ctx.lineWidth = 2;
                                ctx.stroke();

                                ctx.fillStyle = viz.colors.white;
                                ctx.font = 'bold 16px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.textBaseline = 'middle';
                                ctx.fillText('' + s, stateX[s], stateY);

                                if (isAbs) {
                                    ctx.fillStyle = absColor;
                                    ctx.font = '10px -apple-system,sans-serif';
                                    ctx.fillText('absorbing', stateX[s], stateY + 36);
                                }
                            }

                            // Absorption probabilities bar chart
                            viz.screenText('P(reach state 4 | start at i)', 350, 210, viz.colors.white, 14);
                            var barColors = [viz.colors.red, viz.colors.teal, viz.colors.teal, viz.colors.teal, viz.colors.green];
                            for (var b = 0; b < 5; b++) {
                                var bx = stateX[b];
                                var bh = h[b] * 120;
                                ctx.fillStyle = barColors[b] + '66';
                                ctx.fillRect(bx - 25, 350 - bh, 50, bh);
                                ctx.strokeStyle = barColors[b];
                                ctx.lineWidth = 1.5;
                                ctx.strokeRect(bx - 25, 350 - bh, 50, bh);
                                ctx.fillStyle = viz.colors.white;
                                ctx.font = '12px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.fillText('h(' + b + ')=' + h[b].toFixed(3), bx, 368);
                            }
                        }

                        VizEngine.createSlider(controls, 'p(right)', 0.1, 0.9, 0.5, 0.05, function(v) {
                            pRight = v;
                            draw();
                        });

                        draw();
                        return viz;
                    }
                },
                {
                    id: 'ch14-hitting-time-dist',
                    title: 'First Passage Time Distribution',
                    description: 'Simulate hitting times and display the empirical distribution; compare with mean',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, scale: 40});

                        var targetState = 0;
                        var startState = 3;
                        // Chain on {0,1,2,3,4,5}: go left/right with equal prob, reflecting at 5
                        var numStates = 6;
                        var hitTimes = [];
                        var maxDisplay = 60;

                        function simulateHit() {
                            var pos = startState;
                            var steps = 0;
                            while (pos !== targetState && steps < 10000) {
                                steps++;
                                if (pos === 0) { pos = 1; }
                                else if (pos === numStates - 1) { pos = numStates - 2; }
                                else { pos += Math.random() < 0.5 ? -1 : 1; }
                            }
                            return steps;
                        }

                        function runBatch(n) {
                            for (var i = 0; i < n; i++) {
                                hitTimes.push(simulateHit());
                            }
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            viz.screenText('First Passage Time: Start=' + startState + ', Target=' + targetState + '  (chain on {0,...,5})', 350, 18, viz.colors.white, 13);

                            if (hitTimes.length === 0) {
                                viz.screenText('Click "Run" to simulate hitting times', 350, 200, viz.colors.text, 14);
                                return;
                            }

                            // Build histogram
                            var bins = {};
                            var maxBin = 0;
                            var maxTime = 0;
                            for (var i = 0; i < hitTimes.length; i++) {
                                var t = hitTimes[i];
                                var binIdx = Math.min(Math.floor(t / 2), maxDisplay - 1);
                                bins[binIdx] = (bins[binIdx] || 0) + 1;
                                if (bins[binIdx] > maxBin) maxBin = bins[binIdx];
                                if (t > maxTime) maxTime = t;
                            }

                            var mean = 0;
                            for (var j = 0; j < hitTimes.length; j++) mean += hitTimes[j];
                            mean /= hitTimes.length;

                            var leftX = 60;
                            var rightX = 660;
                            var topY = 50;
                            var bottomY = 320;
                            var barW = (rightX - leftX) / maxDisplay;

                            // Draw histogram
                            for (var b = 0; b < maxDisplay; b++) {
                                var count = bins[b] || 0;
                                if (count === 0) continue;
                                var bh = (count / maxBin) * (bottomY - topY);
                                var bx = leftX + b * barW;
                                ctx.fillStyle = viz.colors.blue + '88';
                                ctx.fillRect(bx, bottomY - bh, barW - 1, bh);
                            }

                            // Draw mean line
                            var meanBin = Math.min(mean / 2, maxDisplay - 1);
                            var meanX = leftX + meanBin * barW;
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 2;
                            ctx.setLineDash([5, 3]);
                            ctx.beginPath();
                            ctx.moveTo(meanX, topY);
                            ctx.lineTo(meanX, bottomY);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            viz.screenText('Mean = ' + mean.toFixed(1), meanX + 40, topY + 10, viz.colors.orange, 12);

                            // Axis labels
                            viz.screenText('Hitting time (binned)', 350, bottomY + 25, viz.colors.text, 12);
                            viz.screenText('Samples: ' + hitTimes.length, 350, bottomY + 45, viz.colors.text, 12);

                            // Scale labels
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            for (var tick = 0; tick < maxDisplay; tick += 10) {
                                ctx.fillText('' + (tick * 2), leftX + tick * barW, bottomY + 12);
                            }
                        }

                        VizEngine.createButton(controls, 'Run 500', function() {
                            runBatch(500);
                            draw();
                        });

                        VizEngine.createButton(controls, 'Reset', function() {
                            hitTimes = [];
                            draw();
                        });

                        VizEngine.createSlider(controls, 'Start state', 1, 5, startState, 1, function(v) {
                            startState = Math.round(v);
                            hitTimes = [];
                            draw();
                        });

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'For a chain on \\(\\{0,1,2,3\\}\\) with 0 and 3 absorbing, \\(p_{12} = 2/3\\), \\(p_{10} = 1/3\\), \\(p_{21} = 1/3\\), \\(p_{23} = 2/3\\), find the probability of absorption at 3 starting from state 1.',
                    hint: 'Set up \\(h_1 = (1/3) h_0 + (2/3) h_2\\) and \\(h_2 = (1/3) h_1 + (2/3) h_3\\) with \\(h_0 = 0, h_3 = 1\\).',
                    solution: '\\(h_1 = (2/3) h_2\\) and \\(h_2 = (1/3) h_1 + 2/3\\). Substituting: \\(h_1 = (2/3)((1/3) h_1 + 2/3) = (2/9) h_1 + 4/9\\). So \\((7/9) h_1 = 4/9\\), giving \\(h_1 = 4/7\\). Then \\(h_2 = (1/3)(4/7) + 2/3 = 4/21 + 14/21 = 18/21 = 6/7\\).'
                },
                {
                    question: 'Find the expected absorption time from state 2 for the chain in Example 14.30 (states 0 and 3 absorbing, transitions with probability 1/2 left/right).',
                    hint: 'Use \\(k_i = 1 + (1/2) k_{i-1} + (1/2) k_{i+1}\\) with \\(k_0 = k_3 = 0\\). From the example, \\(k_1 = k_2 = 2\\).',
                    solution: 'From the system \\(k_1 = 1 + (1/2) k_2\\) and \\(k_2 = 1 + (1/2) k_1\\): substituting, \\(k_2 = 1 + (1/2)(1 + (1/2) k_2) = 3/2 + (1/4) k_2\\), so \\((3/4) k_2 = 3/2\\), giving \\(k_2 = 2\\). The expected absorption time from state 2 is 2 steps.'
                },
                {
                    question: 'Consider an irreducible chain on \\(\\{1, 2, 3\\}\\) with transition matrix \\(\\mathbf{P} = \\begin{pmatrix} 0 & 0.5 & 0.5 \\\\ 0.5 & 0 & 0.5 \\\\ 0.5 & 0.5 & 0 \\end{pmatrix}\\). Find the expected hitting time \\(E_1[T_2]\\).',
                    hint: 'Condition on the first step from state 1: with probability 1/2 you go to 2 (done), with probability 1/2 you go to 3 (now solve for \\(E_3[T_2]\\)).',
                    solution: 'Let \\(k_1 = E_1[T_2]\\) and \\(k_3 = E_3[T_2]\\). Then \\(k_1 = 1 + (1/2) \\cdot 0 + (1/2) k_3 = 1 + (1/2) k_3\\) and \\(k_3 = 1 + (1/2) k_1 + (1/2) \\cdot 0 = 1 + (1/2) k_1\\). Substituting: \\(k_1 = 1 + (1/2)(1 + (1/2) k_1) = 3/2 + (1/4) k_1\\), so \\(k_1 = 2\\).'
                },
                {
                    question: 'Using the fundamental matrix approach, compute the mean absorption time for the chain on \\(\\{0, 1, 2, 3\\}\\) with 0, 3 absorbing and \\(p_{12} = p_{10} = p_{21} = p_{23} = 1/2\\).',
                    hint: 'The transient states are \\(\\{1, 2\\}\\). Write down \\(\\mathbf{Q}\\), compute \\(\\mathbf{N} = (\\mathbf{I} - \\mathbf{Q})^{-1}\\), and sum the rows.',
                    solution: 'The submatrix for transient states is \\(\\mathbf{Q} = \\begin{pmatrix} 0 & 1/2 \\\\ 1/2 & 0 \\end{pmatrix}\\). Then \\(\\mathbf{I} - \\mathbf{Q} = \\begin{pmatrix} 1 & -1/2 \\\\ -1/2 & 1 \\end{pmatrix}\\) with determinant \\(1 - 1/4 = 3/4\\). So \\(\\mathbf{N} = \\frac{4}{3} \\begin{pmatrix} 1 & 1/2 \\\\ 1/2 & 1 \\end{pmatrix} = \\begin{pmatrix} 4/3 & 2/3 \\\\ 2/3 & 4/3 \\end{pmatrix}\\). Row sums: \\(k_1 = 4/3 + 2/3 = 2\\) and \\(k_2 = 2/3 + 4/3 = 2\\), confirming Example 14.30.'
                },
                {
                    question: 'Prove that for a finite irreducible aperiodic Markov chain, every state is hit in finite expected time from every other state (i.e., \\(E_i[T_j] < \\infty\\) for all \\(i, j\\)).',
                    hint: 'By irreducibility and aperiodicity, there exists \\(n_0\\) such that \\(p_{ij}^{(n)} > 0\\) for all \\(n \\geq n_0\\). Use this to bound the hitting time geometrically.',
                    solution: 'Since the chain is irreducible and aperiodic on a finite state space, there exists \\(n_0\\) and \\(\\delta > 0\\) such that \\(p_{ij}^{(n_0)} \\geq \\delta\\) for all \\(i, j\\). The probability of not hitting \\(j\\) after \\(k\\) blocks of \\(n_0\\) steps is at most \\((1 - \\delta)^k\\). So \\(P_i(T_j > k n_0) \\leq (1 - \\delta)^k\\), which gives \\(E_i[T_j] \\leq \\sum_{k=0}^{\\infty} n_0 (1 - \\delta)^k = n_0 / \\delta < \\infty\\).'
                }
            ]
        }
    ]
});
