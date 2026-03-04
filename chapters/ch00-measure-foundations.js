window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch00',
    number: 0,
    title: 'Measure-Theoretic Foundations',
    subtitle: 'Sigma-algebras, measures, and Lebesgue integration review',
    sections: [
        // ===== Section 1: Sets and Set Operations =====
        {
            id: 'ch00-sec01',
            title: 'Sets and Set Operations',
            content: `
<h2>Sets and Set Operations</h2>

<div class="env-block motivation">
    <div class="env-title">Chapter Overview</div>
    <div class="env-body">
        <p>Probability theory, at its core, is a branch of measure theory. Before we can rigorously define what it means for an event to have a certain probability, we need a precise language for describing collections of outcomes. This chapter builds the measure-theoretic foundations that underpin all of modern probability: starting from basic set operations, ascending through sigma-algebras and measures, and culminating in the Lebesgue integral, which is the engine behind expectation.</p>
    </div>
</div>

<div class="env-block intuition">
    <div class="env-title">Intuition</div>
    <div class="env-body">
        <p>In probability, an "event" is simply a set of outcomes. Saying "the die shows an even number" is the same as specifying the set \\(\\{2, 4, 6\\}\\). Understanding how sets combine, intersect, and relate to each other is therefore the first step toward a rigorous theory of probability. The algebraic rules governing sets (De Morgan's laws, distributivity) will reappear later as fundamental identities for events.</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition 0.1 (Set Operations)</div>
    <div class="env-body">
        <p>Let \\(\\Omega\\) be a universal set and let \\(A, B \\subseteq \\Omega\\). We define:</p>
        <ul>
            <li><strong>Union</strong>: \\(A \\cup B = \\{\\omega \\in \\Omega : \\omega \\in A \\text{ or } \\omega \\in B\\}\\)</li>
            <li><strong>Intersection</strong>: \\(A \\cap B = \\{\\omega \\in \\Omega : \\omega \\in A \\text{ and } \\omega \\in B\\}\\)</li>
            <li><strong>Complement</strong>: \\(A^c = \\{\\omega \\in \\Omega : \\omega \\notin A\\}\\)</li>
            <li><strong>Set difference</strong>: \\(A \\setminus B = A \\cap B^c = \\{\\omega \\in \\Omega : \\omega \\in A \\text{ and } \\omega \\notin B\\}\\)</li>
            <li><strong>Symmetric difference</strong>: \\(A \\triangle B = (A \\setminus B) \\cup (B \\setminus A)\\)</li>
        </ul>
        <p>Two sets are <strong>disjoint</strong> if \\(A \\cap B = \\emptyset\\).</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 0.2 (De Morgan's Laws)</div>
    <div class="env-body">
        <p>For any collection of sets \\(\\{A_i\\}_{i \\in I}\\) in a universal set \\(\\Omega\\):</p>
        \\[\\left(\\bigcup_{i \\in I} A_i\\right)^c = \\bigcap_{i \\in I} A_i^c, \\qquad \\left(\\bigcap_{i \\in I} A_i\\right)^c = \\bigcup_{i \\in I} A_i^c.\\]
        <p>In words: the complement of a union is the intersection of the complements, and vice versa.</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>We prove the first identity. Let \\(\\omega \\in \\left(\\bigcup_{i \\in I} A_i\\right)^c\\). Then \\(\\omega \\notin \\bigcup_{i \\in I} A_i\\), which means \\(\\omega \\notin A_i\\) for every \\(i \\in I\\). Hence \\(\\omega \\in A_i^c\\) for all \\(i \\in I\\), so \\(\\omega \\in \\bigcap_{i \\in I} A_i^c\\). The reverse inclusion follows by reversing each step. The second identity follows by applying the first to \\(\\{A_i^c\\}\\) and taking complements.</p>
        <div class="qed">&#8718;</div>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Proposition 0.3 (Distributive Laws)</div>
    <div class="env-body">
        <p>For sets \\(A, B, C \\subseteq \\Omega\\):</p>
        \\[A \\cap (B \\cup C) = (A \\cap B) \\cup (A \\cap C), \\qquad A \\cup (B \\cap C) = (A \\cup B) \\cap (A \\cup C).\\]
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Remark</div>
    <div class="env-body">
        <p>A useful technique in measure theory is to decompose a union into a disjoint union. Given sets \\(A_1, A_2, \\ldots\\), define \\(B_1 = A_1\\) and \\(B_n = A_n \\setminus \\bigcup_{k=1}^{n-1} A_k\\) for \\(n \\ge 2\\). Then the \\(B_n\\) are pairwise disjoint and \\(\\bigcup_{n=1}^{\\infty} B_n = \\bigcup_{n=1}^{\\infty} A_n\\). This "disjointification" trick appears repeatedly when working with measures.</p>
    </div>
</div>

<p>The visualization below lets you explore set operations interactively. Use the controls to select different operations and see how they affect the Venn diagram regions.</p>

<div class="viz-placeholder" data-viz="viz-set-operations"></div>

<div class="env-block definition">
    <div class="env-title">Definition 0.4 (Limit Superior and Limit Inferior of Sets)</div>
    <div class="env-body">
        <p>Given a sequence of sets \\(\\{A_n\\}_{n=1}^{\\infty}\\), define:</p>
        \\[\\limsup_{n \\to \\infty} A_n = \\bigcap_{n=1}^{\\infty} \\bigcup_{k=n}^{\\infty} A_k, \\qquad \\liminf_{n \\to \\infty} A_n = \\bigcup_{n=1}^{\\infty} \\bigcap_{k=n}^{\\infty} A_k.\\]
        <p>The \\(\\limsup\\) consists of elements belonging to <em>infinitely many</em> of the \\(A_n\\), while \\(\\liminf\\) consists of elements belonging to <em>all but finitely many</em> of the \\(A_n\\). If \\(\\limsup A_n = \\liminf A_n\\), we write \\(\\lim A_n\\) for the common value.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 0.5</div>
    <div class="env-body">
        <p>Let \\(A_n = [0, 1 + (-1)^n/n]\\) for \\(n \\ge 1\\). When \\(n\\) is even, \\(A_n = [0, 1+1/n]\\); when \\(n\\) is odd, \\(A_n = [0, 1-1/n]\\). Then:</p>
        \\[\\liminf_{n \\to \\infty} A_n = [0,1), \\qquad \\limsup_{n \\to \\infty} A_n = [0,1].\\]
        <p>The point \\(1\\) is in infinitely many \\(A_n\\) (the even-indexed ones) but not in all but finitely many.</p>
    </div>
</div>
            `,
            visualizations: [
                {
                    id: 'viz-set-operations',
                    title: 'Interactive Venn Diagram: Set Operations',
                    description: 'Select a set operation to highlight the corresponding region in the Venn diagram.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, scale: 40, originX: 350, originY: 200});
                        var operation = 'union';

                        var ops = ['union', 'intersection', 'difference', 'symmetric_diff', 'complement_A'];
                        var opLabels = ['A union B', 'A intersect B', 'A \\ B', 'A triangle B', 'A complement'];
                        var btnGroup = document.createElement('div');
                        btnGroup.style.cssText = 'display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;';
                        ops.forEach(function(op, idx) {
                            var b = document.createElement('button');
                            b.textContent = opLabels[idx];
                            b.style.cssText = 'padding:4px 10px;border:1px solid #30363d;border-radius:4px;background:#1a1a40;color:#c9d1d9;font-size:0.75rem;cursor:pointer;';
                            b.addEventListener('click', function() { operation = op; draw(); });
                            btnGroup.appendChild(b);
                        });
                        controls.appendChild(btnGroup);

                        function draw() {
                            var ctx = viz.ctx;
                            viz.clear();

                            var cxA = 250, cyA = 200, cxB = 420, cyB = 200, radius = 120;

                            // Draw highlighted region using clipping
                            ctx.save();
                            if (operation === 'union') {
                                ctx.beginPath();
                                ctx.arc(cxA, cyA, radius, 0, Math.PI * 2);
                                ctx.arc(cxB, cyB, radius, 0, Math.PI * 2);
                                ctx.fillStyle = 'rgba(88,166,255,0.3)';
                                ctx.fill();
                            } else if (operation === 'intersection') {
                                ctx.beginPath();
                                ctx.arc(cxA, cyA, radius, 0, Math.PI * 2);
                                ctx.clip();
                                ctx.beginPath();
                                ctx.arc(cxB, cyB, radius, 0, Math.PI * 2);
                                ctx.fillStyle = 'rgba(63,185,160,0.4)';
                                ctx.fill();
                            } else if (operation === 'difference') {
                                ctx.beginPath();
                                ctx.arc(cxA, cyA, radius, 0, Math.PI * 2);
                                ctx.fillStyle = 'rgba(240,136,62,0.35)';
                                ctx.fill();
                                // Remove B part
                                ctx.globalCompositeOperation = 'destination-out';
                                ctx.beginPath();
                                ctx.arc(cxB, cyB, radius, 0, Math.PI * 2);
                                ctx.fillStyle = 'rgba(0,0,0,1)';
                                ctx.fill();
                                ctx.globalCompositeOperation = 'source-over';
                            } else if (operation === 'symmetric_diff') {
                                // A \ B
                                ctx.save();
                                ctx.beginPath();
                                ctx.arc(cxA, cyA, radius, 0, Math.PI * 2);
                                ctx.fillStyle = 'rgba(188,140,255,0.35)';
                                ctx.fill();
                                ctx.globalCompositeOperation = 'destination-out';
                                ctx.beginPath();
                                ctx.arc(cxB, cyB, radius, 0, Math.PI * 2);
                                ctx.fill();
                                ctx.globalCompositeOperation = 'source-over';
                                ctx.restore();
                                // B \ A
                                ctx.save();
                                ctx.beginPath();
                                ctx.arc(cxB, cyB, radius, 0, Math.PI * 2);
                                ctx.fillStyle = 'rgba(188,140,255,0.35)';
                                ctx.fill();
                                ctx.globalCompositeOperation = 'destination-out';
                                ctx.beginPath();
                                ctx.arc(cxA, cyA, radius, 0, Math.PI * 2);
                                ctx.fill();
                                ctx.globalCompositeOperation = 'source-over';
                                ctx.restore();
                            } else if (operation === 'complement_A') {
                                ctx.fillStyle = 'rgba(248,81,73,0.2)';
                                ctx.fillRect(0, 0, 700, 400);
                                ctx.globalCompositeOperation = 'destination-out';
                                ctx.beginPath();
                                ctx.arc(cxA, cyA, radius, 0, Math.PI * 2);
                                ctx.fillStyle = 'rgba(0,0,0,1)';
                                ctx.fill();
                                ctx.globalCompositeOperation = 'source-over';
                            }
                            ctx.restore();

                            // Draw circle outlines
                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2;
                            ctx.beginPath(); ctx.arc(cxA, cyA, radius, 0, Math.PI * 2); ctx.stroke();
                            ctx.strokeStyle = viz.colors.teal; ctx.lineWidth = 2;
                            ctx.beginPath(); ctx.arc(cxB, cyB, radius, 0, Math.PI * 2); ctx.stroke();

                            // Labels
                            ctx.fillStyle = viz.colors.blue; ctx.font = 'bold 18px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.fillText('A', cxA - 60, cyA - 80);
                            ctx.fillStyle = viz.colors.teal; ctx.fillText('B', cxB + 60, cyB - 80);

                            // Omega label
                            ctx.fillStyle = viz.colors.text; ctx.font = '14px -apple-system,sans-serif';
                            ctx.textAlign = 'left'; ctx.fillText('\u03A9', 15, 25);

                            // Rectangle for Omega
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.strokeRect(5, 5, 690, 390);

                            // Operation name
                            var opName = {union: 'A \u222A B', intersection: 'A \u2229 B', difference: 'A \u2216 B', symmetric_diff: 'A \u25B3 B', complement_A: 'A\u1D9C'};
                            ctx.fillStyle = viz.colors.white; ctx.font = 'bold 16px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.fillText('Highlighted: ' + opName[operation], 350, 380);
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Prove from the definitions that \\(A \\setminus B = A \\cap B^c\\). That is, show that \\(\\omega \\in A \\setminus B\\) if and only if \\(\\omega \\in A \\cap B^c\\).',
                    hint: 'Expand both sides using the definitions of set difference, intersection, and complement.',
                    solution: '<p>By definition, \\(\\omega \\in A \\setminus B\\) iff \\(\\omega \\in A\\) and \\(\\omega \\notin B\\). Also, \\(\\omega \\in A \\cap B^c\\) iff \\(\\omega \\in A\\) and \\(\\omega \\in B^c\\), which means \\(\\omega \\in A\\) and \\(\\omega \\notin B\\). The two conditions are identical.</p>'
                },
                {
                    question: 'Let \\(A_n = (0, 1/n)\\) for \\(n \\ge 1\\). Find \\(\\bigcap_{n=1}^{\\infty} A_n\\) and \\(\\bigcup_{n=1}^{\\infty} A_n\\).',
                    hint: 'For the intersection, ask: is there any point that belongs to every \\((0, 1/n)\\)?',
                    solution: '<p>\\(\\bigcup_{n=1}^{\\infty} A_n = (0, 1)\\) since \\(A_1 = (0,1)\\) contains all other \\(A_n\\). For the intersection: if \\(x > 0\\), choose \\(n\\) with \\(1/n < x\\), then \\(x \\notin A_n\\). So \\(\\bigcap_{n=1}^{\\infty} A_n = \\emptyset\\).</p>'
                },
                {
                    question: 'Let \\(A_n = [0, 1]\\) for even \\(n\\) and \\(A_n = [0, 2]\\) for odd \\(n\\). Find \\(\\limsup A_n\\) and \\(\\liminf A_n\\).',
                    hint: 'Recall: \\(\\limsup A_n\\) consists of points in infinitely many \\(A_n\\), while \\(\\liminf A_n\\) consists of points in all but finitely many \\(A_n\\).',
                    solution: '<p>Every point in \\([0,2]\\) is in infinitely many \\(A_n\\) (all odd-indexed ones), so \\(\\limsup A_n = [0,2]\\). A point in \\((1,2]\\) fails to be in even-indexed \\(A_n = [0,1]\\), so it is not in all but finitely many. Thus \\(\\liminf A_n = [0,1]\\).</p>'
                }
            ]
        },

        // ===== Section 2: Sigma-Algebras =====
        {
            id: 'ch00-sec02',
            title: 'Sigma-Algebras',
            content: `
<h2>Sigma-Algebras</h2>

<div class="env-block intuition">
    <div class="env-title">Intuition</div>
    <div class="env-body">
        <p>Why can we not simply assign probabilities to <em>every</em> subset of a sample space? For finite or countable sample spaces, we can. But for uncountable spaces like \\(\\mathbb{R}\\), allowing every subset to be "measurable" leads to contradictions (the Vitali set, for instance, cannot be assigned a length consistent with translation invariance). A sigma-algebra tells us exactly which subsets we are allowed to measure. It is a carefully chosen family of sets that is rich enough for practical purposes yet avoids paradoxical constructions.</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition 0.6 (\\(\\sigma\\)-Algebra)</div>
    <div class="env-body">
        <p>Let \\(\\Omega\\) be a nonempty set. A collection \\(\\mathcal{F} \\subseteq 2^{\\Omega}\\) is a <strong>\\(\\sigma\\)-algebra</strong> (sigma-algebra) on \\(\\Omega\\) if:</p>
        <ol>
            <li>\\(\\Omega \\in \\mathcal{F}\\);</li>
            <li>If \\(A \\in \\mathcal{F}\\), then \\(A^c \\in \\mathcal{F}\\) (closed under complementation);</li>
            <li>If \\(A_1, A_2, \\ldots \\in \\mathcal{F}\\), then \\(\\bigcup_{n=1}^{\\infty} A_n \\in \\mathcal{F}\\) (closed under countable unions).</li>
        </ol>
        <p>The pair \\((\\Omega, \\mathcal{F})\\) is called a <strong>measurable space</strong>.</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Remark</div>
    <div class="env-body">
        <p>By combining axioms (2) and (3) with De Morgan's laws, every \\(\\sigma\\)-algebra is also closed under countable intersections. Also, axioms (1) and (2) together imply \\(\\emptyset \\in \\mathcal{F}\\).</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 0.7 (Important \\(\\sigma\\)-Algebras)</div>
    <div class="env-body">
        <ol>
            <li><strong>Trivial \\(\\sigma\\)-algebra</strong>: \\(\\{\\emptyset, \\Omega\\}\\). The smallest possible \\(\\sigma\\)-algebra.</li>
            <li><strong>Power set</strong>: \\(2^{\\Omega}\\), the collection of all subsets. The largest possible \\(\\sigma\\)-algebra.</li>
            <li><strong>Generated by a set</strong>: For \\(A \\subseteq \\Omega\\), \\(\\sigma(A) = \\{\\emptyset, A, A^c, \\Omega\\}\\).</li>
            <li><strong>Borel \\(\\sigma\\)-algebra</strong>: \\(\\mathcal{B}(\\mathbb{R})\\), generated by all open subsets of \\(\\mathbb{R}\\). Equivalently, generated by all open intervals, or all closed intervals, or all half-open intervals \\((-\\infty, a]\\).</li>
        </ol>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition 0.8 (Generated \\(\\sigma\\)-Algebra)</div>
    <div class="env-body">
        <p>Let \\(\\mathcal{C}\\) be any collection of subsets of \\(\\Omega\\). The <strong>\\(\\sigma\\)-algebra generated by \\(\\mathcal{C}\\)</strong>, denoted \\(\\sigma(\\mathcal{C})\\), is the smallest \\(\\sigma\\)-algebra containing \\(\\mathcal{C}\\):</p>
        \\[\\sigma(\\mathcal{C}) = \\bigcap \\{\\mathcal{F} : \\mathcal{F} \\text{ is a } \\sigma\\text{-algebra on } \\Omega \\text{ and } \\mathcal{C} \\subseteq \\mathcal{F}\\}.\\]
        <p>This intersection is well-defined since \\(2^{\\Omega}\\) is always a \\(\\sigma\\)-algebra containing \\(\\mathcal{C}\\), and the intersection of any family of \\(\\sigma\\)-algebras is again a \\(\\sigma\\)-algebra.</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 0.9 (Equivalent Generators of the Borel \\(\\sigma\\)-Algebra)</div>
    <div class="env-body">
        <p>The Borel \\(\\sigma\\)-algebra \\(\\mathcal{B}(\\mathbb{R})\\) is generated by any of the following collections:</p>
        <ol>
            <li>All open sets in \\(\\mathbb{R}\\)</li>
            <li>All open intervals \\((a, b)\\)</li>
            <li>All closed intervals \\([a, b]\\)</li>
            <li>All half-open intervals \\((-\\infty, a]\\) for \\(a \\in \\mathbb{R}\\)</li>
            <li>All open rays \\((a, \\infty)\\) for \\(a \\in \\mathbb{R}\\)</li>
        </ol>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof sketch</div>
    <div class="env-body">
        <p>It suffices to show each generating collection can produce the others. For instance, every open set in \\(\\mathbb{R}\\) is a countable union of open intervals (by the structure theorem for open sets in \\(\\mathbb{R}\\)), so open intervals generate the same \\(\\sigma\\)-algebra as all open sets. A closed interval is \\([a,b] = \\bigcap_{n=1}^{\\infty}(a - 1/n, b + 1/n)\\), and an open interval is \\((a,b) = \\bigcup_{n=1}^{\\infty}[a + 1/n, b - 1/n]\\), so open and closed intervals generate the same \\(\\sigma\\)-algebra. Finally, \\((-\\infty, a] = \\bigcap_{n=1}^{\\infty}(-\\infty, a + 1/n)\\) and \\((-\\infty, b) = \\bigcup_{n=1}^{\\infty}(-\\infty, b - 1/n]\\), linking half-open rays to open rays.</p>
        <div class="qed">&#8718;</div>
    </div>
</div>

<p>The visualization below shows Borel sets on the real line. You can toggle between different types of generating sets and see how they relate.</p>

<div class="viz-placeholder" data-viz="viz-borel-sets"></div>
            `,
            visualizations: [
                {
                    id: 'viz-borel-sets',
                    title: 'Borel Sets on the Real Line',
                    description: 'Visualize different generators of the Borel sigma-algebra on the real line.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 350, scale: 50, originX: 350, originY: 280});

                        var mode = 'open';
                        var a = -2, b = 2;

                        var sliderA = VizEngine.createSlider(controls, 'a', -5, 4, a, 0.1, function(v) { a = v; draw(); });
                        var sliderB = VizEngine.createSlider(controls, 'b', -4, 5, b, 0.1, function(v) { b = v; draw(); });

                        var btnGroup = document.createElement('div');
                        btnGroup.style.cssText = 'display:flex;gap:6px;flex-wrap:wrap;margin-bottom:6px;';
                        var modes = ['open', 'closed', 'half_open', 'open_ray'];
                        var modeLabels = ['Open (a,b)', 'Closed [a,b]', 'Half-open (-inf,a]', 'Open ray (a,inf)'];
                        modes.forEach(function(m, idx) {
                            var btn = document.createElement('button');
                            btn.textContent = modeLabels[idx];
                            btn.style.cssText = 'padding:3px 8px;border:1px solid #30363d;border-radius:4px;background:#1a1a40;color:#c9d1d9;font-size:0.72rem;cursor:pointer;';
                            btn.addEventListener('click', function() { mode = m; draw(); });
                            btnGroup.appendChild(btn);
                        });
                        controls.appendChild(btnGroup);

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            // Draw number line
                            var lineY = 0;
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 2;
                            ctx.beginPath();
                            var sLeft = viz.toScreen(-6, lineY);
                            var sRight = viz.toScreen(6, lineY);
                            ctx.moveTo(sLeft[0], sLeft[1]); ctx.lineTo(sRight[0], sRight[1]); ctx.stroke();

                            // Tick marks
                            ctx.fillStyle = viz.colors.text; ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            for (var t = -5; t <= 5; t++) {
                                var sp = viz.toScreen(t, lineY);
                                ctx.beginPath(); ctx.moveTo(sp[0], sp[1] - 5); ctx.lineTo(sp[0], sp[1] + 5);
                                ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1; ctx.stroke();
                                ctx.fillText(t, sp[0], sp[1] + 8);
                            }

                            // Draw the set
                            var drawY = 1.2;
                            var label = '';
                            if (mode === 'open') {
                                if (a < b) {
                                    viz.drawOpenInterval(a, b, drawY, viz.colors.blue, 4);
                                    label = '(' + a.toFixed(1) + ', ' + b.toFixed(1) + ')';
                                } else {
                                    label = 'Empty (a >= b)';
                                }
                            } else if (mode === 'closed') {
                                if (a <= b) {
                                    viz.drawClosedInterval(a, b, drawY, viz.colors.teal, 4);
                                    label = '[' + a.toFixed(1) + ', ' + b.toFixed(1) + ']';
                                } else {
                                    label = 'Empty (a > b)';
                                }
                            } else if (mode === 'half_open') {
                                // (-inf, a]
                                var farLeft = -6;
                                var sp1 = viz.toScreen(farLeft, drawY);
                                var sp2 = viz.toScreen(a, drawY);
                                ctx.strokeStyle = viz.colors.orange; ctx.lineWidth = 4;
                                ctx.beginPath(); ctx.moveTo(sp1[0], sp1[1]); ctx.lineTo(sp2[0], sp2[1]); ctx.stroke();
                                // Arrow on left
                                ctx.beginPath(); ctx.moveTo(sp1[0] + 10, sp1[1] - 6); ctx.lineTo(sp1[0], sp1[1]); ctx.lineTo(sp1[0] + 10, sp1[1] + 6); ctx.stroke();
                                // Closed at a
                                ctx.fillStyle = viz.colors.orange;
                                ctx.beginPath(); ctx.arc(sp2[0], sp2[1], 5, 0, Math.PI * 2); ctx.fill();
                                label = '(-\u221E, ' + a.toFixed(1) + ']';
                            } else if (mode === 'open_ray') {
                                // (a, inf)
                                var farRight2 = 6;
                                var sp3 = viz.toScreen(a, drawY);
                                var sp4 = viz.toScreen(farRight2, drawY);
                                ctx.strokeStyle = viz.colors.purple; ctx.lineWidth = 4;
                                ctx.beginPath(); ctx.moveTo(sp3[0], sp3[1]); ctx.lineTo(sp4[0], sp4[1]); ctx.stroke();
                                // Arrow on right
                                ctx.beginPath(); ctx.moveTo(sp4[0] - 10, sp4[1] - 6); ctx.lineTo(sp4[0], sp4[1]); ctx.lineTo(sp4[0] - 10, sp4[1] + 6); ctx.stroke();
                                // Open at a
                                ctx.strokeStyle = viz.colors.purple; ctx.lineWidth = 2;
                                ctx.beginPath(); ctx.arc(sp3[0], sp3[1], 5, 0, Math.PI * 2); ctx.stroke();
                                label = '(' + a.toFixed(1) + ', \u221E)';
                            }

                            // Label
                            ctx.fillStyle = viz.colors.white; ctx.font = 'bold 16px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
                            ctx.fillText(label, 350, 50);

                            // Title
                            ctx.fillStyle = viz.colors.text; ctx.font = '13px -apple-system,sans-serif';
                            ctx.fillText('Generators of the Borel sigma-algebra', 350, 30);
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Show that the intersection of any (possibly uncountable) family of \\(\\sigma\\)-algebras on \\(\\Omega\\) is again a \\(\\sigma\\)-algebra.',
                    hint: 'Verify the three axioms directly. For each axiom, use the fact that each member of the family satisfies it.',
                    solution: '<p>Let \\(\\{\\mathcal{F}_\\alpha\\}_{\\alpha \\in I}\\) be a family of \\(\\sigma\\)-algebras and let \\(\\mathcal{G} = \\bigcap_{\\alpha} \\mathcal{F}_\\alpha\\). (1) \\(\\Omega \\in \\mathcal{F}_\\alpha\\) for all \\(\\alpha\\), so \\(\\Omega \\in \\mathcal{G}\\). (2) If \\(A \\in \\mathcal{G}\\), then \\(A \\in \\mathcal{F}_\\alpha\\) for all \\(\\alpha\\), hence \\(A^c \\in \\mathcal{F}_\\alpha\\) for all \\(\\alpha\\), so \\(A^c \\in \\mathcal{G}\\). (3) If \\(A_1, A_2, \\ldots \\in \\mathcal{G}\\), then for each \\(\\alpha\\), all \\(A_n \\in \\mathcal{F}_\\alpha\\), so \\(\\bigcup_n A_n \\in \\mathcal{F}_\\alpha\\), hence \\(\\bigcup_n A_n \\in \\mathcal{G}\\).</p>'
                },
                {
                    question: 'Let \\(\\Omega = \\{1, 2, 3, 4\\}\\). Find \\(\\sigma(\\{\\{1,2\\}\\})\\), the \\(\\sigma\\)-algebra generated by the set \\(\\{1,2\\}\\).',
                    hint: 'A \\(\\sigma\\)-algebra must contain \\(\\Omega\\), and if it contains a set \\(A\\), it must contain \\(A^c\\).',
                    solution: '<p>We need the smallest \\(\\sigma\\)-algebra containing \\(A = \\{1,2\\}\\). We must include \\(A^c = \\{3,4\\}\\), and we already have \\(\\Omega\\) and \\(\\emptyset\\). Check: \\(\\{\\emptyset, \\{1,2\\}, \\{3,4\\}, \\{1,2,3,4\\}\\}\\) satisfies all three axioms. Hence \\(\\sigma(\\{\\{1,2\\}\\}) = \\{\\emptyset, \\{1,2\\}, \\{3,4\\}, \\Omega\\}\\).</p>'
                },
                {
                    question: 'Prove that \\(\\mathcal{B}(\\mathbb{R})\\) contains every singleton \\(\\{x\\}\\) for \\(x \\in \\mathbb{R}\\).',
                    hint: 'Express \\(\\{x\\}\\) as a countable intersection of open sets.',
                    solution: '<p>Write \\(\\{x\\} = \\bigcap_{n=1}^{\\infty}(x - 1/n, x + 1/n)\\). Each open interval \\((x - 1/n, x + 1/n)\\) is in \\(\\mathcal{B}(\\mathbb{R})\\), and \\(\\mathcal{B}(\\mathbb{R})\\) is closed under countable intersections, so \\(\\{x\\} \\in \\mathcal{B}(\\mathbb{R})\\).</p>'
                },
                {
                    question: 'Show that the Borel \\(\\sigma\\)-algebra \\(\\mathcal{B}(\\mathbb{R})\\) is strictly smaller than \\(2^{\\mathbb{R}}\\) by arguing that \\(|\\mathcal{B}(\\mathbb{R})| = \\mathfrak{c}\\) (the cardinality of the continuum), whereas \\(|2^{\\mathbb{R}}| = 2^{\\mathfrak{c}} > \\mathfrak{c}\\).',
                    hint: 'Use the fact that \\(\\mathcal{B}(\\mathbb{R})\\) is generated by countably many sets (the rational open intervals) and apply a transfinite induction argument showing the cardinality stays at \\(\\mathfrak{c}\\) at each stage.',
                    solution: '<p>The open intervals with rational endpoints form a countable generating set for \\(\\mathcal{B}(\\mathbb{R})\\). Building \\(\\mathcal{B}(\\mathbb{R})\\) via transfinite induction over countable ordinals: at each stage we add complements and countable unions/intersections. Starting from \\(\\aleph_0\\) generators, at each of the \\(\\omega_1\\) stages the cardinality remains at most \\(\\mathfrak{c}\\) (since countable operations on a set of size \\(\\le \\mathfrak{c}\\) produce at most \\(\\mathfrak{c}^{\\aleph_0} = \\mathfrak{c}\\) new sets). Thus \\(|\\mathcal{B}(\\mathbb{R})| = \\mathfrak{c}\\). Since \\(|2^{\\mathbb{R}}| = 2^{\\mathfrak{c}} > \\mathfrak{c}\\) by Cantor\'s theorem, \\(\\mathcal{B}(\\mathbb{R}) \\subsetneq 2^{\\mathbb{R}}\\).</p>'
                }
            ]
        },

        // ===== Section 3: Measures and Measure Spaces =====
        {
            id: 'ch00-sec03',
            title: 'Measures and Measure Spaces',
            content: `
<h2>Measures and Measure Spaces</h2>

<div class="env-block intuition">
    <div class="env-title">Intuition</div>
    <div class="env-body">
        <p>A measure is a function that assigns a "size" to sets in a \\(\\sigma\\)-algebra. Length, area, volume, and probability are all examples of measures. The key requirement is <em>countable additivity</em>: the measure of a disjoint union of countably many sets equals the sum of their individual measures. This seemingly simple axiom has far-reaching consequences, including continuity from above and below, which are essential for working with limits of sets.</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition 0.10 (Measure)</div>
    <div class="env-body">
        <p>Let \\((\\Omega, \\mathcal{F})\\) be a measurable space. A function \\(\\mu: \\mathcal{F} \\to [0, \\infty]\\) is called a <strong>measure</strong> if:</p>
        <ol>
            <li>\\(\\mu(\\emptyset) = 0\\);</li>
            <li><strong>Countable additivity</strong>: for any sequence \\(\\{A_n\\}_{n=1}^{\\infty}\\) of pairwise disjoint sets in \\(\\mathcal{F}\\),
            \\[\\mu\\!\\left(\\bigcup_{n=1}^{\\infty} A_n\\right) = \\sum_{n=1}^{\\infty} \\mu(A_n).\\]</li>
        </ol>
        <p>The triple \\((\\Omega, \\mathcal{F}, \\mu)\\) is called a <strong>measure space</strong>.</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition 0.11 (Types of Measures)</div>
    <div class="env-body">
        <ul>
            <li>A measure \\(\\mu\\) is <strong>finite</strong> if \\(\\mu(\\Omega) < \\infty\\).</li>
            <li>A measure \\(\\mu\\) is <strong>\\(\\sigma\\)-finite</strong> if \\(\\Omega = \\bigcup_{n=1}^{\\infty} E_n\\) with \\(\\mu(E_n) < \\infty\\) for each \\(n\\).</li>
            <li>A <strong>probability measure</strong> is a measure with \\(\\mu(\\Omega) = 1\\).</li>
        </ul>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 0.12 (Properties of Measures)</div>
    <div class="env-body">
        <p>Let \\((\\Omega, \\mathcal{F}, \\mu)\\) be a measure space. Then:</p>
        <ol>
            <li><strong>Monotonicity</strong>: If \\(A \\subseteq B\\), then \\(\\mu(A) \\le \\mu(B)\\).</li>
            <li><strong>Subadditivity</strong>: \\(\\mu\\!\\left(\\bigcup_{n=1}^{\\infty} A_n\\right) \\le \\sum_{n=1}^{\\infty} \\mu(A_n)\\) for any countable collection.</li>
            <li><strong>Continuity from below</strong>: If \\(A_n \\uparrow A\\) (i.e., \\(A_1 \\subseteq A_2 \\subseteq \\cdots\\) and \\(A = \\bigcup_n A_n\\)), then \\(\\mu(A_n) \\to \\mu(A)\\).</li>
            <li><strong>Continuity from above</strong>: If \\(A_n \\downarrow A\\) (i.e., \\(A_1 \\supseteq A_2 \\supseteq \\cdots\\) and \\(A = \\bigcap_n A_n\\)) and \\(\\mu(A_1) < \\infty\\), then \\(\\mu(A_n) \\to \\mu(A)\\).</li>
        </ol>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>(1) Write \\(B = A \\cup (B \\setminus A)\\) as a disjoint union. Then \\(\\mu(B) = \\mu(A) + \\mu(B \\setminus A) \\ge \\mu(A)\\).</p>
        <p>(2) Use the disjointification trick: define \\(B_1 = A_1\\) and \\(B_n = A_n \\setminus \\bigcup_{k=1}^{n-1} A_k\\). Then \\(B_n \\subseteq A_n\\), the \\(B_n\\) are disjoint, and \\(\\bigcup B_n = \\bigcup A_n\\). So \\(\\mu(\\bigcup A_n) = \\sum \\mu(B_n) \\le \\sum \\mu(A_n)\\).</p>
        <p>(3) Define \\(B_1 = A_1\\) and \\(B_n = A_n \\setminus A_{n-1}\\) for \\(n \\ge 2\\). These are disjoint with \\(\\bigcup_{k=1}^n B_k = A_n\\) and \\(\\bigcup_{k=1}^{\\infty} B_k = A\\). By countable additivity, \\(\\mu(A) = \\sum_{k=1}^{\\infty} \\mu(B_k) = \\lim_{n \\to \\infty} \\sum_{k=1}^n \\mu(B_k) = \\lim_{n \\to \\infty} \\mu(A_n)\\).</p>
        <p>(4) Apply (3) to \\(A_1 \\setminus A_n \\uparrow A_1 \\setminus A\\). Then \\(\\mu(A_1) - \\mu(A_n) \\to \\mu(A_1) - \\mu(A)\\), giving \\(\\mu(A_n) \\to \\mu(A)\\). (Here \\(\\mu(A_1) < \\infty\\) is essential.)</p>
        <div class="qed">&#8718;</div>
    </div>
</div>

<div class="env-block warning">
    <div class="env-title">Warning</div>
    <div class="env-body">
        <p>The finiteness condition in continuity from above is essential. Consider the counting measure on \\(\\mathbb{N}\\) and \\(A_n = \\{n, n+1, n+2, \\ldots\\}\\). Then \\(A_n \\downarrow \\emptyset\\) but \\(\\mu(A_n) = \\infty\\) for all \\(n\\).</p>
    </div>
</div>

<p>The following visualization shows how measure behaves under increasing and decreasing sequences of intervals.</p>

<div class="viz-placeholder" data-viz="viz-measure-continuity"></div>

<div class="env-block example">
    <div class="env-title">Example 0.13 (Common Measures)</div>
    <div class="env-body">
        <ol>
            <li><strong>Counting measure</strong>: \\(\\mu(A) = |A|\\) (cardinality of \\(A\\)). Defined on \\(2^{\\Omega}\\) for any \\(\\Omega\\).</li>
            <li><strong>Dirac measure</strong>: For fixed \\(x_0 \\in \\Omega\\), \\(\\delta_{x_0}(A) = \\mathbf{1}_{A}(x_0) = \\begin{cases} 1 & x_0 \\in A \\\\ 0 & x_0 \\notin A\\end{cases}\\).</li>
            <li><strong>Lebesgue measure</strong>: \\(\\lambda([a,b]) = b - a\\) on \\(\\mathbb{R}\\). (Discussed in detail in the next section.)</li>
        </ol>
    </div>
</div>
            `,
            visualizations: [
                {
                    id: 'viz-measure-continuity',
                    title: 'Measure Continuity: Increasing and Decreasing Sets',
                    description: 'Watch how the measure converges as sets increase or decrease.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, scale: 60, originX: 350, originY: 320});
                        var n = 3;
                        var direction = 'increasing';

                        VizEngine.createSlider(controls, 'n', 1, 20, n, 1, function(v) { n = Math.round(v); draw(); });

                        var btnGroup = document.createElement('div');
                        btnGroup.style.cssText = 'display:flex;gap:8px;margin-bottom:6px;';
                        ['increasing', 'decreasing'].forEach(function(d) {
                            var btn = document.createElement('button');
                            btn.textContent = d === 'increasing' ? 'A_n increasing to [0,1]' : 'A_n decreasing to {0}';
                            btn.style.cssText = 'padding:3px 10px;border:1px solid #30363d;border-radius:4px;background:#1a1a40;color:#c9d1d9;font-size:0.72rem;cursor:pointer;';
                            btn.addEventListener('click', function() { direction = d; draw(); });
                            btnGroup.appendChild(btn);
                        });
                        controls.appendChild(btnGroup);

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            // Number line
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 2;
                            var sl = viz.toScreen(-1.5, 0);
                            var sr = viz.toScreen(3, 0);
                            ctx.beginPath(); ctx.moveTo(sl[0], sl[1]); ctx.lineTo(sr[0], sr[1]); ctx.stroke();

                            // Ticks
                            ctx.fillStyle = viz.colors.text; ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            for (var t = -1; t <= 2; t += 0.5) {
                                var sp = viz.toScreen(t, 0);
                                ctx.beginPath(); ctx.moveTo(sp[0], sp[1] - 4); ctx.lineTo(sp[0], sp[1] + 4);
                                ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1; ctx.stroke();
                                ctx.fillText(t.toFixed(1), sp[0], sp[1] + 6);
                            }

                            var yOff = 0.3;
                            var a, b, mu;

                            if (direction === 'increasing') {
                                // A_n = [0, 1 - 1/n] increasing to [0,1]
                                a = 0;
                                b = 1 - 1 / n;
                                mu = b - a;
                                if (n === 1) { b = 0; mu = 0; }
                                var limitA = 0, limitB = 1;
                                // Draw limit set faintly
                                viz.drawClosedInterval(limitA, limitB, yOff + 0.4, viz.colors.text + '44', 3);
                                viz.drawText('[0, 1] (limit)', 0.5, yOff + 0.7, viz.colors.text, 11);
                            } else {
                                // A_n = [0, 1/n] decreasing to {0}
                                a = 0;
                                b = 1 / n;
                                mu = b;
                                var limitA2 = 0, limitB2 = 0;
                                viz.drawPoint(0, yOff + 0.4, viz.colors.text + '88', '{0}', 4);
                            }

                            // Draw A_n
                            if (b > a + 0.001) {
                                viz.drawClosedInterval(a, b, yOff, viz.colors.blue, 4);
                            } else {
                                viz.drawPoint(a, yOff, viz.colors.blue, null, 5);
                            }

                            // Label
                            ctx.fillStyle = viz.colors.white; ctx.font = 'bold 15px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
                            if (direction === 'increasing') {
                                ctx.fillText('A_' + n + ' = [0, ' + b.toFixed(3) + ']    measure = ' + mu.toFixed(4), 350, 50);
                                ctx.fillStyle = viz.colors.teal; ctx.font = '13px -apple-system,sans-serif';
                                ctx.fillText('Limit measure = 1.0000', 350, 70);
                            } else {
                                ctx.fillText('A_' + n + ' = [0, ' + b.toFixed(4) + ']    measure = ' + mu.toFixed(4), 350, 50);
                                ctx.fillStyle = viz.colors.teal; ctx.font = '13px -apple-system,sans-serif';
                                ctx.fillText('Limit measure = 0.0000', 350, 70);
                            }
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Let \\(\\mu\\) be a measure on \\((\\Omega, \\mathcal{F})\\) and \\(A, B \\in \\mathcal{F}\\) with \\(A \\subseteq B\\) and \\(\\mu(A) < \\infty\\). Show that \\(\\mu(B \\setminus A) = \\mu(B) - \\mu(A)\\).',
                    hint: 'Write \\(B\\) as a disjoint union \\(A \\cup (B \\setminus A)\\) and apply countable additivity.',
                    solution: '<p>Since \\(A \\subseteq B\\), we have \\(B = A \\cup (B \\setminus A)\\) where the union is disjoint. By countable additivity, \\(\\mu(B) = \\mu(A) + \\mu(B \\setminus A)\\). Since \\(\\mu(A) < \\infty\\), we can subtract to get \\(\\mu(B \\setminus A) = \\mu(B) - \\mu(A)\\).</p>'
                },
                {
                    question: 'Let \\((\\Omega, \\mathcal{F}, \\mu)\\) be a finite measure space. Show the inclusion-exclusion formula: \\(\\mu(A \\cup B) = \\mu(A) + \\mu(B) - \\mu(A \\cap B)\\).',
                    hint: 'Write \\(A \\cup B\\) as a union of three disjoint sets: \\(A \\setminus B\\), \\(A \\cap B\\), and \\(B \\setminus A\\).',
                    solution: '<p>Write \\(A \\cup B = (A \\setminus B) \\cup (A \\cap B) \\cup (B \\setminus A)\\) as a disjoint union. Then \\(\\mu(A \\cup B) = \\mu(A \\setminus B) + \\mu(A \\cap B) + \\mu(B \\setminus A)\\). Now \\(\\mu(A) = \\mu(A \\setminus B) + \\mu(A \\cap B)\\) and \\(\\mu(B) = \\mu(B \\setminus A) + \\mu(A \\cap B)\\). Adding: \\(\\mu(A) + \\mu(B) = \\mu(A \\setminus B) + \\mu(B \\setminus A) + 2\\mu(A \\cap B) = \\mu(A \\cup B) + \\mu(A \\cap B)\\). Rearranging gives the result.</p>'
                },
                {
                    question: 'Give an example showing that continuity from above fails without the assumption \\(\\mu(A_1) < \\infty\\).',
                    hint: 'Use the Lebesgue measure on \\(\\mathbb{R}\\) and consider the sequence \\(A_n = [n, \\infty)\\).',
                    solution: '<p>Take the Lebesgue measure \\(\\lambda\\) on \\(\\mathbb{R}\\) and \\(A_n = [n, \\infty)\\). Then \\(A_n \\downarrow \\emptyset\\) (since any real number is eventually less than \\(n\\)), but \\(\\lambda(A_n) = \\infty\\) for all \\(n\\). So \\(\\lambda(A_n) \\not\\to \\lambda(\\emptyset) = 0\\). The hypothesis \\(\\mu(A_1) < \\infty\\) fails here since \\(\\lambda(A_1) = \\infty\\).</p>'
                },
                {
                    question: 'Let \\(\\mu\\) be a finite measure on \\((\\Omega, \\mathcal{F})\\). Prove the <strong>Boole-Frechet inequality</strong>: for \\(A_1, \\ldots, A_n \\in \\mathcal{F}\\), \\[\\mu\\!\\left(\\bigcap_{i=1}^n A_i\\right) \\ge \\sum_{i=1}^n \\mu(A_i) - (n-1)\\mu(\\Omega).\\]',
                    hint: 'Use \\(\\mu(A^c) = \\mu(\\Omega) - \\mu(A)\\) and apply subadditivity to the complements.',
                    solution: '<p>By De Morgan, \\(\\left(\\bigcap_i A_i\\right)^c = \\bigcup_i A_i^c\\). By subadditivity, \\(\\mu(\\bigcup_i A_i^c) \\le \\sum_i \\mu(A_i^c) = \\sum_i (\\mu(\\Omega) - \\mu(A_i)) = n\\mu(\\Omega) - \\sum_i \\mu(A_i)\\). Therefore \\(\\mu(\\Omega) - \\mu(\\bigcap_i A_i) \\le n\\mu(\\Omega) - \\sum_i \\mu(A_i)\\), which gives \\(\\mu(\\bigcap_i A_i) \\ge \\sum_i \\mu(A_i) - (n-1)\\mu(\\Omega)\\).</p>'
                }
            ]
        },

        // ===== Section 4: The Lebesgue Measure =====
        {
            id: 'ch00-sec04',
            title: 'The Lebesgue Measure',
            content: `
<h2>The Lebesgue Measure</h2>

<div class="env-block intuition">
    <div class="env-title">Intuition</div>
    <div class="env-body">
        <p>The Lebesgue measure is the rigorous extension of the intuitive notion of "length" from intervals to a vastly larger class of subsets of \\(\\mathbb{R}\\). The construction proceeds in two stages: first define an "outer measure" that assigns a (possibly too large) value to every subset by approximating with countable covers of open intervals, then restrict attention to those sets for which this outer measure behaves additively. The resulting collection of Lebesgue measurable sets is strictly larger than the Borel \\(\\sigma\\)-algebra, yet there still exist non-measurable sets (assuming the Axiom of Choice).</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition 0.14 (Lebesgue Outer Measure)</div>
    <div class="env-body">
        <p>For any subset \\(A \\subseteq \\mathbb{R}\\), the <strong>Lebesgue outer measure</strong> is defined by:</p>
        \\[\\lambda^*(A) = \\inf\\left\\{\\sum_{n=1}^{\\infty} (b_n - a_n) : A \\subseteq \\bigcup_{n=1}^{\\infty} (a_n, b_n)\\right\\},\\]
        <p>where the infimum is taken over all countable covers of \\(A\\) by open intervals.</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Proposition 0.15 (Properties of Outer Measure)</div>
    <div class="env-body">
        <ol>
            <li>\\(\\lambda^*(\\emptyset) = 0\\).</li>
            <li><strong>Monotonicity</strong>: If \\(A \\subseteq B\\), then \\(\\lambda^*(A) \\le \\lambda^*(B)\\).</li>
            <li><strong>Countable subadditivity</strong>: \\(\\lambda^*(\\bigcup_{n=1}^{\\infty} A_n) \\le \\sum_{n=1}^{\\infty} \\lambda^*(A_n)\\).</li>
            <li>For any interval \\(I\\), \\(\\lambda^*(I) = |I|\\) (the length of \\(I\\)).</li>
            <li><strong>Translation invariance</strong>: \\(\\lambda^*(A + x) = \\lambda^*(A)\\) for all \\(x \\in \\mathbb{R}\\).</li>
        </ol>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition 0.16 (Caratheodory Criterion)</div>
    <div class="env-body">
        <p>A set \\(E \\subseteq \\mathbb{R}\\) is <strong>Lebesgue measurable</strong> if for every \\(A \\subseteq \\mathbb{R}\\):</p>
        \\[\\lambda^*(A) = \\lambda^*(A \\cap E) + \\lambda^*(A \\cap E^c).\\]
        <p>The collection \\(\\mathcal{L}\\) of all Lebesgue measurable sets forms a \\(\\sigma\\)-algebra, and \\(\\lambda = \\lambda^*|_{\\mathcal{L}}\\) is a complete measure called the <strong>Lebesgue measure</strong>.</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Remark</div>
    <div class="env-body">
        <p>The Caratheodory criterion asks that \\(E\\) "splits" every test set \\(A\\) additively. Since subadditivity always gives \\(\\lambda^*(A) \\le \\lambda^*(A \\cap E) + \\lambda^*(A \\cap E^c)\\), the real content of the criterion is the reverse inequality \\(\\ge\\).</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 0.17 (Properties of the Lebesgue Measure)</div>
    <div class="env-body">
        <ol>
            <li>\\(\\mathcal{B}(\\mathbb{R}) \\subseteq \\mathcal{L}\\): every Borel set is Lebesgue measurable.</li>
            <li>\\(\\lambda\\) is <strong>translation invariant</strong>: \\(\\lambda(A + x) = \\lambda(A)\\).</li>
            <li>\\(\\lambda\\) is <strong>\\(\\sigma\\)-finite</strong>: \\(\\mathbb{R} = \\bigcup_{n=-\\infty}^{\\infty} [n, n+1)\\).</li>
            <li>Every countable set has Lebesgue measure zero.</li>
            <li>\\(\\lambda\\) is <strong>complete</strong>: if \\(\\lambda(N) = 0\\) and \\(E \\subseteq N\\), then \\(E \\in \\mathcal{L}\\) and \\(\\lambda(E) = 0\\).</li>
        </ol>
    </div>
</div>

<p>The following visualization demonstrates the outer measure construction: approximating a set from outside using countable covers of open intervals.</p>

<div class="viz-placeholder" data-viz="viz-outer-measure"></div>

<div class="env-block theorem">
    <div class="env-title">Theorem 0.18 (Existence of Non-Measurable Sets)</div>
    <div class="env-body">
        <p>Assuming the Axiom of Choice, there exist subsets of \\(\\mathbb{R}\\) that are not Lebesgue measurable. The classical construction is the <strong>Vitali set</strong>.</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof sketch (Vitali construction)</div>
    <div class="env-body">
        <p>Define an equivalence relation on \\([0,1]\\) by \\(x \\sim y\\) iff \\(x - y \\in \\mathbb{Q}\\). By the Axiom of Choice, select one representative from each equivalence class to form a set \\(V \\subseteq [0,1]\\).</p>
        <p>Suppose \\(V\\) is measurable with measure \\(\\lambda(V) = c\\). Let \\(\\{r_n\\}\\) enumerate \\(\\mathbb{Q} \\cap [-1, 1]\\). The translates \\(V + r_n\\) are disjoint (since distinct equivalence classes) and \\([0,1] \\subseteq \\bigcup_n (V + r_n) \\subseteq [-1, 2]\\).</p>
        <p>By translation invariance, \\(\\lambda(V + r_n) = c\\) for all \\(n\\). By countable additivity, \\(\\sum_n c \\le 3\\). If \\(c > 0\\), the sum is \\(\\infty\\); if \\(c = 0\\), the sum is \\(0 < 1 \\le \\lambda(\\bigcup_n (V + r_n))\\). Contradiction in both cases, so \\(V\\) is not measurable.</p>
        <div class="qed">&#8718;</div>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 0.19 (The Cantor Set)</div>
    <div class="env-body">
        <p>The <strong>Cantor set</strong> \\(C\\) is constructed by iteratively removing middle thirds from \\([0,1]\\). At step \\(n\\), the total length removed is \\(\\sum_{k=0}^{n-1} 2^k / 3^{k+1}\\). In the limit:</p>
        \\[\\lambda(C) = 1 - \\sum_{k=0}^{\\infty} \\frac{2^k}{3^{k+1}} = 1 - \\frac{1/3}{1 - 2/3} = 1 - 1 = 0.\\]
        <p>The Cantor set is uncountable (it is in bijection with \\(\\{0,1\\}^{\\mathbb{N}}\\)) yet has Lebesgue measure zero. It is a key example showing that "measure zero" does not imply "small" in a cardinality sense.</p>
    </div>
</div>
            `,
            visualizations: [
                {
                    id: 'viz-outer-measure',
                    title: 'Lebesgue Outer Measure: Covering with Intervals',
                    description: 'See how a set is approximated from the outside by open interval covers, with the total cover length approaching the true measure.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, scale: 80, originX: 100, originY: 300});
                        var numIntervals = 4;

                        VizEngine.createSlider(controls, 'Cover refinement', 2, 20, numIntervals, 1, function(v) {
                            numIntervals = Math.round(v);
                            draw();
                        });

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            // Target set: [1, 3] (length 2)
                            var setA = 1, setB = 3;
                            var trueLength = setB - setA;

                            // Number line
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 2;
                            var sl = viz.toScreen(-0.5, 0);
                            var sr = viz.toScreen(5, 0);
                            ctx.beginPath(); ctx.moveTo(sl[0], sl[1]); ctx.lineTo(sr[0], sr[1]); ctx.stroke();

                            // Ticks
                            ctx.fillStyle = viz.colors.text; ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            for (var t = 0; t <= 4; t++) {
                                var sp = viz.toScreen(t, 0);
                                ctx.beginPath(); ctx.moveTo(sp[0], sp[1] - 4); ctx.lineTo(sp[0], sp[1] + 4);
                                ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1; ctx.stroke();
                                ctx.fillText(t, sp[0], sp[1] + 8);
                            }

                            // Draw target set
                            viz.drawClosedInterval(setA, setB, 0.3, viz.colors.teal, 5);
                            viz.drawText('[1, 3]', 2, 0.6, viz.colors.teal, 13);

                            // Draw covering intervals
                            var n = numIntervals;
                            var dx = (setB - setA) / n;
                            var overlap = 0.1 / n; // small overlap to ensure covering
                            var totalCover = 0;

                            for (var i = 0; i < n; i++) {
                                var ai = setA + i * dx - overlap;
                                var bi = setA + (i + 1) * dx + overlap;
                                if (i === 0) ai = setA - overlap;
                                if (i === n - 1) bi = setB + overlap;
                                totalCover += (bi - ai);

                                var yLevel = 0.9 + (i % 3) * 0.35;
                                viz.drawOpenInterval(ai, bi, yLevel, viz.colors.blue, 2);
                            }

                            // Info
                            ctx.fillStyle = viz.colors.white; ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
                            ctx.fillText('Covering with ' + n + ' open intervals', 350, 40);
                            ctx.fillStyle = viz.colors.orange; ctx.font = '13px -apple-system,sans-serif';
                            ctx.fillText('Total cover length: ' + totalCover.toFixed(4) + '    True length: ' + trueLength.toFixed(4), 350, 60);
                            ctx.fillStyle = viz.colors.text; ctx.font = '12px -apple-system,sans-serif';
                            ctx.fillText('As refinement increases, the cover length approaches the true measure', 350, 80);
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Show that the Lebesgue outer measure of any countable set \\(S = \\{x_1, x_2, \\ldots\\}\\) is zero.',
                    hint: 'Cover each point \\(x_n\\) with an interval of length \\(\\varepsilon / 2^n\\).',
                    solution: '<p>Given \\(\\varepsilon > 0\\), cover \\(x_n\\) with the interval \\((x_n - \\varepsilon/2^{n+1}, x_n + \\varepsilon/2^{n+1})\\) of length \\(\\varepsilon/2^n\\). Then \\(S \\subseteq \\bigcup_n I_n\\) and \\(\\sum_n |I_n| = \\sum_n \\varepsilon/2^n = \\varepsilon\\). Since \\(\\varepsilon\\) was arbitrary, \\(\\lambda^*(S) = 0\\).</p>'
                },
                {
                    question: 'Prove that the set of rational numbers \\(\\mathbb{Q}\\) has Lebesgue measure zero, even though \\(\\mathbb{Q}\\) is dense in \\(\\mathbb{R}\\).',
                    hint: 'Use the previous exercise: \\(\\mathbb{Q}\\) is countable.',
                    solution: '<p>Since \\(\\mathbb{Q}\\) is countable (by the standard diagonal enumeration), and every countable set has Lebesgue outer measure zero, \\(\\lambda(\\mathbb{Q}) = 0\\). Density is a topological property (every open interval contains a rational), while measure is a metric/analytic property. A set can be topologically "large" (dense) yet measure-theoretically "small" (measure zero).</p>'
                },
                {
                    question: 'Let \\(C\\) be the Cantor set. Show that \\(C + C = \\{x + y : x, y \\in C\\} = [0, 2]\\), even though \\(\\lambda(C) = 0\\).',
                    hint: 'Use the ternary representation. Elements of \\(C\\) are exactly the numbers in \\([0,1]\\) with a ternary expansion using only digits 0 and 2.',
                    solution: '<p>Every \\(x \\in C\\) can be written as \\(x = \\sum_{n=1}^{\\infty} a_n / 3^n\\) with \\(a_n \\in \\{0, 2\\}\\). For \\(x, y \\in C\\), \\(x + y = \\sum_n (a_n + b_n)/3^n\\) where \\(a_n + b_n \\in \\{0, 2, 4\\}\\). Any \\(z \\in [0,2]\\) can be written in base 3 as \\(z = \\sum_n c_n/3^n\\) with \\(c_n \\in \\{0,1,2,3,4\\}\\) (with carries). A careful digit-by-digit argument (handling carries) shows that each \\(z \\in [0,2]\\) can be decomposed as \\(z = x + y\\) with \\(x, y \\in C\\). Hence \\(C + C = [0,2]\\).</p>'
                }
            ]
        },

        // ===== Section 5: Lebesgue Integration =====
        {
            id: 'ch00-sec05',
            title: 'Lebesgue Integration',
            content: `
<h2>Lebesgue Integration</h2>

<div class="env-block intuition">
    <div class="env-title">Intuition</div>
    <div class="env-body">
        <p>The Lebesgue integral generalizes the Riemann integral by "slicing horizontally" rather than "slicing vertically." Instead of partitioning the domain into small intervals and summing \\(f(x_i) \\cdot \\Delta x_i\\), we partition the <em>range</em> of \\(f\\) into small intervals and measure the preimage of each. This makes the Lebesgue integral far more powerful: it can integrate a much larger class of functions and enjoys much stronger convergence theorems (the Monotone Convergence Theorem and Dominated Convergence Theorem), which are the workhorses of probability theory.</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition 0.20 (Measurable Function)</div>
    <div class="env-body">
        <p>Let \\((\\Omega, \\mathcal{F})\\) and \\((\\Omega', \\mathcal{F}')\\) be measurable spaces. A function \\(f: \\Omega \\to \\Omega'\\) is <strong>\\((\\mathcal{F}, \\mathcal{F}')\\)-measurable</strong> if:</p>
        \\[f^{-1}(A') \\in \\mathcal{F} \\quad \\text{for every } A' \\in \\mathcal{F}'.\\]
        <p>When \\(\\Omega' = \\mathbb{R}\\) and \\(\\mathcal{F}' = \\mathcal{B}(\\mathbb{R})\\), we simply say \\(f\\) is <strong>measurable</strong>. Equivalently, \\(f\\) is measurable iff \\(\\{\\omega : f(\\omega) > a\\} \\in \\mathcal{F}\\) for every \\(a \\in \\mathbb{R}\\).</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition 0.21 (Simple Function)</div>
    <div class="env-body">
        <p>A <strong>simple function</strong> is a measurable function \\(\\varphi: \\Omega \\to \\mathbb{R}\\) taking only finitely many values. Every simple function can be written as:</p>
        \\[\\varphi = \\sum_{i=1}^{n} c_i \\mathbf{1}_{A_i},\\]
        <p>where \\(c_1, \\ldots, c_n \\in \\mathbb{R}\\), \\(A_i = \\varphi^{-1}(\\{c_i\\}) \\in \\mathcal{F}\\), and \\(\\mathbf{1}_{A_i}\\) is the indicator (characteristic) function of \\(A_i\\).</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition 0.22 (Integral of Simple Functions)</div>
    <div class="env-body">
        <p>For a nonnegative simple function \\(\\varphi = \\sum_{i=1}^{n} c_i \\mathbf{1}_{A_i}\\) on a measure space \\((\\Omega, \\mathcal{F}, \\mu)\\):</p>
        \\[\\int \\varphi \\, d\\mu = \\sum_{i=1}^{n} c_i \\, \\mu(A_i).\\]
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition 0.23 (Lebesgue Integral)</div>
    <div class="env-body">
        <p>For a nonnegative measurable function \\(f: \\Omega \\to [0, \\infty]\\):</p>
        \\[\\int f \\, d\\mu = \\sup\\left\\{\\int \\varphi \\, d\\mu : 0 \\le \\varphi \\le f, \\; \\varphi \\text{ simple}\\right\\}.\\]
        <p>For a general measurable function \\(f\\), write \\(f = f^+ - f^-\\) where \\(f^+ = \\max(f, 0)\\) and \\(f^- = \\max(-f, 0)\\). Then \\(f\\) is <strong>integrable</strong> (or \\(\\mu\\)-integrable, or \\(f \\in L^1(\\mu)\\)) if both \\(\\int f^+ d\\mu < \\infty\\) and \\(\\int f^- d\\mu < \\infty\\), and we define:</p>
        \\[\\int f \\, d\\mu = \\int f^+ \\, d\\mu - \\int f^- \\, d\\mu.\\]
    </div>
</div>

<p>The visualization below contrasts the Riemann approach (vertical slicing) with the Lebesgue approach (horizontal slicing).</p>

<div class="viz-placeholder" data-viz="viz-riemann-vs-lebesgue"></div>

<div class="env-block theorem">
    <div class="env-title">Theorem 0.24 (Simple Function Approximation)</div>
    <div class="env-body">
        <p>For any measurable function \\(f: \\Omega \\to [0, \\infty]\\), there exists a sequence of simple functions \\(\\{\\varphi_n\\}\\) such that:</p>
        <ol>
            <li>\\(0 \\le \\varphi_1 \\le \\varphi_2 \\le \\cdots \\le f\\);</li>
            <li>\\(\\varphi_n(\\omega) \\to f(\\omega)\\) for every \\(\\omega \\in \\Omega\\).</li>
        </ol>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-simple-approx"></div>

<div class="env-block theorem">
    <div class="env-title">Theorem 0.25 (Monotone Convergence Theorem, MCT)</div>
    <div class="env-body">
        <p>Let \\(\\{f_n\\}\\) be a sequence of nonnegative measurable functions with \\(f_n \\uparrow f\\) pointwise (i.e., \\(0 \\le f_1 \\le f_2 \\le \\cdots\\) and \\(f_n(\\omega) \\to f(\\omega)\\) for all \\(\\omega\\)). Then:</p>
        \\[\\int f_n \\, d\\mu \\uparrow \\int f \\, d\\mu.\\]
        <p>In words, for monotone increasing nonnegative functions, we can interchange the limit and the integral.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-mct"></div>

<div class="env-block theorem">
    <div class="env-title">Theorem 0.26 (Fatou's Lemma)</div>
    <div class="env-body">
        <p>Let \\(\\{f_n\\}\\) be a sequence of nonnegative measurable functions. Then:</p>
        \\[\\int \\liminf_{n \\to \\infty} f_n \\, d\\mu \\le \\liminf_{n \\to \\infty} \\int f_n \\, d\\mu.\\]
        <p>The inequality can be strict; Fatou's lemma is the best one can say without additional assumptions like monotonicity or a dominating function.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 0.27 (Strict inequality in Fatou)</div>
    <div class="env-body">
        <p>Let \\(f_n = n \\cdot \\mathbf{1}_{(0, 1/n)}\\) on \\((\\mathbb{R}, \\mathcal{B}, \\lambda)\\). Then \\(\\int f_n \\, d\\lambda = n \\cdot (1/n) = 1\\) for all \\(n\\). But \\(f_n(x) \\to 0\\) for every \\(x\\), so \\(\\liminf f_n = 0\\). Thus:</p>
        \\[0 = \\int \\liminf f_n \\, d\\lambda < \\liminf \\int f_n \\, d\\lambda = 1.\\]
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 0.28 (Dominated Convergence Theorem, DCT)</div>
    <div class="env-body">
        <p>Let \\(\\{f_n\\}\\) be a sequence of measurable functions with \\(f_n \\to f\\) pointwise. Suppose there exists an integrable function \\(g \\ge 0\\) such that \\(|f_n| \\le g\\) for all \\(n\\) (a <strong>dominating function</strong>). Then \\(f\\) is integrable and:</p>
        \\[\\lim_{n \\to \\infty} \\int f_n \\, d\\mu = \\int f \\, d\\mu.\\]
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Remark (Why DCT matters for probability)</div>
    <div class="env-body">
        <p>In probability, the integral \\(\\int f \\, dP\\) is the <strong>expectation</strong> \\(E[f]\\). The DCT allows us to interchange limits and expectations under the mild condition of a dominating integrable random variable. This is used constantly: in proving properties of characteristic functions, in deriving asymptotic distributions, and in establishing moment convergence.</p>
    </div>
</div>

<div class="env-block corollary">
    <div class="env-title">Corollary 0.29 (Bounded Convergence Theorem)</div>
    <div class="env-body">
        <p>If \\(\\mu(\\Omega) < \\infty\\), \\(f_n \\to f\\) pointwise, and \\(|f_n| \\le M\\) for all \\(n\\) (uniformly bounded), then \\(\\int f_n \\, d\\mu \\to \\int f \\, d\\mu\\).</p>
        <p>This follows from DCT with \\(g = M\\), since \\(\\int M \\, d\\mu = M \\cdot \\mu(\\Omega) < \\infty\\).</p>
    </div>
</div>
            `,
            visualizations: [
                {
                    id: 'viz-riemann-vs-lebesgue',
                    title: 'Riemann vs Lebesgue Integration',
                    description: 'Compare vertical slicing (Riemann) with horizontal slicing (Lebesgue) approaches to integration.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, scale: 55, originX: 80, originY: 340});
                        var mode = 'riemann';
                        var nSlices = 8;

                        VizEngine.createSlider(controls, 'Partitions', 3, 30, nSlices, 1, function(v) { nSlices = Math.round(v); draw(); });

                        var btnGroup = document.createElement('div');
                        btnGroup.style.cssText = 'display:flex;gap:8px;margin-bottom:6px;';
                        ['riemann', 'lebesgue'].forEach(function(m) {
                            var btn = document.createElement('button');
                            btn.textContent = m === 'riemann' ? 'Riemann (vertical)' : 'Lebesgue (horizontal)';
                            btn.style.cssText = 'padding:3px 10px;border:1px solid #30363d;border-radius:4px;background:#1a1a40;color:#c9d1d9;font-size:0.75rem;cursor:pointer;';
                            btn.addEventListener('click', function() { mode = m; draw(); });
                            btnGroup.appendChild(btn);
                        });
                        controls.appendChild(btnGroup);

                        function f(x) { return 0.3 * x * x + 0.2; }
                        var xMin = 0, xMax = 5;

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();
                            var ctx = viz.ctx;

                            if (mode === 'riemann') {
                                // Riemann rectangles (left sum)
                                var dx = (xMax - xMin) / nSlices;
                                for (var i = 0; i < nSlices; i++) {
                                    var xL = xMin + i * dx;
                                    var h = f(xL);
                                    var s1 = viz.toScreen(xL, h);
                                    var s2 = viz.toScreen(xL + dx, 0);
                                    ctx.fillStyle = 'rgba(88,166,255,0.25)';
                                    ctx.fillRect(s1[0], s1[1], s2[0] - s1[0], s2[1] - s1[1]);
                                    ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 1;
                                    ctx.strokeRect(s1[0], s1[1], s2[0] - s1[0], s2[1] - s1[1]);
                                }
                            } else {
                                // Lebesgue horizontal slicing
                                var yMin = f(xMin), yMax = f(xMax);
                                var dy = (yMax - yMin) / nSlices;
                                for (var j = 0; j < nSlices; j++) {
                                    var y1 = yMin + j * dy;
                                    var y2 = yMin + (j + 1) * dy;
                                    // Find x range where y1 <= f(x) <= y2
                                    // f(x) = 0.3x^2 + 0.2, so x = sqrt((y - 0.2)/0.3)
                                    var xL2 = Math.sqrt(Math.max(0, (y1 - 0.2) / 0.3));
                                    var xR2 = Math.min(xMax, Math.sqrt(Math.max(0, (y2 - 0.2) / 0.3)));
                                    if (xL2 < xMin) xL2 = xMin;
                                    if (xR2 > xMax) xR2 = xMax;

                                    var sl = viz.toScreen(xL2, y2);
                                    var sr = viz.toScreen(xR2, y1);
                                    ctx.fillStyle = 'rgba(63,185,160,0.25)';
                                    ctx.fillRect(sl[0], sl[1], sr[0] - sl[0], sr[1] - sl[1]);
                                    ctx.strokeStyle = viz.colors.teal; ctx.lineWidth = 1;
                                    ctx.strokeRect(sl[0], sl[1], sr[0] - sl[0], sr[1] - sl[1]);

                                    // Horizontal line at y1
                                    ctx.strokeStyle = viz.colors.teal + '66'; ctx.lineWidth = 0.5;
                                    ctx.setLineDash([3, 3]);
                                    var sy = viz.toScreen(0, y1);
                                    ctx.beginPath(); ctx.moveTo(viz.toScreen(xMin, y1)[0], sy[1]); ctx.lineTo(viz.toScreen(xMax, y1)[0], sy[1]); ctx.stroke();
                                    ctx.setLineDash([]);
                                }
                            }

                            // Draw function curve
                            viz.drawFunction(f, xMin, xMax, viz.colors.orange, 2.5);

                            // Labels
                            ctx.fillStyle = viz.colors.white; ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
                            var title = mode === 'riemann' ? 'Riemann: partition the domain' : 'Lebesgue: partition the range';
                            ctx.fillText(title, 350, 25);

                            ctx.fillStyle = viz.colors.orange; ctx.font = '12px -apple-system,sans-serif';
                            ctx.fillText('f(x) = 0.3x\u00B2 + 0.2', 550, 100);
                        }

                        draw();
                        return viz;
                    }
                },
                {
                    id: 'viz-simple-approx',
                    title: 'Simple Function Approximation',
                    description: 'Watch how simple functions approximate a measurable function from below as the partition of the range becomes finer.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, scale: 55, originX: 80, originY: 340});
                        var nLevels = 4;

                        VizEngine.createSlider(controls, 'Levels (2^n)', 1, 7, 2, 1, function(v) { nLevels = Math.pow(2, Math.round(v)); draw(); });

                        function f(x) { return Math.sin(x) + 1.5; }
                        var xMin = 0, xMax = 6;

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();
                            var ctx = viz.ctx;

                            // Compute range
                            var fMin = 0, fMax = 2.5;
                            var dy = fMax / nLevels;

                            // Draw simple function approximation
                            var steps = 300;
                            for (var i = 0; i < steps; i++) {
                                var x1 = xMin + (xMax - xMin) * i / steps;
                                var x2 = xMin + (xMax - xMin) * (i + 1) / steps;
                                var val = f(x1);
                                // Floor to nearest level
                                var level = Math.floor(val / dy) * dy;
                                if (level < 0) level = 0;

                                var s1 = viz.toScreen(x1, level);
                                var s2 = viz.toScreen(x2, 0);
                                ctx.fillStyle = 'rgba(188,140,255,0.3)';
                                ctx.fillRect(s1[0], s1[1], s2[0] - s1[0], s2[1] - s1[1]);
                            }

                            // Draw step function outline
                            ctx.strokeStyle = viz.colors.purple; ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            var started = false;
                            for (var j = 0; j <= steps; j++) {
                                var xx = xMin + (xMax - xMin) * j / steps;
                                var vv = Math.floor(f(xx) / dy) * dy;
                                if (vv < 0) vv = 0;
                                var sp = viz.toScreen(xx, vv);
                                if (!started) { ctx.moveTo(sp[0], sp[1]); started = true; }
                                else ctx.lineTo(sp[0], sp[1]);
                            }
                            ctx.stroke();

                            // Draw original function
                            viz.drawFunction(f, xMin, xMax, viz.colors.orange, 2.5);

                            ctx.fillStyle = viz.colors.white; ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
                            ctx.fillText('Simple function with ' + nLevels + ' levels', 350, 25);

                            ctx.fillStyle = viz.colors.orange; ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'right';
                            ctx.fillText('f(x) = sin(x) + 1.5', 670, 60);
                            ctx.fillStyle = viz.colors.purple;
                            ctx.fillText('Simple approximation', 670, 78);
                        }

                        draw();
                        return viz;
                    }
                },
                {
                    id: 'viz-mct',
                    title: 'Monotone Convergence Theorem',
                    description: 'Visualize a monotone increasing sequence of functions converging to a limit, with integrals converging as well.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, scale: 55, originX: 80, originY: 340});
                        var nVal = 3;

                        VizEngine.createSlider(controls, 'n', 1, 20, nVal, 1, function(v) { nVal = Math.round(v); draw(); });

                        // f_n(x) = x * (1 - e^{-nx}) on [0, 3], increasing to f(x) = x
                        function fn(x, nn) { return x * (1 - Math.exp(-nn * x)); }
                        function fLimit(x) { return x; }
                        var xMin = 0, xMax = 4;

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();
                            var ctx = viz.ctx;

                            // Shade area under f_n
                            viz.shadeBetween(function() { return 0; }, function(x) { return fn(x, nVal); }, xMin, xMax, 'rgba(88,166,255,0.2)');

                            // Draw limit function faintly
                            viz.drawFunction(fLimit, xMin, xMax, viz.colors.text + '55', 1.5);

                            // Draw f_n
                            viz.drawFunction(function(x) { return fn(x, nVal); }, xMin, xMax, viz.colors.blue, 2.5);

                            // Compute approximate integrals via numerical quadrature
                            var integralN = 0, integralLimit = 0;
                            var steps = 500;
                            var dx = (xMax - xMin) / steps;
                            for (var i = 0; i < steps; i++) {
                                var xm = xMin + (i + 0.5) * dx;
                                integralN += fn(xm, nVal) * dx;
                                integralLimit += fLimit(xm) * dx;
                            }

                            ctx.fillStyle = viz.colors.white; ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
                            ctx.fillText('Monotone Convergence Theorem: f_n(x) = x(1 - e^{-nx}) -> f(x) = x', 400, 25);

                            ctx.fillStyle = viz.colors.blue; ctx.font = '13px -apple-system,sans-serif';
                            ctx.fillText('Integral of f_' + nVal + ': ' + integralN.toFixed(3), 350, 50);
                            ctx.fillStyle = viz.colors.text;
                            ctx.fillText('Integral of limit f: ' + integralLimit.toFixed(3), 350, 68);

                            // Legend
                            ctx.fillStyle = viz.colors.blue; ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'right';
                            ctx.fillText('f_' + nVal + '(x)', 670, 100);
                            ctx.fillStyle = viz.colors.text + '88';
                            ctx.fillText('f(x) = x (limit)', 670, 118);
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Show that the indicator function \\(\\mathbf{1}_A\\) is measurable if and only if \\(A \\in \\mathcal{F}\\).',
                    hint: 'Compute the preimage \\(\\{\\omega : \\mathbf{1}_A(\\omega) > a\\}\\) for different values of \\(a\\).',
                    solution: '<p>We have \\(\\{\\omega : \\mathbf{1}_A(\\omega) > a\\} = \\Omega\\) if \\(a < 0\\), \\(= A\\) if \\(0 \\le a < 1\\), and \\(= \\emptyset\\) if \\(a \\ge 1\\). For \\(\\mathbf{1}_A\\) to be measurable, we need each of these sets to be in \\(\\mathcal{F}\\). The set \\(\\Omega\\) and \\(\\emptyset\\) are always in \\(\\mathcal{F}\\), so measurability reduces to \\(A \\in \\mathcal{F}\\). Conversely, if \\(A \\in \\mathcal{F}\\), all preimages are in \\(\\mathcal{F}\\).</p>'
                },
                {
                    question: 'Let \\(f_n = \\mathbf{1}_{[n, n+1]}\\) on \\((\\mathbb{R}, \\mathcal{B}, \\lambda)\\). Show that \\(f_n \\to 0\\) pointwise, \\(\\int f_n \\, d\\lambda = 1\\) for all \\(n\\), but \\(\\int \\lim f_n \\, d\\lambda = 0\\). Why does DCT not apply?',
                    hint: 'Check whether a dominating function exists in \\(L^1\\).',
                    solution: '<p>For any fixed \\(x \\in \\mathbb{R}\\), \\(x \\in [n, n+1]\\) for at most one value of \\(n\\), so \\(f_n(x) = 0\\) for all large \\(n\\), giving \\(f_n \\to 0\\) pointwise. Each \\(\\int f_n \\, d\\lambda = \\lambda([n, n+1]) = 1\\). The limit function is \\(0\\), so \\(\\int 0 \\, d\\lambda = 0 \\ne 1 = \\lim \\int f_n\\). DCT does not apply because there is no integrable dominating function \\(g\\) with \\(|f_n| \\le g\\) for all \\(n\\): such a \\(g\\) would need \\(g \\ge 1\\) on every \\([n,n+1]\\), giving \\(\\int g \\, d\\lambda = \\infty\\).</p>'
                },
                {
                    question: 'Use the Monotone Convergence Theorem to prove that \\(\\sum_{n=1}^{\\infty} \\mu(A_n) = \\int \\sum_{n=1}^{\\infty} \\mathbf{1}_{A_n} \\, d\\mu\\) for any sequence of measurable sets \\(A_n\\).',
                    hint: 'Define partial sums \\(S_N = \\sum_{n=1}^{N} \\mathbf{1}_{A_n}\\), which form a nonnegative increasing sequence.',
                    solution: '<p>Define \\(S_N = \\sum_{n=1}^{N} \\mathbf{1}_{A_n}\\). Each \\(S_N\\) is nonnegative and measurable, and \\(S_N \\uparrow S = \\sum_{n=1}^{\\infty} \\mathbf{1}_{A_n}\\) pointwise. By MCT, \\(\\int S_N \\, d\\mu \\to \\int S \\, d\\mu\\). But \\(\\int S_N \\, d\\mu = \\sum_{n=1}^{N} \\int \\mathbf{1}_{A_n} \\, d\\mu = \\sum_{n=1}^{N} \\mu(A_n)\\). Taking \\(N \\to \\infty\\) gives \\(\\sum_{n=1}^{\\infty} \\mu(A_n) = \\int \\sum_{n=1}^{\\infty} \\mathbf{1}_{A_n} \\, d\\mu\\).</p>'
                },
                {
                    question: 'State and prove that if \\(f \\ge 0\\) is measurable and \\(\\int f \\, d\\mu = 0\\), then \\(f = 0\\) almost everywhere (i.e., \\(\\mu(\\{f > 0\\}) = 0\\)).',
                    hint: 'Write \\(\\{f > 0\\} = \\bigcup_{n=1}^{\\infty} \\{f > 1/n\\}\\) and use Markov-type reasoning.',
                    solution: '<p>For each \\(n \\ge 1\\), let \\(A_n = \\{\\omega : f(\\omega) > 1/n\\}\\). On \\(A_n\\), \\(f \\ge 1/n\\), so \\(0 = \\int f \\, d\\mu \\ge \\int_{A_n} f \\, d\\mu \\ge (1/n) \\mu(A_n)\\). Hence \\(\\mu(A_n) = 0\\) for all \\(n\\). Since \\(\\{f > 0\\} = \\bigcup_n A_n\\), by countable subadditivity \\(\\mu(\\{f > 0\\}) \\le \\sum_n \\mu(A_n) = 0\\). So \\(f = 0\\) \\(\\mu\\)-a.e.</p>'
                }
            ]
        }
    ]
});
