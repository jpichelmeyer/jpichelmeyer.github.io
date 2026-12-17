const X = (x, y, s, o = {}) => `<text x="${x}" y="${y}" text-anchor="${o.a || 'middle'}" font-size="${o.z || 10}" font-weight="${o.w || 'normal'}" fill="${o.f || '#1d2327'}"${o.r ? ` transform="rotate(${o.r} ${x} ${y})"` : ''}>${s}</text>`;
const R = (x, y, w, h, f, o = {}) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.rx || 0}" fill="${f}"${o.s ? ` stroke="${o.s}" stroke-width="${o.sw || 1}"` : ''}/>`;
const C = (x, y, r, f, o = {}) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"${o.s ? ` stroke="${o.s}" stroke-width="${o.sw || 1}"` : ''}/>`;
const L = (x1, y1, x2, y2, c, w = 1, d) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${c}" stroke-width="${w}"${d ? ` stroke-dasharray="${d}"` : ''} fill="none"/>`;
const PILL = (x, y, w, h, s, f, t = '#1d2327', z = 9.5) => `${R(x, y, w, h, f, { rx: 3 })}${X(x + w / 2, y + h / 2 + z * 0.35, s, { z, f: t, w: 'bold' })}`;
const WRAP = (w, h, b, extra = '') => `<svg class="pi-pinout" viewBox="0 0 ${w} ${h}" font-family="var(--sans), sans-serif"${extra}>${b}</svg>`;

const KC = { UART: '#c8b4ea', I2C: '#a9cdf2', SPI: '#f2b3d8', ADC: '#8cc59a', PWM: '#e6bfa0', ID: '#a9b4f2', CLK: '#dcdcdc' };
const chipFill = s => KC[Object.keys(KC).find(k => s.toUpperCase().startsWith(k))] || '#dcdcdc';

const PK = {
    gp: ['#d4e8a8', '#4f8a3c', '#fff', '#1d2327'],
    pwr: ['#ee7b6d', '#d9503f', '#fff', '#1d2327'],
    gnd: ['#33383d', '#33383d', '#fff', '#fff'],
    sys: ['#f7c9c4', '#e9a8a0', '#1d2327', '#1d2327'],
    adc: ['#8cc59a', '#4f8a3c', '#fff', '#1d2327']
};

const PICO = [
    [1, 'GP0', 'gp', 'UART0 TX', 'I2C0 SDA', 'SPI0 RX'],
    [2, 'GP1', 'gp', 'UART0 RX', 'I2C0 SCL', 'SPI0 CSn'],
    [3, 'GND', 'gnd'],
    [4, 'GP2', 'gp', '', 'I2C1 SDA', 'SPI0 SCK'],
    [5, 'GP3', 'gp', '', 'I2C1 SCL', 'SPI0 TX'],
    [6, 'GP4', 'gp', 'UART1 TX', 'I2C0 SDA', 'SPI0 RX'],
    [7, 'GP5', 'gp', 'UART1 RX', 'I2C0 SCL', 'SPI0 CSn'],
    [8, 'GND', 'gnd'],
    [9, 'GP6', 'gp', '', 'I2C1 SDA', 'SPI0 SCK'],
    [10, 'GP7', 'gp', '', 'I2C1 SCL', 'SPI0 TX'],
    [11, 'GP8', 'gp', 'UART1 TX', 'I2C0 SDA', 'SPI1 RX'],
    [12, 'GP9', 'gp', 'UART1 RX', 'I2C0 SCL', 'SPI1 CSn'],
    [13, 'GND', 'gnd'],
    [14, 'GP10', 'gp', '', 'I2C1 SDA', 'SPI1 SCK'],
    [15, 'GP11', 'gp', '', 'I2C1 SCL', 'SPI1 TX'],
    [16, 'GP12', 'gp', 'UART0 TX', 'I2C0 SDA', 'SPI1 RX'],
    [17, 'GP13', 'gp', 'UART0 RX', 'I2C0 SCL', 'SPI1 CSn'],
    [18, 'GND', 'gnd'],
    [19, 'GP14', 'gp', '', 'I2C1 SDA', 'SPI1 SCK'],
    [20, 'GP15', 'gp', '', 'I2C1 SCL', 'SPI1 TX'],
    [21, 'GP16', 'gp', 'UART0 TX', 'I2C0 SDA', 'SPI0 RX'],
    [22, 'GP17', 'gp', 'UART0 RX', 'I2C0 SCL', 'SPI0 CSn'],
    [23, 'GND', 'gnd'],
    [24, 'GP18', 'gp', '', 'I2C1 SDA', 'SPI0 SCK'],
    [25, 'GP19', 'gp', '', 'I2C1 SCL', 'SPI0 TX'],
    [26, 'GP20', 'gp', '', 'I2C0 SDA', ''],
    [27, 'GP21', 'gp', '', 'I2C0 SCL', ''],
    [28, 'GND', 'gnd'],
    [29, 'GP22', 'gp'],
    [30, 'RUN', 'sys'],
    [31, 'GP26', 'gp', '', 'I2C1 SDA', 'ADC0'],
    [32, 'GP27', 'gp', '', 'I2C1 SCL', 'ADC1'],
    [33, 'AGND', 'adc'],
    [34, 'GP28', 'gp', '', '', 'ADC2'],
    [35, 'ADC_VREF', 'adc'],
    [36, '3V3(OUT)', 'pwr'],
    [37, '3V3_EN', 'sys'],
    [38, 'GND', 'gnd'],
    [39, 'VSYS', 'pwr'],
    [40, 'VBUS', 'pwr']
];

const picoBoard = (bl, y0, bw, bh) => {
    const cx = bl + bw / 2;
    const br = bl + bw;
    let s = R(bl, y0, bw, bh, '#2f8f4e', { rx: 8, s: '#1d6a37', sw: 2 });
    s += R(cx - 40, y0 - 14, 80, 50, '#c9ced3', { rx: 4, s: '#8a9097', sw: 1.5});
    s += R(cx - 27, y0 - 10, 54, 13, '#4a4f55', { rx: 2 }) + R(cx - 22, y0 - 8, 44, 8, '#1f2327', { rx: 1 });
    s += X(cx + 56, y0 + 28, 'USB', { z: 7, f: '#d8f0df', w: 'bold' });
    for (let i = 0; i < 20; i++) {
        const y = y0 + 21 + i * 22;
        for (const x of [bl + 7, br - 7]) s += C(x, y, 4.6, '#e3b948') + C(x, y, 2, '#2a2a2a');
    }
    for (const [x, y] of [[bl + 42, y0 + 16], [bl + 140, y0 + 16], [bl + 42, y0 + bh - 18], [bl + 140, y0 + bh - 18]]) s += C(x, y, 8, '#e3b948', { s: '#9c7a1e', sw: 1 }) + C(x, y, 4, '#1d6a37');
    s += R(cx - 52, y0 + 66, 24, 34, '#eceae2', { rx: 3, s: '#8d8d85' }) + R(cx - 46, y0 + 74, 12, 18, '#2a2a2a', { rx: 2 });
    s += X(cx - 60, y0 + 84, 'BOOTSEL', { z: 7.5, f: '#d8f0df', w: 'bold', r: -90 });
    s += R(bl + 37, y0 + 33, 9, 6, '#eaf27a', { rx: 1 });
    s += R(cx + 40, y0 + 128, 26, 20, '#1f2327', { rx: 2 }) + R(cx + 20, y0 + 64, 12, 22, '#1f2327', { rx: 1 });
    s += R(cx - 34, y0 + 170, 68, 68, '#1f2327', { rx: 4 }) + X(cx, y0 + 202, 'RP2040', { z: 10, f: '#fff', w: 'bold' }) + X(cx, y0 + 218, 'or RP2350', { z: 8, f: '#cfd6dc' });
    for (const [x, y, w, h] of [[cx + 42, y0 + 176, 8, 5], [cx + 42, y0 + 190, 8, 5], [cx - 60, y0 + 150, 6, 9], [cx + 52, y0 + 100, 6, 9], [cx - 20, y0 + 252, 9, 5], [cx + 14, y0 + 252, 9, 5]]) s += R(x, y, w, h, '#cdb98a');
    s += X(cx, y0 + 266, 'DEBUG', { z: 6.5, f: '#d8f0df', w: 'bold' });
    for (const dx of [-18, 0, 18]) s += C(cx + dx, y0 + 278, 4, '#e3b948') + C(cx + dx, y0 + 278, 1.7, '#2a2a2a');
    s += R(bl + 46, y0 + 296, 64, 92, '#d3d7da', { rx: 3, s: '#9aa0a6', sw: 1.5 });
    s += X(bl + 78, y0 + 336, 'Wi-Fi', { z: 9, f: '#394047', w: 'bold' }) + X(bl + 78, y0 + 350, '+ Bluetooth', { z: 7.5, f: '#394047' });
    s += `<path d="M${bl + 120} ${y0 + 410}h30v-14h-24v10h18v-6h-12" stroke="#e8cf86" stroke-width="2" fill="none"/>`;
    s += X(bl + 30, y0 + 342, 'Raspberry Pi Pico W / 2 W', { z: 7.5, f: '#d8f0df', w: 'bold', r: -90 });
    return s;
};

const picoRow = (e, i, left, bl, br, y0) => {
    const [n, nm, k, u = '', c = '', sp = ''] = e;
    const y = y0 + 21 + i * 22;
    const [pf, cf, ct, pt] = PK[k];
    const W = 60;
    let s = '';
    if (left) {
        s += L(bl - 5, y, bl + 3, y, '#7d8790', 1.5) + C(bl - 13, y, 8.5, cf) + X(bl - 13, y + 3.2, n, { z: 9, f: ct, w: 'bold' });
        s += PILL(bl - 84, y - 8, 58, 16, nm, pf, pt);
        [sp, c, u].forEach((t, j) => { if (t) s += PILL(bl - 87 - W - j * (W + 3), y - 8, W, 16, t, chipFill(t)); });
    } else {
        s += L(br - 3, y, br + 5, y, '#7d8790', 1.5) + C(br + 13, y, 8.5, cf) + X(br + 13, y + 3.2, n, { z: 9, f: ct, w: 'bold' });
        s += PILL(br + 26, y - 8, 58, 16, nm, pf, pt);
        [sp, c, u].forEach((t, j) => { if (t) s += PILL(br + 87 + j * (W + 3), y - 8, W, 16, t, chipFill(t)); });
    }
    return s;
};

export const picoSvg = () => {
    const bl = 292, bw = 182, y0 = 44, bh = 458;
    const br = bl + bw, cx = bl + bw / 2;
    let s = picoBoard(bl, y0, bw, bh);
    PICO.slice(0, 20).forEach((e, i) => { s += picoRow(e, i, true, bl, br, y0); });
    PICO.slice(20).forEach((e, i) => { s += picoRow(PICO[39 - i], i, false, bl, br, y0); });
    s += L(bl + 41, y0 + 33, bl + 41, 24, '#8a9a3a', 1.2) + X(bl + 41, 16, 'LED (WL_GPIO0, via the wireless chip)', { z: 9, f: 'currentColor', w: 'bold', a: 'start' });
    const dl = [[-18, 'SWCLK'], [0, 'GND'], [18, 'SWDIO']];
    dl.forEach(([dx, t], j) => {
        const px = cx + (j - 1) * 66;
        s += L(cx + dx, y0 + 282, px, y0 + bh + 16, '#7fa89a', 1) + PILL(px - 28, y0 + bh + 16, 56, 16, t, t === 'GND' ? '#33383d' : '#f3b778', t === 'GND' ? '#fff' : '#1d2327');
    });
    const key = [['Power', '#ee7b6d'], ['Ground', '#33383d', '#fff'], ['GPIO', '#d4e8a8'], ['UART', KC.UART], ['I2C', KC.I2C], ['SPI', KC.SPI], ['ADC', KC.ADC], ['Control', '#f7c9c4'], ['Debug', '#f3b778']];
    key.forEach(([t, f, tc], j) => { s += PILL(20 + j * 82, y0 + bh + 54, 76, 16, t, f, tc || '#1d2327'); });
    return WRAP(766, y0 + bh + 82, s);
};

const PI_ODD = [
    [1, '3.3V', 'p3'], [3, 'GPIO2', 'io', 'I2C1 SDA'], [5, 'GPIO3', 'io', 'I2C1 SCL'], [7, 'GPIO4', 'io', 'GPCLK0'], [9, 'GND', 'gnd'],
    [11, 'GPIO17', 'io'], [13, 'GPIO27', 'io'], [15, 'GPIO22', 'io'], [17, '3.3V', 'p3'], [19, 'GPIO10', 'io', 'SPI0 MOSI'],
    [21, 'GPIO9', 'io', 'SPI0 MISO'], [23, 'GPIO11', 'io', 'SPI0 SCLK'], [25, 'GND', 'gnd'], [27, 'GPIO0', 'io', 'ID_SD'], [29, 'GPIO5', 'io', 'GPCLK1'],
    [31, 'GPIO6', 'io', 'GPCLK2'], [33, 'GPIO13', 'io', 'PWM1'], [35, 'GPIO19', 'io', 'SPI1 MISO'], [37, 'GPIO26', 'io'], [39, 'GND', 'gnd']
];
const PI_EVEN = [
    [2, '5V', 'p5'], [4, '5V', 'p5'], [6, 'GND', 'gnd'], [8, 'GPIO14', 'io', 'UART TXD'], [10, 'GPIO15', 'io', 'UART RXD'],
    [12, 'GPIO18', 'io', 'PWM0'], [14, 'GND', 'gnd'], [16, 'GPIO23', 'io'], [18, 'GPIO24', 'io'], [20, 'GND', 'gnd'],
    [22, 'GPIO25', 'io'], [24, 'GPIO8', 'io', 'SPI0 CE0'], [26, 'GPIO7', 'io', 'SPI0 CE1'], [28, 'GPIO1', 'io', 'ID_SC'], [30, 'GND', 'gnd'],
    [32, 'GPIO12', 'io', 'PWM0'], [34, 'GND', 'gnd'], [36, 'GPIO16', 'io'], [38, 'GPIO20', 'io', 'SPI1 MOSI'], [40, 'GPIO21', 'io', 'SPI1 SCLK']
];
const PIK = { p3: ['#f6c48a', '#f0a23c', '#1d2327', '#1d2327'], p5: ['#ee7b6d', '#d9503f', '#fff', '#1d2327'], gnd: ['#33383d', '#33383d', '#fff', '#fff'], io: ['#d4e8a8', '#4f8a3c', '#fff', '#1d2327'] };

const piBoard = (bx, by, bw, bh) => {
    let s = R(bx, by, bw, bh, '#2f8f4e', { rx: 10, s: '#1d6a37', sw: 2 });
    for (const [x, y] of [[16, 15], [235, 15], [16, 275], [235, 275]]) s += C(bx + x, by + y, 8, '#e3b948', { s: '#9c7a1e' }) + C(bx + x, by + y, 4, '#1d6a37');
    s += R(bx + 77, by + 3, 96, 12, '#1f2327', { rx: 2 }) + R(bx + 85, by + 6, 80, 5, '#4a4f55');
    s += X(bx + 125, by + 31, 'DSI', { z: 7, f: '#d8f0df', w: 'bold' });
    s += R(bx - 7, by + 31, 26, 34, '#c9ced3', { rx: 3, s: '#8a9097' }) + R(bx - 3, by + 38, 14, 20, '#3a3f44', { rx: 2 });
    s += R(bx - 9, by + 107, 52, 64, '#d4d6d8', { rx: 3, s: '#8a9097' }) + R(bx - 3, by + 119, 38, 40, '#2b2f33', { rx: 2 }) + X(bx + 16, by + 139, 'HDMI', { z: 8, f: '#d8f0df', w: 'bold', r: -90 });
    s += R(bx + 4, by + 187, 52, 14, '#ece8da', { rx: 2, s: '#8d8d85' }) + R(bx + 10, by + 190, 40, 8, '#2b2f33');
    s += R(bx - 8, by + 221, 58, 26, '#2b2f33', { rx: 4, s: '#111' }) + C(bx + 8, by + 234, 6, '#9aa0a6');
    s += R(bx + 112, by + 92, 58, 58, '#cfd3d6', { rx: 4, s: '#8f949a', sw: 1.5 }) + X(bx + 141, by + 118, 'BCM', { z: 8, f: '#394047', w: 'bold' }) + X(bx + 141, by + 130, '2837B0', { z: 8, f: '#394047', w: 'bold' });
    s += R(bx + 162, by + 40, 46, 42, '#e6e9ec', { rx: 4, s: '#9aa0a6' }) + X(bx + 185, by + 59, 'Wi-Fi', { z: 8, f: '#394047', w: 'bold' }) + X(bx + 185, by + 71, '+ BT', { z: 8, f: '#394047', w: 'bold' });
    s += R(bx + 112, by + 252, 50, 44, '#1f2327', { rx: 3 }) + X(bx + 137, by + 277, 'LAN7515', { z: 8, f: '#fff', w: 'bold' });
    s += R(bx + 6, by + bh - 62, 82, 66, '#c2c6ca', { rx: 3, s: '#8a9097' }) + R(bx + 16, by + bh - 52, 62, 50, '#6f757a', { rx: 2 });
    s += R(bx + 104, by + bh - 62, 62, 66, '#c9ced3', { rx: 3, s: '#8a9097' }) + R(bx + 112, by + bh - 50, 46, 11, '#2b2f33') + R(bx + 112, by + bh - 30, 46, 11, '#2b2f33');
    s += R(bx + 178, by + bh - 62, 62, 66, '#c9ced3', { rx: 3, s: '#8a9097' }) + R(bx + 186, by + bh - 50, 46, 11, '#2b2f33') + R(bx + 186, by + bh - 30, 46, 11, '#2b2f33');
    const hx = bx + bw - 32, hy = by + 28;
    s += R(hx, hy, 26, 230, '#1f2327', { rx: 2 });
    for (let r = 0; r < 20; r++) for (let q = 0; q < 2; q++) s += R(hx + 5 + q * 12.5, hy + 8 + r * 11.2, 6, 6, r === 0 && q === 0 ? '#fff' : '#e3b948');
    return s;
};

const piRow = (e, i, odd, cxT, y0) => {
    const [n, nm, k, ch] = e;
    const y = y0 + i * 26 + 13;
    const [pf, cf, ct, pt] = PIK[k];
    const circ = ch ? chipFill(ch) : cf;
    const ctext = ch ? '#1d2327' : ct;
    let s = '';
    if (odd) {
        s += C(cxT - 14, y, 10, circ) + X(cxT - 14, y + 3.4, n, { z: 9.5, f: ctext, w: 'bold' });
        s += PILL(cxT - 90, y - 9, 62, 18, nm, pf, pt);
        if (ch) s += PILL(cxT - 171, y - 9, 78, 18, ch, chipFill(ch));
    } else {
        s += C(cxT + 14, y, 10, circ) + X(cxT + 14, y + 3.4, n, { z: 9.5, f: ctext, w: 'bold' });
        s += PILL(cxT + 28, y - 9, 62, 18, nm, pf, pt);
        if (ch) s += PILL(cxT + 93, y - 9, 78, 18, ch, chipFill(ch));
    }
    return s;
};

export const piSvg = () => {
    const bx = 118, by = 118, bw = 250, bh = 382;
    const cxT = 614, ty = 62;
    let s = '<rect x="436" y="40" width="360" height="548" rx="6" fill="none" stroke="#e8603c" stroke-width="3"/>';
    s += `<path d="M${bx + bw - 6} ${by + 28}L436 40M${bx + bw - 6} ${by + 258}L436 588" stroke="#e8603c" stroke-width="3" fill="none"/>`;
    s += piBoard(bx, by, bw, bh);
    PI_ODD.forEach((e, i) => { s += piRow(e, i, true, cxT, ty); });
    PI_EVEN.forEach((e, i) => { s += piRow(e, i, false, cxT, ty); });
    const lab = (a, y, t1, t2) => X(bx - 14, y, t1, { a: 'end', z: 10, f: 'currentColor', w: 'bold' }) + (t2 ? X(bx - 14, y + 13, t2, { a: 'end', z: 10, f: 'currentColor', w: 'bold' }) : '');
    s += lab(0, by + 44, '5V POWER', '(MICRO USB)') + lab(0, by + 134, 'DISPLAY', '(HDMI)') + lab(0, by + 192, 'CAMERA (CSI)') + lab(0, by + 238, 'AUDIO JACK');
    s += X(bx + 22, by + bh + 20, 'ETHERNET', { z: 10, f: 'currentColor', w: 'bold' }) + X(bx + 135, by + bh + 20, 'USB', { z: 10, f: 'currentColor', w: 'bold' }) + X(bx + 209, by + bh + 20, 'USB', { z: 10, f: 'currentColor', w: 'bold' });
    s += X(bx + bw - 19, by - 8, 'GPIO', { z: 10, f: 'currentColor', w: 'bold' });
    s += X(cxT, 31, 'GPIO header, pin 1 at the top left (white square)', { z: 10, f: 'currentColor', w: 'bold' });
    const key = [['3.3V', '#f6c48a'], ['5V', '#ee7b6d'], ['GND', '#33383d', '#fff'], ['GPIO', '#d4e8a8'], ['I2C', KC.I2C], ['UART', KC.UART], ['SPI', KC.SPI], ['PWM', KC.PWM], ['HAT ID', KC.ID]];
    key.forEach(([t, f, tc], j) => { s += PILL(20 + j * 85, 614, 78, 16, t, f, tc || '#1d2327'); });
    return WRAP(800, 646, s);
};

export const uartSvg = () => {
    let s = R(10, 20, 220, 230, '#e8eef4', { rx: 8, s: '#8a9aa8', sw: 2 });
    s += X(120, 44, 'USB-to-TTL adapter', { z: 12, w: 'bold' }) + X(120, 60, 'set to 3.3V logic', { z: 10, f: '#4a5560' });
    const ad = [['GND', 100, '#33383d', '#fff'], ['RX', 150, '#a9cdf2'], ['TX', 190, '#c8b4ea'], ['VCC / 5V', 230, '#f7c9c4']];
    ad.forEach(([t, y, f, tc]) => { s += PILL(130, y - 9, 70, 18, t, f, tc || '#1d1d1d') + C(230, y, 5, '#e3b948', { s: '#9c7a1e' }); });
    s += R(30, 90, 56, 110, '#c9ced3', { rx: 4, s: '#8a9097' }) + X(58, 150, 'USB', { z: 11, w: 'bold', f: '#394047' });
    s += R(430, 14, 262, 62, '#1f2327', { rx: 4 });
    const pins = [[2, '5V', 460, '#ee7b6d'], [4, '5V', 500, '#ee7b6d'], [6, 'GND', 540, '#33383d'], [8, 'TXD', 580, '#c8b4ea'], [10, 'RXD', 620, '#c8b4ea']];
    pins.forEach(([n, t, x, f]) => {
        s += R(x - 8, 40, 16, 16, '#e3b948') + X(x, 32, n, { z: 10, f: '#fff', w: 'bold' }) + PILL(x - 20, 82, 40, 16, t, f, f === '#33383d' ? '#fff' : '#1d2327');
    });
    s += X(561, 9, 'Raspberry Pi 3B+ header, outer row', { z: 10, f: 'currentColor', w: 'bold' });
    const wires = [[100, 540, '#2a2a2a'], [150, 580, '#3d7fd6'], [190, 620, '#8a5bd1']];
    wires.forEach(([y, x, c]) => { s += `<path d="M235 ${y}H${x}V104" stroke="${c}" stroke-width="3.5" fill="none" stroke-linejoin="round"/>`; });
    s += L(235, 230, 330, 230, '#d9503f', 3, '6 5') + L(322, 220, 342, 240, '#d9503f', 3) + L(342, 220, 322, 240, '#d9503f', 3);
    s += X(352, 234, 'leave unconnected, the Pi powers itself', { a: 'start', z: 10.5, f: 'currentColor', w: 'bold' });
    s += X(300, 142, 'adapter RX to Pi TXD (pin 8)', { a: 'start', z: 10.5, f: 'currentColor' }) + X(300, 182, 'adapter TX to Pi RXD (pin 10)', { a: 'start', z: 10.5, f: 'currentColor' }) + X(300, 92, 'GND to GND (pin 6)', { a: 'start', z: 10.5, f: 'currentColor' });
    return WRAP(704, 266, s);
};
