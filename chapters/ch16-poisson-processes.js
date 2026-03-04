window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch16',
    number: 16,
    title: 'Poisson Processes',
    subtitle: 'Definition, inter-arrival times, thinning, superposition, and compound Poisson processes',
    sections: [
        // ===== Section 1: Definition and Equivalent Characterizations =====
        {
            id: 'ch16-sec01',
            title: 'Definition and Equivalent Characterizations',
            content: `
<h2>Definition and Equivalent Characterizations</h2>

<div class="env-block intuition">
    <div class="env-title">Intuition</div>
    <div class="env-body">
        <p>A Poisson process models events that occur "completely at random" in time: phone calls arriving at a call center, radioactive decays, or customers entering a shop. The key feature is that knowing when past events occurred tells you nothing about when the next event will happen. There are three equivalent ways to make this precise, each illuminating a different facet of the process.</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition 16.1 (Counting Process)</div>
    <div class="env-body">
        <p>A <strong>counting process</strong> \\(\\{N(t)\\}_{t \\geq 0}\\) is a stochastic process taking values in \\(\\{0, 1, 2, \\ldots\\}\\) such that:</p>
        <ol>
            <li>\\(N(0) = 0\\);</li>
            <li>\\(N(t)\\) is non-decreasing in \\(t\\);</li>
            <li>For \\(s < t\\), \\(N(t) - N(s)\\) counts the number of events in the interval \\((s, t]\\).</li>
        </ol>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition 16.2 (Poisson Process, Counting Definition)</div>
    <div class="env-body">
        <p>A counting process \\(\\{N(t)\\}_{t \\geq 0}\\) is a <strong>Poisson process with rate</strong> \\(\\lambda > 0\\) if:</p>
        <ol>
            <li><strong>Independent increments</strong>: for any \\(0 \\leq t_1 < t_2 < \\cdots < t_n\\), the random variables \\(N(t_2) - N(t_1), N(t_3) - N(t_2), \\ldots, N(t_n) - N(t_{n-1})\\) are mutually independent;</li>
            <li><strong>Poisson distributed increments</strong>: for any \\(s \\geq 0, t > 0\\),
            \\[N(s+t) - N(s) \\sim \\operatorname{Poisson}(\\lambda t).\\]</li>
        </ol>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Remark</div>
    <div class="env-body">
        <p>Condition (2) says the distribution of the increment depends only on the length \\(t\\) of the interval, not on the starting point \\(s\\). This is the <strong>stationary increments</strong> property, which follows automatically from the Poisson distribution requirement.</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition 16.3 (Poisson Process, Infinitesimal Definition)</div>
    <div class="env-body">
        <p>A counting process \\(\\{N(t)\\}_{t \\geq 0}\\) is a <strong>Poisson process with rate</strong> \\(\\lambda > 0\\) if:</p>
        <ol>
            <li>\\(N(0) = 0\\);</li>
            <li>The process has independent and stationary increments;</li>
            <li>\\(P(N(h) = 1) = \\lambda h + o(h)\\) as \\(h \\to 0\\);</li>
            <li>\\(P(N(h) \\geq 2) = o(h)\\) as \\(h \\to 0\\).</li>
        </ol>
        <p>Conditions (3) and (4) together say: in a tiny interval of length \\(h\\), there is probability approximately \\(\\lambda h\\) of exactly one event, and negligible probability of two or more events.</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition 16.4 (Poisson Process, Inter-arrival Definition)</div>
    <div class="env-body">
        <p>Let \\(T_1, T_2, T_3, \\ldots\\) be i.i.d. \\(\\operatorname{Exp}(\\lambda)\\) random variables. Define the arrival times \\(S_n = T_1 + T_2 + \\cdots + T_n\\) and set</p>
        \\[N(t) = \\max\\{n \\geq 0 : S_n \\leq t\\},\\]
        <p>where \\(S_0 = 0\\). Then \\(\\{N(t)\\}_{t \\geq 0}\\) is a <strong>Poisson process with rate</strong> \\(\\lambda\\).</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 16.5 (Equivalence of Definitions)</div>
    <div class="env-body">
        <p>The three definitions above (counting, infinitesimal, and inter-arrival) are equivalent: a counting process satisfies any one of them if and only if it satisfies all three.</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof sketch (Infinitesimal implies Counting)</div>
    <div class="env-body">
        <p>Suppose \\(\\{N(t)\\}\\) satisfies the infinitesimal definition. Fix \\(t > 0\\) and partition \\([0,t]\\) into \\(n\\) subintervals of length \\(h = t/n\\). By independent and stationary increments, the number of events in each subinterval is independent. Each subinterval has probability \\(\\lambda h + o(h)\\) of exactly one event and \\(o(h)\\) of more than one. As \\(n \\to \\infty\\), this is a Bernoulli trial in each subinterval with success probability \\(\\lambda t/n + o(1/n)\\), so</p>
        \\[N(t) \\xrightarrow{d} \\operatorname{Poisson}(\\lambda t)\\]
        <p>by the Poisson limit theorem (the limit of \\(\\operatorname{Binomial}(n, \\lambda t/n)\\)). One can verify the convergence is exact, not just in distribution, by showing the probability generating function matches.</p>
        <div class="qed">&#8718;</div>
    </div>
</div>

<p>The visualization below shows a Poisson process unfolding on a timeline. Events appear at random times, and the count \\(N(t)\\) tracks the number of arrivals up to time \\(t\\). Adjust the rate \\(\\lambda\\) and press "Generate" to see a new realization.</p>

<div class="viz-placeholder" data-viz="ch16-viz-poisson-timeline"></div>

<div class="env-block example">
    <div class="env-title">Example 16.6</div>
    <div class="env-body">
        <p>Customers arrive at a bank according to a Poisson process with rate \\(\\lambda = 3\\) per hour. The probability that exactly 5 customers arrive during a 2-hour period is</p>
        \\[P(N(2) = 5) = \\frac{(3 \\cdot 2)^5}{5!} e^{-6} = \\frac{6^5}{120} e^{-6} = \\frac{7776}{120} e^{-6} \\approx 0.1606.\\]
    </div>
</div>

<p>The next visualization shows the Poisson probability mass function \\(P(N(t) = k)\\) at a fixed time \\(t\\). Adjust \\(\\lambda\\) and \\(t\\) to see how the distribution changes.</p>

<div class="viz-placeholder" data-viz="ch16-viz-poisson-pmf"></div>
            `,
            visualizations: [
                {
                    id: 'ch16-viz-poisson-timeline',
                    title: 'Poisson Process on a Timeline',
                    description: 'Watch events arrive at random times and the step-function count N(t) grow.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, scale: 40, originX: 60, originY: 300});
                        var lambda = 2.0;
                        var events = [];
                        var maxT = 10;

                        function genExp(rate) {
                            return -Math.log(1 - Math.random()) / rate;
                        }

                        function generate() {
                            events = [];
                            var t = 0;
                            while (true) {
                                t += genExp(lambda);
                                if (t > maxT) break;
                                events.push(t);
                            }
                            draw();
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var leftX = 60;
                            var rightX = viz.width - 30;
                            var timelineY = 280;
                            var plotBottom = 280;
                            var plotTop = 40;
                            var scaleX = (rightX - leftX) / maxT;
                            var maxN = Math.max(events.length, 5);
                            var scaleY = (plotBottom - plotTop) / maxN;

                            // Axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.moveTo(leftX, plotBottom);
                            ctx.lineTo(rightX, plotBottom);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(leftX, plotBottom);
                            ctx.lineTo(leftX, plotTop - 10);
                            ctx.stroke();

                            // Axis labels
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var i = 0; i <= maxT; i++) {
                                var sx = leftX + i * scaleX;
                                ctx.fillText(i, sx, plotBottom + 5);
                                ctx.strokeStyle = viz.colors.grid;
                                ctx.lineWidth = 0.5;
                                ctx.beginPath();
                                ctx.moveTo(sx, plotBottom);
                                ctx.lineTo(sx, plotTop);
                                ctx.stroke();
                            }
                            ctx.textAlign = 'right';
                            ctx.textBaseline = 'middle';
                            for (var n = 0; n <= maxN; n++) {
                                var sy = plotBottom - n * scaleY;
                                ctx.fillStyle = viz.colors.text;
                                ctx.fillText(n, leftX - 8, sy);
                            }

                            ctx.fillStyle = viz.colors.white;
                            ctx.font = '13px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            viz.screenText('t', (leftX + rightX) / 2, plotBottom + 25, viz.colors.white, 13);
                            viz.screenText('N(t)', 25, (plotTop + plotBottom) / 2, viz.colors.white, 13);

                            // Step function N(t)
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            var prevX = leftX;
                            var prevN = 0;
                            ctx.moveTo(leftX, plotBottom);
                            for (var j = 0; j < events.length; j++) {
                                var ex = leftX + events[j] * scaleX;
                                var ey = plotBottom - prevN * scaleY;
                                ctx.lineTo(ex, ey);
                                prevN = j + 1;
                                var newY = plotBottom - prevN * scaleY;
                                ctx.lineTo(ex, newY);
                            }
                            ctx.lineTo(rightX, plotBottom - prevN * scaleY);
                            ctx.stroke();

                            // Event markers on timeline
                            for (var k = 0; k < events.length; k++) {
                                var mx = leftX + events[k] * scaleX;
                                ctx.fillStyle = viz.colors.orange;
                                ctx.beginPath();
                                ctx.arc(mx, plotBottom, 4, 0, Math.PI * 2);
                                ctx.fill();
                            }

                            // Info text
                            viz.screenText('Events: ' + events.length + '  |  Rate: ' + lambda.toFixed(1), viz.width / 2, 20, viz.colors.teal, 14);
                        }

                        VizEngine.createSlider(controls, 'Rate (lambda)', 0.5, 8, lambda, 0.5, function(v) {
                            lambda = v;
                            generate();
                        });
                        VizEngine.createButton(controls, 'Generate', generate);

                        generate();
                        return viz;
                    }
                },
                {
                    id: 'ch16-viz-poisson-pmf',
                    title: 'Poisson PMF P(N(t) = k)',
                    description: 'Adjust rate and time to see the Poisson distribution change shape.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 380, scale: 40, originX: 60, originY: 330});
                        var lambda = 3.0;
                        var t = 1.0;

                        function poissonPMF(k, mu) {
                            var logP = k * Math.log(mu) - mu;
                            for (var i = 2; i <= k; i++) logP -= Math.log(i);
                            return Math.exp(logP);
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var mu = lambda * t;
                            var maxK = Math.max(Math.ceil(mu + 4 * Math.sqrt(mu)), 15);
                            var leftX = 70;
                            var rightX = viz.width - 30;
                            var bottom = 320;
                            var top = 40;
                            var barW = Math.min(30, (rightX - leftX) / (maxK + 1) * 0.7);
                            var gap = (rightX - leftX) / (maxK + 1);

                            // Find max probability for scaling
                            var maxP = 0;
                            for (var k = 0; k <= maxK; k++) {
                                var p = poissonPMF(k, mu);
                                if (p > maxP) maxP = p;
                            }
                            if (maxP < 0.01) maxP = 0.01;
                            var scaleY = (bottom - top) / (maxP * 1.15);

                            // Axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.moveTo(leftX - 10, bottom);
                            ctx.lineTo(rightX, bottom);
                            ctx.stroke();

                            // Bars
                            for (var k2 = 0; k2 <= maxK; k2++) {
                                var p2 = poissonPMF(k2, mu);
                                var bx = leftX + k2 * gap;
                                var bh = p2 * scaleY;
                                ctx.fillStyle = viz.colors.blue + 'aa';
                                ctx.fillRect(bx - barW / 2, bottom - bh, barW, bh);
                                ctx.strokeStyle = viz.colors.blue;
                                ctx.lineWidth = 1;
                                ctx.strokeRect(bx - barW / 2, bottom - bh, barW, bh);

                                ctx.fillStyle = viz.colors.text;
                                ctx.font = '10px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.textBaseline = 'top';
                                ctx.fillText(k2, bx, bottom + 4);
                            }

                            viz.screenText('k', (leftX + rightX) / 2, bottom + 22, viz.colors.white, 13);
                            viz.screenText('Poisson(' + mu.toFixed(1) + ')  mean = ' + mu.toFixed(1), viz.width / 2, 20, viz.colors.teal, 14);
                        }

                        VizEngine.createSlider(controls, 'Rate (lambda)', 0.5, 10, lambda, 0.5, function(v) { lambda = v; draw(); });
                        VizEngine.createSlider(controls, 'Time t', 0.5, 5, t, 0.5, function(v) { t = v; draw(); });

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch16-ex01',
                    type: 'conceptual',
                    difficulty: 2,
                    question: 'Earthquakes in a region occur according to a Poisson process with rate 0.5 per week. Find the probability of exactly 3 earthquakes in a 4-week period.',
                    hint: 'The number of events in 4 weeks is Poisson with parameter lambda * t = 0.5 * 4 = 2.',
                    solution: 'N(4) ~ Poisson(2). So P(N(4) = 3) = (2^3 / 3!) * e^{-2} = (8/6) * e^{-2} = (4/3) * e^{-2} approximately 0.1804.'
                },
                {
                    id: 'ch16-ex02',
                    type: 'conceptual',
                    difficulty: 2,
                    question: 'Verify that the infinitesimal conditions P(N(h) = 1) = lambda*h + o(h) and P(N(h) >= 2) = o(h) hold for N(h) ~ Poisson(lambda*h).',
                    hint: 'Expand the Poisson PMF for k = 0, 1 and use Taylor expansion of e^{-lambda*h}.',
                    solution: 'P(N(h) = 0) = e^{-lambda*h} = 1 - lambda*h + O(h^2). P(N(h) = 1) = lambda*h * e^{-lambda*h} = lambda*h(1 - lambda*h + ...) = lambda*h + o(h). P(N(h) >= 2) = 1 - P(N(h)=0) - P(N(h)=1) = 1 - (1 - lambda*h + O(h^2)) - (lambda*h + o(h)) = O(h^2) = o(h).'
                },
                {
                    id: 'ch16-ex03',
                    type: 'conceptual',
                    difficulty: 3,
                    question: 'Show that if N(t) ~ Poisson(lambda*t) has independent and stationary increments, then the inter-arrival times T_k = S_k - S_{k-1} are i.i.d. Exp(lambda). (Prove for T_1.)',
                    hint: 'Compute P(T_1 > t) = P(N(t) = 0) and recognize the resulting distribution.',
                    solution: 'P(T_1 > t) = P(N(t) = 0) = e^{-lambda*t} for t >= 0. This is exactly the survival function of Exp(lambda). By the memoryless property and independent increments, subsequent inter-arrivals are also Exp(lambda) and independent of each other.'
                },
                {
                    id: 'ch16-ex04',
                    type: 'calculation',
                    difficulty: 2,
                    question: 'Messages arrive at a server as a Poisson process with rate 10 per minute. What is the expected number of messages in 5 minutes, and what is the variance?',
                    hint: 'For Poisson(mu), both mean and variance equal mu.',
                    solution: 'N(5) ~ Poisson(10 * 5) = Poisson(50). E[N(5)] = 50, Var(N(5)) = 50.'
                }
            ]
        },

        // ===== Section 2: Properties of the Poisson Process =====
        {
            id: 'ch16-sec02',
            title: 'Properties of the Poisson Process',
            content: `
<h2>Properties of the Poisson Process</h2>

<div class="env-block intuition">
    <div class="env-title">Intuition</div>
    <div class="env-body">
        <p>The Poisson process has a remarkably rich structure. Its independent increments mean the future is independent of the past given the present. The order statistics property reveals a beautiful connection: given that \\(n\\) events occurred in \\([0,t]\\), their arrival times are distributed like the order statistics of \\(n\\) i.i.d. \\(\\operatorname{Uniform}(0,t)\\) random variables. In other words, conditional on the total count, the events are "uniformly scattered" across the interval.</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 16.7 (Moments of the Poisson Process)</div>
    <div class="env-body">
        <p>If \\(\\{N(t)\\}\\) is a Poisson process with rate \\(\\lambda\\), then:</p>
        <ol>
            <li>\\(E[N(t)] = \\lambda t\\);</li>
            <li>\\(\\operatorname{Var}(N(t)) = \\lambda t\\);</li>
            <li>\\(\\operatorname{Cov}(N(s), N(t)) = \\lambda \\min(s,t)\\) for \\(s, t \\geq 0\\).</li>
        </ol>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof of (3)</div>
    <div class="env-body">
        <p>Assume \\(s \\leq t\\). Write \\(N(t) = N(s) + (N(t) - N(s))\\). Since \\(N(s)\\) and \\(N(t) - N(s)\\) are independent,</p>
        \\[\\operatorname{Cov}(N(s), N(t)) = \\operatorname{Cov}(N(s), N(s) + (N(t)-N(s))) = \\operatorname{Var}(N(s)) + \\operatorname{Cov}(N(s), N(t)-N(s)).\\]
        <p>By independent increments, \\(\\operatorname{Cov}(N(s), N(t)-N(s)) = 0\\), so \\(\\operatorname{Cov}(N(s), N(t)) = \\operatorname{Var}(N(s)) = \\lambda s = \\lambda \\min(s,t)\\).</p>
        <div class="qed">&#8718;</div>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 16.8 (Order Statistics Property)</div>
    <div class="env-body">
        <p>Let \\(\\{N(t)\\}\\) be a Poisson process with rate \\(\\lambda\\), and let \\(S_1, S_2, \\ldots\\) be the arrival times. Given \\(N(t) = n\\), the joint density of \\((S_1, S_2, \\ldots, S_n)\\) is</p>
        \\[f_{S_1,\\ldots,S_n \\mid N(t)=n}(s_1, \\ldots, s_n) = \\frac{n!}{t^n}, \\quad 0 < s_1 < s_2 < \\cdots < s_n < t.\\]
        <p>This is precisely the joint density of the order statistics of \\(n\\) i.i.d. \\(\\operatorname{Uniform}(0,t)\\) random variables.</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>For small \\(\\epsilon > 0\\), the probability of having exactly one event in each of \\(n\\) tiny intervals \\([s_i, s_i + \\epsilon)\\) and no events elsewhere in \\([0,t]\\) is approximately</p>
        \\[(\\lambda \\epsilon)^n e^{-\\lambda t}.\\]
        <p>Dividing by \\(P(N(t) = n) = (\\lambda t)^n e^{-\\lambda t} / n!\\) and taking \\(\\epsilon \\to 0\\), we obtain the conditional density \\(n!/t^n\\) on the region \\(0 < s_1 < \\cdots < s_n < t\\).</p>
        <div class="qed">&#8718;</div>
    </div>
</div>

<div class="env-block corollary">
    <div class="env-title">Corollary 16.9</div>
    <div class="env-body">
        <p>Given \\(N(t) = n\\), the conditional expectation of \\(S_k\\) (the \\(k\\)-th arrival time) is \\(E[S_k \\mid N(t) = n] = kt/(n+1)\\).</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 16.10</div>
    <div class="env-body">
        <p>Suppose \\(N(10) = 4\\) (4 events in the interval \\([0,10]\\)). The conditional expected arrival times are \\(S_1 = 2, S_2 = 4, S_3 = 6, S_4 = 8\\), evenly spaced as predicted by the order statistics of uniform random variables.</p>
    </div>
</div>
            `,
            visualizations: [],
            exercises: [
                {
                    id: 'ch16-ex05',
                    type: 'calculation',
                    difficulty: 2,
                    question: 'For a Poisson process with rate lambda = 5, compute Cov(N(2), N(7)).',
                    hint: 'Cov(N(s), N(t)) = lambda * min(s, t).',
                    solution: 'Cov(N(2), N(7)) = lambda * min(2, 7) = 5 * 2 = 10.'
                },
                {
                    id: 'ch16-ex06',
                    type: 'conceptual',
                    difficulty: 3,
                    question: 'Given that N(6) = 3, find the conditional density of S_1 (the first arrival time) and compute E[S_1 | N(6) = 3].',
                    hint: 'By the order statistics property, S_1 | N(6)=3 is the minimum of 3 i.i.d. Uniform(0,6) variables.',
                    solution: 'The conditional density of S_1 given N(6)=3 is f(s) = 3(6 - s)^2 / 6^3 for 0 < s < 6 (density of the first order statistic of 3 i.i.d. Uniform(0,6) variables). The conditional expectation is E[S_1 | N(6)=3] = 6/(3+1) = 1.5.'
                },
                {
                    id: 'ch16-ex07',
                    type: 'proof',
                    difficulty: 3,
                    question: 'Show that the Poisson process has the Markov property: P(N(t+s) = j | N(u), 0 <= u <= s) = P(N(t+s) = j | N(s)) for all j and t > 0.',
                    hint: 'Use independent increments: N(t+s) - N(s) is independent of {N(u) : u <= s}.',
                    solution: 'Write N(t+s) = N(s) + (N(t+s) - N(s)). By independent increments, N(t+s) - N(s) is independent of {N(u) : 0 <= u <= s}. Therefore the conditional distribution of N(t+s) given the full history up to time s depends only on N(s), which is the Markov property.'
                }
            ]
        },

        // ===== Section 3: Inter-arrival and Waiting Times =====
        {
            id: 'ch16-sec03',
            title: 'Inter-arrival and Waiting Times',
            content: `
<h2>Inter-arrival and Waiting Times</h2>

<div class="env-block intuition">
    <div class="env-title">Intuition</div>
    <div class="env-body">
        <p>The times between consecutive events in a Poisson process (inter-arrival times) are exponentially distributed, reflecting the "memoryless" nature of the process. The total waiting time for the \\(n\\)-th event is a Gamma random variable, since it is the sum of \\(n\\) independent exponentials. The memoryless property is what makes the Poisson process so tractable: no matter how long you have been waiting, the time until the next event always has the same distribution.</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 16.11 (Exponential Inter-arrivals)</div>
    <div class="env-body">
        <p>Let \\(\\{N(t)\\}\\) be a Poisson process with rate \\(\\lambda\\). The inter-arrival times \\(T_k = S_k - S_{k-1}\\) (where \\(S_0 = 0\\)) are i.i.d. \\(\\operatorname{Exp}(\\lambda)\\) random variables with density</p>
        \\[f_{T}(t) = \\lambda e^{-\\lambda t}, \\quad t \\geq 0.\\]
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 16.12 (Memoryless Property)</div>
    <div class="env-body">
        <p>The exponential distribution is the <strong>only</strong> continuous distribution with the memoryless property: for \\(T \\sim \\operatorname{Exp}(\\lambda)\\) and \\(s, t > 0\\),</p>
        \\[P(T > s + t \\mid T > s) = P(T > t).\\]
        <p>Conversely, if a positive continuous random variable \\(T\\) satisfies this relation, then \\(T \\sim \\operatorname{Exp}(\\lambda)\\) for some \\(\\lambda > 0\\).</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>For \\(T \\sim \\operatorname{Exp}(\\lambda)\\),</p>
        \\[P(T > s+t \\mid T > s) = \\frac{P(T > s+t)}{P(T > s)} = \\frac{e^{-\\lambda(s+t)}}{e^{-\\lambda s}} = e^{-\\lambda t} = P(T > t).\\]
        <p>For the converse, let \\(g(t) = P(T > t)\\). The memoryless property gives \\(g(s+t) = g(s)g(t)\\) for all \\(s,t > 0\\). The only continuous solution with \\(g(0) = 1\\) and \\(g(t) \\to 0\\) as \\(t \\to \\infty\\) is \\(g(t) = e^{-\\lambda t}\\) for some \\(\\lambda > 0\\).</p>
        <div class="qed">&#8718;</div>
    </div>
</div>

<p>The visualization below demonstrates the memoryless property. Given that no event has occurred by time \\(s\\), the remaining wait has the same exponential distribution, regardless of \\(s\\).</p>

<div class="viz-placeholder" data-viz="ch16-viz-memoryless"></div>

<div class="env-block theorem">
    <div class="env-title">Theorem 16.13 (Gamma Waiting Times)</div>
    <div class="env-body">
        <p>The \\(n\\)-th arrival time \\(S_n = T_1 + T_2 + \\cdots + T_n\\) has the Gamma distribution:</p>
        \\[S_n \\sim \\operatorname{Gamma}(n, \\lambda),\\]
        <p>with density</p>
        \\[f_{S_n}(t) = \\frac{\\lambda^n t^{n-1}}{(n-1)!} e^{-\\lambda t}, \\quad t \\geq 0.\\]
        <p>The mean and variance are \\(E[S_n] = n/\\lambda\\) and \\(\\operatorname{Var}(S_n) = n/\\lambda^2\\).</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>Since \\(S_n = T_1 + \\cdots + T_n\\) is the sum of \\(n\\) i.i.d. \\(\\operatorname{Exp}(\\lambda)\\) random variables, we compute the moment generating function:</p>
        \\[M_{S_n}(\\theta) = \\left(\\frac{\\lambda}{\\lambda - \\theta}\\right)^n, \\quad \\theta < \\lambda,\\]
        <p>which is the MGF of \\(\\operatorname{Gamma}(n, \\lambda)\\). By uniqueness of MGFs, \\(S_n \\sim \\operatorname{Gamma}(n, \\lambda)\\).</p>
        <div class="qed">&#8718;</div>
    </div>
</div>

<p>The visualization below shows the inter-arrival time distribution and the Gamma density for \\(S_n\\).</p>

<div class="viz-placeholder" data-viz="ch16-viz-interarrival-gamma"></div>

<div class="env-block example">
    <div class="env-title">Example 16.14</div>
    <div class="env-body">
        <p>Buses arrive at a stop as a Poisson process with rate \\(\\lambda = 4\\) per hour. The expected waiting time for the first bus is \\(E[T_1] = 1/4\\) hour = 15 minutes. The expected time until the 3rd bus is \\(E[S_3] = 3/4\\) hour = 45 minutes, with standard deviation \\(\\sqrt{3}/4 \\approx 0.433\\) hours \\(\\approx 26\\) minutes.</p>
    </div>
</div>

<div class="env-block warning">
    <div class="env-title">Warning (Inspection Paradox)</div>
    <div class="env-body">
        <p>If you arrive at a random time \\(t\\) and ask "how long until the next event?", the expected wait is \\(1/\\lambda\\) by the memoryless property. However, the total length of the inter-arrival interval containing \\(t\\) has expected value \\(2/\\lambda\\), not \\(1/\\lambda\\). This is the <strong>inspection paradox</strong> (or bus paradox): you are more likely to arrive during a long inter-arrival interval than a short one, biasing the observed interval length upward.</p>
    </div>
</div>
            `,
            visualizations: [
                {
                    id: 'ch16-viz-memoryless',
                    title: 'Memoryless Property of the Exponential',
                    description: 'Given survival past time s, the remaining lifetime distribution is unchanged.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 380, scale: 50, originX: 70, originY: 300});
                        var lambda = 1.5;
                        var s = 1.0;

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var leftX = 70;
                            var rightX = viz.width - 30;
                            var bottom = 300;
                            var top = 40;
                            var maxTDisp = 5;
                            var scaleX = (rightX - leftX) / maxTDisp;
                            var maxDens = lambda;
                            var scaleY = (bottom - top) / (maxDens * 1.2);

                            // Axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.moveTo(leftX, bottom);
                            ctx.lineTo(rightX, bottom);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(leftX, bottom);
                            ctx.lineTo(leftX, top);
                            ctx.stroke();

                            // Full Exp density
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var i = 0; i <= 300; i++) {
                                var tt = maxTDisp * i / 300;
                                var fx = leftX + tt * scaleX;
                                var fy = bottom - lambda * Math.exp(-lambda * tt) * scaleY;
                                if (i === 0) ctx.moveTo(fx, fy);
                                else ctx.lineTo(fx, fy);
                            }
                            ctx.stroke();

                            // Conditional density (shifted)
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 2;
                            ctx.setLineDash([6, 4]);
                            ctx.beginPath();
                            var condNorm = Math.exp(-lambda * s);
                            for (var j = 0; j <= 300; j++) {
                                var tt2 = s + (maxTDisp - s) * j / 300;
                                if (tt2 < s) continue;
                                var fx2 = leftX + tt2 * scaleX;
                                var condDens = lambda * Math.exp(-lambda * tt2) / condNorm;
                                var fy2 = bottom - condDens * scaleY;
                                if (j === 0) ctx.moveTo(fx2, fy2);
                                else ctx.lineTo(fx2, fy2);
                            }
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Vertical line at s
                            var sx = leftX + s * scaleX;
                            ctx.strokeStyle = viz.colors.red;
                            ctx.lineWidth = 1;
                            ctx.setLineDash([4, 3]);
                            ctx.beginPath();
                            ctx.moveTo(sx, bottom);
                            ctx.lineTo(sx, top);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Labels
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var tick = 0; tick <= maxTDisp; tick++) {
                                ctx.fillText(tick, leftX + tick * scaleX, bottom + 4);
                            }

                            viz.screenText('t', (leftX + rightX) / 2, bottom + 22, viz.colors.white, 13);
                            viz.screenText('f(t | T > s)', rightX - 70, top + 15, viz.colors.orange, 12);
                            viz.screenText('f(t)', rightX - 70, top + 35, viz.colors.blue, 12);
                            viz.screenText('s = ' + s.toFixed(1), sx, bottom + 18, viz.colors.red, 11);
                            viz.screenText('Memoryless: conditional density (shifted back) equals original', viz.width / 2, 18, viz.colors.teal, 12);
                        }

                        VizEngine.createSlider(controls, 'lambda', 0.5, 4, lambda, 0.5, function(v) { lambda = v; draw(); });
                        VizEngine.createSlider(controls, 's (survived)', 0, 3, s, 0.1, function(v) { s = v; draw(); });

                        draw();
                        return viz;
                    }
                },
                {
                    id: 'ch16-viz-interarrival-gamma',
                    title: 'Inter-arrival (Exponential) and Waiting Time (Gamma) Densities',
                    description: 'Compare Exp(lambda) density with Gamma(n, lambda) for different n.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 380, scale: 40, originX: 70, originY: 320});
                        var lambda = 2.0;
                        var n = 3;

                        function gammaLogDensity(t, nn, lam) {
                            if (t <= 0) return -Infinity;
                            var logVal = nn * Math.log(lam) + (nn - 1) * Math.log(t) - lam * t;
                            for (var i = 1; i < nn; i++) logVal -= Math.log(i);
                            return logVal;
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var leftX = 70;
                            var rightX = viz.width - 30;
                            var bottom = 320;
                            var top = 40;
                            var maxTDisp = 8;
                            var scaleX = (rightX - leftX) / maxTDisp;

                            // Find max density for scaling
                            var maxDens = 0;
                            for (var i = 0; i <= 400; i++) {
                                var tt = maxTDisp * i / 400;
                                if (tt <= 0) continue;
                                var d1 = lambda * Math.exp(-lambda * tt);
                                var d2 = Math.exp(gammaLogDensity(tt, n, lambda));
                                maxDens = Math.max(maxDens, d1, d2);
                            }
                            if (maxDens < 0.01) maxDens = 0.01;
                            var scaleY = (bottom - top) / (maxDens * 1.15);

                            // Axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.moveTo(leftX, bottom);
                            ctx.lineTo(rightX, bottom);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(leftX, bottom);
                            ctx.lineTo(leftX, top);
                            ctx.stroke();

                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var tick = 0; tick <= maxTDisp; tick++) {
                                ctx.fillText(tick, leftX + tick * scaleX, bottom + 4);
                            }

                            // Exp density
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var j = 0; j <= 400; j++) {
                                var t1 = maxTDisp * j / 400;
                                var fx1 = leftX + t1 * scaleX;
                                var fy1 = bottom - lambda * Math.exp(-lambda * t1) * scaleY;
                                if (j === 0) ctx.moveTo(fx1, fy1);
                                else ctx.lineTo(fx1, fy1);
                            }
                            ctx.stroke();

                            // Gamma density
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            var started = false;
                            for (var k = 0; k <= 400; k++) {
                                var t2 = maxTDisp * k / 400;
                                if (t2 <= 0.001) continue;
                                var fx2 = leftX + t2 * scaleX;
                                var fy2 = bottom - Math.exp(gammaLogDensity(t2, n, lambda)) * scaleY;
                                if (!started) { ctx.moveTo(fx2, fy2); started = true; }
                                else ctx.lineTo(fx2, fy2);
                            }
                            ctx.stroke();

                            // Mean lines
                            var meanExp = 1 / lambda;
                            var meanGamma = n / lambda;
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 1;
                            ctx.setLineDash([4, 3]);
                            ctx.beginPath();
                            ctx.moveTo(leftX + meanExp * scaleX, bottom);
                            ctx.lineTo(leftX + meanExp * scaleX, top);
                            ctx.stroke();
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.beginPath();
                            ctx.moveTo(leftX + meanGamma * scaleX, bottom);
                            ctx.lineTo(leftX + meanGamma * scaleX, top);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            viz.screenText('t', (leftX + rightX) / 2, bottom + 22, viz.colors.white, 13);
                            viz.screenText('Exp(' + lambda.toFixed(1) + ') inter-arrival', viz.width / 2 - 100, 18, viz.colors.blue, 12);
                            viz.screenText('Gamma(' + n + ', ' + lambda.toFixed(1) + ') waiting time S_' + n, viz.width / 2 + 100, 18, viz.colors.orange, 12);
                        }

                        VizEngine.createSlider(controls, 'lambda', 0.5, 5, lambda, 0.5, function(v) { lambda = v; draw(); });
                        VizEngine.createSlider(controls, 'n (arrivals)', 1, 10, n, 1, function(v) { n = Math.round(v); draw(); });

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch16-ex08',
                    type: 'calculation',
                    difficulty: 2,
                    question: 'In a Poisson process with rate lambda = 3, find P(T_1 > 0.5) and E[T_1].',
                    hint: 'T_1 ~ Exp(3). Use the survival function P(T > t) = e^{-lambda*t}.',
                    solution: 'P(T_1 > 0.5) = e^{-3(0.5)} = e^{-1.5} approximately 0.2231. E[T_1] = 1/3.'
                },
                {
                    id: 'ch16-ex09',
                    type: 'calculation',
                    difficulty: 3,
                    question: 'Emails arrive as a Poisson process with rate 6 per hour. Find the probability that the 4th email arrives within the first hour.',
                    hint: 'P(S_4 <= 1) = P(N(1) >= 4). Use the Poisson CDF with mu = 6.',
                    solution: 'P(S_4 <= 1) = P(N(1) >= 4) = 1 - P(N(1) <= 3) = 1 - e^{-6}(1 + 6 + 18 + 36) = 1 - 61e^{-6} approximately 1 - 0.1512 = 0.8488.'
                },
                {
                    id: 'ch16-ex10',
                    type: 'proof',
                    difficulty: 3,
                    question: 'Prove the inspection paradox: if you arrive at an arbitrary time t_0 in a Poisson process with rate lambda, the expected length of the inter-arrival interval containing t_0 is 2/lambda, not 1/lambda.',
                    hint: 'Let A be the time since the last event and B the time until the next. By memorylessness, B ~ Exp(lambda). For A, use the order statistics property.',
                    solution: 'The time B until the next event is Exp(lambda) by the memoryless property, so E[B] = 1/lambda. Given that the last event before t_0 occurred at time t_0 - a, the "age" A also has E[A] = 1/lambda by stationarity. The total interval length is A + B, so E[A + B] = 2/lambda. The paradox arises because size-biased sampling selects longer intervals with higher probability.'
                },
                {
                    id: 'ch16-ex11',
                    type: 'calculation',
                    difficulty: 2,
                    question: 'Find the variance of the time until the 5th arrival in a Poisson process with rate lambda = 2.',
                    hint: 'S_5 ~ Gamma(5, 2). Use Var(S_n) = n/lambda^2.',
                    solution: 'Var(S_5) = 5/2^2 = 5/4 = 1.25.'
                }
            ]
        },

        // ===== Section 4: Thinning and Superposition =====
        {
            id: 'ch16-sec04',
            title: 'Thinning and Superposition',
            content: `
<h2>Thinning and Superposition</h2>

<div class="env-block intuition">
    <div class="env-title">Intuition</div>
    <div class="env-body">
        <p>Two fundamental operations on Poisson processes are <strong>thinning</strong> (splitting) and <strong>superposition</strong> (merging). In thinning, each event is independently classified into one of several types, producing independent Poisson sub-processes. In superposition, merging independent Poisson processes yields another Poisson process whose rate is the sum of the individual rates. These operations are the workhorses of applied probability modeling.</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 16.15 (Thinning / Coloring Theorem)</div>
    <div class="env-body">
        <p>Let \\(\\{N(t)\\}\\) be a Poisson process with rate \\(\\lambda\\). Suppose each event is independently classified as type \\(i\\) with probability \\(p_i\\), where \\(p_1 + p_2 + \\cdots + p_k = 1\\). Let \\(N_i(t)\\) count the type-\\(i\\) events in \\([0,t]\\). Then:</p>
        <ol>
            <li>Each \\(\\{N_i(t)\\}\\) is a Poisson process with rate \\(\\lambda_i = \\lambda p_i\\);</li>
            <li>The processes \\(\\{N_1(t)\\}, \\{N_2(t)\\}, \\ldots, \\{N_k(t)\\}\\) are mutually independent.</li>
        </ol>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof sketch</div>
    <div class="env-body">
        <p>Fix disjoint time intervals. The counts in different intervals are independent by the independent increments of the original process. For a single interval of length \\(t\\), given \\(N(t) = n\\), each event is independently type \\(i\\) with probability \\(p_i\\), so</p>
        \\[(N_1(t), \\ldots, N_k(t)) \\mid N(t)=n \\sim \\operatorname{Multinomial}(n, p_1, \\ldots, p_k).\\]
        <p>Unconditioning over \\(N(t) \\sim \\operatorname{Poisson}(\\lambda t)\\), one can show that the \\(N_i(t)\\) are independent Poisson random variables with parameters \\(\\lambda p_i t\\). The same argument extends to collections of disjoint intervals, giving independent Poisson processes.</p>
        <div class="qed">&#8718;</div>
    </div>
</div>

<p>The visualization below demonstrates thinning. Events from a Poisson process are randomly colored red or blue, producing two independent sub-processes.</p>

<div class="viz-placeholder" data-viz="ch16-viz-thinning"></div>

<div class="env-block example">
    <div class="env-title">Example 16.16</div>
    <div class="env-body">
        <p>Calls to a help desk arrive as a Poisson process at rate 20 per hour. Each call is independently about billing (40%), technical issues (35%), or general inquiries (25%). Then billing calls form a Poisson process of rate \\(20 \\times 0.4 = 8\\), technical calls at rate \\(7\\), and general inquiries at rate \\(5\\), and these three processes are independent.</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 16.17 (Superposition)</div>
    <div class="env-body">
        <p>Let \\(\\{N_1(t)\\}\\) and \\(\\{N_2(t)\\}\\) be independent Poisson processes with rates \\(\\lambda_1\\) and \\(\\lambda_2\\), respectively. Then \\(\\{N(t)\\} = \\{N_1(t) + N_2(t)\\}\\) is a Poisson process with rate \\(\\lambda_1 + \\lambda_2\\).</p>
        <p>More generally, the superposition of \\(k\\) independent Poisson processes with rates \\(\\lambda_1, \\ldots, \\lambda_k\\) is a Poisson process with rate \\(\\lambda_1 + \\cdots + \\lambda_k\\).</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>The merged process \\(N(t) = N_1(t) + N_2(t)\\) clearly satisfies \\(N(0) = 0\\) and has independent increments (since \\(N_1\\) and \\(N_2\\) are independent with independent increments). For any interval of length \\(t\\),</p>
        \\[N(s+t) - N(s) = (N_1(s+t)-N_1(s)) + (N_2(s+t)-N_2(s)).\\]
        <p>The sum of independent \\(\\operatorname{Poisson}(\\lambda_1 t)\\) and \\(\\operatorname{Poisson}(\\lambda_2 t)\\) random variables is \\(\\operatorname{Poisson}((\\lambda_1+\\lambda_2)t)\\), which can be verified via moment generating functions.</p>
        <div class="qed">&#8718;</div>
    </div>
</div>

<p>The following visualization shows two independent Poisson processes being merged into one.</p>

<div class="viz-placeholder" data-viz="ch16-viz-superposition"></div>

<div class="env-block corollary">
    <div class="env-title">Corollary 16.18</div>
    <div class="env-body">
        <p>If \\(\\{N_1(t)\\}\\) and \\(\\{N_2(t)\\}\\) are independent Poisson processes with rates \\(\\lambda_1\\) and \\(\\lambda_2\\), and an event occurs in the merged process at some time \\(t\\), then the probability it came from process 1 is \\(\\lambda_1/(\\lambda_1 + \\lambda_2)\\).</p>
    </div>
</div>

<div class="env-block proposition">
    <div class="env-title">Proposition 16.19 (Competing Exponentials)</div>
    <div class="env-body">
        <p>Let \\(T_1 \\sim \\operatorname{Exp}(\\lambda_1)\\) and \\(T_2 \\sim \\operatorname{Exp}(\\lambda_2)\\) be independent. Then:</p>
        <ol>
            <li>\\(\\min(T_1, T_2) \\sim \\operatorname{Exp}(\\lambda_1 + \\lambda_2)\\);</li>
            <li>\\(P(T_1 < T_2) = \\lambda_1/(\\lambda_1 + \\lambda_2)\\);</li>
            <li>The event \\(\\{T_1 < T_2\\}\\) is independent of \\(\\min(T_1, T_2)\\).</li>
        </ol>
    </div>
</div>
            `,
            visualizations: [
                {
                    id: 'ch16-viz-thinning',
                    title: 'Thinning a Poisson Process',
                    description: 'Each event is independently colored red (probability p) or blue (probability 1-p).',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 380, scale: 40, originX: 60, originY: 200});
                        var lambda = 3.0;
                        var p = 0.4;
                        var events = [];
                        var maxT = 10;

                        function genExp(rate) {
                            return -Math.log(1 - Math.random()) / rate;
                        }

                        function generate() {
                            events = [];
                            var t = 0;
                            while (true) {
                                t += genExp(lambda);
                                if (t > maxT) break;
                                events.push({time: t, type: Math.random() < p ? 'red' : 'blue'});
                            }
                            draw();
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var leftX = 60;
                            var rightX = viz.width - 30;
                            var scaleX = (rightX - leftX) / maxT;
                            var yAll = 80;
                            var yRed = 200;
                            var yBlue = 310;

                            // Labels
                            viz.screenText('Original (rate ' + lambda.toFixed(1) + ')', leftX + 100, yAll - 25, viz.colors.white, 13);
                            viz.screenText('Type Red (rate ' + (lambda * p).toFixed(1) + ')', leftX + 100, yRed - 25, viz.colors.red, 13);
                            viz.screenText('Type Blue (rate ' + (lambda * (1 - p)).toFixed(1) + ')', leftX + 100, yBlue - 25, viz.colors.blue, 13);

                            // Timelines
                            var yLines = [yAll, yRed, yBlue];
                            var lineColors = [viz.colors.axis, viz.colors.red + '66', viz.colors.blue + '66'];
                            for (var l = 0; l < 3; l++) {
                                ctx.strokeStyle = lineColors[l];
                                ctx.lineWidth = 1.5;
                                ctx.beginPath();
                                ctx.moveTo(leftX, yLines[l]);
                                ctx.lineTo(rightX, yLines[l]);
                                ctx.stroke();

                                ctx.fillStyle = viz.colors.text;
                                ctx.font = '10px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.textBaseline = 'top';
                                for (var tick = 0; tick <= maxT; tick++) {
                                    ctx.fillText(tick, leftX + tick * scaleX, yLines[l] + 3);
                                }
                            }

                            // Events
                            for (var i = 0; i < events.length; i++) {
                                var ex = leftX + events[i].time * scaleX;
                                var col = events[i].type === 'red' ? viz.colors.red : viz.colors.blue;

                                // On original timeline
                                ctx.fillStyle = col;
                                ctx.beginPath();
                                ctx.arc(ex, yAll, 5, 0, Math.PI * 2);
                                ctx.fill();

                                // On sub-process timeline
                                var subY = events[i].type === 'red' ? yRed : yBlue;
                                ctx.fillStyle = col;
                                ctx.beginPath();
                                ctx.arc(ex, subY, 5, 0, Math.PI * 2);
                                ctx.fill();

                                // Connecting line
                                ctx.strokeStyle = col + '44';
                                ctx.lineWidth = 0.8;
                                ctx.setLineDash([3, 3]);
                                ctx.beginPath();
                                ctx.moveTo(ex, yAll + 6);
                                ctx.lineTo(ex, subY - 6);
                                ctx.stroke();
                                ctx.setLineDash([]);
                            }

                            var nRed = events.filter(function(e) { return e.type === 'red'; }).length;
                            var nBlue = events.length - nRed;
                            viz.screenText('Total: ' + events.length + '  Red: ' + nRed + '  Blue: ' + nBlue, viz.width / 2, 18, viz.colors.teal, 12);
                        }

                        VizEngine.createSlider(controls, 'lambda', 1, 8, lambda, 0.5, function(v) { lambda = v; generate(); });
                        VizEngine.createSlider(controls, 'p (red prob)', 0.1, 0.9, p, 0.05, function(v) { p = v; generate(); });
                        VizEngine.createButton(controls, 'Generate', generate);

                        generate();
                        return viz;
                    }
                },
                {
                    id: 'ch16-viz-superposition',
                    title: 'Superposition of Two Poisson Processes',
                    description: 'Two independent Poisson processes merge into one with the sum of rates.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 380, scale: 40, originX: 60, originY: 200});
                        var lambda1 = 2.0;
                        var lambda2 = 3.0;
                        var events1 = [];
                        var events2 = [];
                        var maxT = 10;

                        function genExp(rate) {
                            return -Math.log(1 - Math.random()) / rate;
                        }

                        function generate() {
                            events1 = [];
                            events2 = [];
                            var t1 = 0;
                            while (true) {
                                t1 += genExp(lambda1);
                                if (t1 > maxT) break;
                                events1.push(t1);
                            }
                            var t2 = 0;
                            while (true) {
                                t2 += genExp(lambda2);
                                if (t2 > maxT) break;
                                events2.push(t2);
                            }
                            draw();
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var leftX = 60;
                            var rightX = viz.width - 30;
                            var scaleX = (rightX - leftX) / maxT;
                            var y1 = 80;
                            var y2 = 190;
                            var yMerge = 310;

                            viz.screenText('Process 1 (rate ' + lambda1.toFixed(1) + ')', leftX + 120, y1 - 25, viz.colors.blue, 13);
                            viz.screenText('Process 2 (rate ' + lambda2.toFixed(1) + ')', leftX + 120, y2 - 25, viz.colors.orange, 13);
                            viz.screenText('Merged (rate ' + (lambda1 + lambda2).toFixed(1) + ')', leftX + 120, yMerge - 25, viz.colors.green, 13);

                            var yLines = [y1, y2, yMerge];
                            var lineColors = [viz.colors.blue + '66', viz.colors.orange + '66', viz.colors.green + '66'];
                            for (var l = 0; l < 3; l++) {
                                ctx.strokeStyle = lineColors[l];
                                ctx.lineWidth = 1.5;
                                ctx.beginPath();
                                ctx.moveTo(leftX, yLines[l]);
                                ctx.lineTo(rightX, yLines[l]);
                                ctx.stroke();

                                ctx.fillStyle = viz.colors.text;
                                ctx.font = '10px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.textBaseline = 'top';
                                for (var tick = 0; tick <= maxT; tick++) {
                                    ctx.fillText(tick, leftX + tick * scaleX, yLines[l] + 3);
                                }
                            }

                            // Process 1 events
                            for (var i = 0; i < events1.length; i++) {
                                var ex1 = leftX + events1[i] * scaleX;
                                ctx.fillStyle = viz.colors.blue;
                                ctx.beginPath();
                                ctx.arc(ex1, y1, 5, 0, Math.PI * 2);
                                ctx.fill();
                                ctx.beginPath();
                                ctx.arc(ex1, yMerge, 5, 0, Math.PI * 2);
                                ctx.fill();
                            }

                            // Process 2 events
                            for (var j = 0; j < events2.length; j++) {
                                var ex2 = leftX + events2[j] * scaleX;
                                ctx.fillStyle = viz.colors.orange;
                                ctx.beginPath();
                                ctx.arc(ex2, y2, 5, 0, Math.PI * 2);
                                ctx.fill();
                                ctx.beginPath();
                                ctx.arc(ex2, yMerge, 5, 0, Math.PI * 2);
                                ctx.fill();
                            }

                            viz.screenText('P1: ' + events1.length + '  P2: ' + events2.length + '  Merged: ' + (events1.length + events2.length), viz.width / 2, 18, viz.colors.teal, 12);
                        }

                        VizEngine.createSlider(controls, 'lambda_1', 0.5, 6, lambda1, 0.5, function(v) { lambda1 = v; generate(); });
                        VizEngine.createSlider(controls, 'lambda_2', 0.5, 6, lambda2, 0.5, function(v) { lambda2 = v; generate(); });
                        VizEngine.createButton(controls, 'Generate', generate);

                        generate();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch16-ex12',
                    type: 'calculation',
                    difficulty: 2,
                    question: 'Photons arrive at a detector as a Poisson process with rate 100 per second. Each photon is independently detected with probability 0.7. What is the rate of detected photons, and what is P(exactly 3 detected in 0.1 seconds)?',
                    hint: 'Thinning: detected photons form a Poisson process with rate 100 * 0.7 = 70.',
                    solution: 'Detected photons form a Poisson process with rate 70 per second. In 0.1 seconds, the count is Poisson(7). P(X = 3) = 7^3 * e^{-7} / 3! = 343 * e^{-7} / 6 approximately 0.0521.'
                },
                {
                    id: 'ch16-ex13',
                    type: 'conceptual',
                    difficulty: 3,
                    question: 'Two independent sources send packets to a router at rates 5 and 8 packets per millisecond (both Poisson). A packet just arrived. What is the probability it came from source 1? What is the expected time until the next packet from any source?',
                    hint: 'Use the superposition property and competing exponentials.',
                    solution: 'P(from source 1) = 5/(5+8) = 5/13 approximately 0.385. The merged process has rate 13. The expected time until the next packet is 1/13 ms approximately 0.077 ms.'
                },
                {
                    id: 'ch16-ex14',
                    type: 'proof',
                    difficulty: 4,
                    question: 'Prove the thinning theorem for k = 2: if each event of a Poisson(lambda) process is type 1 with probability p and type 2 with probability 1-p, then N_1(t) and N_2(t) are independent Poisson random variables.',
                    hint: 'Compute the joint PGF E[s^{N_1(t)} * u^{N_2(t)}] by conditioning on N(t).',
                    solution: 'E[s^{N_1} u^{N_2}] = E[E[s^{N_1} u^{N_2} | N(t)]] = sum_{n=0}^{inf} E[s^{N_1} u^{n-N_1} | N(t)=n] * P(N(t)=n). Given N(t)=n, N_1 ~ Bin(n,p), so E[s^{N_1} u^{n-N_1} | N(t)=n] = (ps + (1-p)u)^n. Then the sum equals exp(lambda*t*(ps + (1-p)u - 1)) = exp(lambda*p*t*(s-1)) * exp(lambda*(1-p)*t*(u-1)), which is the product of PGFs of Poisson(lambda*p*t) and Poisson(lambda*(1-p)*t). Factorization of the joint PGF implies independence.'
                }
            ]
        },

        // ===== Section 5: Compound and Non-homogeneous Poisson Processes =====
        {
            id: 'ch16-sec05',
            title: 'Compound and Non-homogeneous Poisson Processes',
            content: `
<h2>Compound and Non-homogeneous Poisson Processes</h2>

<div class="env-block intuition">
    <div class="env-title">Intuition</div>
    <div class="env-body">
        <p>The standard Poisson process counts unit events at a constant rate. Two natural generalizations lift these constraints. A <strong>compound Poisson process</strong> allows each event to carry a random "size" (modeling, e.g., insurance claims or stock price jumps). A <strong>non-homogeneous Poisson process</strong> allows the rate to vary with time (e.g., higher call volumes during business hours). Both retain the independence structure that makes Poisson processes analytically tractable.</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition 16.20 (Compound Poisson Process)</div>
    <div class="env-body">
        <p>Let \\(\\{N(t)\\}\\) be a Poisson process with rate \\(\\lambda\\), and let \\(Y_1, Y_2, \\ldots\\) be i.i.d. random variables (the "jump sizes"), independent of \\(\\{N(t)\\}\\). The <strong>compound Poisson process</strong> is</p>
        \\[X(t) = \\sum_{k=1}^{N(t)} Y_k, \\quad t \\geq 0,\\]
        <p>with \\(X(t) = 0\\) when \\(N(t) = 0\\).</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 16.21 (Moments of Compound Poisson)</div>
    <div class="env-body">
        <p>If \\(X(t) = \\sum_{k=1}^{N(t)} Y_k\\) is a compound Poisson process, then:</p>
        <ol>
            <li>\\(E[X(t)] = \\lambda t \\, E[Y]\\);</li>
            <li>\\(\\operatorname{Var}(X(t)) = \\lambda t \\, E[Y^2]\\);</li>
            <li>The moment generating function is \\(M_{X(t)}(\\theta) = \\exp\\!\\left(\\lambda t (M_Y(\\theta) - 1)\\right)\\), where \\(M_Y\\) is the MGF of \\(Y\\).</li>
        </ol>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof of the MGF</div>
    <div class="env-body">
        <p>Conditioning on \\(N(t)\\):</p>
        \\[M_{X(t)}(\\theta) = E[e^{\\theta X(t)}] = \\sum_{n=0}^{\\infty} E\\!\\left[e^{\\theta \\sum_{k=1}^n Y_k}\\right] P(N(t)=n) = \\sum_{n=0}^{\\infty} (M_Y(\\theta))^n \\frac{(\\lambda t)^n e^{-\\lambda t}}{n!}.\\]
        <p>This is \\(e^{-\\lambda t} \\sum_{n=0}^{\\infty} \\frac{(\\lambda t \\, M_Y(\\theta))^n}{n!} = \\exp(\\lambda t (M_Y(\\theta) - 1))\\).</p>
        <div class="qed">&#8718;</div>
    </div>
</div>

<p>The visualization below shows a compound Poisson process with random jump sizes. Each event causes a random-sized jump in the accumulated total.</p>

<div class="viz-placeholder" data-viz="ch16-viz-compound"></div>

<div class="env-block example">
    <div class="env-title">Example 16.22 (Insurance Claims)</div>
    <div class="env-body">
        <p>Claims arrive at an insurance company as a Poisson process with rate \\(\\lambda = 5\\) per day. Each claim size is i.i.d. \\(\\operatorname{Exp}(\\mu)\\) with mean \\(1/\\mu = 200\\) dollars. The total claims by time \\(t\\) is a compound Poisson process with</p>
        \\[E[X(t)] = 5t \\cdot 200 = 1000t, \\quad \\operatorname{Var}(X(t)) = 5t \\cdot E[Y^2] = 5t \\cdot \\frac{2}{\\mu^2} = 5t \\cdot 80000 = 400000t.\\]
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition 16.23 (Non-homogeneous Poisson Process)</div>
    <div class="env-body">
        <p>A counting process \\(\\{N(t)\\}_{t \\geq 0}\\) is a <strong>non-homogeneous (inhomogeneous) Poisson process</strong> with rate function \\(\\lambda(t) \\geq 0\\) if:</p>
        <ol>
            <li>\\(N(0) = 0\\);</li>
            <li>The process has independent increments;</li>
            <li>For any \\(s < t\\),
            \\[N(t) - N(s) \\sim \\operatorname{Poisson}\\!\\left(\\int_s^t \\lambda(u)\\, du\\right).\\]</li>
        </ol>
        <p>The function \\(\\Lambda(t) = \\int_0^t \\lambda(u)\\, du\\) is called the <strong>intensity function</strong> (or cumulative rate).</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Remark</div>
    <div class="env-body">
        <p>A non-homogeneous Poisson process does <strong>not</strong> have stationary increments (unless \\(\\lambda(t)\\) is constant). The expected number of events in \\([0,t]\\) is \\(E[N(t)] = \\Lambda(t) = \\int_0^t \\lambda(u)\\, du\\).</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 16.24 (Time-Change / Time-Rescaling)</div>
    <div class="env-body">
        <p>Let \\(\\{N(t)\\}\\) be a non-homogeneous Poisson process with continuous rate function \\(\\lambda(t) > 0\\). Define the time change \\(\\tau(t) = \\Lambda(t) = \\int_0^t \\lambda(u)\\, du\\). Then \\(\\{M(s)\\}_{s \\geq 0}\\) defined by \\(M(s) = N(\\tau^{-1}(s))\\) is a <strong>homogeneous</strong> Poisson process with rate 1.</p>
    </div>
</div>

<p>The visualization below shows a non-homogeneous Poisson process with a time-varying rate function.</p>

<div class="viz-placeholder" data-viz="ch16-viz-nonhomogeneous"></div>

<div class="env-block example">
    <div class="env-title">Example 16.25</div>
    <div class="env-body">
        <p>Customers arrive at a restaurant with rate function \\(\\lambda(t) = 10 + 5\\sin(\\pi t/12)\\) per hour, where \\(t\\) is hours after midnight. The expected number of arrivals between noon (\\(t=12\\)) and 2 PM (\\(t=14\\)) is</p>
        \\[\\Lambda(14) - \\Lambda(12) = \\int_{12}^{14} (10 + 5\\sin(\\pi t/12))\\, dt = 20 + 5 \\cdot \\frac{12}{\\pi}\\left[-\\cos\\left(\\frac{14\\pi}{12}\\right) + \\cos(\\pi)\\right].\\]
        <p>Computing: \\(-\\cos(7\\pi/6) + \\cos(\\pi) = \\frac{\\sqrt{3}}{2} - 1 \\approx -0.134\\). So the expected count is approximately \\(20 + \\frac{60}{\\pi}(-0.134) \\approx 20 - 2.56 \\approx 17.44\\).</p>
    </div>
</div>

<div class="env-block warning">
    <div class="env-title">Warning</div>
    <div class="env-body">
        <p>For a non-homogeneous Poisson process, the inter-arrival times are <strong>not</strong> identically distributed and in general are <strong>not</strong> exponential. The first inter-arrival time \\(T_1\\) has survival function \\(P(T_1 > t) = \\exp(-\\Lambda(t))\\), which is exponential only when \\(\\lambda(t)\\) is constant.</p>
    </div>
</div>
            `,
            visualizations: [
                {
                    id: 'ch16-viz-compound',
                    title: 'Compound Poisson Process',
                    description: 'Each event causes a random jump. The path shows the accumulated sum.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, scale: 40, originX: 60, originY: 350});
                        var lambda = 2.0;
                        var meanJump = 1.0;
                        var events = [];
                        var maxT = 10;

                        function genExp(rate) {
                            return -Math.log(1 - Math.random()) / rate;
                        }

                        function generate() {
                            events = [];
                            var t = 0;
                            var cumSum = 0;
                            while (true) {
                                t += genExp(lambda);
                                if (t > maxT) break;
                                var jump = -meanJump * Math.log(1 - Math.random());
                                cumSum += jump;
                                events.push({time: t, jump: jump, cumulative: cumSum});
                            }
                            draw();
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var leftX = 60;
                            var rightX = viz.width - 30;
                            var bottom = 350;
                            var top = 40;
                            var scaleX = (rightX - leftX) / maxT;

                            var maxY = 1;
                            for (var i = 0; i < events.length; i++) {
                                if (events[i].cumulative > maxY) maxY = events[i].cumulative;
                            }
                            maxY = maxY * 1.2;
                            if (maxY < 2) maxY = 2;
                            var scaleY = (bottom - top) / maxY;

                            // Axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.moveTo(leftX, bottom);
                            ctx.lineTo(rightX, bottom);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(leftX, bottom);
                            ctx.lineTo(leftX, top);
                            ctx.stroke();

                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var tick = 0; tick <= maxT; tick++) {
                                ctx.fillText(tick, leftX + tick * scaleX, bottom + 5);
                            }

                            // Step function with jumps
                            ctx.strokeStyle = viz.colors.teal;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            ctx.moveTo(leftX, bottom);
                            var prevCum = 0;
                            for (var j = 0; j < events.length; j++) {
                                var ex = leftX + events[j].time * scaleX;
                                var prevY = bottom - prevCum * scaleY;
                                ctx.lineTo(ex, prevY);
                                prevCum = events[j].cumulative;
                                var newY = bottom - prevCum * scaleY;
                                ctx.lineTo(ex, newY);

                                // Jump marker
                                ctx.stroke();
                                ctx.fillStyle = viz.colors.orange;
                                ctx.beginPath();
                                ctx.arc(ex, newY, 4, 0, Math.PI * 2);
                                ctx.fill();
                                ctx.strokeStyle = viz.colors.teal;
                                ctx.lineWidth = 2.5;
                                ctx.beginPath();
                                ctx.moveTo(ex, newY);
                            }
                            ctx.lineTo(rightX, bottom - prevCum * scaleY);
                            ctx.stroke();

                            viz.screenText('t', (leftX + rightX) / 2, bottom + 25, viz.colors.white, 13);
                            viz.screenText('X(t)', 25, (top + bottom) / 2, viz.colors.white, 13);
                            var total = events.length > 0 ? events[events.length - 1].cumulative.toFixed(2) : '0.00';
                            viz.screenText('Events: ' + events.length + '  Total X(T): ' + total, viz.width / 2, 18, viz.colors.teal, 13);
                        }

                        VizEngine.createSlider(controls, 'lambda', 0.5, 6, lambda, 0.5, function(v) { lambda = v; generate(); });
                        VizEngine.createSlider(controls, 'Mean jump', 0.5, 3, meanJump, 0.5, function(v) { meanJump = v; generate(); });
                        VizEngine.createButton(controls, 'Generate', generate);

                        generate();
                        return viz;
                    }
                },
                {
                    id: 'ch16-viz-nonhomogeneous',
                    title: 'Non-homogeneous Poisson Process',
                    description: 'Events cluster where the rate function lambda(t) is high.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {width: 700, height: 400, scale: 40, originX: 60, originY: 200});
                        var baseRate = 2.0;
                        var amplitude = 1.5;
                        var events = [];
                        var maxT = 10;

                        function rateFunc(t) {
                            return Math.max(0, baseRate + amplitude * Math.sin(2 * Math.PI * t / maxT));
                        }

                        function generate() {
                            // Thinning algorithm for NHPP
                            events = [];
                            var lambdaMax = baseRate + Math.abs(amplitude);
                            var t = 0;
                            while (true) {
                                t += -Math.log(1 - Math.random()) / lambdaMax;
                                if (t > maxT) break;
                                if (Math.random() < rateFunc(t) / lambdaMax) {
                                    events.push(t);
                                }
                            }
                            draw();
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var leftX = 60;
                            var rightX = viz.width - 30;
                            var scaleX = (rightX - leftX) / maxT;

                            var rateBottom = 160;
                            var rateTop = 30;
                            var lambdaMax = baseRate + Math.abs(amplitude) + 0.5;
                            var rateScaleY = (rateBottom - rateTop) / lambdaMax;

                            var timelineY = 220;
                            var countBottom = 370;
                            var countTop = 250;

                            // Rate function
                            ctx.strokeStyle = viz.colors.purple;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var i = 0; i <= 400; i++) {
                                var tt = maxT * i / 400;
                                var fx = leftX + tt * scaleX;
                                var fy = rateBottom - rateFunc(tt) * rateScaleY;
                                if (i === 0) ctx.moveTo(fx, fy);
                                else ctx.lineTo(fx, fy);
                            }
                            ctx.stroke();

                            // Rate area fill
                            ctx.fillStyle = viz.colors.purple + '22';
                            ctx.beginPath();
                            ctx.moveTo(leftX, rateBottom);
                            for (var i2 = 0; i2 <= 400; i2++) {
                                var tt2 = maxT * i2 / 400;
                                var fx2 = leftX + tt2 * scaleX;
                                var fy2 = rateBottom - rateFunc(tt2) * rateScaleY;
                                ctx.lineTo(fx2, fy2);
                            }
                            ctx.lineTo(rightX, rateBottom);
                            ctx.closePath();
                            ctx.fill();

                            // Rate axis
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(leftX, rateBottom);
                            ctx.lineTo(rightX, rateBottom);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(leftX, rateBottom);
                            ctx.lineTo(leftX, rateTop);
                            ctx.stroke();

                            viz.screenText('lambda(t)', 30, (rateTop + rateBottom) / 2, viz.colors.purple, 11);

                            // Timeline
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.moveTo(leftX, timelineY);
                            ctx.lineTo(rightX, timelineY);
                            ctx.stroke();

                            for (var j = 0; j < events.length; j++) {
                                var ex = leftX + events[j] * scaleX;
                                ctx.fillStyle = viz.colors.green;
                                ctx.beginPath();
                                ctx.arc(ex, timelineY, 4, 0, Math.PI * 2);
                                ctx.fill();
                            }

                            // Counting process
                            var maxN = Math.max(events.length, 3);
                            var countScaleY = (countBottom - countTop) / maxN;

                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(leftX, countBottom);
                            ctx.lineTo(rightX, countBottom);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(leftX, countBottom);
                            ctx.lineTo(leftX, countTop);
                            ctx.stroke();

                            ctx.strokeStyle = viz.colors.green;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.moveTo(leftX, countBottom);
                            var prevCount = 0;
                            for (var k = 0; k < events.length; k++) {
                                var ex2 = leftX + events[k] * scaleX;
                                ctx.lineTo(ex2, countBottom - prevCount * countScaleY);
                                prevCount = k + 1;
                                ctx.lineTo(ex2, countBottom - prevCount * countScaleY);
                            }
                            ctx.lineTo(rightX, countBottom - prevCount * countScaleY);
                            ctx.stroke();

                            // Tick marks
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var tick = 0; tick <= maxT; tick++) {
                                ctx.fillText(tick, leftX + tick * scaleX, countBottom + 4);
                            }

                            viz.screenText('N(t)', 30, (countTop + countBottom) / 2, viz.colors.green, 11);
                            viz.screenText('Events: ' + events.length, viz.width / 2, timelineY - 18, viz.colors.teal, 12);
                        }

                        VizEngine.createSlider(controls, 'Base rate', 0.5, 5, baseRate, 0.5, function(v) { baseRate = v; generate(); });
                        VizEngine.createSlider(controls, 'Amplitude', 0, 4, amplitude, 0.5, function(v) { amplitude = v; generate(); });
                        VizEngine.createButton(controls, 'Generate', generate);

                        generate();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch16-ex15',
                    type: 'calculation',
                    difficulty: 2,
                    question: 'Insurance claims arrive as a Poisson process with rate 3 per day. Claim sizes are i.i.d. with mean 500 and variance 250000. Find E[X(7)] and Var(X(7)) for the total claims over one week.',
                    hint: 'E[X(t)] = lambda*t*E[Y], Var(X(t)) = lambda*t*E[Y^2]. Note E[Y^2] = Var(Y) + (E[Y])^2.',
                    solution: 'E[X(7)] = 3*7*500 = 10500. E[Y^2] = 250000 + 500^2 = 500000. Var(X(7)) = 3*7*500000 = 10500000.'
                },
                {
                    id: 'ch16-ex16',
                    type: 'calculation',
                    difficulty: 3,
                    question: 'A non-homogeneous Poisson process has rate function lambda(t) = 3 + 2t for t in [0, 4]. Find the expected number of events in [1, 3] and P(N(3) - N(1) = 0).',
                    hint: 'Compute the integral of lambda(t) from 1 to 3.',
                    solution: 'Lambda(1,3) = integral from 1 to 3 of (3+2t) dt = [3t + t^2] from 1 to 3 = (9+9) - (3+1) = 14. So E[N(3)-N(1)] = 14, and P(N(3)-N(1) = 0) = e^{-14} approximately 8.32 * 10^{-7}.'
                },
                {
                    id: 'ch16-ex17',
                    type: 'conceptual',
                    difficulty: 3,
                    question: 'Describe the thinning algorithm for simulating a non-homogeneous Poisson process with rate function lambda(t) on [0, T], given an upper bound lambda_max >= lambda(t) for all t.',
                    hint: 'Generate a homogeneous Poisson process at the maximum rate, then thin.',
                    solution: 'Step 1: Generate events from a homogeneous Poisson process with rate lambda_max on [0, T]. Step 2: For each event at time t_i, independently keep it with probability lambda(t_i)/lambda_max and discard it with probability 1 - lambda(t_i)/lambda_max. The kept events form a non-homogeneous Poisson process with rate function lambda(t). This works because the thinning of a Poisson(lambda_max) process with retention probability lambda(t)/lambda_max at time t produces a NHPP with rate lambda(t).'
                }
            ]
        }
    ]
});
