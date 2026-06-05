/**
 * Interactive Widgets Module
 * Handles all dashboard widgets, charts, and interactive elements
 */

(function() {
    'use strict';

    // ==========================================
    // CLOCK WIDGET
    // ==========================================
    function initClock() {
        const clockTime = document.getElementById('clockTime');
        const clockDate = document.getElementById('clockDate');
        const clockTimezone = document.getElementById('clockTimezone');

        function updateClock() {
            const now = new Date();
            const hours = String(now.getHours()).padStart(2, '0');
            const minutes = String(now.getMinutes()).padStart(2, '0');
            const seconds = String(now.getSeconds()).padStart(2, '0');

            clockTime.textContent = `${hours}:${minutes}:${seconds}`;

            const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
            clockDate.textContent = now.toLocaleDateString('en-US', options);

            const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
            clockTimezone.textContent = tz.replace(/_/g, ' ');
        }

        updateClock();
        setInterval(updateClock, 1000);
    }

    // ==========================================
    // STATS WIDGET
    // ==========================================
    function initStats() {
        const statVisitors = document.getElementById('statVisitors');
        const statResponse = document.getElementById('statResponse');
        const statScore = document.getElementById('statScore');

        // Simulated stats
        const visitors = Math.floor(Math.random() * 500) + 1200;
        animateCounter(statVisitors, visitors);

        const responseTime = Math.floor(Math.random() * 50) + 20;
        statResponse.textContent = responseTime + 'ms';

        const score = Math.floor(Math.random() * 8) + 92;
        animateCounter(statScore, score);
    }

    function animateCounter(element, target) {
        let current = 0;
        const increment = target / 40;
        const interval = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(interval);
            }
            element.textContent = Math.floor(current).toLocaleString();
        }, 30);
    }

    // ==========================================
    // ACTIVITY BAR CHART
    // ==========================================
    function initActivityChart() {
        const canvas = document.getElementById('activityChart');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        const dpr = window.devicePixelRatio || 1;

        function resize() {
            const rect = canvas.parentElement.getBoundingClientRect();
            canvas.width = rect.width * dpr;
            canvas.height = rect.height * dpr;
            canvas.style.width = rect.width + 'px';
            canvas.style.height = rect.height + 'px';
            ctx.scale(dpr, dpr);
        }

        resize();
        window.addEventListener('resize', () => {
            ctx.setTransform(1, 0, 0, 1, 0, 0);
            resize();
            drawChart();
        });

        const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
        const values = [65, 85, 45, 92, 70, 40, 78];
        const colors = ['#00f5ff', '#b829dd', '#ff2d75', '#39ff14', '#ff6b35', '#4361ee', '#00f5ff'];

        function drawChart() {
            const w = canvas.width / dpr;
            const h = canvas.height / dpr;
            const padding = { top: 10, right: 15, bottom: 30, left: 10 };
            const chartW = w - padding.left - padding.right;
            const chartH = h - padding.top - padding.bottom;
            const barWidth = chartW / days.length * 0.6;
            const barGap = chartW / days.length * 0.4;

            ctx.clearRect(0, 0, w, h);

            // Grid lines
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
            ctx.lineWidth = 1;
            for (let i = 0; i <= 4; i++) {
                const y = padding.top + (chartH / 4) * i;
                ctx.beginPath();
                ctx.moveTo(padding.left, y);
                ctx.lineTo(w - padding.right, y);
                ctx.stroke();
            }

            // Bars
            values.forEach((val, i) => {
                const x = padding.left + i * (barWidth + barGap) + barGap / 2;
                const barH = (val / 100) * chartH;
                const y = padding.top + chartH - barH;

                // Bar gradient
                const gradient = ctx.createLinearGradient(x, y, x, y + barH);
                gradient.addColorStop(0, colors[i]);
                gradient.addColorStop(1, colors[i].replace(')', ', 0.3)').replace('rgb', 'rgba'));

                // Bar with rounded top
                const radius = Math.min(4, barWidth / 2);
                ctx.beginPath();
                ctx.moveTo(x + radius, y);
                ctx.lineTo(x + barWidth - radius, y);
                ctx.quadraticCurveTo(x + barWidth, y, x + barWidth, y + radius);
                ctx.lineTo(x + barWidth, y + barH);
                ctx.lineTo(x, y + barH);
                ctx.lineTo(x, y + radius);
                ctx.quadraticCurveTo(x, y, x + radius, y);
                ctx.closePath();
                ctx.fillStyle = gradient;
                ctx.fill();

                // Glow
                ctx.shadowColor = colors[i];
                ctx.shadowBlur = 10;
                ctx.fill();
                ctx.shadowBlur = 0;

                // Day label
                ctx.fillStyle = 'rgba(160, 160, 184, 0.8)';
                ctx.font = '11px Inter, sans-serif';
                ctx.textAlign = 'center';
                ctx.fillText(days[i], x + barWidth / 2, h - 8);

                // Value label
                ctx.fillStyle = colors[i];
                ctx.font = 'bold 10px Fira Code, monospace';
                ctx.fillText(val + '%', x + barWidth / 2, y - 6);
            });
        }

        // Animate bars on load
        let animProgress = 0;
        function animateBars() {
            animProgress += 0.05;
            if (animProgress > 1) animProgress = 1;

            const eased = 1 - Math.pow(1 - animProgress, 3);
            const origValues = [...values];
            values.forEach((v, i) => {
                values[i] = Math.round(v * eased);
            });
            drawChart();
            values.forEach((v, i) => {
                values[i] = origValues[i];
            });

            if (animProgress < 1) {
                requestAnimationFrame(animateBars);
            } else {
                drawChart();
            }
        }

        animateBars();
    }

    // ==========================================
    // DONUT CHART
    // ==========================================
    function initDonutChart() {
        const canvas = document.getElementById('donutChart');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        const dpr = window.devicePixelRatio || 1;

        canvas.width = 200 * dpr;
        canvas.height = 200 * dpr;
        ctx.scale(dpr, dpr);

        const data = [
            { label: 'Frontend', value: 35, color: '#00f5ff' },
            { label: 'Backend', value: 28, color: '#b829dd' },
            { label: 'DevOps', value: 20, color: '#ff2d75' },
            { label: 'AI/ML', value: 17, color: '#39ff14' },
        ];

        const total = data.reduce((s, d) => s + d.value, 0);
        const cx = 100, cy = 100, radius = 70, lineWidth = 20;
        let currentAngle = -Math.PI / 2;

        // Animate
        let animProgress = 0;
        function animateDonut() {
            animProgress += 0.03;
            if (animProgress > 1) animProgress = 1;

            const eased = 1 - Math.pow(1 - animProgress, 3);
            const targetAngle = currentAngle + (Math.PI * 2 * eased);

            ctx.clearRect(0, 0, 200, 200);

            // Background circle
            ctx.beginPath();
            ctx.arc(cx, cy, radius, 0, Math.PI * 2);
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
            ctx.lineWidth = lineWidth;
            ctx.stroke();

            // Data arcs
            let angle = -Math.PI / 2;
            const drawAngle = Math.PI * 2 * eased;

            data.forEach(item => {
                const sliceAngle = (item.value / total) * drawAngle;

                ctx.beginPath();
                ctx.arc(cx, cy, radius, angle, angle + sliceAngle);
                ctx.strokeStyle = item.color;
                ctx.lineWidth = lineWidth;
                ctx.lineCap = 'round';
                ctx.stroke();

                angle += sliceAngle + 0.05;
            });

            // Center text
            ctx.fillStyle = '#ffffff';
            ctx.font = 'bold 24px Orbitron, monospace';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            const pct = Math.round(eased * 100);
            ctx.fillText(pct + '%', cx, cy - 5);

            ctx.fillStyle = 'rgba(160, 160, 184, 0.8)';
            ctx.font = '11px Inter, sans-serif';
            ctx.fillText('Complete', cx, cy + 18);

            if (animProgress < 1) {
                requestAnimationFrame(animateDonut);
            }
        }

        animateDonut();

        // Legend
        const legend = document.getElementById('donutLegend');
        data.forEach(item => {
            const div = document.createElement('div');
            div.className = 'legend-item';
            div.innerHTML = `<span class="legend-color" style="background:${item.color}"></span>${item.label} (${item.value}%)`;
            legend.appendChild(div);
        });
    }

    // ==========================================
    // WEATHER WIDGET (Simulated)
    // ==========================================
    function initWeather() {
        const conditions = [
            { icon: '☀️', temp: 28, desc: 'Sunny', humidity: 45, wind: 8 },
            { icon: '⛅', temp: 24, desc: 'Partly Cloudy', humidity: 55, wind: 12 },
            { icon: '🌤️', temp: 26, desc: 'Mostly Sunny', humidity: 50, wind: 10 },
            { icon: '🌧️', temp: 18, desc: 'Light Rain', humidity: 80, wind: 15 },
            { icon: '🌈', temp: 22, desc: 'After Rain', humidity: 70, wind: 8 },
        ];

        function updateWeather() {
            const w = conditions[Math.floor(Math.random() * conditions.length)];
            document.getElementById('weatherIcon').textContent = w.icon;
            document.getElementById('weatherTemp').textContent = w.temp + '°C';
            document.getElementById('weatherDesc').textContent = w.desc;
            document.getElementById('weatherHumidity').textContent = w.humidity + '%';
            document.getElementById('weatherWind').textContent = w.wind + ' km/h';
        }

        updateWeather();
        setInterval(updateWeather, 30000); // Update every 30 seconds
    }

    // ==========================================
    // SYSTEM INFO WIDGET
    // ==========================================
    function initSystemInfo() {
        const container = document.getElementById('systemInfo');
        const items = [
            { label: 'Platform', value: navigator.platform || 'Unknown' },
            { label: 'Language', value: navigator.language || 'en-US' },
            { label: 'Screen', value: `${screen.width}×${screen.height}` },
            { label: 'Cores', value: navigator.hardwareConcurrency || 'N/A' },
            { label: 'Memory', value: navigator.deviceMemory ? navigator.deviceMemory + ' GB' : 'N/A' },
            { label: 'Cookies', value: navigator.cookieEnabled ? 'Enabled' : 'Disabled' },
            { label: 'Online', value: navigator.onLine ? 'Yes 🟢' : 'No 🔴' },
            { label: 'Protocol', value: location.protocol },
        ];

        container.innerHTML = items.map(item => `
            <div class="sys-item">
                <span class="sys-label">${item.label}</span>
                <span class="sys-value">${item.value}</span>
            </div>
        `).join('');
    }

    // ==========================================
    // INITIALIZATION
    // ==========================================
    function initAllWidgets() {
        initClock();
        initStats();
        initActivityChart();
        initDonutChart();
        initWeather();
        initSystemInfo();
    }

    // Run when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initAllWidgets);
    } else {
        initAllWidgets();
    }
})();
