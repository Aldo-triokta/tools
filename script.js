
/* =================================
   DATA TOOLS
================================= */

const tools = [
    {
        id: 'calculator',
        name: 'Calculator',
        icon: '🧮',
        category: 'utility',
        description: 'Kalkulator sederhana untuk perhitungan sehari-hari.'
    },
    {
        id: 'password',
        name: 'Password Generator',
        icon: '🔐',
        category: 'utility',
        description: 'Buat password acak dengan berbagai kombinasi.'
    },
    {
        id: 'word',
        name: 'Word Counter',
        icon: '📝',
        category: 'text',
        description: 'Hitung kata, karakter, dan kalimat.'
    },
    {
        id: 'case',
        name: 'Text Formatter',
        icon: '🔤',
        category: 'text',
        description: 'Ubah huruf menjadi uppercase, lowercase, dan lainnya.'
    },
    {
        id: 'json',
        name: 'JSON Formatter',
        icon: '📋',
        category: 'developer',
        description: 'Rapikan dan validasi format JSON.'
    },
    {
        id: 'base64',
        name: 'Base64 Converter',
        icon: '🔄',
        category: 'developer',
        description: 'Encode dan decode teks menggunakan Base64.'
    },
    {
        id: 'color',
        name: 'Color Picker',
        icon: '🎨',
        category: 'utility',
        description: 'Pilih warna dan dapatkan kode HEX.'
    },
    {
        id: 'converter',
        name: 'Unit Converter',
        icon: '📏',
        category: 'converter',
        description: 'Konversi satuan panjang, berat, dan suhu.'
    },
    {
        id: 'stopwatch',
        name: 'Stopwatch',
        icon: '⏱️',
        category: 'utility',
        description: 'Ukur waktu dengan stopwatch digital.'
    }
];

let timerInterval = null;
let timerStarted = false;
let timerElapsed = 0;

/* =================================
   RENDER TOOLS
================================= */

function renderTools(data = tools) {
    const grid = document.getElementById('toolsGrid');

    grid.innerHTML = data.map(tool => `
        <article class="tool-card" onclick="openTool('${tool.id}')">
            <div class="tool-icon">${tool.icon}</div>
            <h3>${tool.name}</h3>
            <p>${tool.description}</p>
            <div class="tool-arrow">↗</div>
        </article>
    `).join('');

    document.getElementById('toolCount').textContent =
        `${data.length} tools tersedia`;
}

function searchTools() {
    const keyword = document.getElementById('searchInput')
        .value.toLowerCase();

    const result = tools.filter(tool =>
        tool.name.toLowerCase().includes(keyword) ||
        tool.description.toLowerCase().includes(keyword)
    );

    renderTools(result);
}

function filterCategory(category) {
    const result = category === 'all'
        ? tools
        : tools.filter(tool => tool.category === category);

    const titles = {
        all: 'All Tools',
        utility: 'Utilities',
        developer: 'Developer Tools',
        text: 'Text Tools',
        converter: 'Converters'
    };

    document.getElementById('sectionTitle').textContent =
        titles[category] || 'All Tools';

    document.getElementById('searchInput').value = '';

    renderTools(result);
    showHome();
}

/* =================================
   NAVIGATION
================================= */

function showHome() {
    document.getElementById('homeSection').style.display = 'block';
    document.getElementById('workspace').classList.remove('show');
    document.getElementById('hero').style.display = 'block';
    document.getElementById('breadcrumb').textContent = 'Dashboard';
    document.getElementById('sidebar').classList.remove('open');
}

function closeTool() {
    document.getElementById('workspace').classList.remove('show');
    document.getElementById('breadcrumb').textContent = 'Dashboard';
}

function toggleSidebar() {
    document.getElementById('sidebar').classList.toggle('open');
}

/* =================================
   OPEN TOOL
================================= */

function openTool(id) {
    const tool = tools.find(item => item.id === id);

    if (!tool) return;

    document.getElementById('workspace').classList.add('show');
    document.getElementById('homeSection').style.display = 'none';
    document.getElementById('hero').style.display = 'none';

    document.getElementById('workspaceTitle').textContent = tool.name;
    document.getElementById('workspaceIcon').textContent = tool.icon;
    document.getElementById('workspaceDescription').textContent =
        tool.description;

    document.getElementById('breadcrumb').textContent = tool.name;

    const content = document.getElementById('toolContent');

    content.innerHTML = '';

    const renderers = {
        calculator: calculatorTool,
        password: passwordTool,
        word: wordTool,
        case: caseTool,
        json: jsonTool,
        base64: base64Tool,
        color: colorTool,
        converter: converterTool,
        stopwatch: stopwatchTool
    };

    if (renderers[id]) {
        renderers[id](content);
    }

    document.getElementById('workspace').scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });

    document.getElementById('sidebar').classList.remove('open');
}

/* =================================
   CALCULATOR
================================= */

function calculatorTool(container) {
    container.innerHTML = `
        <div class="calculator">
            <input class="calc-display" id="calcDisplay"
                value="0" readonly>

            <div class="calc-grid">
                <button onclick="calcClear()">AC</button>
                <button onclick="calcDelete()">DEL</button>
                <button class="operator" onclick="calcInput('%')">%</button>
                <button class="operator" onclick="calcInput('/')">÷</button>

                <button onclick="calcInput('7')">7</button>
                <button onclick="calcInput('8')">8</button>
                <button onclick="calcInput('9')">9</button>
                <button class="operator" onclick="calcInput('*')">×</button>

                <button onclick="calcInput('4')">4</button>
                <button onclick="calcInput('5')">5</button>
                <button onclick="calcInput('6')">6</button>
                <button class="operator" onclick="calcInput('-')">−</button>

                <button onclick="calcInput('1')">1</button>
                <button onclick="calcInput('2')">2</button>
                <button onclick="calcInput('3')">3</button>
                <button class="operator" onclick="calcInput('+')">+</button>

                <button onclick="calcInput('0')">0</button>
                <button onclick="calcInput('00')">00</button>
                <button onclick="calcInput('.')">.</button>
                <button class="equals" onclick="calcResult()">=</button>
            </div>
        </div>
    `;
}

function calcInput(value) {
    const display = document.getElementById('calcDisplay');

    if (display.value === 'Error') display.value = '0';

    if (display.value === '0' && /[0-9]/.test(value)) {
        display.value = value;
    } else {
        display.value += value;
    }
}

function calcClear() {
    document.getElementById('calcDisplay').value = '0';
}

function calcDelete() {
    const display = document.getElementById('calcDisplay');
    display.value = display.value.slice(0, -1) || '0';
}

function calcResult() {
    const display = document.getElementById('calcDisplay');
    const expression = display.value;

    if (!/^[0-9+\-*/%.() ]+$/.test(expression)) {
        display.value = 'Error';
        return;
    }

    try {
        const result = Function(
            '"use strict"; return (' + expression + ')'
        )();

        if (!Number.isFinite(result)) throw new Error();

        display.value = String(Number(result.toFixed(10)));
    } catch {
        display.value = 'Error';
    }
}

/* =================================
   PASSWORD GENERATOR
================================= */

function passwordTool(container) {
    container.innerHTML = `
        <div class="field">
            <label>Panjang password</label>
            <input type="number" id="passLength"
                value="16" min="4" max="128">
        </div>

        <div class="options">
            <label><input type="checkbox" id="passUpper" checked> A-Z</label>
            <label><input type="checkbox" id="passLower" checked> a-z</label>
            <label><input type="checkbox" id="passNumber" checked> 0-9</label>
            <label><input type="checkbox" id="passSymbol" checked> Simbol</label>
        </div>

        <button class="action-btn" onclick="generatePassword()">
            Generate Password
        </button>

        <div class="result" id="passwordResult">
            Password kamu akan muncul di sini.
        </div>

        <button class="secondary-btn" style="margin-top:12px"
            onclick="copyElement('passwordResult')">
            Copy Password
        </button>
    `;
}

function generatePassword() {
    const length = Number(document.getElementById('passLength').value);

    if (!Number.isInteger(length) || length < 4 || length > 128) {
        showToast('Panjang password harus 4–128 karakter.');
        return;
    }

    const groups = [];

    if (document.getElementById('passUpper').checked)
        groups.push('ABCDEFGHIJKLMNOPQRSTUVWXYZ');

    if (document.getElementById('passLower').checked)
        groups.push('abcdefghijklmnopqrstuvwxyz');

    if (document.getElementById('passNumber').checked)
        groups.push('0123456789');

    if (document.getElementById('passSymbol').checked)
        groups.push('!@#$%^&*()_+-=?');

    if (!groups.length) {
        showToast('Pilih minimal satu jenis karakter.');
        return;
    }

    const all = groups.join('');
    const random = new Uint32Array(length);

    crypto.getRandomValues(random);

    let password = '';

    groups.forEach((group, index) => {
        password += group[random[index] % group.length];
    });

    for (let i = groups.length; i < length; i++) {
        password += all[random[i] % all.length];
    }

    password = password.split('');

    for (let i = password.length - 1; i > 0; i--) {
        const value = new Uint32Array(1);
        crypto.getRandomValues(value);

        const j = value[0] % (i + 1);

        [password[i], password[j]] = [password[j], password[i]];
    }

    document.getElementById('passwordResult').textContent =
        password.join('');
}

/* =================================
   WORD COUNTER
================================= */

function wordTool(container) {
    container.innerHTML = `
        <div class="field">
            <label>Masukkan teks</label>
            <textarea id="wordInput"
                placeholder="Ketik atau tempel teks di sini..."
                oninput="countWords()"></textarea>
        </div>

        <div class="result" id="wordResult">
            Kata: 0 | Karakter: 0 | Kalimat: 0
        </div>
    `;
}

function countWords() {
    const text = document.getElementById('wordInput').value;

    const words = text.trim()
        ? text.trim().split(/\s+/).length : 0;

    const sentences = text.trim()
        ? (text.match(/[.!?]+/g) || []).length : 0;

    document.getElementById('wordResult').textContent =
        `Kata: ${words}\n` +
        `Karakter: ${text.length}\n` +
        `Tanpa spasi: ${text.replace(/\s/g, '').length}\n` +
        `Kalimat: ${sentences}`;
}

/* =================================
   TEXT FORMATTER
================================= */

function caseTool(container) {
    container.innerHTML = `
        <div class="field">
            <label>Masukkan teks</label>
            <textarea id="caseInput"
                placeholder="Tulis teks yang ingin diubah..."></textarea>
        </div>

        <div class="button-group">
            <button class="action-btn" onclick="formatText('upper')">UPPERCASE</button>
            <button class="action-btn" onclick="formatText('lower')">lowercase</button>
            <button class="action-btn" onclick="formatText('title')">Title Case</button>
            <button class="secondary-btn" onclick="formatText('sentence')">Sentence case</button>
        </div>

        <div class="result" id="caseResult">
            Hasil akan muncul di sini.
        </div>

        <button class="secondary-btn" style="margin-top:12px"
            onclick="copyElement('caseResult')">
            Copy hasil
        </button>
    `;
}

function formatText(type) {
    const text = document.getElementById('caseInput').value;
    let result = text;

    if (type === 'upper') result = text.toUpperCase();

    if (type === 'lower') result = text.toLowerCase();

    if (type === 'title') {
        result = text.toLowerCase().replace(/\b\w/g, char =>
            char.toUpperCase()
        );
    }

    if (type === 'sentence') {
        result = text.toLowerCase().replace(
            /(^\s*[a-z]|[.!?]\s+[a-z])/g,
            char => char.toUpperCase()
        );
    }

    document.getElementById('caseResult').textContent = result;
}

/* =================================
   JSON FORMATTER
================================= */

function jsonTool(container) {
    container.innerHTML = `
        <div class="field">
            <label>JSON Input</label>
            <textarea id="jsonInput" style="min-height:180px"
                placeholder='{"name":"NexByte","version":1}'></textarea>
        </div>

        <div class="button-group">
            <button class="action-btn" onclick="formatJSON()">Format JSON</button>
            <button class="secondary-btn" onclick="minifyJSON()">Minify JSON</button>
        </div>

        <div class="result" id="jsonResult">
            Hasil JSON akan muncul di sini.
        </div>

        <button class="secondary-btn" style="margin-top:12px"
            onclick="copyElement('jsonResult')">
            Copy hasil
        </button>
    `;
}

function formatJSON() {
    processJSON(2);
}

function minifyJSON() {
    processJSON(0);
}

function processJSON(spaces) {
    const input = document.getElementById('jsonInput').value;

    try {
        const parsed = JSON.parse(input);

        document.getElementById('jsonResult').textContent =
            JSON.stringify(parsed, null, spaces);

        showToast('JSON berhasil diproses!');
    } catch (error) {
        document.getElementById('jsonResult').textContent =
            'JSON tidak valid: ' + error.message;
    }
}

/* =================================
   BASE64 CONVERTER
================================= */

function base64Tool(container) {
    container.innerHTML = `
        <div class="field">
            <label>Masukkan teks</label>
            <textarea id="baseInput"
                placeholder="Masukkan teks di sini..."></textarea>
        </div>

        <div class="button-group">
            <button class="action-btn" onclick="convertBase64('encode')">Encode</button>
            <button class="secondary-btn" onclick="convertBase64('decode')">Decode</button>
        </div>

        <div class="result" id="baseResult">
            Hasil akan muncul di sini.
        </div>

        <button class="secondary-btn" style="margin-top:12px"
            onclick="copyElement('baseResult')">
            Copy hasil
        </button>
    `;
}

function convertBase64(mode) {
    const input = document.getElementById('baseInput').value;

    try {
        const result = mode === 'encode'
            ? btoa(unescape(encodeURIComponent(input)))
            : decodeURIComponent(escape(atob(input)));

        document.getElementById('baseResult').textContent = result;
    } catch {
        document.getElementById('baseResult').textContent =
            'Input tidak valid.';
    }
}

/* =================================
   COLOR PICKER
================================= */

function colorTool(container) {
    container.innerHTML = `
        <div class="field">
            <label>Pilih warna</label>
            <input type="color" id="colorInput"
                value="#a855f7"
                style="height:60px;cursor:pointer"
                oninput="updateColor()">
        </div>

        <div id="colorPreview"
            style="height:120px;border-radius:12px;
            background:#a855f7;margin-bottom:15px">
        </div>

        <div class="result" id="colorResult">#A855F7</div>

        <button class="action-btn" style="margin-top:12px"
            onclick="copyElement('colorResult')">
            Copy HEX
        </button>
    `;
}

function updateColor() {
    const color = document.getElementById('colorInput').value;

    document.getElementById('colorPreview').style.background = color;

    document.getElementById('colorResult').textContent =
        color.toUpperCase();
}

/* =================================
   UNIT CONVERTER
================================= */

const unitData = {
    length: {
        meter: 1,
        kilometer: 1000,
        centimeter: 0.01,
        millimeter: 0.001
    },
    weight: {
        kilogram: 1,
        gram: 0.001,
        milligram: 0.000001,
        ton: 1000
    },
    temperature: {
        celsius: 1,
        fahrenheit: 1,
        kelvin: 1
    }
};

function converterTool(container) {
    container.innerHTML = `
        <div class="field">
            <label>Kategori</label>
            <select id="unitCategory" onchange="updateUnits()">
                <option value="length">Panjang</option>
                <option value="weight">Berat</option>
                <option value="temperature">Suhu</option>
            </select>
        </div>

        <div class="field">
            <label>Nilai</label>
            <input type="number" id="unitValue"
                value="1" oninput="convertUnit()">
        </div>

        <div class="field">
            <label>Dari</label>
            <select id="unitFrom" onchange="convertUnit()"></select>
        </div>

        <div class="field">
            <label>Ke</label>
            <select id="unitTo" onchange="convertUnit()"></select>
        </div>

        <div class="result" id="unitResult">Hasil: 100 cm</div>
    `;

    updateUnits();
}

function updateUnits() {
    const category = document.getElementById('unitCategory').value;
    const units = Object.keys(unitData[category]);

    ['unitFrom', 'unitTo'].forEach((id, index) => {
        const select = document.getElementById(id);

        select.innerHTML = units.map(unit =>
            `<option value="${unit}">${unit}</option>`
        ).join('');

        select.value = units[index === 0 ? 0 : Math.min(1, units.length - 1)];
    });

    convertUnit();
}

function convertUnit() {
    const category = document.getElementById('unitCategory').value;
    const value = Number(document.getElementById('unitValue').value);
    const from = document.getElementById('unitFrom').value;
    const to = document.getElementById('unitTo').value;

    let result;

    if (category === 'temperature') {
        let celsius;

        if (from === 'celsius') celsius = value;
        if (from === 'fahrenheit') celsius = (value - 32) * 5 / 9;
        if (from === 'kelvin') celsius = value - 273.15;

        if (to === 'celsius') result = celsius;
        if (to === 'fahrenheit') result = celsius * 9 / 5 + 32;
        if (to === 'kelvin') result = celsius + 273.15;
    } else {
        result = value * unitData[category][from] /
            unitData[category][to];
    }

    document.getElementById('unitResult').textContent =
        `Hasil: ${Number.isFinite(result) ? Number(result.toFixed(8)) : '0'} ${to}`;
}

/* =================================
   STOPWATCH
================================= */

function stopwatchTool(container) {
    container.innerHTML = `
        <p style="color:var(--muted);font-size:12px">
            Stopwatch digital
        </p>

        <div class="timer-display" id="timerDisplay">00:00:00</div>

 