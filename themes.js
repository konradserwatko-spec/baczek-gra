/* Bączek – motywy wyglądu (wspólne dla index.html, tv.html i pad.html)
 * Każdy motyw opisuje: tło sceny, światła, kolory bączka, wygląd ścianek, wzór stołu,
 * efekty (śnieg, konfetti) i kolory przycisków.
 * Nie wymaga THREE przy wczytaniu – THREE jest potrzebne dopiero w funkcjach 3D.
 */
(function () {
    'use strict';

    const THEMES = [
        {
            id: 'classic', name: 'Klasyczny', emoji: '🪵',
            bg: '#523920', fog: '#3a2614', fogDensity: 0.022,
            ambient: ['#fff4e4', 0.72], dir: ['#fff8eb', 1.15], rim: ['#ffb870', 0.4],
            body: { core: '#8f1016', tip: '#8f1016', handle: '#8f1016', metal: 0.08, rough: 0.3 },
            face: { bg: '#fdfcf8', ink: '#111113', stroke: '#18181b', win: '#d97706', font: 'Inter' },
            table: { kind: 'wood', repeat: 5 },
            blur: ['#8f1016', '#e8e1d6', '#a8a199'],
            ui: { acc: '#991b1b', acc2: '#f59e0b', page: '#4a321f', page2: '#b88a45' },
            effects: 'none', burst: 'big', burstColors: ['#f59e0b', '#dc2626', '#fde68a', '#ffffff']
        },
        {
            id: 's70', name: 'Lata 70.', emoji: '🕺',
            bg: '#3b2416', fog: '#2a180c', fogDensity: 0.02,
            ambient: ['#ffe8c2', 0.78], dir: ['#ffd9a0', 1.05], rim: ['#ff9a3d', 0.55],
            body: { core: '#c25a31', tip: '#5a3418', handle: '#d9a43a', metal: 0.05, rough: 0.45 },
            face: { bg: '#f3e6cc', ink: '#5a3418', stroke: '#847e35', win: '#c25a31', font: 'Shrikhand' },
            table: { kind: 'groovy', repeat: 3 },
            blur: ['#c25a31', '#f3e6cc', '#847e35'],
            ui: { acc: '#c25a31', acc2: '#d9a43a', page: '#3b2416', page2: '#c25a31' },
            effects: 'none', burst: 'big', burstColors: ['#c25a31', '#d9a43a', '#847e35', '#f3e6cc']
        },
        {
            id: 's80', name: 'Lata 80.', emoji: '🕹️',
            bg: '#1a0f2e', fog: '#1a0f2e', fogDensity: 0.03,
            ambient: ['#b9a6ff', 0.55], dir: ['#ffd1f0', 0.9], rim: ['#00f5ff', 0.9],
            body: { core: '#1b0b2e', tip: '#ff2aa3', handle: '#ff2aa3', metal: 0.55, rough: 0.25, emissive: '#7b2cff', emissiveInt: 0.25 },
            face: { bg: '#0b0b0f', ink: '#00f5ff', stroke: '#ff2aa3', win: '#ffe600', font: 'Orbitron', glow: true },
            table: { kind: 'neon', repeat: 7, glow: true },
            blur: ['#ff2aa3', '#1b0b2e', '#00f5ff'],
            ui: { acc: '#db2777', acc2: '#22d3ee', page: '#1a0f2e', page2: '#7b2cff' },
            effects: 'stars', burst: 'big', burstColors: ['#ff2aa3', '#00f5ff', '#ffe600', '#7b2cff']
        },
        {
            id: 's90', name: 'Lata 90.', emoji: '📼',
            bg: '#ffd6e8', fog: '#ffd6e8', fogDensity: 0.018,
            ambient: ['#ffffff', 0.85], dir: ['#ffffff', 1.0], rim: ['#7b2cff', 0.35],
            body: { core: '#1fb5ac', tip: '#ff5e9f', handle: '#ffd23f', metal: 0.05, rough: 0.35 },
            face: { bg: '#ffffff', ink: '#7b2cff', stroke: '#111111', win: '#ff5e9f', font: 'Bungee' },
            table: { kind: 'memphis', repeat: 3 },
            blur: ['#1fb5ac', '#ffffff', '#7b2cff'],
            ui: { acc: '#7b2cff', acc2: '#ffd23f', page: '#ff5e9f', page2: '#1fb5ac' },
            effects: 'none', burst: 'big', burstColors: ['#1fb5ac', '#ff5e9f', '#ffd23f', '#7b2cff']
        },
        {
            id: 'xmas', name: 'Święta', emoji: '🎄',
            bg: '#0f2a1d', fog: '#0b1f15', fogDensity: 0.024,
            ambient: ['#fff1dc', 0.7], dir: ['#ffe7c2', 1.1], rim: ['#ffd27a', 0.6],
            body: { core: '#b3121b', tip: '#d4a017', handle: '#d4a017', metal: 0.25, rough: 0.3 },
            face: { bg: '#fffaf0', ink: '#b3121b', stroke: '#14532d', win: '#d4a017', font: 'Inter' },
            table: { kind: 'plaid', repeat: 4 },
            blur: ['#b3121b', '#fffaf0', '#14532d'],
            ui: { acc: '#b3121b', acc2: '#d4a017', page: '#0f2a1d', page2: '#14532d' },
            effects: 'snow', burst: 'always', burstColors: ['#d4a017', '#ffffff', '#b3121b', '#f5d77a']
        },
        {
            id: 'newyear', name: 'Sylwester', emoji: '🥂',
            bg: '#07070a', fog: '#07070a', fogDensity: 0.026,
            ambient: ['#fff3d6', 0.55], dir: ['#fff0c9', 1.2], rim: ['#f5d77a', 0.8],
            body: { core: '#111111', tip: '#d4af37', handle: '#d4af37', metal: 0.7, rough: 0.28, emissive: '#3a2a05', emissiveInt: 0.4 },
            face: { bg: '#0d0d10', ink: '#f5d77a', stroke: '#d4af37', win: '#ffffff', font: 'Playfair Display', glow: true },
            table: { kind: 'glitter', repeat: 5 },
            blur: ['#d4af37', '#0d0d10', '#f5d77a'],
            ui: { acc: '#a16207', acc2: '#facc15', page: '#07070a', page2: '#3a2a05' },
            effects: 'confetti', burst: 'always', burstColors: ['#d4af37', '#f5d77a', '#e5e7eb', '#f472b6', '#60a5fa']
        },
        {
            id: 'casino', name: 'Kasyno', emoji: '🎰',
            bg: '#06170e', fog: '#06170e', fogDensity: 0.024,
            ambient: ['#fff7e0', 0.6], dir: ['#fffbe8', 1.25], rim: ['#facc15', 0.35],
            body: { core: '#111111', tip: '#b91c1c', handle: '#b91c1c', metal: 0.2, rough: 0.2 },
            face: { bg: '#fafafa', ink: '#b91c1c', stroke: '#111111', win: '#facc15', font: 'Inter' },
            table: { kind: 'felt', repeat: 4 },
            blur: ['#111111', '#fafafa', '#b91c1c'],
            ui: { acc: '#166534', acc2: '#facc15', page: '#06170e', page2: '#14532d' },
            effects: 'none', burst: 'big', burstColors: ['#facc15', '#b91c1c', '#ffffff', '#111111']
        }
    ];

    const FONT_FAMILIES = {
        Inter: 'Inter',
        Shrikhand: '"Shrikhand", Georgia, serif',
        Orbitron: '"Orbitron", Inter, sans-serif',
        Bungee: '"Bungee", Inter, sans-serif',
        'Playfair Display': '"Playfair Display", Georgia, serif'
    };
    const EMOJI_FALLBACK = ', "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", Arial, sans-serif';

    function get(id) {
        return THEMES.find((t) => t.id === id) || THEMES[0];
    }

    // Motyw "auto": święta do 26 grudnia, potem Sylwester do 6 stycznia, poza tym klasyczny
    function seasonal(date) {
        const d = date || new Date();
        const m = d.getMonth() + 1, day = d.getDate();
        if (m === 12 && day <= 26) return 'xmas';
        if ((m === 12 && day >= 27) || (m === 1 && day <= 6)) return 'newyear';
        return 'classic';
    }
    function resolve(id, date) {
        return id === 'auto' || !id ? seasonal(date) : get(id).id;
    }

    function fontStack(t) {
        return (FONT_FAMILIES[t.face.font] || 'Inter') + EMOJI_FALLBACK;
    }
    function fontWeight(t) {
        return t.face.font === 'Shrikhand' || t.face.font === 'Bungee' ? '400' : '900';
    }
    function loadFont(t) {
        if (!document.fonts || !document.fonts.load) return Promise.resolve();
        const fam = (FONT_FAMILIES[t.face.font] || 'Inter').split(',')[0].replace(/"/g, '');
        return document.fonts.load(`${fontWeight(t)} 100px "${fam}"`, 'BSĄŻ').catch(() => {});
    }

    // ---------- Ścianki ----------
    function drawFace(canvas, label, visualState, t, bgOverride) {
        const ctx = canvas.getContext('2d');
        const W = canvas.width;
        let bg = bgOverride || t.face.bg;
        let ink = bgOverride ? '#111113' : t.face.ink;
        let stroke = bgOverride ? '#18181b' : t.face.stroke;
        let lw = 18;
        if (visualState === 'winner') { stroke = t.face.win; lw = 28; }
        else if (visualState === 'dimmed') {
            const dark = !bgOverride && isDark(t.face.bg);
            bg = dark ? '#1f1f26' : '#b8bcc2';
            stroke = dark ? '#3f3f46' : '#686d76';
            ink = dark ? '#52525b' : '#5c6066';
            lw = 16;
        }
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, W, W);
        if (!bgOverride && visualState !== 'dimmed') decorateFace(ctx, W, t);
        ctx.strokeStyle = stroke;
        ctx.lineWidth = lw;
        ctx.strokeRect(14, 14, W - 28, W - 28);

        const text = String(label || '').trim().toUpperCase();
        const stack = fontStack(t);
        const wgt = fontWeight(t);
        ctx.font = `${wgt} 100px ${stack}`;
        const w = ctx.measureText(text).width || 1;
        const size = Math.max(40, Math.min(t.face.font === 'Orbitron' ? 200 : 230, Math.floor(100 * 430 / w)));
        ctx.font = `${wgt} ${size}px ${stack}`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        if (t.face.glow && visualState !== 'dimmed' && !bgOverride) {
            ctx.shadowColor = ink;
            ctx.shadowBlur = 28;
        }
        ctx.fillStyle = ink;
        ctx.fillText(text, W / 2, W / 2 + (t.face.font === 'Shrikhand' ? 18 : 10));
        ctx.shadowBlur = 0;
    }

    function decorateFace(ctx, W, t) {
        // drobne ozdoby w rogach ścianek
        ctx.save();
        if (t.id === 'xmas') {
            ctx.fillStyle = '#d4a017';
            [[60, 60], [W - 60, 60], [60, W - 60], [W - 60, W - 60]].forEach(([x, y]) => star(ctx, x, y, 22, 9));
        } else if (t.id === 'newyear') {
            ctx.fillStyle = 'rgba(212,175,55,0.55)';
            for (let i = 0; i < 26; i++) {
                const x = 40 + Math.random() * (W - 80), y = Math.random() < 0.5 ? 40 + Math.random() * 60 : W - 100 + Math.random() * 60;
                ctx.fillRect(x, y, 6, 6);
            }
        } else if (t.id === 's70') {
            ['#c25a31', '#d9a43a', '#847e35'].forEach((c, i) => {
                ctx.strokeStyle = c; ctx.lineWidth = 12;
                ctx.beginPath(); ctx.arc(W / 2, W + 40, 170 + i * 16, Math.PI * 1.2, Math.PI * 1.8); ctx.stroke();
            });
        } else if (t.id === 's90') {
            ctx.fillStyle = '#ffd23f'; ctx.beginPath(); ctx.moveTo(50, 90); ctx.lineTo(100, 40); ctx.lineTo(110, 105); ctx.fill();
            ctx.strokeStyle = '#1fb5ac'; ctx.lineWidth = 9; ctx.beginPath();
            for (let i = 0; i < 6; i++) ctx.lineTo(W - 170 + i * 22, W - 70 + (i % 2 ? -18 : 18));
            ctx.stroke();
            ctx.fillStyle = '#ff5e9f'; ctx.beginPath(); ctx.arc(W - 70, 75, 16, 0, Math.PI * 2); ctx.fill();
        } else if (t.id === 'casino') {
            ctx.fillStyle = '#b91c1c';
            ctx.font = '900 46px Arial'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
            ctx.fillText('♦', 62, 62); ctx.fillText('♥', W - 62, W - 62);
            ctx.fillStyle = '#111'; ctx.fillText('♠', W - 62, 62); ctx.fillText('♣', 62, W - 62);
        } else if (t.id === 's80') {
            ctx.strokeStyle = 'rgba(255,42,163,0.35)'; ctx.lineWidth = 3;
            for (let y = W - 130; y < W - 20; y += 22) { ctx.beginPath(); ctx.moveTo(30, y); ctx.lineTo(W - 30, y); ctx.stroke(); }
        }
        ctx.restore();
    }

    function star(ctx, x, y, R, r) {
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
            const a = -Math.PI / 2 + i * Math.PI / 5;
            const rad = i % 2 ? r : R;
            ctx.lineTo(x + Math.cos(a) * rad, y + Math.sin(a) * rad);
        }
        ctx.closePath();
        ctx.fill();
    }

    function isDark(hex) {
        const c = hex.replace('#', '');
        const n = parseInt(c.length === 3 ? c.split('').map((x) => x + x).join('') : c, 16);
        const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
        return (0.299 * r + 0.587 * g + 0.114 * b) < 110;
    }

    // ---------- Stół ----------
    function rand(seed) {
        let s = seed >>> 0;
        return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
    }

    function drawTable(ctx, W, t) {
        const R = rand(12345);
        switch (t.table.kind) {
            case 'groovy': {
                ctx.fillStyle = '#f3e6cc'; ctx.fillRect(0, 0, W, W);
                const bands = [['#f3e6cc', 14], ['#5a3418', 26], ['#c25a31', 26], ['#d9a43a', 26], ['#847e35', 26], ['#f3e6cc', 10]];
                for (let gy = 0; gy < W; gy += 128) {
                    let y = gy;
                    bands.forEach(([col, h]) => {
                        ctx.fillStyle = col;
                        ctx.beginPath();
                        for (let x = 0; x <= W; x += 8) ctx.lineTo(x, y + 18 * Math.sin((x / W) * Math.PI * 4));
                        for (let x = W; x >= 0; x -= 8) ctx.lineTo(x, y + h + 18 * Math.sin((x / W) * Math.PI * 4));
                        ctx.closePath(); ctx.fill();
                        y += h;
                    });
                }
                noise(ctx, W, R, 5000, 'rgba(60,30,10,0.07)', 'rgba(255,240,210,0.06)');
                break;
            }
            case 'neon': {
                const g = ctx.createLinearGradient(0, 0, 0, W);
                g.addColorStop(0, '#120720'); g.addColorStop(1, '#0b0b14');
                ctx.fillStyle = g; ctx.fillRect(0, 0, W, W);
                ctx.shadowBlur = 14;
                ctx.shadowColor = '#00f5ff'; ctx.strokeStyle = 'rgba(0,245,255,0.55)'; ctx.lineWidth = 2;
                for (let i = 32; i < W; i += 64) { line(ctx, i, 0, i, W); line(ctx, 0, i, W, i); }
                ctx.shadowColor = '#ff2aa3'; ctx.strokeStyle = '#ff2aa3'; ctx.lineWidth = 5;
                for (let i = 0; i <= W; i += 128) { line(ctx, i, 0, i, W); line(ctx, 0, i, W, i); }
                ctx.shadowBlur = 0;
                break;
            }
            case 'memphis': {
                ctx.fillStyle = '#fdf6e3'; ctx.fillRect(0, 0, W, W);
                const cols = ['#1fb5ac', '#ff5e9f', '#ffd23f', '#7b2cff', '#111111'];
                for (let i = 0; i < 46; i++) {
                    const x = R() * W, y = R() * W, c = cols[Math.floor(R() * cols.length)], kind = Math.floor(R() * 4), s = 14 + R() * 22, rot = R() * Math.PI;
                    [-W, 0, W].forEach((dx) => [-W, 0, W].forEach((dy) => memphisShape(ctx, x + dx, y + dy, kind, s, rot, c)));
                }
                break;
            }
            case 'plaid': {
                ctx.fillStyle = '#a3151c'; ctx.fillRect(0, 0, W, W);
                const P = 128;
                for (let o = 0; o < W; o += P) {
                    ctx.fillStyle = 'rgba(20,83,45,0.55)';
                    ctx.fillRect(o + 20, 0, 44, W); ctx.fillRect(0, o + 20, W, 44);
                    ctx.fillStyle = 'rgba(0,0,0,0.25)';
                    ctx.fillRect(o + 84, 0, 14, W); ctx.fillRect(0, o + 84, W, 14);
                    ctx.fillStyle = 'rgba(212,160,23,0.85)';
                    ctx.fillRect(o + 40, 0, 3, W); ctx.fillRect(0, o + 40, W, 3);
                    ctx.fillStyle = 'rgba(255,255,255,0.6)';
                    ctx.fillRect(o + 110, 0, 2, W); ctx.fillRect(0, o + 110, W, 2);
                }
                noise(ctx, W, R, 7000, 'rgba(0,0,0,0.08)', 'rgba(255,255,255,0.05)');
                break;
            }
            case 'glitter': {
                ctx.fillStyle = '#0a0a0d'; ctx.fillRect(0, 0, W, W);
                ctx.strokeStyle = 'rgba(255,255,255,0.04)'; ctx.lineWidth = 2;
                for (let i = 0; i < 18; i++) {
                    ctx.beginPath();
                    let x = R() * W, y = R() * W; ctx.moveTo(x, y);
                    for (let k = 0; k < 6; k++) { x += (R() - 0.5) * 120; y += (R() - 0.5) * 120; ctx.lineTo(x, y); }
                    ctx.stroke();
                }
                for (let i = 0; i < 2600; i++) {
                    const a = 0.25 + R() * 0.75;
                    ctx.fillStyle = R() > 0.3 ? `rgba(212,175,55,${a})` : `rgba(230,230,235,${a * 0.8})`;
                    ctx.fillRect(R() * W, R() * W, 1 + R() * 2, 1 + R() * 2);
                }
                ctx.fillStyle = '#f5d77a';
                for (let i = 0; i < 14; i++) { const x = R() * W, y = R() * W; ctx.fillRect(x - 6, y - 1, 12, 2); ctx.fillRect(x - 1, y - 6, 2, 12); }
                break;
            }
            case 'felt': {
                ctx.fillStyle = '#0f5132'; ctx.fillRect(0, 0, W, W);
                noise(ctx, W, R, 16000, 'rgba(0,0,0,0.12)', 'rgba(120,220,150,0.06)');
                break;
            }
            default: { // drewno
                ctx.fillStyle = '#a47e3e'; ctx.fillRect(0, 0, W, W);
                noise(ctx, W, R, 12000, 'rgba(65,42,14,0.13)', 'rgba(240,205,130,0.11)');
                ctx.strokeStyle = 'rgba(70,45,15,0.09)'; ctx.lineWidth = 2;
                for (let y = 0; y < W; y += 16) {
                    ctx.beginPath(); ctx.moveTo(0, y); ctx.bezierCurveTo(W / 3, y + 7, (2 * W) / 3, y - 7, W, y); ctx.stroke();
                }
            }
        }
    }

    function line(ctx, x1, y1, x2, y2) { ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); }
    function noise(ctx, W, R, n, c1, c2) {
        for (let i = 0; i < n; i++) { ctx.fillStyle = R() > 0.5 ? c1 : c2; ctx.fillRect(R() * W, R() * W, 2, 2); }
    }
    function memphisShape(ctx, x, y, kind, s, rot, c) {
        ctx.save();
        ctx.translate(x, y); ctx.rotate(rot);
        ctx.fillStyle = c; ctx.strokeStyle = c; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
        if (kind === 0) { ctx.beginPath(); ctx.moveTo(-s, s * 0.7); ctx.lineTo(0, -s * 0.8); ctx.lineTo(s, s * 0.7); ctx.closePath(); ctx.fill(); }
        else if (kind === 1) { ctx.beginPath(); for (let i = 0; i < 5; i++) ctx.lineTo(-s + i * s / 2, i % 2 ? -s / 3 : s / 3); ctx.stroke(); }
        else if (kind === 2) { ctx.beginPath(); ctx.arc(0, 0, s / 2.6, 0, Math.PI * 2); ctx.fill(); }
        else { ctx.beginPath(); ctx.arc(0, 0, s / 1.6, Math.PI, 0); ctx.stroke(); }
        ctx.restore();
    }

    const tableCache = {};
    function tableTexture(t) {
        if (tableCache[t.id]) return tableCache[t.id];
        const c = document.createElement('canvas');
        c.width = c.height = 512;
        drawTable(c.getContext('2d'), 512, t);
        const tex = new THREE.CanvasTexture(c);
        tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
        tex.repeat.set(t.table.repeat, t.table.repeat);
        tex.anisotropy = 4;
        tableCache[t.id] = tex;
        return tex;
    }

    function blurTexture(t) {
        const c = document.createElement('canvas');
        c.width = 16; c.height = 256;
        const ctx = c.getContext('2d');
        const [edge, light, mid] = t.blur;
        const g = ctx.createLinearGradient(0, 0, 0, 256);
        [[0, edge], [0.08, light], [0.36, light], [0.5, mid], [0.64, light], [0.92, light], [1, edge]].forEach(([o, col]) => g.addColorStop(o, col));
        ctx.fillStyle = g; ctx.fillRect(0, 0, 16, 256);
        return new THREE.CanvasTexture(c);
    }

    // ---------- Zastosowanie motywu do sceny ----------
    // parts: { scene, table, tipMat, coreMat, handleMat, ambient, dir, rim, blurMesh, faceMaterials }
    function applyToScene(t, parts) {
        const C = (h) => new THREE.Color(h);
        parts.scene.background = C(t.bg);
        if (parts.scene.fog) { parts.scene.fog.color = C(t.fog); parts.scene.fog.density = t.fogDensity; }
        const tm = parts.table.material;
        tm.map = tableTexture(t);
        if (t.table.glow) { tm.emissive = C('#ffffff'); tm.emissiveMap = tm.map; tm.emissiveIntensity = 0.55; }
        else { tm.emissive = C('#000000'); tm.emissiveMap = null; tm.emissiveIntensity = 1; }
        tm.needsUpdate = true;
        const setMat = (m, col) => {
            m.color = C(col);
            m.metalness = t.body.metal; m.roughness = t.body.rough;
            m.emissive = C(t.body.emissive || '#000000');
            m.emissiveIntensity = t.body.emissiveInt || 0;
            m.needsUpdate = true;
        };
        setMat(parts.tipMat, t.body.tip);
        setMat(parts.coreMat, t.body.core);
        setMat(parts.handleMat, t.body.handle);
        parts.ambient.color = C(t.ambient[0]); parts.ambient.intensity = t.ambient[1];
        parts.dir.color = C(t.dir[0]); parts.dir.intensity = t.dir[1];
        parts.rim.color = C(t.rim[0]); parts.rim.intensity = t.rim[1];
        if (parts.blurMesh) {
            const old = parts.blurMesh.material.map;
            parts.blurMesh.material.map = blurTexture(t);
            parts.blurMesh.material.needsUpdate = true;
            if (old) old.dispose();
        }
    }

    // Ścianki świecą w ciemnych motywach (lata 80., Sylwester)
    function styleFaceMaterial(mat, t, customBg) {
        if (t.face.glow && !customBg) {
            mat.emissive = new THREE.Color('#ffffff');
            mat.emissiveMap = mat.map;
            mat.emissiveIntensity = 0.55;
        } else {
            mat.emissive = new THREE.Color('#000000');
            mat.emissiveMap = null;
        }
        mat.needsUpdate = true;
    }

    // ---------- Efekty: śnieg, gwiazdy, konfetti, wybuch ----------
    let spriteCache = {};
    function sprite(kind) {
        if (spriteCache[kind]) return spriteCache[kind];
        const c = document.createElement('canvas');
        c.width = c.height = 64;
        const ctx = c.getContext('2d');
        if (kind === 'square') {
            ctx.fillStyle = '#fff'; ctx.fillRect(14, 22, 36, 20);
        } else {
            const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 30);
            g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.45, 'rgba(255,255,255,0.85)'); g.addColorStop(1, 'rgba(255,255,255,0)');
            ctx.fillStyle = g; ctx.beginPath(); ctx.arc(32, 32, 30, 0, Math.PI * 2); ctx.fill();
        }
        spriteCache[kind] = new THREE.CanvasTexture(c);
        return spriteCache[kind];
    }

    function createEffects(t, scene) {
        const group = new THREE.Group();
        scene.add(group);
        const ambientFx = [];
        let time = 0;

        function makeField(count, opts) {
            const pos = new Float32Array(count * 3);
            const col = new Float32Array(count * 3);
            const meta = [];
            const palette = (opts.colors || ['#ffffff']).map((h) => new THREE.Color(h));
            for (let i = 0; i < count; i++) {
                pos[i * 3] = (Math.random() - 0.5) * opts.spread;
                pos[i * 3 + 1] = Math.random() * opts.height;
                pos[i * 3 + 2] = (Math.random() - 0.5) * opts.spread;
                const c = palette[Math.floor(Math.random() * palette.length)];
                col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
                meta.push({ speed: opts.speed[0] + Math.random() * (opts.speed[1] - opts.speed[0]), phase: Math.random() * 6.28 });
            }
            const geo = new THREE.BufferGeometry();
            geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
            geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
            const mat = new THREE.PointsMaterial({
                size: opts.size, map: sprite(opts.sprite), vertexColors: true, transparent: true,
                opacity: opts.opacity, depthWrite: false, sizeAttenuation: true,
                blending: opts.additive ? THREE.AdditiveBlending : THREE.NormalBlending
            });
            const pts = new THREE.Points(geo, mat);
            pts.frustumCulled = false;
            group.add(pts);
            return { pts, pos, meta, opts };
        }

        if (t.effects === 'snow') {
            ambientFx.push(makeField(420, { spread: 22, height: 14, speed: [0.5, 1.2], size: 0.3, sprite: 'dot', opacity: 0.9, colors: ['#ffffff', '#f1f5f9'], drift: 0.35 }));
        } else if (t.effects === 'confetti') {
            ambientFx.push(makeField(260, { spread: 22, height: 14, speed: [0.35, 0.8], size: 0.24, sprite: 'square', opacity: 0.95, colors: t.burstColors, drift: 0.5 }));
        } else if (t.effects === 'stars') {
            ambientFx.push(makeField(160, { spread: 26, height: 12, speed: [0.05, 0.15], size: 0.2, sprite: 'dot', opacity: 0.85, colors: ['#ff2aa3', '#00f5ff', '#ffe600'], drift: 0.15, additive: true, rise: true }));
        }

        const bursts = [];

        function burst(at, strength) {
            const n = Math.round(170 * (strength || 1));
            const pos = new Float32Array(n * 3);
            const col = new Float32Array(n * 3);
            const vel = [];
            const palette = t.burstColors.map((h) => new THREE.Color(h));
            for (let i = 0; i < n; i++) {
                pos[i * 3] = at.x; pos[i * 3 + 1] = at.y; pos[i * 3 + 2] = at.z;
                const a = Math.random() * Math.PI * 2, up = 3 + Math.random() * 5, out = 1.5 + Math.random() * 3.5;
                vel.push([Math.cos(a) * out, up, Math.sin(a) * out]);
                const c = palette[Math.floor(Math.random() * palette.length)];
                col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
            }
            const geo = new THREE.BufferGeometry();
            geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
            geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
            const mat = new THREE.PointsMaterial({
                size: 0.32, map: sprite(t.id === 's80' || t.id === 'newyear' ? 'dot' : 'square'), vertexColors: true,
                transparent: true, opacity: 1, depthWrite: false,
                blending: t.id === 's80' ? THREE.AdditiveBlending : THREE.NormalBlending
            });
            const pts = new THREE.Points(geo, mat);
            pts.frustumCulled = false;
            scene.add(pts);
            bursts.push({ pts, pos, vel, life: 0, max: 2.4 });
        }

        function update(dt, center) {
            time += dt;
            ambientFx.forEach((f) => {
                f.pts.position.set(center.x, 0, center.z);
                const p = f.pos;
                for (let i = 0; i < f.meta.length; i++) {
                    const m = f.meta[i];
                    if (f.opts.rise) {
                        p[i * 3 + 1] += m.speed * dt;
                        if (p[i * 3 + 1] > f.opts.height) p[i * 3 + 1] = 0.3;
                    } else {
                        p[i * 3 + 1] -= m.speed * dt;
                        if (p[i * 3 + 1] < 0) p[i * 3 + 1] = f.opts.height;
                    }
                    p[i * 3] += Math.sin(time * 1.3 + m.phase) * f.opts.drift * dt;
                    p[i * 3 + 2] += Math.cos(time * 1.1 + m.phase) * f.opts.drift * dt;
                }
                f.pts.geometry.attributes.position.needsUpdate = true;
                if (f.opts.rise) f.pts.material.opacity = 0.55 + Math.sin(time * 2) * 0.25;
            });
            for (let b = bursts.length - 1; b >= 0; b--) {
                const B = bursts[b];
                B.life += dt;
                for (let i = 0; i < B.vel.length; i++) {
                    const v = B.vel[i];
                    v[1] -= 7.5 * dt;
                    v[0] *= (1 - 0.8 * dt); v[2] *= (1 - 0.8 * dt);
                    B.pos[i * 3] += v[0] * dt; B.pos[i * 3 + 1] = Math.max(0.03, B.pos[i * 3 + 1] + v[1] * dt); B.pos[i * 3 + 2] += v[2] * dt;
                }
                B.pts.geometry.attributes.position.needsUpdate = true;
                B.pts.material.opacity = Math.max(0, 1 - Math.pow(B.life / B.max, 2));
                if (B.life >= B.max) {
                    scene.remove(B.pts); B.pts.geometry.dispose(); B.pts.material.dispose();
                    bursts.splice(b, 1);
                }
            }
        }

        function dispose() {
            ambientFx.forEach((f) => { f.pts.geometry.dispose(); f.pts.material.dispose(); });
            bursts.forEach((B) => { scene.remove(B.pts); B.pts.geometry.dispose(); B.pts.material.dispose(); });
            scene.remove(group);
        }

        // strong = ważny wynik (zgarnięcie puli, wygrana) – wtedy efekt w każdym motywie
        function celebrate(at, strong) {
            if (t.burst === 'always' || strong) burst(at, strong ? 1.4 : 0.8);
        }

        return { update, celebrate, dispose };
    }

    // ---------- Kolory interfejsu ----------
    function shade(hex, amt) {
        const c = new (window.THREE ? THREE.Color : function () {})();
        if (!window.THREE) return hex;
        c.set(hex);
        c.offsetHSL(0, 0, amt);
        return '#' + c.getHexString();
    }
    function applyCss(t, root) {
        const el = root || document.documentElement;
        el.style.setProperty('--acc', t.ui.acc);
        el.style.setProperty('--acc-hi', window.THREE ? shade(t.ui.acc, 0.1) : t.ui.acc);
        el.style.setProperty('--acc2', t.ui.acc2);
        el.style.setProperty('--page', t.ui.page);
        el.style.setProperty('--page2', t.ui.page2);
        document.body && (document.body.dataset.theme = t.id);
        const meta = document.querySelector('meta[name="theme-color"]');
        if (meta) meta.setAttribute('content', t.ui.page);
    }

    window.BaczekThemes = {
        THEMES, get, seasonal, resolve, loadFont, drawFace, tableTexture, blurTexture,
        applyToScene, styleFaceMaterial, createEffects, applyCss, fontStack, isDark
    };
})();
