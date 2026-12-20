"use strict";
const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');
const count = document.querySelector('#count').textContent;
const glyphs = {
    A: '0e11111f111111', C: '0f10101010100f', D: '1e11111111111e',
    E: '1f10101e10101f', F: '1f10101e101010', G: '0f10101311110f',
    H: '1111111f111111', I: '0e04040404040e', L: '1010101010101f',
    N: '11191915131311', O: '0e11111111110e', P: '1e11111e101010',
    R: '1e11111e141211', S: '0f10100e01011e', T: '1f040404040404',
    U: '1111111111110e', V: '11111111110a04', Y: '11110a04040404',
    0: '0e11111111110e', 1: '040c140404041f', 2: '0e11010204081f',
    3: '1e01010e01011e', 4: '02060a121f0202', 5: '1f10101e01011e',
    6: '0e10101e11110e', 7: '1f010204080808', 8: '0e11110e11110e', 9: '0e11110f01010e'
};
function draw() {
    const unit = Math.min(innerWidth / 206, innerHeight / 300);
    const w = canvas.width = Math.round(innerWidth / unit);
    const h = canvas.height = Math.round(innerHeight / unit);
    const mid = Math.floor(w / 2);
    let seed = 312;
    function rand(n) {
        seed = seed * 16807 % 2147483647;
        return Math.floor(seed / 2147483647 * n);
    }
    function rect(x, y, a, b, color) {
        ctx.fillStyle = color;
        ctx.fillRect(Math.floor(x), Math.floor(y), a, b);
    }
    function glow(x, y, r, c) {
        const g = ctx.createRadialGradient(x, y, 0, x, y, r);
        g.addColorStop(0, c);
        g.addColorStop(1, 'transparent');
        rect(x - r, y - r, 2 * r, 2 * r, g);
    }
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    ['#090818', '#17132f', '#30204b', '#71416b', '#ff7642'].forEach((c, i) => sky.addColorStop(i / 4, c));
    rect(0, 0, w, h, sky);
    for (let i = 0; i < 3; i++) {
        for (let x = 0; x < w;) {
            const width = 4 + rand(19);
            const top = h * (.78 + i * .06) - rand(33) - Math.abs(x - mid) / w * h * .43;
            const color = ['#492958', '#351e45', '#241735'][i];
            rect(x, top, width, h, color);
            rect(x + 2, top - 4, width - 3, 6, color);
            if (rand(3) == 0)
                rect(x + 2, top - 16, 2, 16, color);
            x += width;
        }
    }
    glow(mid, h, Math.floor(h * .39), '#fa592fcc');
    for (let side = 0; side < 2; side++) {
        ctx.save();
        if (side) {
            ctx.translate(w, 0);
            ctx.scale(-1, 1);
        }
        for (let layer = 0; layer < 3; layer++) {
            const stone = ['#271939', '#181329', '#0b0a18'][layer];
            const edge = ['#402353', '#302046', '#211931'][layer];
            let drift = 0;
            for (let y = 0; y < h; y += 3) {
                drift = Math.max(-10, Math.min(10, drift + rand(9) - 4));
                const end = w * (.23 - .064 * layer + .08 * Math.cos(y / h * 8)) + drift;
                rect(0, y, end | 0, 3, stone);
                rect(end - 3, y, rand(5), 3, edge);
                for (let j = 0; j < 3; j++)
                    rect(rand(end | 0), y, rand(8), 2, edge);
            }
            for (let x = 0; x < mid; x += 3) {
                const length = (1 - x / mid) ** 3 * h * .38 + rand(8) + 3;
                rect(x, 0, 4, Math.floor(length), stone);
                if (rand(5) == 0)
                    rect(x, 0, 2, Math.floor(length + rand(29)), stone);
            }
        }
        const lip = Math.floor(w * (side ? .24 : .32));
        const floor = Math.floor(h * (side ? .84 : .865));
        for (let y = floor; y < h; y += 2) {
            const end = lip - Math.floor((y - floor) * .65) - rand(6);
            rect(0, y, end, 2, '#0c0916');
            rect(end - 4, y, 4, 2, '#462039');
            rect(end - 1, y, 1, 2, '#bd4232');
        }
        for (let x = 0; x < lip - 3; x++) {
            rect(x, floor - rand(3), 1, 4, '#763652');
            rect(x, floor - 2, 1, 1, '#ee7950');
            if (rand(6) == 0)
                rect(x, floor - 3 - rand(5), 1, 5, '#933950');
        }
        ctx.restore();
    }
    const lava = Math.floor(h * .935);
    rect(0, lava, w, h, '#dc3822');
    rect(0, lava, w, 3, '#ffde69');
    for (let i = 0; i < w * 2; i++)
        rect(rand(w), lava + rand(h - lava), 1 + rand(14), 1, ['#ffa62c', '#ff6219', '#9f2231'][rand(3)]);
    for (let x = 0; x < w; x += 4)
        rect(x, h - 3 - rand(5), 6, 9, '#190e20');
    for (let i = 0; i < w / 2; i++) {
        const x = rand(w), y = h - rand(h);
        if (Math.abs(x - mid) < w * .31 && y < h * .8)
            continue;
        glow(x, y, 5, '#ff682655');
        rect(x, y, 1, 1 + rand(2), '#ffad50');
    }
    const px = Math.floor(w * .32) - 25, py = Math.floor(h * .865) - 30;
    const palette = { p: '#834ac2', d: '#432861', l: '#ce85ed', g: '#ffa432', y: '#ffe57a', b: '#140d21', r: '#b63542' };
    [
        '    lllll', '   lpppppl', '  lpppppppl', '  pppdbbbbb', '  pddbbbyby', '  dpdbbbbbb', '   dgggggy', '  rrrggggg', ' rrdppplppg', 'rrdpppplppgggy', 'rdppdppplpp', ' dppdppplpp', ' ppdppppplpp', 'dggggggggggg', '  bb    bb'
    ].forEach((row, j) => [...row].forEach((c, i) => { if (c != ' ')
        rect(px + i * 2, py + j * 2, 2, 2, palette[c]); }));
    for (let i = 0; i < 7; i++)
        rect(px + 25 + i, py + 19 - i, 2, 2, '#fa9732');
    const tip = px + 33;
    glow(tip, py + 12, 20, '#ffae35cc');
    rect(tip - 3, py + 12, 7, 1, '#fffac1');
    rect(tip, py + 9, 1, 7, '#fffac1');
    function label(s, y, size, gap, colors) {
        const width = (5 * size + gap) * s.length - gap;
        for (const shadow of [true, false])
            [...s].forEach((c, i) => {
                if (c === ' ')
                    return;
                glyphs[c].match(/../g).forEach((row, j) => {
                    for (let k = 0; k < 5; k++)
                        if (parseInt(row, 16) & (16 >> k))
                            rect(mid - width / 2 + i * (5 * size + gap) + k * size, y + j * size + (shadow ? Math.ceil(size * .45) : 0), size, size, shadow ? '#0c0618' : colors[Math.floor(j * colors.length / 7)]);
                });
            });
    }
    const gold = ['#fff1aa', '#ffc557', '#e68a31'];
    label('NOITA', h * .135, 5, 5, gold);
    label('DEATH COUNT', h * .29, 2, 5, ['#fbd696']);
    const size = Math.min(10, Math.floor(w * .7 / (6 * count.length)));
    label(count, h * .49 - 3.5 * size, size, size, ['#fffbea', '#fff1c9', '#ffd692']);
    const line = Math.floor(h * .66);
    for (const d of [-1, 1]) {
        rect(mid + (d < 0 ? -65 : 11), line, 55, 1, '#bc7442');
        rect(mid + d * 65 - 1, line - 1, 3, 3, '#ffcb65');
    }
    ;
    ['  #####  ', ' ####### ', '#########', '#  ###  #', '#  ###  #', ' ### ### ', '  #####  ', '  # # #  '].forEach((row, j) => [...row].forEach((c, i) => { if (c === '#')
        rect(mid + i - 4, line + j - 4, 1, 1, '#ffcf80'); }));
    label('FIRST VICTORY PENDING', h * .715, 1, 2, ['#ffe2b3']);
}
draw();
window.addEventListener('resize', draw);
