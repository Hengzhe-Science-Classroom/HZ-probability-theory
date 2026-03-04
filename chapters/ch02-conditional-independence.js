window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch02',
    number: 2,
    title: 'Conditional Probability & Independence',
    subtitle: 'Bayes\' theorem, independence of events and sigma-algebras, and the Borel-Cantelli lemmas',
    sections: [
        // ============================================================
        // Section 1: Conditional Probability
        // ============================================================
        {
            id: 'ch02-sec01',
            title: 'Conditional Probability',
            content: `
<h2>Conditional Probability</h2>

<div class="env-block motivation">
    <div class="env-title">Chapter Overview</div>
    <div class="env-body">
        <p>Chapter 1 established the axioms of probability spaces. This chapter develops the essential machinery that allows us to <em>update</em> probabilities when partial information is available, and to rigorously define when events carry no information about each other. We build conditional probability from the Kolmogorov axioms, derive Bayes' theorem and the law of total probability, formalize independence at the level of sigma-algebras, and prove the two Borel-Cantelli lemmas, which govern whether events occur infinitely often. The chapter culminates with the Kolmogorov zero-one law for tail events.</p>
    </div>
</div>

<p>In many situations, we acquire partial knowledge that changes our assessment of the likelihood of other events. A medical test narrows down possible diagnoses; an initial draw from a deck constrains what remains. <strong>Conditional probability</strong> is the mathematical tool that formalizes this updating process.</p>

<div class="env-block definition">
    <div class="env-title">Definition 2.1 (Conditional Probability)</div>
    <div class="env-body">
        <p>Let \\((\\Omega, \\mathcal{F}, P)\\) be a probability space and let \\(B \\in \\mathcal{F}\\) with \\(P(B) > 0\\). The <strong>conditional probability</strong> of \\(A \\in \\mathcal{F}\\) given \\(B\\) is</p>
        \\[P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}.\\]
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Remark</div>
    <div class="env-body">
        <p>For fixed \\(B\\) with \\(P(B) > 0\\), the map \\(A \\mapsto P(A \\mid B)\\) is itself a probability measure on \\((\\Omega, \\mathcal{F})\\). It satisfies all three Kolmogorov axioms: non-negativity, normalization \\(P(\\Omega \\mid B) = 1\\), and countable additivity. This is easily verified and is a key structural observation.</p>
    </div>
</div>

<div class="env-block intuition">
    <div class="env-title">Intuition</div>
    <div class="env-body">
        <p>Conditioning on \\(B\\) "zooms in" on the subset of outcomes where \\(B\\) occurs. The sample space effectively shrinks from \\(\\Omega\\) to \\(B\\), and we re-normalize so that \\(B\\) has total probability one. The event \\(A\\) retains only those outcomes that also lie in \\(B\\).</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="cond-prob-area"></div>

<h3>The Multiplication Rule</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem 2.2 (Multiplication Rule / Chain Rule)</div>
    <div class="env-body">
        <p>For events \\(A_1, A_2, \\ldots, A_n\\) with \\(P(A_1 \\cap \\cdots \\cap A_{n-1}) > 0\\),</p>
        \\[P(A_1 \\cap A_2 \\cap \\cdots \\cap A_n) = P(A_1) \\cdot P(A_2 \\mid A_1) \\cdot P(A_3 \\mid A_1 \\cap A_2) \\cdots P(A_n \\mid A_1 \\cap \\cdots \\cap A_{n-1}).\\]
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>Apply the definition of conditional probability repeatedly. Each factor telescopes:</p>
        \\[P(A_2 \\mid A_1) = \\frac{P(A_1 \\cap A_2)}{P(A_1)}, \\quad P(A_3 \\mid A_1 \\cap A_2) = \\frac{P(A_1 \\cap A_2 \\cap A_3)}{P(A_1 \\cap A_2)},\\]
        <p>and so on. Multiplying all terms, the intermediate denominators cancel, leaving \\(P(A_1 \\cap \\cdots \\cap A_n)\\). \\(\\square\\)</p>
    </div>
</div>

<h3>Law of Total Probability</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem 2.3 (Law of Total Probability)</div>
    <div class="env-body">
        <p>Let \\(\\{B_1, B_2, \\ldots\\}\\) be a countable partition of \\(\\Omega\\) with \\(P(B_i) > 0\\) for all \\(i\\). Then for any \\(A \\in \\mathcal{F}\\),</p>
        \\[P(A) = \\sum_{i} P(A \\mid B_i) \\, P(B_i).\\]
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>Since \\(\\{B_i\\}\\) partitions \\(\\Omega\\), we have \\(A = \\bigcup_i (A \\cap B_i)\\) where the union is disjoint. By countable additivity,</p>
        \\[P(A) = \\sum_i P(A \\cap B_i) = \\sum_i P(A \\mid B_i) P(B_i). \\quad \\square\\]
    </div>
</div>

<div class="viz-placeholder" data-viz="total-prob-partition"></div>

<h3>Bayes' Theorem</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem 2.4 (Bayes' Theorem)</div>
    <div class="env-body">
        <p>Let \\(\\{B_1, B_2, \\ldots\\}\\) be a countable partition of \\(\\Omega\\) with \\(P(B_i) > 0\\) for all \\(i\\), and let \\(A\\) be an event with \\(P(A) > 0\\). Then</p>
        \\[P(B_j \\mid A) = \\frac{P(A \\mid B_j) \\, P(B_j)}{\\sum_{i} P(A \\mid B_i) \\, P(B_i)}.\\]
        <p>Here \\(P(B_j)\\) is the <strong>prior</strong>, \\(P(A \\mid B_j)\\) is the <strong>likelihood</strong>, and \\(P(B_j \\mid A)\\) is the <strong>posterior</strong>.</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>By definition, \\(P(B_j \\mid A) = P(A \\cap B_j) / P(A)\\). The numerator equals \\(P(A \\mid B_j) P(B_j)\\) and the denominator equals \\(\\sum_i P(A \\mid B_i) P(B_i)\\) by the law of total probability. \\(\\square\\)</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 2.5 (Medical Screening)</div>
    <div class="env-body">
        <p>A disease affects 1 in 1000 people. A screening test has sensitivity 99% (true positive rate) and specificity 95% (true negative rate). Given a positive test result, what is the probability the person actually has the disease?</p>
        <p>Let \\(D\\) = disease, \\(T^+\\) = positive test. Then \\(P(D) = 0.001\\), \\(P(T^+ \\mid D) = 0.99\\), \\(P(T^+ \\mid D^c) = 0.05\\). By Bayes' theorem:</p>
        \\[P(D \\mid T^+) = \\frac{0.99 \\times 0.001}{0.99 \\times 0.001 + 0.05 \\times 0.999} \\approx 0.0194.\\]
        <p>Despite the high sensitivity, the positive predictive value is under 2%, because the disease is rare. This is the <strong>base rate fallacy</strong> in action.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="bayes-area"></div>
`,
            visualizations: [
                {
                    id: 'cond-prob-area',
                    title: 'Conditional Probability as Restricting the Sample Space',
                    description: 'Drag the sliders to change the sizes and overlap of events A and B. The conditional probability P(A|B) is the ratio of the overlap to the total area of B.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, scale: 40, originX: 350, originY: 200});
                        var pA = 0.5, pB = 0.4, pAB = 0.2;

                        VizEngine.createSlider(controls, 'P(A)', 0.1, 0.9, pA, 0.05, function(v) { pA = v; pAB = Math.min(pAB, Math.min(pA, pB)); draw(); });
                        VizEngine.createSlider(controls, 'P(B)', 0.1, 0.9, pB, 0.05, function(v) { pB = v; pAB = Math.min(pAB, Math.min(pA, pB)); draw(); });
                        VizEngine.createSlider(controls, 'P(A and B)', 0.0, 0.5, pAB, 0.05, function(v) { pAB = Math.min(v, Math.min(pA, pB)); draw(); });

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var W = viz.width, H = viz.height;
                            // Draw omega rectangle
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 2;
                            ctx.strokeRect(40, 30, W - 80, H - 60);
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('Omega', 48, 52);

                            // Two circles for A and B
                            var rA = Math.sqrt(pA) * 120;
                            var rB = Math.sqrt(pB) * 120;
                            var cxA = W / 2 - 50, cyA = H / 2;
                            var cxB = W / 2 + 50, cyB = H / 2;

                            // Draw A circle
                            ctx.globalAlpha = 0.3;
                            ctx.fillStyle = viz.colors.blue;
                            ctx.beginPath();
                            ctx.arc(cxA, cyA, rA, 0, Math.PI * 2);
                            ctx.fill();
                            ctx.globalAlpha = 1;
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.arc(cxA, cyA, rA, 0, Math.PI * 2);
                            ctx.stroke();

                            // Draw B circle
                            ctx.globalAlpha = 0.3;
                            ctx.fillStyle = viz.colors.teal;
                            ctx.beginPath();
                            ctx.arc(cxB, cyB, rB, 0, Math.PI * 2);
                            ctx.fill();
                            ctx.globalAlpha = 1;
                            ctx.strokeStyle = viz.colors.teal;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.arc(cxB, cyB, rB, 0, Math.PI * 2);
                            ctx.stroke();

                            // Highlight intersection
                            ctx.save();
                            ctx.beginPath();
                            ctx.arc(cxA, cyA, rA, 0, Math.PI * 2);
                            ctx.clip();
                            ctx.globalAlpha = 0.5;
                            ctx.fillStyle = viz.colors.orange;
                            ctx.beginPath();
                            ctx.arc(cxB, cyB, rB, 0, Math.PI * 2);
                            ctx.fill();
                            ctx.restore();

                            // Labels
                            ctx.globalAlpha = 1;
                            ctx.font = 'bold 16px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillText('A', cxA - rA * 0.4, cyA - rA * 0.5);
                            ctx.fillStyle = viz.colors.teal;
                            ctx.fillText('B', cxB + rB * 0.4, cyB - rB * 0.5);

                            // Compute conditional probability
                            var condProb = pB > 0 ? pAB / pB : 0;
                            // Info text
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = '14px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('P(A) = ' + pA.toFixed(2), 50, H - 70);
                            ctx.fillText('P(B) = ' + pB.toFixed(2), 50, H - 50);
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText('P(A n B) = ' + pAB.toFixed(2), 50, H - 30);
                            ctx.fillStyle = viz.colors.yellow;
                            ctx.font = 'bold 16px -apple-system,sans-serif';
                            ctx.textAlign = 'right';
                            ctx.fillText('P(A | B) = ' + condProb.toFixed(3), W - 50, H - 40);
                        }
                        draw();
                        return viz;
                    }
                },
                {
                    id: 'total-prob-partition',
                    title: 'Law of Total Probability: Partition of the Sample Space',
                    description: 'Visualize how a partition of Omega decomposes the event A into disjoint pieces. Each piece contributes P(A|Bi)*P(Bi) to P(A).',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 380, scale: 40, originX: 350, originY: 190});
                        var nParts = 4;
                        var priors = [0.3, 0.25, 0.25, 0.2];
                        var likelihoods = [0.8, 0.4, 0.6, 0.3];

                        VizEngine.createSlider(controls, 'P(A|B1)', 0, 1, 0.8, 0.05, function(v) { likelihoods[0] = v; draw(); });
                        VizEngine.createSlider(controls, 'P(A|B2)', 0, 1, 0.4, 0.05, function(v) { likelihoods[1] = v; draw(); });
                        VizEngine.createSlider(controls, 'P(A|B3)', 0, 1, 0.6, 0.05, function(v) { likelihoods[2] = v; draw(); });
                        VizEngine.createSlider(controls, 'P(A|B4)', 0, 1, 0.3, 0.05, function(v) { likelihoods[3] = v; draw(); });

                        var partColors = [viz.colors.blue, viz.colors.teal, viz.colors.purple, viz.colors.orange];

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var barX = 60, barY = 50, barW = 560, barH = 80;
                            // Draw the partition bars
                            var cumX = barX;
                            for (var i = 0; i < nParts; i++) {
                                var w = priors[i] * barW;
                                ctx.fillStyle = partColors[i] + '66';
                                ctx.fillRect(cumX, barY, w, barH);
                                ctx.strokeStyle = partColors[i];
                                ctx.lineWidth = 2;
                                ctx.strokeRect(cumX, barY, w, barH);
                                ctx.fillStyle = viz.colors.white;
                                ctx.font = 'bold 13px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.fillText('B' + (i + 1), cumX + w / 2, barY + 20);
                                ctx.font = '11px -apple-system,sans-serif';
                                ctx.fillText('P=' + priors[i].toFixed(2), cumX + w / 2, barY + 38);
                                cumX += w;
                            }
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Partition of Omega', barX + barW / 2, barY - 12);

                            // Draw the A-within-partition bars
                            var aBarY = barY + barH + 40;
                            cumX = barX;
                            var totalPA = 0;
                            for (var i = 0; i < nParts; i++) {
                                var w = priors[i] * barW;
                                var aH = likelihoods[i] * barH;
                                ctx.fillStyle = partColors[i] + 'aa';
                                ctx.fillRect(cumX, aBarY + (barH - aH), w, aH);
                                ctx.strokeStyle = partColors[i];
                                ctx.lineWidth = 1.5;
                                ctx.strokeRect(cumX, aBarY, w, barH);
                                ctx.fillStyle = viz.colors.white;
                                ctx.font = '11px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                var contrib = likelihoods[i] * priors[i];
                                totalPA += contrib;
                                ctx.fillText('P(A|B' + (i + 1) + ')=' + likelihoods[i].toFixed(2), cumX + w / 2, aBarY + barH + 16);
                                ctx.fillText('Contrib: ' + contrib.toFixed(3), cumX + w / 2, aBarY + barH + 32);
                                cumX += w;
                            }
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.fillText('Event A restricted to each part', barX + barW / 2, aBarY - 12);

                            // Total
                            ctx.fillStyle = viz.colors.yellow;
                            ctx.font = 'bold 16px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('P(A) = ' + totalPA.toFixed(4), barX + barW / 2, aBarY + barH + 58);
                        }
                        draw();
                        return viz;
                    }
                },
                {
                    id: 'bayes-area',
                    title: 'Bayes\' Theorem: From Prior to Posterior',
                    description: 'Adjust the disease prevalence and test accuracy to see how Bayes\' theorem updates the probability. Watch how rare diseases lead to low positive predictive values even with accurate tests.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, scale: 40, originX: 350, originY: 200});
                        var prevalence = 0.01, sensitivity = 0.99, specificity = 0.95;

                        VizEngine.createSlider(controls, 'Prevalence', 0.001, 0.5, prevalence, 0.001, function(v) { prevalence = v; draw(); });
                        VizEngine.createSlider(controls, 'Sensitivity', 0.5, 1.0, sensitivity, 0.01, function(v) { sensitivity = v; draw(); });
                        VizEngine.createSlider(controls, 'Specificity', 0.5, 1.0, specificity, 0.01, function(v) { specificity = v; draw(); });

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var W = viz.width, H = viz.height;

                            var pTP = sensitivity * prevalence;
                            var pFP = (1 - specificity) * (1 - prevalence);
                            var pPos = pTP + pFP;
                            var posterior = pPos > 0 ? pTP / pPos : 0;

                            // Draw tree diagram
                            var treeX = 80, rootY = H / 2;
                            // Root
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Population', treeX, rootY);

                            // Branch to Disease / No Disease
                            var branchX1 = 220;
                            var dY = rootY - 100, ndY = rootY + 100;
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 2;
                            ctx.beginPath(); ctx.moveTo(treeX + 50, rootY); ctx.lineTo(branchX1, dY); ctx.stroke();
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.beginPath(); ctx.moveTo(treeX + 50, rootY); ctx.lineTo(branchX1, ndY); ctx.stroke();

                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText('D: ' + prevalence.toFixed(3), branchX1, dY - 10);
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillText('D\u1d9c: ' + (1 - prevalence).toFixed(3), branchX1, ndY + 20);

                            // Branch to Test+/Test-
                            var branchX2 = 400;
                            var tpY = dY - 40, fnY = dY + 40;
                            var fpY = ndY - 40, tnY = ndY + 40;

                            ctx.strokeStyle = viz.colors.green;
                            ctx.beginPath(); ctx.moveTo(branchX1 + 30, dY); ctx.lineTo(branchX2, tpY); ctx.stroke();
                            ctx.strokeStyle = viz.colors.red;
                            ctx.beginPath(); ctx.moveTo(branchX1 + 30, dY); ctx.lineTo(branchX2, fnY); ctx.stroke();
                            ctx.strokeStyle = viz.colors.green;
                            ctx.beginPath(); ctx.moveTo(branchX1 + 30, ndY); ctx.lineTo(branchX2, fpY); ctx.stroke();
                            ctx.strokeStyle = viz.colors.red;
                            ctx.beginPath(); ctx.moveTo(branchX1 + 30, ndY); ctx.lineTo(branchX2, tnY); ctx.stroke();

                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillStyle = viz.colors.green;
                            ctx.fillText('T+: ' + sensitivity.toFixed(2) + ' -> ' + pTP.toFixed(4), branchX2 + 10, tpY + 4);
                            ctx.fillStyle = viz.colors.red;
                            ctx.fillText('T-: ' + (1 - sensitivity).toFixed(2), branchX2 + 10, fnY + 4);
                            ctx.fillStyle = viz.colors.green;
                            ctx.fillText('T+: ' + (1 - specificity).toFixed(2) + ' -> ' + pFP.toFixed(4), branchX2 + 10, fpY + 4);
                            ctx.fillStyle = viz.colors.red;
                            ctx.fillText('T-: ' + specificity.toFixed(2), branchX2 + 10, tnY + 4);

                            // Result
                            ctx.fillStyle = viz.colors.yellow;
                            ctx.font = 'bold 16px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('P(D | T+) = ' + posterior.toFixed(4), W / 2, H - 30);
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '13px -apple-system,sans-serif';
                            ctx.fillText('P(T+) = ' + pPos.toFixed(4), W / 2, H - 55);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch02-ex01',
                    type: 'proof',
                    difficulty: 1,
                    title: 'Exercise 2.1',
                    question: 'Show that for fixed B with P(B) > 0, the map A -> P(A | B) defines a probability measure on (Omega, F). Verify all three Kolmogorov axioms.',
                    hint: 'Check non-negativity, normalization P(Omega | B) = 1, and countable additivity using the same property of P.',
                    solution: 'Non-negativity: P(A | B) = P(A cap B) / P(B) >= 0 since P(A cap B) >= 0. Normalization: P(Omega | B) = P(Omega cap B)/P(B) = P(B)/P(B) = 1. Countable additivity: if {A_i} are pairwise disjoint, then A_i cap B are also pairwise disjoint, so P(union A_i | B) = P(union (A_i cap B)) / P(B) = sum P(A_i cap B) / P(B) = sum P(A_i | B).'
                },
                {
                    id: 'ch02-ex02',
                    type: 'computation',
                    difficulty: 2,
                    title: 'Exercise 2.2',
                    question: 'Three urns contain balls: Urn 1 has 3 red and 7 blue, Urn 2 has 6 red and 4 blue, Urn 3 has 2 red and 8 blue. An urn is selected uniformly at random and one ball is drawn. Given that the ball is red, find the probability it came from Urn 2.',
                    hint: 'Use Bayes\' theorem with the partition being {Urn 1, Urn 2, Urn 3}.',
                    solution: 'P(Urn 2 | Red) = P(Red | Urn 2) P(Urn 2) / P(Red). P(Red) = (3/10)(1/3) + (6/10)(1/3) + (2/10)(1/3) = 11/30. So P(Urn 2 | Red) = (6/10)(1/3) / (11/30) = (6/30)/(11/30) = 6/11.'
                },
                {
                    id: 'ch02-ex03',
                    type: 'proof',
                    difficulty: 2,
                    title: 'Exercise 2.3',
                    question: 'Prove the following identity (inclusion-exclusion for conditional probability): P(A union B | C) = P(A | C) + P(B | C) - P(A cap B | C).',
                    hint: 'Use the fact that P(. | C) is a probability measure.',
                    solution: 'Since P(. | C) is a probability measure (Exercise 2.1), inclusion-exclusion applies directly. Alternatively: P(A union B | C) = P((A union B) cap C)/P(C) = P((A cap C) union (B cap C))/P(C) = [P(A cap C) + P(B cap C) - P(A cap B cap C)] / P(C) = P(A|C) + P(B|C) - P(A cap B|C).'
                },
                {
                    id: 'ch02-ex04',
                    type: 'computation',
                    difficulty: 2,
                    title: 'Exercise 2.4 (Monty Hall)',
                    question: 'In the Monty Hall problem, a prize is behind one of 3 doors. You pick door 1. The host, who knows where the prize is, opens door 3 (which has no prize). Using Bayes\' theorem, compute the probability the prize is behind door 2 given that the host opened door 3.',
                    hint: 'Let H_i = "prize behind door i" and let O_3 = "host opens door 3". Compute P(O_3 | H_i) for each i and apply Bayes.',
                    solution: 'P(O_3 | H_1) = 1/2 (host can open door 2 or 3). P(O_3 | H_2) = 1 (host must open door 3). P(O_3 | H_3) = 0 (host never reveals prize). P(O_3) = (1/2)(1/3) + 1(1/3) + 0(1/3) = 1/2. P(H_2 | O_3) = (1)(1/3) / (1/2) = 2/3. Switching wins with probability 2/3.'
                }
            ]
        },
        // ============================================================
        // Section 2: Independence of Events
        // ============================================================
        {
            id: 'ch02-sec02',
            title: 'Independence of Events',
            content: `
<h2>Independence of Events</h2>

<p>Conditional probability describes how knowing that \\(B\\) occurred changes our assessment of \\(A\\). The special case where it does <em>not</em> change our assessment at all is fundamental.</p>

<div class="env-block definition">
    <div class="env-title">Definition 2.6 (Independence of Two Events)</div>
    <div class="env-body">
        <p>Two events \\(A, B \\in \\mathcal{F}\\) are <strong>independent</strong> (written \\(A \\perp\\!\\!\\!\\perp B\\)) if</p>
        \\[P(A \\cap B) = P(A) \\cdot P(B).\\]
        <p>When \\(P(B) > 0\\), this is equivalent to \\(P(A \\mid B) = P(A)\\).</p>
    </div>
</div>

<div class="env-block warning">
    <div class="env-title">Warning: Independence vs. Disjointness</div>
    <div class="env-body">
        <p>Independence and disjointness are very different concepts. If \\(A\\) and \\(B\\) are disjoint with \\(P(A) > 0\\) and \\(P(B) > 0\\), then \\(P(A \\cap B) = 0 \\neq P(A)P(B)\\), so they are <strong>not</strong> independent. In fact, disjoint events with positive probability are maximally dependent: knowing one occurred tells you the other did not.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="independence-checker"></div>

<h3>Pairwise vs. Mutual Independence</h3>

<div class="env-block definition">
    <div class="env-title">Definition 2.7 (Mutual Independence)</div>
    <div class="env-body">
        <p>A finite collection of events \\(A_1, A_2, \\ldots, A_n\\) is <strong>mutually independent</strong> if for every subcollection \\(\\{A_{i_1}, \\ldots, A_{i_k}\\}\\) with \\(2 \\leq k \\leq n\\),</p>
        \\[P(A_{i_1} \\cap A_{i_2} \\cap \\cdots \\cap A_{i_k}) = P(A_{i_1}) \\cdot P(A_{i_2}) \\cdots P(A_{i_k}).\\]
        <p>This requires \\(2^n - n - 1\\) conditions to hold simultaneously.</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition 2.8 (Pairwise Independence)</div>
    <div class="env-body">
        <p>Events \\(A_1, \\ldots, A_n\\) are <strong>pairwise independent</strong> if \\(P(A_i \\cap A_j) = P(A_i) P(A_j)\\) for all \\(i \\neq j\\). This requires only \\(\\binom{n}{2}\\) conditions.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 2.9 (Pairwise but Not Mutually Independent)</div>
    <div class="env-body">
        <p>Consider two independent fair coin flips. Define:</p>
        <ul>
            <li>\\(A\\) = "first coin is heads" with \\(P(A) = 1/2\\),</li>
            <li>\\(B\\) = "second coin is heads" with \\(P(B) = 1/2\\),</li>
            <li>\\(C\\) = "exactly one head" with \\(P(C) = 1/2\\).</li>
        </ul>
        <p>One can verify: \\(P(A \\cap B) = 1/4 = P(A)P(B)\\), \\(P(A \\cap C) = 1/4 = P(A)P(C)\\), \\(P(B \\cap C) = 1/4 = P(B)P(C)\\). So the events are pairwise independent. However, \\(P(A \\cap B \\cap C) = 0 \\neq 1/8 = P(A)P(B)P(C)\\), so they are <strong>not</strong> mutually independent.</p>
    </div>
</div>

<div class="env-block proposition">
    <div class="env-title">Proposition 2.10</div>
    <div class="env-body">
        <p>If \\(A_1, \\ldots, A_n\\) are mutually independent, then replacing any \\(A_i\\) by \\(A_i^c\\) preserves mutual independence. That is, \\(A_1^c, A_2, \\ldots, A_n\\) are also mutually independent.</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof (sketch for two events)</div>
    <div class="env-body">
        <p>If \\(A \\perp\\!\\!\\!\\perp B\\), then \\(P(A^c \\cap B) = P(B) - P(A \\cap B) = P(B) - P(A)P(B) = (1 - P(A))P(B) = P(A^c)P(B)\\). The general case follows by induction on the number of complemented events, using inclusion-exclusion. \\(\\square\\)</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition 2.11 (Independence of an Arbitrary Collection)</div>
    <div class="env-body">
        <p>An arbitrary (possibly infinite) collection \\(\\{A_i\\}_{i \\in I}\\) of events is <strong>independent</strong> if every finite subcollection is mutually independent.</p>
    </div>
</div>
`,
            visualizations: [
                {
                    id: 'independence-checker',
                    title: 'Independence Checker: P(A and B) vs P(A)P(B)',
                    description: 'Adjust the probabilities of two events and their intersection. The visualization highlights when the independence condition P(A cap B) = P(A)P(B) holds.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, scale: 40, originX: 350, originY: 200});
                        var pA = 0.5, pB = 0.4, pAB = 0.20;

                        VizEngine.createSlider(controls, 'P(A)', 0.05, 0.95, pA, 0.05, function(v) { pA = v; draw(); });
                        VizEngine.createSlider(controls, 'P(B)', 0.05, 0.95, pB, 0.05, function(v) { pB = v; draw(); });
                        VizEngine.createSlider(controls, 'P(A and B)', 0.0, 0.9, pAB, 0.01, function(v) { pAB = Math.min(v, Math.min(pA, pB)); draw(); });

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var W = viz.width, H = viz.height;
                            var product = pA * pB;
                            var diff = Math.abs(pAB - product);
                            var isIndep = diff < 0.005;

                            // Bar chart comparison
                            var barW = 120, maxH = 250;
                            var x1 = W / 2 - 100, x2 = W / 2 + 40;
                            var baseY = H - 60;

                            // P(A cap B) bar
                            var h1 = pAB * maxH;
                            ctx.fillStyle = viz.colors.orange + 'cc';
                            ctx.fillRect(x1, baseY - h1, barW, h1);
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 2;
                            ctx.strokeRect(x1, baseY - h1, barW, h1);

                            // P(A)P(B) bar
                            var h2 = product * maxH;
                            ctx.fillStyle = viz.colors.teal + 'cc';
                            ctx.fillRect(x2, baseY - h2, barW, h2);
                            ctx.strokeStyle = viz.colors.teal;
                            ctx.lineWidth = 2;
                            ctx.strokeRect(x2, baseY - h2, barW, h2);

                            // Labels
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = '13px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('P(A n B)', x1 + barW / 2, baseY + 18);
                            ctx.fillText(pAB.toFixed(3), x1 + barW / 2, baseY + 36);
                            ctx.fillText('P(A)P(B)', x2 + barW / 2, baseY + 18);
                            ctx.fillText(product.toFixed(3), x2 + barW / 2, baseY + 36);

                            // Status
                            ctx.font = 'bold 18px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            if (isIndep) {
                                ctx.fillStyle = viz.colors.green;
                                ctx.fillText('INDEPENDENT', W / 2, 35);
                                ctx.font = '13px -apple-system,sans-serif';
                                ctx.fillText('P(A n B) = P(A)P(B)', W / 2, 58);
                            } else {
                                ctx.fillStyle = viz.colors.red;
                                ctx.fillText('NOT INDEPENDENT', W / 2, 35);
                                ctx.font = '13px -apple-system,sans-serif';
                                ctx.fillText('Difference: ' + diff.toFixed(4), W / 2, 58);
                            }

                            // Show P(A), P(B)
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('P(A) = ' + pA.toFixed(2), 30, 30);
                            ctx.fillText('P(B) = ' + pB.toFixed(2), 30, 50);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch02-ex05',
                    type: 'proof',
                    difficulty: 2,
                    title: 'Exercise 2.5',
                    question: 'Suppose A and B are independent. Show that A and B^c are also independent.',
                    hint: 'Write P(A cap B^c) = P(A) - P(A cap B) and use the independence of A and B.',
                    solution: 'P(A cap B^c) = P(A) - P(A cap B) = P(A) - P(A)P(B) = P(A)(1 - P(B)) = P(A)P(B^c).'
                },
                {
                    id: 'ch02-ex06',
                    type: 'proof',
                    difficulty: 3,
                    title: 'Exercise 2.6',
                    question: 'Give an explicit example on a finite probability space where three events are pairwise independent but not mutually independent. Verify all conditions.',
                    hint: 'Consider rolling a fair 4-sided die with outcomes {1,2,3,4}. Define events based on the parity of the outcome.',
                    solution: 'Let Omega = {1,2,3,4} with uniform probability. A = {1,2}, B = {1,3}, C = {1,4}. Then P(A) = P(B) = P(C) = 1/2. P(A cap B) = P({1}) = 1/4 = P(A)P(B). Similarly P(A cap C) = P(B cap C) = 1/4. But P(A cap B cap C) = P({1}) = 1/4 != 1/8 = P(A)P(B)P(C).'
                },
                {
                    id: 'ch02-ex07',
                    type: 'computation',
                    difficulty: 2,
                    title: 'Exercise 2.7',
                    question: 'A system has 3 independent components, each failing with probability p = 0.1. Compute the probability that: (a) all 3 work, (b) at least one fails, (c) exactly one fails.',
                    hint: 'Use independence and the complement rule.',
                    solution: '(a) P(all work) = (1-p)^3 = 0.9^3 = 0.729. (b) P(at least one fails) = 1 - 0.729 = 0.271. (c) P(exactly one fails) = C(3,1) p (1-p)^2 = 3(0.1)(0.81) = 0.243.'
                },
                {
                    id: 'ch02-ex08',
                    type: 'proof',
                    difficulty: 3,
                    title: 'Exercise 2.8',
                    question: 'Prove: if A, B, C are mutually independent, then A is independent of B cup C.',
                    hint: 'Use P(A cap (B cup C)) = P(A cap B) + P(A cap C) - P(A cap B cap C) and factor.',
                    solution: 'P(A cap (B cup C)) = P(A cap B) + P(A cap C) - P(A cap B cap C) = P(A)P(B) + P(A)P(C) - P(A)P(B)P(C) = P(A)[P(B) + P(C) - P(B)P(C)] = P(A)P(B cup C), where the last step uses P(B cup C) = P(B) + P(C) - P(B cap C) = P(B) + P(C) - P(B)P(C) by independence of B and C.'
                }
            ]
        },
        // ============================================================
        // Section 3: Independence of Sigma-Algebras and Random Variables
        // ============================================================
        {
            id: 'ch02-sec03',
            title: 'Independence of Sigma-Algebras and Random Variables',
            content: `
<h2>Independence of Sigma-Algebras and Random Variables</h2>

<p>The definition of independence for individual events extends naturally to entire sigma-algebras. This is the "right" level of generality for measure-theoretic probability and is essential for stating and proving the strong results that follow (Borel-Cantelli, zero-one laws, laws of large numbers).</p>

<div class="env-block definition">
    <div class="env-title">Definition 2.12 (Independence of Sigma-Algebras)</div>
    <div class="env-body">
        <p>Let \\((\\Omega, \\mathcal{F}, P)\\) be a probability space. Sub-sigma-algebras \\(\\mathcal{G}_1, \\mathcal{G}_2, \\ldots, \\mathcal{G}_n \\subseteq \\mathcal{F}\\) are <strong>independent</strong> if for every choice of \\(A_i \\in \\mathcal{G}_i\\),</p>
        \\[P(A_1 \\cap A_2 \\cap \\cdots \\cap A_n) = \\prod_{i=1}^{n} P(A_i).\\]
        <p>An arbitrary collection \\(\\{\\mathcal{G}_i\\}_{i \\in I}\\) is independent if every finite subcollection is.</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Remark</div>
    <div class="env-body">
        <p>Independence of events \\(A_1, \\ldots, A_n\\) is the special case where \\(\\mathcal{G}_i = \\{\\emptyset, A_i, A_i^c, \\Omega\\}\\), the sigma-algebra generated by \\(A_i\\).</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition 2.13 (Independence of Random Variables)</div>
    <div class="env-body">
        <p>Random variables \\(X_1, X_2, \\ldots, X_n\\) defined on \\((\\Omega, \\mathcal{F}, P)\\) are <strong>independent</strong> if the sigma-algebras they generate, \\(\\sigma(X_1), \\sigma(X_2), \\ldots, \\sigma(X_n)\\), are independent. Equivalently, for all Borel sets \\(B_1, \\ldots, B_n\\),</p>
        \\[P(X_1 \\in B_1, \\ldots, X_n \\in B_n) = \\prod_{i=1}^{n} P(X_i \\in B_i).\\]
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 2.14 (Pi-System Criterion for Independence)</div>
    <div class="env-body">
        <p>Let \\(\\mathcal{P}_i \\subseteq \\mathcal{G}_i\\) be pi-systems (closed under finite intersection) that generate \\(\\mathcal{G}_i\\), i.e., \\(\\sigma(\\mathcal{P}_i) = \\mathcal{G}_i\\). If</p>
        \\[P(A_1 \\cap \\cdots \\cap A_n) = \\prod_{i=1}^n P(A_i) \\quad \\text{for all } A_i \\in \\mathcal{P}_i,\\]
        <p>then \\(\\mathcal{G}_1, \\ldots, \\mathcal{G}_n\\) are independent.</p>
    </div>
</div>

<div class="env-block intuition">
    <div class="env-title">Intuition</div>
    <div class="env-body">
        <p>This is tremendously useful: to check independence of sigma-algebras, we only need to verify the product formula on a generating pi-system (such as intervals \\((-\\infty, x]\\) for random variables). The proof uses Dynkin's pi-lambda theorem from Chapter 0.</p>
    </div>
</div>

<div class="env-block corollary">
    <div class="env-title">Corollary 2.15 (CDF Criterion for Independence)</div>
    <div class="env-body">
        <p>Random variables \\(X_1, \\ldots, X_n\\) are independent if and only if their joint CDF factors:</p>
        \\[F_{X_1, \\ldots, X_n}(x_1, \\ldots, x_n) = \\prod_{i=1}^n F_{X_i}(x_i) \\quad \\text{for all } x_1, \\ldots, x_n \\in \\mathbb{R}.\\]
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>The intervals \\((-\\infty, x]\\) form a pi-system generating the Borel sigma-algebra on \\(\\mathbb{R}\\). By the pi-system criterion, checking the product formula on these intervals suffices. But \\(P(X_i \\leq x_i) = F_{X_i}(x_i)\\) and \\(P(X_1 \\leq x_1, \\ldots, X_n \\leq x_n) = F_{X_1,\\ldots,X_n}(x_1,\\ldots,x_n)\\). \\(\\square\\)</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 2.16 (Grouping Lemma)</div>
    <div class="env-body">
        <p>If \\(X_1, X_2, \\ldots, X_n\\) are independent random variables and \\(\\{I_1, \\ldots, I_k\\}\\) is a partition of \\(\\{1, \\ldots, n\\}\\), then the random vectors \\((X_i)_{i \\in I_1}, \\ldots, (X_i)_{i \\in I_k}\\) are independent. More precisely, if \\(f_j\\) is a Borel function of \\((X_i)_{i \\in I_j}\\), then \\(f_1, f_2, \\ldots, f_k\\) are independent random variables.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 2.17</div>
    <div class="env-body">
        <p>If \\(X_1, X_2, X_3, X_4\\) are independent, then \\(X_1 + X_2\\) and \\(X_3 \\cdot X_4\\) are independent (by the grouping lemma with \\(I_1 = \\{1,2\\}\\), \\(I_2 = \\{3,4\\}\\)). This fact is used constantly in the theory of sums of independent random variables.</p>
    </div>
</div>
`,
            visualizations: [],
            exercises: [
                {
                    id: 'ch02-ex09',
                    type: 'proof',
                    difficulty: 3,
                    title: 'Exercise 2.9',
                    question: 'Prove the CDF criterion: X and Y are independent if and only if F_{X,Y}(x,y) = F_X(x) F_Y(y) for all x, y in R. You may use the pi-system criterion (Theorem 2.14).',
                    hint: 'The sets (-infinity, x] form a pi-system generating the Borel sigma-algebra on R.',
                    solution: 'The forward direction is immediate from the definition. For the converse, note that P_i = {(-infinity, x] : x in R} is a pi-system with sigma(P_i) = B(R). The CDF factorization is exactly the product formula on this pi-system: P(X <= x, Y <= y) = P(X <= x)P(Y <= y). By Theorem 2.14, sigma(X) and sigma(Y) are independent, hence X and Y are independent.'
                },
                {
                    id: 'ch02-ex10',
                    type: 'proof',
                    difficulty: 3,
                    title: 'Exercise 2.10',
                    question: 'Let X_1, X_2, X_3 be independent with X_i ~ Bernoulli(p). Show that Y = X_1 + X_2 and Z = X_3 are independent, using the grouping lemma.',
                    hint: 'Apply Theorem 2.16 with I_1 = {1,2} and I_2 = {3}.',
                    solution: 'By Theorem 2.16, since {1,2} and {3} partition {1,2,3}, the random vectors (X_1, X_2) and X_3 are independent. Since Y = f(X_1, X_2) = X_1 + X_2 is a measurable function of (X_1, X_2) and Z = X_3, the grouping lemma gives Y and Z are independent.'
                }
            ]
        },
        // ============================================================
        // Section 4: The Borel-Cantelli Lemmas
        // ============================================================
        {
            id: 'ch02-sec04',
            title: 'The Borel-Cantelli Lemmas',
            content: `
<h2>The Borel-Cantelli Lemmas</h2>

<p>The Borel-Cantelli lemmas are among the most frequently used tools in probability theory. They answer the question: does a given sequence of events occur <em>infinitely often</em>?</p>

<div class="env-block definition">
    <div class="env-title">Definition 2.18 (Limsup of Events)</div>
    <div class="env-body">
        <p>Given a sequence \\(\\{A_n\\}\\) of events, define</p>
        \\[\\{A_n \\text{ i.o.}\\} := \\limsup_{n \\to \\infty} A_n := \\bigcap_{n=1}^{\\infty} \\bigcup_{k=n}^{\\infty} A_k.\\]
        <p>An outcome \\(\\omega\\) belongs to \\(\\{A_n \\text{ i.o.}\\}\\) if and only if \\(\\omega\\) belongs to infinitely many of the events \\(A_n\\). The abbreviation "i.o." stands for "infinitely often."</p>
    </div>
</div>

<div class="env-block intuition">
    <div class="env-title">Intuition</div>
    <div class="env-body">
        <p>Think of it this way: \\(\\omega \\in \\bigcup_{k \\geq n} A_k\\) means "at least one event occurs from time \\(n\\) onward." If this holds for <em>every</em> \\(n\\), then events keep occurring no matter how far into the sequence we look, i.e., they occur infinitely often.</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 2.19 (First Borel-Cantelli Lemma)</div>
    <div class="env-body">
        <p>If \\(\\sum_{n=1}^{\\infty} P(A_n) < \\infty\\), then \\(P(A_n \\text{ i.o.}) = 0\\).</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>For each \\(N\\), by countable subadditivity,</p>
        \\[P\\!\\left(\\bigcup_{k=N}^{\\infty} A_k\\right) \\leq \\sum_{k=N}^{\\infty} P(A_k).\\]
        <p>Since the full series converges, the tail \\(\\sum_{k=N}^\\infty P(A_k) \\to 0\\) as \\(N \\to \\infty\\). Now \\(\\{A_n \\text{ i.o.}\\} = \\bigcap_N \\bigcup_{k \\geq N} A_k\\) is a decreasing intersection, so by continuity of probability from above,</p>
        \\[P(A_n \\text{ i.o.}) = \\lim_{N \\to \\infty} P\\!\\left(\\bigcup_{k=N}^{\\infty} A_k\\right) \\leq \\lim_{N \\to \\infty} \\sum_{k=N}^{\\infty} P(A_k) = 0. \\quad \\square\\]
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Remark</div>
    <div class="env-body">
        <p>The first Borel-Cantelli lemma requires <strong>no independence assumption</strong>. The converse direction, however, does.</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 2.20 (Second Borel-Cantelli Lemma)</div>
    <div class="env-body">
        <p>If \\(A_1, A_2, \\ldots\\) are <strong>independent</strong> and \\(\\sum_{n=1}^{\\infty} P(A_n) = \\infty\\), then \\(P(A_n \\text{ i.o.}) = 1\\).</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>It suffices to show that for each \\(N\\), \\(P\\!\\left(\\bigcup_{k=N}^{\\infty} A_k\\right) = 1\\), which is equivalent to showing \\(P\\!\\left(\\bigcap_{k=N}^{M} A_k^c\\right) \\to 0\\) as \\(M \\to \\infty\\). By independence,</p>
        \\[P\\!\\left(\\bigcap_{k=N}^{M} A_k^c\\right) = \\prod_{k=N}^{M} (1 - P(A_k)).\\]
        <p>Using the inequality \\(1 - x \\leq e^{-x}\\) for \\(x \\geq 0\\),</p>
        \\[\\prod_{k=N}^{M} (1 - P(A_k)) \\leq \\exp\\!\\left(-\\sum_{k=N}^{M} P(A_k)\\right) \\to 0 \\quad \\text{as } M \\to \\infty,\\]
        <p>since \\(\\sum P(A_k) = \\infty\\) implies the partial sums from any \\(N\\) onward diverge. \\(\\square\\)</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="borel-cantelli-sim"></div>

<div class="env-block example">
    <div class="env-title">Example 2.21 (Infinite Monkey Theorem)</div>
    <div class="env-body">
        <p>A monkey types uniformly at random on a 26-letter keyboard. Let \\(A_n\\) be the event that the monkey types "PROBABILITY" starting at position \\(n\\). Then \\(P(A_n) = 26^{-11}\\) and \\(\\sum P(A_n) = \\infty\\). The events \\(A_n\\) for positions \\(n\\) that are at least 11 apart are independent. A refined version of the second Borel-Cantelli lemma shows \\(P(A_n \\text{ i.o.}) = 1\\): the monkey will type "PROBABILITY" infinitely often, almost surely.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 2.22</div>
    <div class="env-body">
        <p>Let \\(A_n\\) be independent events with \\(P(A_n) = 1/n\\). Since \\(\\sum 1/n = \\infty\\), the second Borel-Cantelli lemma gives \\(P(A_n \\text{ i.o.}) = 1\\). However, if \\(P(A_n) = 1/n^2\\), then \\(\\sum 1/n^2 < \\infty\\) and the first Borel-Cantelli lemma gives \\(P(A_n \\text{ i.o.}) = 0\\), regardless of any dependence structure.</p>
    </div>
</div>
`,
            visualizations: [
                {
                    id: 'borel-cantelli-sim',
                    title: 'Borel-Cantelli Simulation: Events Occurring Infinitely Often',
                    description: 'Simulate a sequence of independent events with P(A_n) = 1/n^alpha. When alpha <= 1, the sum diverges and events occur infinitely often. When alpha > 1, the sum converges and only finitely many events occur.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, scale: 40, originX: 50, originY: 380});
                        var alpha = 1.0;
                        var nTerms = 200;
                        var occurrences = [];

                        VizEngine.createSlider(controls, 'alpha', 0.3, 2.5, alpha, 0.1, function(v) { alpha = v; simulate(); });
                        VizEngine.createButton(controls, 'Re-simulate', function() { simulate(); });

                        function simulate() {
                            occurrences = [];
                            for (var n = 1; n <= nTerms; n++) {
                                var p = 1.0 / Math.pow(n, alpha);
                                occurrences.push(Math.random() < p ? 1 : 0);
                            }
                            draw();
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var W = viz.width, H = viz.height;
                            var margin = 50;
                            var plotW = W - 2 * margin;
                            var plotH = H - 2 * margin;
                            var dx = plotW / nTerms;

                            // Title
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            var converges = alpha > 1;
                            ctx.fillText('P(A_n) = 1/n^' + alpha.toFixed(1) + '   (sum ' + (converges ? 'CONVERGES' : 'DIVERGES') + ')', W / 2, 22);

                            // Draw occurrence marks
                            var count = 0;
                            for (var n = 0; n < nTerms; n++) {
                                var x = margin + n * dx;
                                if (occurrences[n]) {
                                    count++;
                                    ctx.fillStyle = viz.colors.green;
                                    ctx.fillRect(x, margin + 10, Math.max(dx - 1, 1), plotH / 2 - 20);
                                } else {
                                    ctx.fillStyle = '#1a1a40';
                                    ctx.fillRect(x, margin + 10, Math.max(dx - 1, 1), plotH / 2 - 20);
                                }
                            }

                            // Draw cumulative count
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            var cumCount = 0;
                            var maxCount = 0;
                            for (var n = 0; n < nTerms; n++) {
                                cumCount += occurrences[n];
                                if (cumCount > maxCount) maxCount = cumCount;
                            }
                            if (maxCount === 0) maxCount = 1;
                            cumCount = 0;
                            for (var n = 0; n < nTerms; n++) {
                                cumCount += occurrences[n];
                                var x = margin + n * dx;
                                var y = H - margin - (cumCount / maxCount) * (plotH / 2 - 20);
                                if (n === 0) ctx.moveTo(x, y);
                                else ctx.lineTo(x, y);
                            }
                            ctx.stroke();

                            // Draw expected cumulative sum line
                            ctx.strokeStyle = viz.colors.yellow;
                            ctx.lineWidth = 1;
                            ctx.setLineDash([4, 3]);
                            ctx.beginPath();
                            var cumExpected = 0;
                            for (var n = 0; n < nTerms; n++) {
                                cumExpected += 1.0 / Math.pow(n + 1, alpha);
                                var x = margin + n * dx;
                                var y = H - margin - (cumExpected / Math.max(cumExpected, maxCount)) * (plotH / 2 - 20);
                                if (n === 0) ctx.moveTo(x, y);
                                else ctx.lineTo(x, y);
                            }
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Labels
                            ctx.fillStyle = viz.colors.green;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('Green bars = event occurred', margin, margin + plotH / 2 + 10);
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText('Orange curve = cumulative count: ' + count, margin, margin + plotH / 2 + 28);
                            ctx.fillStyle = viz.colors.yellow;
                            ctx.fillText('Yellow dashed = expected cumulative sum', margin, margin + plotH / 2 + 46);

                            // Axis labels
                            ctx.fillStyle = viz.colors.text;
                            ctx.textAlign = 'center';
                            ctx.fillText('n = 1 to ' + nTerms, W / 2, H - 10);
                        }
                        simulate();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch02-ex11',
                    type: 'proof',
                    difficulty: 2,
                    title: 'Exercise 2.11',
                    question: 'Let {A_n} be events with P(A_n) = 1/(n log n) for n >= 2. Does A_n occur infinitely often with probability 0 or positive probability? Justify using the Borel-Cantelli lemma(s).',
                    hint: 'Recall that sum 1/(n log n) for n >= 2 diverges (integral test). But check whether independence is given.',
                    solution: 'The series sum_{n>=2} 1/(n log n) diverges (by the integral test: integral of 1/(x ln x) dx = ln(ln x) -> infinity). However, the first Borel-Cantelli lemma only gives P(A_n i.o.) = 0 when the sum converges, which is not the case here. Without independence, we cannot apply the second Borel-Cantelli lemma. With no further assumptions, we can only say P(A_n i.o.) could be anything in [0,1]. If the events are independent, then P(A_n i.o.) = 1 by the second Borel-Cantelli lemma.'
                },
                {
                    id: 'ch02-ex12',
                    type: 'proof',
                    difficulty: 3,
                    title: 'Exercise 2.12',
                    question: 'Let X_1, X_2, ... be independent Uniform[0,1] random variables. Show that P(X_n < 1/n i.o.) = 1 but P(X_n < 1/n^2 i.o.) = 0.',
                    hint: 'Set A_n = {X_n < 1/n} and B_n = {X_n < 1/n^2}. Compute the probabilities and apply the Borel-Cantelli lemmas.',
                    solution: 'Let A_n = {X_n < 1/n}. Then P(A_n) = 1/n and the A_n are independent since the X_n are. Since sum 1/n = infinity, the second Borel-Cantelli gives P(A_n i.o.) = 1. Let B_n = {X_n < 1/n^2}. Then P(B_n) = 1/n^2 and sum 1/n^2 = pi^2/6 < infinity. By the first Borel-Cantelli lemma, P(B_n i.o.) = 0.'
                },
                {
                    id: 'ch02-ex13',
                    type: 'proof',
                    difficulty: 3,
                    title: 'Exercise 2.13',
                    question: 'Show that the independence assumption in the second Borel-Cantelli lemma cannot be dropped: construct dependent events A_n with sum P(A_n) = infinity but P(A_n i.o.) = 0.',
                    hint: 'Take all the events to be the same event with probability strictly between 0 and 1. Then A_n i.o. = A_1, but think more carefully. Instead, let A_n = A for all n with 0 < P(A) < 1.',
                    solution: 'This hint leads to P(A_n i.o.) = P(A) > 0, which does not give 0. Instead, consider: let X ~ Uniform[0,1] and A_n = {X < 1/n} for all n. Then P(A_n) = 1/n and sum P(A_n) = infinity. But A_n i.o. = intersection_N union_{k>=N} A_k = intersection_N A_N = intersection_N {X < 1/N} = {X <= 0}, which has P = 0 since X is continuous. The events are dependent (they are all determined by the same X).'
                },
                {
                    id: 'ch02-ex14',
                    type: 'computation',
                    difficulty: 2,
                    title: 'Exercise 2.14',
                    question: 'Fair coins are tossed independently. Let A_n be the event that tosses n and n+1 are both heads. Does A_n i.o. with probability 1? Compute P(A_n) and determine whether the sum converges or diverges.',
                    hint: 'P(A_n) = 1/4 for each n. The A_n are not independent (A_n and A_{n+1} share toss n+1). Use a different argument or a generalized Borel-Cantelli.',
                    solution: 'P(A_n) = P(H_n cap H_{n+1}) = 1/4 for each n, so sum P(A_n) = infinity. Although the A_n are not independent (consecutive events overlap), we can extract an independent subsequence: A_1, A_3, A_5, ... are independent since they depend on disjoint sets of coin tosses. Since sum P(A_{2k-1}) = sum 1/4 = infinity and these are independent, the second Borel-Cantelli gives P(A_{2k-1} i.o.) = 1, which implies P(A_n i.o.) = 1.'
                }
            ]
        },
        // ============================================================
        // Section 5: Applications and the 0-1 Laws
        // ============================================================
        {
            id: 'ch02-sec05',
            title: 'Applications and the 0-1 Laws',
            content: `
<h2>Applications and the 0-1 Laws</h2>

<p>The Borel-Cantelli lemmas showed that certain events have probability 0 or 1. The Kolmogorov zero-one law vastly generalizes this phenomenon: events that depend on the "tail behavior" of an independent sequence can only have probability 0 or 1.</p>

<h3>Tail Sigma-Algebra</h3>

<div class="env-block definition">
    <div class="env-title">Definition 2.23 (Tail Sigma-Algebra)</div>
    <div class="env-body">
        <p>Let \\(X_1, X_2, \\ldots\\) be random variables on \\((\\Omega, \\mathcal{F}, P)\\). The <strong>tail sigma-algebra</strong> is</p>
        \\[\\mathcal{T} = \\bigcap_{n=1}^{\\infty} \\sigma(X_n, X_{n+1}, \\ldots).\\]
        <p>An event \\(A \\in \\mathcal{T}\\) is called a <strong>tail event</strong>. It is measurable with respect to \\(\\sigma(X_n, X_{n+1}, \\ldots)\\) for every \\(n\\); equivalently, its occurrence is unaffected by changing finitely many of the \\(X_i\\).</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 2.24 (Tail Events)</div>
    <div class="env-body">
        <p>The following are tail events for a sequence \\(X_1, X_2, \\ldots\\):</p>
        <ul>
            <li>\\(\\{\\sum_{n=1}^{\\infty} X_n \\text{ converges}\\}\\): convergence of the series depends only on the tail.</li>
            <li>\\(\\{\\limsup_{n \\to \\infty} X_n \\leq c\\}\\) for any constant \\(c\\).</li>
            <li>\\(\\{\\lim_{n \\to \\infty} \\frac{1}{n} \\sum_{k=1}^n X_k \\text{ exists}\\}\\): the existence of a limit of the running averages.</li>
            <li>\\(\\{A_n \\text{ i.o.}\\}\\) when \\(A_n \\in \\sigma(X_n)\\).</li>
        </ul>
        <p>The following is <strong>not</strong> a tail event: \\(\\{X_1 > 0\\}\\), because it depends on the first random variable.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="tail-event-viz"></div>

<div class="env-block theorem">
    <div class="env-title">Theorem 2.25 (Kolmogorov Zero-One Law)</div>
    <div class="env-body">
        <p>If \\(X_1, X_2, \\ldots\\) are <strong>independent</strong> random variables, then every tail event \\(A \\in \\mathcal{T}\\) satisfies</p>
        \\[P(A) = 0 \\quad \\text{or} \\quad P(A) = 1.\\]
        <p>More generally, every \\(\\mathcal{T}\\)-measurable random variable is almost surely constant.</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>Let \\(A \\in \\mathcal{T}\\). For each \\(n\\), \\(A \\in \\sigma(X_n, X_{n+1}, \\ldots)\\), which is independent of \\(\\sigma(X_1, \\ldots, X_{n-1})\\) by the independence of the \\(X_i\\). Let \\(\\mathcal{F}_n = \\sigma(X_1, \\ldots, X_n)\\). Since \\(A\\) is independent of \\(\\mathcal{F}_n\\) for every \\(n\\), it is independent of \\(\\bigcup_n \\mathcal{F}_n\\). Since this union is a pi-system generating \\(\\sigma(X_1, X_2, \\ldots)\\), the pi-system criterion gives that \\(A\\) is independent of \\(\\sigma(X_1, X_2, \\ldots) \\supseteq \\mathcal{T} \\ni A\\). Hence \\(A\\) is independent of itself:</p>
        \\[P(A) = P(A \\cap A) = P(A) \\cdot P(A) = P(A)^2.\\]
        <p>The only solutions to \\(p = p^2\\) in \\([0,1]\\) are \\(p = 0\\) and \\(p = 1\\). \\(\\square\\)</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="zero-one-demo"></div>

<div class="env-block corollary">
    <div class="env-title">Corollary 2.26</div>
    <div class="env-body">
        <p>If \\(X_1, X_2, \\ldots\\) are independent, the series \\(\\sum X_n\\) either converges almost surely or diverges almost surely. Likewise, \\(\\limsup X_n / n\\) is almost surely equal to a constant (possibly \\(\\pm\\infty\\)).</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 2.27 (Application to Convergence of Random Series)</div>
    <div class="env-body">
        <p>Let \\(X_1, X_2, \\ldots\\) be i.i.d. random variables with \\(P(X_n = 1) = P(X_n = -1) = 1/2\\). Consider the random series \\(\\sum_{n=1}^{\\infty} X_n / 2^n\\). Since \\(\\sum E[X_n^2]/4^n = \\sum 1/4^n < \\infty\\), this series converges almost surely (by the Kolmogorov three-series theorem, or more directly, by the monotone convergence of \\(\\sum |X_n/2^n|\\)). The zero-one law confirms: the event "the series converges" has probability exactly 0 or 1, and in this case it is 1.</p>
    </div>
</div>

<h3>Hewitt-Savage Zero-One Law</h3>

<div class="env-block definition">
    <div class="env-title">Definition 2.28 (Exchangeable / Symmetric Events)</div>
    <div class="env-body">
        <p>An event \\(A \\in \\sigma(X_1, X_2, \\ldots)\\) is <strong>symmetric</strong> (or <strong>exchangeable</strong>) if it is invariant under every finite permutation of the \\(X_i\\). That is, for every permutation \\(\\pi\\) that moves only finitely many indices, \\(A\\) occurs for \\((X_1, X_2, \\ldots)\\) if and only if it occurs for \\((X_{\\pi(1)}, X_{\\pi(2)}, \\ldots)\\).</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 2.29 (Hewitt-Savage Zero-One Law)</div>
    <div class="env-body">
        <p>If \\(X_1, X_2, \\ldots\\) are i.i.d. (independent and identically distributed), then every symmetric event has probability 0 or 1.</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Remark</div>
    <div class="env-body">
        <p>The Hewitt-Savage law applies to events that the Kolmogorov law does not cover. For example, \\(\\{\\sum_{n=1}^\\infty X_n > 0\\}\\) is symmetric (invariant under finite permutations) but <em>not</em> a tail event (it depends on all the \\(X_n\\), including the first). When the \\(X_n\\) are i.i.d., the Hewitt-Savage law gives this event probability 0 or 1.</p>
    </div>
</div>
`,
            visualizations: [
                {
                    id: 'tail-event-viz',
                    title: 'Tail Events: Insensitive to Finite Modifications',
                    description: 'Toggle the first few values of a sequence and observe that tail events (convergence of partial sums, limsup behavior) remain unchanged.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, scale: 40, originX: 50, originY: 350});
                        var N = 60;
                        var vals = [];
                        var toggleCount = 5;

                        function generateSequence() {
                            vals = [];
                            for (var n = 0; n < N; n++) {
                                vals.push(Math.random() < 0.5 ? 1 : -1);
                            }
                        }

                        VizEngine.createButton(controls, 'New Sequence', function() { generateSequence(); draw(); });
                        VizEngine.createButton(controls, 'Flip First 5 Terms', function() {
                            for (var i = 0; i < Math.min(toggleCount, N); i++) {
                                vals[i] = -vals[i];
                            }
                            draw();
                        });
                        VizEngine.createSlider(controls, 'Terms to flip', 1, 15, 5, 1, function(v) { toggleCount = Math.round(v); });

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var W = viz.width, H = viz.height;
                            var margin = 50;
                            var plotW = W - 2 * margin;
                            var plotH = H - 2 * margin;
                            var dx = plotW / N;

                            // Title
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Partial Sums S_n = X_1 + ... + X_n', W / 2, 22);

                            // Compute partial sums
                            var sums = [0];
                            for (var n = 0; n < N; n++) {
                                sums.push(sums[n] + vals[n]);
                            }
                            var maxS = 1, minS = -1;
                            for (var i = 0; i <= N; i++) {
                                if (sums[i] > maxS) maxS = sums[i];
                                if (sums[i] < minS) minS = sums[i];
                            }
                            var range = maxS - minS || 1;

                            // Draw axis
                            var zeroY = margin + (maxS / range) * plotH;
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(margin, zeroY);
                            ctx.lineTo(W - margin, zeroY);
                            ctx.stroke();

                            // Draw partial sum path
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var n = 0; n <= N; n++) {
                                var x = margin + n * dx;
                                var y = margin + ((maxS - sums[n]) / range) * plotH;
                                if (n === 0) ctx.moveTo(x, y);
                                else ctx.lineTo(x, y);
                            }
                            ctx.stroke();

                            // Highlight first toggleCount terms
                            for (var n = 0; n < Math.min(toggleCount, N); n++) {
                                var x = margin + n * dx;
                                ctx.fillStyle = viz.colors.orange + '44';
                                ctx.fillRect(x, margin, dx, plotH);
                            }

                            // Info about tail behavior
                            var tailSum = 0;
                            for (var n = Math.min(toggleCount, N); n < N; n++) {
                                tailSum += vals[n];
                            }
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('Tail sum (from term ' + (toggleCount + 1) + '): ' + tailSum, margin, H - 12);
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText('Orange region = first ' + toggleCount + ' terms (modifiable, does not affect tail)', margin, H - 28);
                        }

                        generateSequence();
                        draw();
                        return viz;
                    }
                },
                {
                    id: 'zero-one-demo',
                    title: 'Kolmogorov 0-1 Law Demonstration',
                    description: 'Run many independent trials of a tail event (does sum X_n converge?) to see that the empirical frequency approaches exactly 0 or 1, never an intermediate value.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, scale: 40, originX: 50, originY: 350});
                        var nTrials = 100;
                        var seqLen = 500;
                        var param = 1.5;
                        var results = [];

                        VizEngine.createSlider(controls, 'Exponent p', 0.5, 3.0, param, 0.1, function(v) { param = v; });
                        VizEngine.createButton(controls, 'Run Simulation', function() { simulate(); });

                        function simulate() {
                            results = [];
                            for (var trial = 0; trial < nTrials; trial++) {
                                var partialSum = 0;
                                var converged = true;
                                for (var n = 1; n <= seqLen; n++) {
                                    var x = (Math.random() < 0.5 ? 1 : -1) / Math.pow(n, param);
                                    partialSum += x;
                                }
                                // Check if tail is settling (rough heuristic)
                                var tailVar = 0;
                                var tailMean = 0;
                                var tailN = 50;
                                var tailSums = [];
                                var s = 0;
                                for (var n = 1; n <= seqLen; n++) {
                                    var x = (Math.random() < 0.5 ? 1 : -1) / Math.pow(n, param);
                                    s += x;
                                    if (n > seqLen - tailN) tailSums.push(s);
                                }
                                for (var i = 0; i < tailSums.length; i++) tailMean += tailSums[i];
                                tailMean /= tailSums.length;
                                for (var i = 0; i < tailSums.length; i++) tailVar += (tailSums[i] - tailMean) * (tailSums[i] - tailMean);
                                tailVar /= tailSums.length;
                                results.push(tailVar < 0.1 ? 1 : 0);
                            }
                            draw();
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var W = viz.width, H = viz.height;
                            var margin = 50;

                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Does sum X_n/n^p converge? (X_n = +/-1 i.i.d.)', W / 2, 22);

                            if (results.length === 0) {
                                ctx.fillStyle = viz.colors.text;
                                ctx.font = '16px -apple-system,sans-serif';
                                ctx.fillText('Click "Run Simulation" to start', W / 2, H / 2);
                                return;
                            }

                            // Draw cumulative frequency
                            var cumConv = 0;
                            var plotW = W - 2 * margin;
                            var plotH = H - 2 * margin - 30;
                            var dx = plotW / nTrials;

                            // Axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(margin, margin + 10);
                            ctx.lineTo(margin, H - margin);
                            ctx.lineTo(W - margin, H - margin);
                            ctx.stroke();

                            // Draw frequency path
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var i = 0; i < results.length; i++) {
                                cumConv += results[i];
                                var freq = cumConv / (i + 1);
                                var x = margin + (i + 1) * dx;
                                var y = H - margin - freq * plotH;
                                if (i === 0) ctx.moveTo(x, y);
                                else ctx.lineTo(x, y);
                            }
                            ctx.stroke();

                            // Reference lines at 0 and 1
                            ctx.strokeStyle = viz.colors.green;
                            ctx.setLineDash([4, 4]);
                            ctx.beginPath();
                            ctx.moveTo(margin, H - margin - plotH);
                            ctx.lineTo(W - margin, H - margin - plotH);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(margin, H - margin);
                            ctx.lineTo(W - margin, H - margin);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Labels
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'right';
                            ctx.fillText('1.0', margin - 5, margin + 14);
                            ctx.fillText('0.0', margin - 5, H - margin + 4);
                            ctx.textAlign = 'center';
                            ctx.fillText('Trial number', W / 2, H - 12);

                            var finalFreq = cumConv / results.length;
                            ctx.fillStyle = viz.colors.yellow;
                            ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('Convergence frequency: ' + finalFreq.toFixed(2), margin + 10, margin + 34);
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.fillText('p > 0.5: converges a.s. (freq -> 1)', margin + 10, margin + 54);
                            ctx.fillText('0-1 law: frequency must approach 0 or 1', margin + 10, margin + 72);
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch02-ex15',
                    type: 'proof',
                    difficulty: 2,
                    title: 'Exercise 2.15',
                    question: 'Show that {limsup_{n->inf} X_n > c} is a tail event for any constant c, where X_1, X_2, ... is a sequence of random variables.',
                    hint: 'Express limsup using inf and sup over tails: limsup X_n = inf_N sup_{n >= N} X_n.',
                    solution: 'limsup_{n->inf} X_n = inf_{N>=1} sup_{n>=N} X_n. For any fixed m, sup_{n>=N} X_n depends only on X_N, X_{N+1}, ... So for N >= m, sup_{n>=N} X_n is sigma(X_m, X_{m+1}, ...)-measurable. Hence inf_{N>=1} sup_{n>=N} X_n = inf_{N>=m} sup_{n>=N} X_n (since taking inf over more terms can only decrease, but the inf over N>=m equals the inf over N>=1 as the sup_{n>=N} is non-increasing in N). Therefore limsup X_n is sigma(X_m, X_{m+1}, ...)-measurable for every m, so {limsup X_n > c} is in the tail sigma-algebra.'
                },
                {
                    id: 'ch02-ex16',
                    type: 'proof',
                    difficulty: 3,
                    title: 'Exercise 2.16',
                    question: 'Let X_1, X_2, ... be i.i.d. with P(X_1 = 1) = P(X_1 = -1) = 1/2. Let S_n = X_1 + ... + X_n. Using the Kolmogorov zero-one law, show that P(S_n >= 0 for all sufficiently large n) is 0 or 1. Can you determine which?',
                    hint: 'The event {S_n >= 0 for all n >= N for some N} is a tail event. Then think about what the law of the iterated logarithm says about the fluctuations of S_n.',
                    solution: 'The event A = {there exists N such that S_n >= 0 for all n >= N} = union_N intersection_{n>=N} {S_n >= 0}. We claim A is a tail event: changing finitely many X_i only shifts S_n by a bounded amount for large n, but the event concerns behavior as n -> infinity. By the Kolmogorov 0-1 law, P(A) in {0,1}. By the law of the iterated logarithm, limsup S_n/sqrt(2n log log n) = 1 a.s. and liminf S_n/sqrt(2n log log n) = -1 a.s. Thus S_n changes sign infinitely often, so A does not occur. Hence P(A) = 0.'
                },
                {
                    id: 'ch02-ex17',
                    type: 'proof',
                    difficulty: 4,
                    title: 'Exercise 2.17',
                    question: 'Prove that the event {S_n/n converges to a finite limit} is a tail event for the sequence X_1, X_2, ..., where S_n = sum_{k=1}^n X_k. Conclude from the zero-one law that if the X_i are independent, this event has probability 0 or 1.',
                    hint: 'Write S_n/n = (1/n)(X_1 + ... + X_m) + (1/n)(X_{m+1} + ... + X_n). As n -> infinity, the first term vanishes for any fixed m.',
                    solution: 'Fix any m. For n > m, S_n/n = (X_1+...+X_m)/n + (X_{m+1}+...+X_n)/n. The first term goes to 0 as n -> infinity, so lim S_n/n exists and is finite if and only if lim (X_{m+1}+...+X_n)/n exists and is finite. The latter event depends only on X_{m+1}, X_{m+2}, ..., so it lies in sigma(X_{m+1}, X_{m+2}, ...). Since this holds for every m, the event {S_n/n converges} lies in the intersection over all m of sigma(X_m, X_{m+1},...) = T. By the Kolmogorov zero-one law (assuming independence), P({S_n/n converges}) is 0 or 1.'
                }
            ]
        }
    ]
});
