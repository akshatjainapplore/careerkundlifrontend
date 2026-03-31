/* ============================================
   CAREERKUNDLI — App Logic (Emerald Elite)
   ============================================ */

// ---- Navigation ----
function navigateTo(screenId) {
    // Hide all screens
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    // Deactivate all nav tabs
    document.querySelectorAll('.nav-tab').forEach(n => n.classList.remove('active'));

    // Show target screen
    const target = document.getElementById('screen-' + screenId);
    if (target) {
        target.classList.add('active');
        // Scroll to top
        document.querySelector('.screen-container').scrollTop = 0;
        window.scrollTo(0, 0);
    }

    // Activate tab
    const tab = document.querySelector(`.nav-tab[data-screen="${screenId}"]`);
    if (tab) tab.classList.add('active');

    // Show/hide bottom nav (hide on auth & onboarding)
    const bottomNav = document.getElementById('bottomNav');
    const topBar = document.getElementById('topBar');
    if (screenId === 'auth' || screenId === 'onboarding') {
        bottomNav.style.display = 'none';
    } else {
        bottomNav.style.display = 'flex';
    }
}

// ---- Onboarding Steps ----
let onbStep = 1;

function goOnbStep(step) {
    document.querySelectorAll('.onboarding-step').forEach(s => s.classList.remove('active'));
    const target = document.getElementById('onb-step-' + step);
    if (target) target.classList.add('active');

    onbStep = step;

    // Update step indicator
    document.querySelector('.step-indicator').textContent = `STEP 0${step} / 03`;

    // Update progress bar
    const fill = document.getElementById('stepBarFill');
    fill.style.width = (step * 33.33) + '%';

    // Update title
    const titles = {
        1: 'The Professional<br>Foundation',
        2: 'Career<br>Intelligence',
        3: 'Digital<br>Presence'
    };
    document.querySelector('.onboarding-title').innerHTML = titles[step];

    const descs = {
        1: 'Map your current professional landscape for high-status benchmarking. Precision data drives executive-level insights.',
        2: 'Compensation and career progression data enable accurate market positioning analysis.',
        3: 'Optional but powerful. Digital presence data amplifies your career score significantly.'
    };
    document.querySelector('.onboarding-desc').textContent = descs[step];
}

// ---- Copy Recommendation Link ----
function copyRecoLink() {
    const input = document.getElementById('recoLinkInput');
    input.select();
    navigator.clipboard.writeText(input.value).then(() => {
        document.getElementById('copyLabel').textContent = 'COPIED ✓';
        setTimeout(() => {
            document.getElementById('copyLabel').textContent = 'COPY';
        }, 2000);
    }).catch(() => {
        // Fallback for older browsers
        document.execCommand('copy');
        document.getElementById('copyLabel').textContent = 'COPIED ✓';
        setTimeout(() => {
            document.getElementById('copyLabel').textContent = 'COPY';
        }, 2000);
    });
}

function shareWhatsApp() {
    const link = document.getElementById('recoLinkInput').value;
    const text = encodeURIComponent(`Hey! Could you write a short recommendation for me on CareerKundli? It'll only take a minute: ${link}`);
    window.open(`https://wa.me/?text=${text}`, '_blank');
}

function shareEmail() {
    const link = document.getElementById('recoLinkInput').value;
    const subject = encodeURIComponent('Quick Recommendation Request — CareerKundli');
    const body = encodeURIComponent(`Hi,\n\nI'd appreciate if you could write a 2-3 line recommendation for me on CareerKundli. It helps build my career score.\n\nLink: ${link}\n\nThank you!`);
    window.open(`mailto:?subject=${subject}&body=${body}`);
}

// ---- AI Coach Chat ----
const coachResponses = {
    'Analyze my potential move to a Series B Fintech as Head of Product. Compare risk factors vs. my current Tier 1 Corporate role.': {
        text: `<p><strong>STRATEGIC ANALYSIS: RISK-REWARD DIVERGENCE</strong></p>
<p>The Series B environment offers a 40% higher growth potential, but presents a 15% increase in operational volatility compared to your current Tier 1 tenure.</p>`,
        analysis: {
            title: 'Risk-Reward Divergence',
            metric1: { label: 'GROWTH INDEX', value: '+8.4%' },
            metric2: { label: 'MARKET FIT', value: '94/100' }
        },
        followUp: `<p>I recommend prioritizing the Equity Vesting + Clearance Rate base offer.</p>
<p><strong>ANALYSIS:</strong> MULTI-VARIABLE SAFE COMPARISON. RANK: 4/6 TIER</p>
<p><strong>KEY SAFE THRESHOLD AT RISK FOREFRONT:</strong></p>
<p><strong>MARKER:</strong> MARKET SALARY BENCHMARKS →</p>`
    },
    'What skills should I prioritize to reach ₹30L+ compensation in the next 12 months?': {
        text: `<p><strong>COMPENSATION TRAJECTORY ANALYSIS</strong></p>
<p>Based on your current profile at ₹18L and market benchmarking data, reaching ₹30L+ requires strategic moves:</p>
<p>→ <strong>System Design Mastery:</strong> Adds ₹4-6L premium in product companies</p>
<p>→ <strong>Cloud Architecture (AWS/GCP):</strong> ₹3-5L uplift with certifications</p>
<p>→ <strong>AI/ML Engineering:</strong> Highest-growth domain, ₹5-8L premium</p>
<p>→ <strong>Company Switch to Tier-1 Product:</strong> 40-60% hike on base</p>`,
        analysis: null,
        followUp: null
    },
    'Analyze my recommendation strength and suggest who I should target for maximum score impact.': {
        text: `<p><strong>RECOMMENDATION ENGINE ANALYSIS</strong></p>
<p>Current score from recommendations: <strong>150/250</strong> — significant growth potential.</p>
<p>→ You have 7 endorsements but 0 from Director/VP level (+50 pts each)</p>
<p>→ <strong>Priority targets:</strong> Former managers, senior colleagues from cross-team projects</p>
<p>→ <strong>Estimated gain:</strong> 2 Director-level recommendations = +100 pts, pushing you to 900+</p>`,
        analysis: null,
        followUp: null
    },
    'What emerging roles in AI/ML engineering match my current skill trajectory?': {
        text: `<p><strong>EMERGING ROLE INTELLIGENCE</strong></p>
<p>Based on your React + Node + Python + AWS stack, these roles have the highest compatibility:</p>
<p>→ <strong>AI Platform Engineer:</strong> 92% skill match — ₹28-40L range</p>
<p>→ <strong>MLOps Engineer:</strong> 85% match — ₹25-35L range</p>
<p>→ <strong>Full-Stack AI Developer:</strong> 88% match — ₹22-32L range</p>
<p>→ <strong>Gap to close:</strong> PyTorch/TensorFlow fundamentals, ML pipeline design</p>`,
        analysis: null,
        followUp: null
    }
};

function sendCoachMsg(text) {
    const chatArea = document.getElementById('chatArea');
    const suggestions = document.getElementById('coachSuggestions');

    // Add user message
    chatArea.innerHTML += `
        <div class="chat-msg user">
            <div class="msg-kicker" style="text-align:right">YOU • DIRECT COMMAND</div>
            <div class="msg-bubble user-bubble">${text}</div>
        </div>
    `;

    // Hide suggestions
    suggestions.style.display = 'none';

    // Scroll
    window.scrollTo(0, document.body.scrollHeight);

    // AI Response
    setTimeout(() => {
        const response = coachResponses[text];
        let html = '';

        if (response) {
            html = `
                <div class="chat-msg ai">
                    <div class="msg-kicker">INTELLIGENCE OUTPUT • REAL-TIME</div>
                    <div class="msg-bubble ai-bubble">${response.text}</div>
                    ${response.analysis ? `
                    <div class="ai-analysis-card">
                        <div class="kicker-label">STRATEGIC ANALYSIS</div>
                        <strong style="font-size:0.92rem">${response.analysis.title}</strong>
                        <div class="analysis-metrics">
                            <div class="analysis-metric">
                                <span class="kicker-label">${response.analysis.metric1.label}</span>
                                <span class="analysis-metric-value" style="color:var(--primary)">${response.analysis.metric1.value}</span>
                            </div>
                            <div class="analysis-metric">
                                <span class="kicker-label">${response.analysis.metric2.label}</span>
                                <span class="analysis-metric-value">${response.analysis.metric2.value}</span>
                            </div>
                        </div>
                    </div>` : ''}
                    ${response.followUp ? `<div class="msg-bubble ai-bubble" style="margin-top:var(--sp-3)">${response.followUp}</div>` : ''}
                </div>
            `;
        } else {
            html = `
                <div class="chat-msg ai">
                    <div class="msg-kicker">INTELLIGENCE OUTPUT • REAL-TIME</div>
                    <div class="msg-bubble ai-bubble">
                        <p><strong>PROCESSING QUERY</strong></p>
                        <p>Based on your Elite profile (842/1000), here's my analysis:</p>
                        <p>Your current trajectory shows strong technical depth. The ₹6.5L salary gap indicates market repositioning opportunity. I recommend focusing on:</p>
                        <p>→ Company switch timing (Q1/Q3 optimal in India)</p>
                        <p>→ Senior recommendation acquisition (+100 pts potential)</p>
                        <p>→ System design skill certification</p>
                        <p>Would you like me to dive deeper into any of these vectors?</p>
                    </div>
                </div>
            `;
        }

        chatArea.innerHTML += html;
        window.scrollTo(0, document.body.scrollHeight);
    }, 1000);
}

function sendCoachMessage() {
    const input = document.getElementById('coachInput');
    const text = input.value.trim();
    if (!text) return;
    input.value = '';
    sendCoachMsg(text);
}

// ---- AI Interview ----
let intType = 'technical';
let intQNum = 1;
const intQTotal = 5;
let intTimer;

const intQuestions = {
    technical: [
        '"How would you pivot a legacy SaaS product for a mobile-first APAC market?"',
        '"Explain the trade-offs between microservices and monolithic architecture for a fintech startup."',
        '"Design a rate limiter for an API handling 10,000 requests per second."',
        '"What is the event loop in Node.js and how does it handle I/O operations?"',
        '"How would you implement real-time data synchronization across multiple clients?"'
    ],
    behavioral: [
        '"Tell me about a time you had to push back on a product decision from leadership."',
        '"Describe a situation where you had to learn a new technology stack under pressure."',
        '"How do you handle conflicting priorities from multiple stakeholders?"',
        '"Walk me through a project failure and what you learned from it."',
        '"How do you mentor junior engineers while managing your own deliverables?"'
    ],
    'system-design': [
        '"Design a URL shortener that handles 100M daily active users."',
        '"How would you architect WhatsApp\'s message delivery system?"',
        '"Design a food delivery app\'s real-time order tracking system."',
        '"How would you build a real-time collaborative editor like Google Docs?"',
        '"Design the notification system for a social media platform."'
    ],
    hr: [
        '"What is your expected compensation and when can you join?"',
        '"Why are you considering leaving your current role after 6 years?"',
        '"Where do you see yourself in the next 3-5 years?"',
        '"What type of engineering culture do you thrive in?"',
        '"Why should we consider you over other candidates at this level?"'
    ]
};

function selectIntType(el, type) {
    document.querySelectorAll('.int-type').forEach(t => t.classList.remove('selected'));
    el.classList.add('selected');
    intType = type;
}

function startMockInterview() {
    document.getElementById('interviewSetup').style.display = 'none';
    document.getElementById('interviewActive').style.display = 'block';
    intQNum = 1;
    loadIntQuestion();
}

function loadIntQuestion() {
    const questions = intQuestions[intType];
    document.getElementById('intQuestion').textContent = questions[intQNum - 1];
    document.getElementById('intAnswer').value = '';
    document.getElementById('intFeedback').style.display = 'none';

    const focuses = ['Market Strategy & Scaling', 'Architecture & Trade-offs', 'System Performance', 'Concurrency & I/O', 'Data Consistency'];
    document.getElementById('compFocus').textContent = focuses[intQNum - 1] || 'Technical Depth';

    // Reset confidence
    document.getElementById('confScore').textContent = '88%';
    document.getElementById('confFill').style.width = '88%';

    window.scrollTo(0, 0);
}

function submitIntAnswer() {
    const answer = document.getElementById('intAnswer').value.trim();
    if (!answer) {
        showToast('TYPE YOUR RESPONSE BEFORE SUBMITTING');
        return;
    }

    // Show feedback
    const fb = document.getElementById('intFeedback');
    fb.style.display = 'block';

    const clarity = (Math.random() * 2 + 7.5).toFixed(1);
    const depth = (Math.random() * 2 + 6.5).toFixed(1);
    const relevance = (Math.random() * 1.5 + 8).toFixed(1);

    document.getElementById('fbClarity').style.width = (clarity * 10) + '%';
    document.getElementById('fbClarityVal').textContent = clarity + '/10';
    document.getElementById('fbDepth').style.width = (depth * 10) + '%';
    document.getElementById('fbDepthVal').textContent = depth + '/10';
    document.getElementById('fbRelevance').style.width = (relevance * 10) + '%';
    document.getElementById('fbRelevanceVal').textContent = relevance + '/10';

    // Update confidence
    const conf = Math.round((parseFloat(clarity) + parseFloat(depth) + parseFloat(relevance)) / 3 * 10);
    document.getElementById('confScore').textContent = conf + '%';
    document.getElementById('confFill').style.width = conf + '%';

    fb.scrollIntoView({ behavior: 'smooth' });
}

function nextIntQuestion() {
    intQNum++;
    if (intQNum > intQTotal) {
        showToast('ASSESSMENT COMPLETE — RESULTS LOGGED ✓');
        endInterview();
        return;
    }
    loadIntQuestion();
}

function endInterview() {
    document.getElementById('interviewActive').style.display = 'none';
    document.getElementById('interviewSetup').style.display = 'block';
    window.scrollTo(0, 0);
}

// ---- Toast ----
function showToast(msg) {
    const existing = document.querySelector('.toast-notification');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'toast-notification';
    toast.textContent = msg;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}

// ---- Upload Zone ----
document.addEventListener('DOMContentLoaded', () => {
    const uploadZone = document.getElementById('uploadZone');
    if (uploadZone) {
        uploadZone.addEventListener('click', () => {
            uploadZone.querySelector('input[type="file"]').click();
        });

        uploadZone.querySelector('input[type="file"]').addEventListener('change', (e) => {
            if (e.target.files.length > 0) {
                uploadZone.querySelector('span').innerHTML = `<strong>✓ ${e.target.files[0].name}</strong> UPLOADED`;
                uploadZone.style.background = 'rgba(92, 253, 128, 0.05)';
            }
        });

        uploadZone.addEventListener('dragover', (e) => {
            e.preventDefault();
            uploadZone.style.background = 'rgba(92, 253, 128, 0.08)';
        });

        uploadZone.addEventListener('dragleave', () => {
            uploadZone.style.background = '';
        });

        uploadZone.addEventListener('drop', (e) => {
            e.preventDefault();
            uploadZone.style.background = 'rgba(92, 253, 128, 0.05)';
            if (e.dataTransfer.files.length > 0) {
                uploadZone.querySelector('span').innerHTML = `<strong>✓ ${e.dataTransfer.files[0].name}</strong> UPLOADED`;
            }
        });
    }

    // Start on auth screen with no bottom nav
    navigateTo('auth');
});
