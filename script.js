// ─── Burger menu ─────────────────────────────────────────────────────────────
const burgerBtn = document.getElementById('burger-btn');
const mobileMenu = document.getElementById('mobile-menu');
const burgerLines = document.querySelectorAll('.burger-line');

if (burgerBtn) {
    burgerBtn.addEventListener('click', function () {
        const isOpen = !mobileMenu.classList.contains('hidden');
        mobileMenu.classList.toggle('hidden');
        // Animate to X
        if (!isOpen) {
            burgerLines[0].style.transform = 'translateY(8px) rotate(45deg)';
            burgerLines[1].style.opacity = '0';
            burgerLines[2].style.transform = 'translateY(-8px) rotate(-45deg)';
        } else {
            burgerLines[0].style.transform = '';
            burgerLines[1].style.opacity = '';
            burgerLines[2].style.transform = '';
        }
    });
}

// Close mobile menu on nav-link click
document.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', function () {
        mobileMenu.classList.add('hidden');
        burgerLines[0].style.transform = '';
        burgerLines[1].style.opacity = '';
        burgerLines[2].style.transform = '';
    });
});

// Tab navigation
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const target = this.getAttribute('href').substring(1);
        // Activate all nav-links with same href (desktop + mobile)
        document.querySelectorAll('.nav-link').forEach(el => {
            el.classList.remove('active');
            if (el.getAttribute('href') === '#' + target) el.classList.add('active');
        });
        document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));
        document.getElementById(target).classList.add('active');
    });
});

// ─── Theory content ───────────────────────────────────────────────────────────
function showTheory(topic) {
    const container = document.getElementById('theory-content');
    let title = '';
    let content = '';

    switch(topic) {

        case 'linear-algebra':
            title = 'Основы линейной алгебры';
            content = `
                <h4 class="text-xl font-medium text-gray-800 mb-3">Векторные пространства</h4>
                <p class="text-gray-600 mb-4">Векторное пространство — это множество элементов (векторов), для которых определены операции сложения и умножения на скаляр, удовлетворяющие определённым аксиомам.</p>
                <h4 class="text-xl font-medium text-gray-800 mb-3">Основные понятия</h4>
                <ul class="list-disc pl-5 space-y-2 text-gray-600 mb-4">
                    <li><strong>Линейная комбинация</strong> — выражение вида a₁v₁ + a₂v₂ + … + aₙvₙ</li>
                    <li><strong>Линейная зависимость</strong> — один из векторов можно выразить через другие</li>
                    <li><strong>Базис</strong> — максимальная линейно независимая система векторов</li>
                    <li><strong>Размерность</strong> — количество векторов в базисе</li>
                </ul>
                <div class="bg-blue-50 p-4 rounded-md border border-blue-100">
                    <h5 class="font-medium text-blue-800 mb-2">Пример:</h5>
                    <p class="text-blue-700">В пространстве R³ стандартный базис: e₁=(1,0,0), e₂=(0,1,0), e₃=(0,0,1)</p>
                </div>`;
            break;

        case 'matrices':
            title = 'Матрицы и операции над ними';
            content = `
                <h4 class="text-xl font-medium text-gray-800 mb-3">Определение матрицы</h4>
                <p class="text-gray-600 mb-4">Матрица — прямоугольная таблица чисел из m строк и n столбцов. Обозначается A=(aᵢⱼ).</p>
                <h4 class="text-xl font-medium text-gray-800 mb-3">Основные операции</h4>
                <ul class="list-disc pl-5 space-y-2 text-gray-600 mb-4">
                    <li><strong>Сложение:</strong> C=A+B, cᵢⱼ=aᵢⱼ+bᵢⱼ (размеры должны совпадать)</li>
                    <li><strong>Умножение на скаляр:</strong> B=kA, bᵢⱼ=k·aᵢⱼ</li>
                    <li><strong>Умножение матриц:</strong> C=A·B, cᵢⱼ=∑ₖaᵢₖ·bₖⱼ (нужно m×n на n×p)</li>
                    <li><strong>Транспонирование:</strong> Aᵀ, элемент строки i и столбца j становится элементом j-й строки, i-го столбца</li>
                </ul>
                <div class="bg-blue-50 p-4 rounded-md border border-blue-100">
                    <h5 class="font-medium text-blue-800 mb-2">Пример умножения 2×2:</h5>
                    <p class="text-blue-700 font-mono text-sm">
                        [1 2]   [5 6]   [19 22]<br>
                        [3 4] × [7 8] = [43 50]
                    </p>
                </div>`;
            break;

        case 'determinants':
            title = 'Определители';
            content = `
                <h4 class="text-xl font-medium text-gray-800 mb-3">Что такое определитель?</h4>
                <p class="text-gray-600 mb-4">Определитель (det A или |A|) — скалярная характеристика квадратной матрицы, связанная с объёмом параллелепипеда, натянутого на строки матрицы. Определитель существует только для квадратных матриц.</p>

                <h4 class="text-xl font-medium text-gray-800 mb-3">Формулы вычисления</h4>
                <ul class="list-disc pl-5 space-y-2 text-gray-600 mb-4">
                    <li><strong>Матрица 1×1:</strong> det[a] = a</li>
                    <li><strong>Матрица 2×2:</strong> det[[a,b],[c,d]] = ad − bc</li>
                    <li><strong>Матрица 3×3 (разложение по 1-й строке):</strong><br>
                        det A = a₁₁·M₁₁ − a₁₂·M₁₂ + a₁₃·M₁₃, где Mᵢⱼ — минор</li>
                    <li><strong>Правило Саррюса</strong> (только для 3×3): сумма произведений элементов трёх главных диагоналей минус сумма произведений трёх побочных</li>
                </ul>

                <h4 class="text-xl font-medium text-gray-800 mb-3">Свойства определителей</h4>
                <ul class="list-disc pl-5 space-y-2 text-gray-600 mb-4">
                    <li>det(Aᵀ) = det(A)</li>
                    <li>det(AB) = det(A)·det(B)</li>
                    <li>При перестановке двух строк знак определителя меняется</li>
                    <li>Если две строки одинаковы — det = 0</li>
                    <li>Матрица обратима тогда и только тогда, когда det ≠ 0</li>
                </ul>

                <div class="bg-blue-50 p-4 rounded-md border border-blue-100">
                    <h5 class="font-medium text-blue-800 mb-2">Пример (3×3):</h5>
                    <p class="text-blue-700 font-mono text-sm mb-2">
                        A = [[2, -1, 3], [4, 0, 5], [1, 2, -1]]
                    </p>
                    <p class="text-blue-700 text-sm">
                        det A = 2·(0·(-1)−5·2) − (−1)·(4·(−1)−5·1) + 3·(4·2−0·1)<br>
                        = 2·(−10) + 1·(−9) + 3·8 = −20 − 9 + 24 = <strong>−5</strong>
                    </p>
                </div>`;
            break;

        case 'limits':
            title = 'Пределы функций';
            content = `
                <h4 class="text-xl font-medium text-gray-800 mb-3">Определение предела</h4>
                <p class="text-gray-600 mb-4">Число A называется пределом f(x) при x→a, если для любого ε>0 найдётся δ>0 такое, что при 0<|x−a|<δ выполняется |f(x)−A|<ε. Записывается: lim_{x→a} f(x)=A.</p>

                <h4 class="text-xl font-medium text-gray-800 mb-3">Замечательные пределы</h4>
                <ul class="list-disc pl-5 space-y-2 text-gray-600 mb-4">
                    <li>lim_{x→0} sin(x)/x = 1</li>
                    <li>lim_{x→∞} (1 + 1/x)ˣ = e ≈ 2.71828…</li>
                    <li>lim_{x→0} (1 + x)^(1/x) = e</li>
                    <li>lim_{x→0} (eˣ − 1)/x = 1</li>
                    <li>lim_{x→0} ln(1+x)/x = 1</li>
                </ul>

                <h4 class="text-xl font-medium text-gray-800 mb-3">Методы раскрытия неопределённостей</h4>
                <ul class="list-disc pl-5 space-y-2 text-gray-600 mb-4">
                    <li><strong>0/0 и ∞/∞</strong> — правило Лопиталя: lim f/g = lim f'/g'</li>
                    <li><strong>Факторизация</strong> — разложение на множители</li>
                    <li><strong>Умножение на сопряжённое</strong></li>
                    <li><strong>Эквивалентные бесконечно малые</strong> при x→0: sin x~x, ln(1+x)~x, eˣ−1~x</li>
                </ul>
                <div class="bg-green-50 p-4 rounded-md border border-green-100">
                    <h5 class="font-medium text-green-800 mb-2">Пример (0/0):</h5>
                    <p class="text-green-700 text-sm">lim_{x→1} (x²−1)/(x−1) = lim (x+1)(x−1)/(x−1) = lim (x+1) = <strong>2</strong></p>
                </div>`;
            break;

        case 'derivatives':
            title = 'Производные';
            content = `
                <h4 class="text-xl font-medium text-gray-800 mb-3">Определение производной</h4>
                <p class="text-gray-600 mb-3">Производная функции f в точке x₀ — предел отношения приращения функции к приращению аргумента при стремлении приращения к нулю:</p>
                <div class="bg-gray-100 p-3 rounded-md font-mono text-sm text-gray-800 mb-4 text-center">
                    f'(x₀) = lim<sub>Δx→0</sub> [f(x₀+Δx) − f(x₀)] / Δx
                </div>
                <p class="text-gray-600 mb-4"><strong>Геометрический смысл:</strong> f'(x₀) — тангенс угла наклона касательной к графику в точке x₀. <strong>Физический смысл:</strong> если x — время, то f'(x) — мгновенная скорость изменения величины f.</p>

                <h4 class="text-xl font-medium text-gray-800 mb-3">Условия дифференцируемости</h4>
                <p class="text-gray-600 mb-3">Функция дифференцируема в точке x₀, если предел существует и конечен. Дифференцируемость влечёт непрерывность, но не наоборот. Примеры недифференцируемых точек: угловые точки (|x| в x=0), точки разрыва, точки с вертикальной касательной (∛x в x=0).</p>

                <h4 class="text-xl font-medium text-gray-800 mb-3">Таблица производных</h4>
                <div class="overflow-x-auto mb-4">
                    <table class="text-sm text-gray-700 border border-gray-200 rounded-md w-full">
                        <thead class="bg-gray-100"><tr><th class="px-3 py-2 text-left">f(x)</th><th class="px-3 py-2 text-left">f'(x)</th><th class="px-3 py-2 text-left">Пояснение</th></tr></thead>
                        <tbody>
                            <tr class="border-t"><td class="px-3 py-1">C</td><td class="px-3 py-1">0</td><td class="px-3 py-1 text-gray-400">константа не меняется</td></tr>
                            <tr class="border-t bg-gray-50"><td class="px-3 py-1">xⁿ</td><td class="px-3 py-1">n·xⁿ⁻¹</td><td class="px-3 py-1 text-gray-400">степенная функция</td></tr>
                            <tr class="border-t"><td class="px-3 py-1">√x</td><td class="px-3 py-1">1/(2√x)</td><td class="px-3 py-1 text-gray-400">частный случай xⁿ при n=½</td></tr>
                            <tr class="border-t bg-gray-50"><td class="px-3 py-1">eˣ</td><td class="px-3 py-1">eˣ</td><td class="px-3 py-1 text-gray-400">единственная функция = своей производной</td></tr>
                            <tr class="border-t"><td class="px-3 py-1">aˣ</td><td class="px-3 py-1">aˣ·ln a</td><td class="px-3 py-1 text-gray-400">a > 0, a ≠ 1</td></tr>
                            <tr class="border-t bg-gray-50"><td class="px-3 py-1">ln x</td><td class="px-3 py-1">1/x</td><td class="px-3 py-1 text-gray-400">x > 0</td></tr>
                            <tr class="border-t"><td class="px-3 py-1">log<sub>a</sub>x</td><td class="px-3 py-1">1/(x·ln a)</td><td class="px-3 py-1 text-gray-400">логарифм по основанию a</td></tr>
                            <tr class="border-t bg-gray-50"><td class="px-3 py-1">sin x</td><td class="px-3 py-1">cos x</td><td class="px-3 py-1 text-gray-400"></td></tr>
                            <tr class="border-t"><td class="px-3 py-1">cos x</td><td class="px-3 py-1">−sin x</td><td class="px-3 py-1"></td></tr>
                            <tr class="border-t bg-gray-50"><td class="px-3 py-1">tg x</td><td class="px-3 py-1">1/cos²x = sec²x</td><td class="px-3 py-1 text-gray-400">x ≠ π/2 + πn</td></tr>
                            <tr class="border-t"><td class="px-3 py-1">ctg x</td><td class="px-3 py-1">−1/sin²x</td><td class="px-3 py-1 text-gray-400">x ≠ πn</td></tr>
                            <tr class="border-t bg-gray-50"><td class="px-3 py-1">arcsin x</td><td class="px-3 py-1">1/√(1−x²)</td><td class="px-3 py-1 text-gray-400">|x| < 1</td></tr>
                            <tr class="border-t"><td class="px-3 py-1">arccos x</td><td class="px-3 py-1">−1/√(1−x²)</td><td class="px-3 py-1 text-gray-400">|x| < 1</td></tr>
                            <tr class="border-t bg-gray-50"><td class="px-3 py-1">arctg x</td><td class="px-3 py-1">1/(1+x²)</td><td class="px-3 py-1 text-gray-400">для всех x</td></tr>
                        </tbody>
                    </table>
                </div>

                <h4 class="text-xl font-medium text-gray-800 mb-3">Правила дифференцирования</h4>
                <ul class="list-disc pl-5 space-y-2 text-gray-600 mb-4">
                    <li><strong>Линейность:</strong> (αf + βg)' = αf' + βg' — производная линейной комбинации</li>
                    <li><strong>Произведение (правило Лейбница):</strong> (fg)' = f'g + fg'</li>
                    <li><strong>Частное:</strong> (f/g)' = (f'g − fg') / g², g ≠ 0</li>
                    <li><strong>Сложная функция (chain rule):</strong> [f(g(x))]' = f'(g(x))·g'(x)</li>
                    <li><strong>Обратная функция:</strong> (f⁻¹)'(y) = 1 / f'(x), где y = f(x)</li>
                </ul>

                <h4 class="text-xl font-medium text-gray-800 mb-3">Производные высших порядков</h4>
                <p class="text-gray-600 mb-3">Вторая производная f''(x) — производная от производной. Смысл: знак f'' определяет выпуклость/вогнутость графика. f'' > 0 — график выпуклый снизу (вогнутый), f'' < 0 — выпуклый сверху.</p>
                <p class="text-gray-600 mb-4">n-я производная xⁿ равна n!, все последующие равны 0. Для eˣ: (eˣ)⁽ⁿ⁾ = eˣ. Для sin x: производные цикличны с периодом 4.</p>

                <h4 class="text-xl font-medium text-gray-800 mb-3">Применение производных</h4>
                <ul class="list-disc pl-5 space-y-2 text-gray-600 mb-4">
                    <li><strong>Экстремумы:</strong> необходимое условие — f'(x₀) = 0 (стационарная точка). Достаточное: смена знака f' или знак f''(x₀)</li>
                    <li><strong>Точки перегиба:</strong> f''(x₀) = 0 при смене знака f''</li>
                    <li><strong>Монотонность:</strong> f' > 0 — возрастание, f' < 0 — убывание на интервале</li>
                    <li><strong>Уравнение касательной</strong> в точке (x₀, f(x₀)): y = f(x₀) + f'(x₀)·(x − x₀)</li>
                    <li><strong>Правило Лопиталя:</strong> для неопределённостей 0/0 и ∞/∞: lim f/g = lim f'/g'</li>
                    <li><strong>Линейное приближение:</strong> f(x) ≈ f(x₀) + f'(x₀)·(x−x₀) при x близком к x₀</li>
                </ul>

                <div class="bg-green-50 p-4 rounded-md border border-green-100">
                    <h5 class="font-medium text-green-800 mb-2">Примеры дифференцирования:</h5>
                    <p class="text-green-700 text-sm">
                        (sin(x²))' = cos(x²)·2x — правило сложной функции<br>
                        (x·eˣ)' = eˣ + x·eˣ = eˣ(1+x) — правило произведения<br>
                        (ln(cos x))' = (1/cos x)·(−sin x) = −tg x<br>
                        (x²·sin x·eˣ)' = 2x·sin x·eˣ + x²·cos x·eˣ + x²·sin x·eˣ = xeˣ(2 sin x + x cos x + x sin x)
                    </p>
                </div>`;
            break;


        case 'integrals':
            title = 'Интегралы';
            content = `
                <h4 class="text-xl font-medium text-gray-800 mb-3">Первообразная и неопределённый интеграл</h4>
                <p class="text-gray-600 mb-3">Функция F(x) называется <strong>первообразной</strong> функции f(x) на интервале, если F'(x) = f(x) для всех x из этого интервала. Множество всех первообразных — <strong>неопределённый интеграл</strong>:</p>
                <div class="bg-gray-100 p-3 rounded-md font-mono text-sm text-gray-800 mb-4 text-center">
                    ∫f(x)dx = F(x) + C,  где C — произвольная константа
                </div>
                <p class="text-gray-600 mb-4">Константа C отражает тот факт, что у одной функции бесконечно много первообразных, отличающихся на константу. Например, первообразные sin x — это −cos x + 1, −cos x − 7, −cos x + π и т.д.</p>

                <h4 class="text-xl font-medium text-gray-800 mb-3">Таблица основных интегралов</h4>
                <div class="overflow-x-auto mb-4">
                    <table class="text-sm text-gray-700 border border-gray-200 rounded-md w-full">
                        <thead class="bg-gray-100"><tr><th class="px-3 py-2 text-left">f(x)</th><th class="px-3 py-2 text-left">∫f(x)dx</th><th class="px-3 py-2 text-left">Условия</th></tr></thead>
                        <tbody>
                            <tr class="border-t"><td class="px-3 py-1">xⁿ</td><td class="px-3 py-1">xⁿ⁺¹/(n+1) + C</td><td class="px-3 py-1 text-gray-400">n ≠ −1</td></tr>
                            <tr class="border-t bg-gray-50"><td class="px-3 py-1">1/x</td><td class="px-3 py-1">ln|x| + C</td><td class="px-3 py-1 text-gray-400">x ≠ 0</td></tr>
                            <tr class="border-t"><td class="px-3 py-1">eˣ</td><td class="px-3 py-1">eˣ + C</td><td class="px-3 py-1"></td></tr>
                            <tr class="border-t bg-gray-50"><td class="px-3 py-1">aˣ</td><td class="px-3 py-1">aˣ / ln a + C</td><td class="px-3 py-1 text-gray-400">a > 0, a ≠ 1</td></tr>
                            <tr class="border-t"><td class="px-3 py-1">sin x</td><td class="px-3 py-1">−cos x + C</td><td class="px-3 py-1"></td></tr>
                            <tr class="border-t bg-gray-50"><td class="px-3 py-1">cos x</td><td class="px-3 py-1">sin x + C</td><td class="px-3 py-1"></td></tr>
                            <tr class="border-t"><td class="px-3 py-1">1/cos²x</td><td class="px-3 py-1">tg x + C</td><td class="px-3 py-1 text-gray-400">x ≠ π/2+πn</td></tr>
                            <tr class="border-t bg-gray-50"><td class="px-3 py-1">1/sin²x</td><td class="px-3 py-1">−ctg x + C</td><td class="px-3 py-1 text-gray-400">x ≠ πn</td></tr>
                            <tr class="border-t"><td class="px-3 py-1">1/(1+x²)</td><td class="px-3 py-1">arctg x + C</td><td class="px-3 py-1"></td></tr>
                            <tr class="border-t bg-gray-50"><td class="px-3 py-1">1/√(1−x²)</td><td class="px-3 py-1">arcsin x + C</td><td class="px-3 py-1 text-gray-400">|x| < 1</td></tr>
                            <tr class="border-t"><td class="px-3 py-1">sh x</td><td class="px-3 py-1">ch x + C</td><td class="px-3 py-1 text-gray-400">гиперболические</td></tr>
                            <tr class="border-t bg-gray-50"><td class="px-3 py-1">ch x</td><td class="px-3 py-1">sh x + C</td><td class="px-3 py-1"></td></tr>
                        </tbody>
                    </table>
                </div>

                <h4 class="text-xl font-medium text-gray-800 mb-3">Свойства неопределённого интеграла</h4>
                <ul class="list-disc pl-5 space-y-2 text-gray-600 mb-4">
                    <li><strong>Линейность:</strong> ∫[αf(x)+βg(x)]dx = α∫f(x)dx + β∫g(x)dx</li>
                    <li><strong>Дифференцирование интеграла:</strong> d/dx[∫f(x)dx] = f(x)</li>
                    <li><strong>Интегрирование дифференциала:</strong> ∫dF(x) = F(x) + C</li>
                    <li><strong>Инвариантность формы:</strong> ∫f(u)du имеет тот же вид при замене u = φ(x)</li>
                </ul>

                <h4 class="text-xl font-medium text-gray-800 mb-3">Метод 1: Непосредственное интегрирование</h4>
                <p class="text-gray-600 mb-3">Используем таблицу и свойства линейности напрямую. Важно распознавать стандартные формы.</p>
                <div class="bg-blue-50 p-3 rounded-md border border-blue-100 mb-4 text-sm text-blue-800">
                    ∫(3x² + 2cos x − 1/x)dx = x³ + 2sin x − ln|x| + C
                </div>

                <h4 class="text-xl font-medium text-gray-800 mb-3">Метод 2: Замена переменной (подстановка)</h4>
                <p class="text-gray-600 mb-3">Если подынтегральная функция — сложная, ищем подстановку t = g(x), тогда dt = g'(x)dx. Цель — свести интеграл к табличному.</p>
                <p class="text-gray-600 mb-2"><strong>Алгоритм:</strong> 1) Выбрать t = g(x). 2) Выразить dt и dx. 3) Заменить всё и вычислить. 4) Сделать обратную замену.</p>
                <div class="bg-blue-50 p-3 rounded-md border border-blue-100 mb-4 text-sm text-blue-800">
                    ∫sin(3x+1)dx: t = 3x+1, dt = 3dx, dx = dt/3<br>
                    = (1/3)∫sin t dt = −(1/3)cos t + C = −(1/3)cos(3x+1) + C
                </div>

                <h4 class="text-xl font-medium text-gray-800 mb-3">Метод 3: Интегрирование по частям</h4>
                <p class="text-gray-600 mb-3">Формула: <strong>∫u dv = uv − ∫v du</strong>. Применяется для произведений: многочлен × экспонента, многочлен × тригонометрия, логарифм × многочлен, обратная тригонометрия × многочлен.</p>
                <p class="text-gray-600 mb-2"><strong>Правило ЛИАТЕ</strong> для выбора u (приоритет по убыванию): Логарифм, Обратные тригон., Алгебра (многочлен), Тригонометрия, Экспонента.</p>
                <div class="bg-blue-50 p-3 rounded-md border border-blue-100 mb-4 text-sm text-blue-800">
                    ∫x·eˣdx: u=x, dv=eˣdx ⟹ du=dx, v=eˣ<br>
                    = xeˣ − ∫eˣdx = xeˣ − eˣ + C = eˣ(x−1) + C<br><br>
                    ∫ln x dx: u=ln x, dv=dx ⟹ du=dx/x, v=x<br>
                    = x·ln x − ∫x·(1/x)dx = x·ln x − x + C
                </div>

                <h4 class="text-xl font-medium text-gray-800 mb-3">Метод 4: Разложение на простые дроби</h4>
                <p class="text-gray-600 mb-3">Для интегрирования рациональных функций P(x)/Q(x): сначала провести деление если степень числителя ≥ знаменателя, затем разложить знаменатель на множители и представить дробь как сумму простых дробей.</p>
                <div class="bg-blue-50 p-3 rounded-md border border-blue-100 mb-4 text-sm text-blue-800">
                    ∫1/((x+1)(x−2))dx: 1/((x+1)(x−2)) = A/(x+1) + B/(x−2)<br>
                    A = −1/3, B = 1/3<br>
                    = (1/3)ln|x−2| − (1/3)ln|x+1| + C = (1/3)ln|(x−2)/(x+1)| + C
                </div>

                <h4 class="text-xl font-medium text-gray-800 mb-3">Определённый интеграл</h4>
                <p class="text-gray-600 mb-3">Определённый интеграл ∫ₐᵇ f(x)dx — предел интегральных сумм Римана. По <strong>формуле Ньютона–Лейбница</strong>: ∫ₐᵇ f(x)dx = F(b) − F(a).</p>
                <p class="text-gray-600 mb-4"><strong>Геометрический смысл:</strong> площадь фигуры, ограниченной графиком f(x), осью Ox и прямыми x=a, x=b (с учётом знака: площади под осью берутся со знаком минус).</p>

                <h4 class="text-xl font-medium text-gray-800 mb-3">Свойства определённого интеграла</h4>
                <ul class="list-disc pl-5 space-y-2 text-gray-600 mb-4">
                    <li>∫ₐᵃ f dx = 0, ∫ₐᵇ f dx = −∫ᵦᵃ f dx</li>
                    <li>∫ₐᵇ f dx = ∫ₐᶜ f dx + ∫ᶜᵇ f dx (аддитивность по промежутку)</li>
                    <li>Если f(x) ≥ 0 на [a,b], то ∫ₐᵇ f dx ≥ 0</li>
                    <li><strong>Теорема о среднем:</strong> ∫ₐᵇ f dx = f(ξ)·(b−a) для некоторого ξ ∈ [a,b]</li>
                </ul>

                <h4 class="text-xl font-medium text-gray-800 mb-3">Несобственные интегралы</h4>
                <p class="text-gray-600 mb-3">Если предел интегрирования равен ±∞ или функция имеет разрыв:</p>
                <ul class="list-disc pl-5 space-y-2 text-gray-600 mb-4">
                    <li>∫₁^∞ 1/xᵖ dx сходится при p > 1, расходится при p ≤ 1</li>
                    <li>∫₀^∞ e⁻ˣ dx = lim_{b→∞} [−e⁻ˣ]₀ᵇ = 1</li>
                    <li>∫₀^∞ e⁻ˣ² dx = √π/2 — гауссов интеграл</li>
                </ul>

                <div class="bg-green-50 p-4 rounded-md border border-green-100">
                    <h5 class="font-medium text-green-800 mb-2">Сводный пример — площадь между параболой и прямой:</h5>
                    <p class="text-green-700 text-sm">
                        y₁ = x², y₂ = x+2. Точки пересечения: x²=x+2 ⟹ x=−1, x=2<br>
                        S = ∫₋₁² (x+2 − x²)dx = [x²/2 + 2x − x³/3]₋₁²<br>
                        = (2+4−8/3) − (1/2−2+1/3) = 10/3 + 7/6 = <strong>9/2 = 4.5</strong>
                    </p>
                </div>`;
            break;


        case 'ode':
            title = 'Обыкновенные дифференциальные уравнения (ОДУ)';
            content = `
                <h4 class="text-xl font-medium text-gray-800 mb-3">Что такое ОДУ?</h4>
                <p class="text-gray-600 mb-4">ОДУ — уравнение, связывающее неизвестную функцию y(x), её производные y', y'', …, y⁽ⁿ⁾ и аргумент x. Порядок ОДУ = наивысший порядок производной в уравнении.</p>

                <h4 class="text-xl font-medium text-gray-800 mb-3">Основные типы ОДУ 1-го порядка</h4>
                <ul class="list-disc pl-5 space-y-3 text-gray-600 mb-4">
                    <li>
                        <strong>С разделяющимися переменными:</strong> y' = f(x)·g(y)<br>
                        <span class="text-sm">Решение: ∫dy/g(y) = ∫f(x)dx</span>
                    </li>
                    <li>
                        <strong>Линейное 1-го порядка:</strong> y' + P(x)y = Q(x)<br>
                        <span class="text-sm">Интегрирующий множитель: μ(x) = e^∫P(x)dx</span>
                    </li>
                    <li>
                        <strong>Уравнение Бернулли:</strong> y' + P(x)y = Q(x)yⁿ<br>
                        <span class="text-sm">Замена z = y^(1−n) сводит к линейному</span>
                    </li>
                </ul>

                <h4 class="text-xl font-medium text-gray-800 mb-3">Линейные ОДУ 2-го порядка с постоянными коэффициентами</h4>
                <p class="text-gray-600 mb-3">y'' + py' + qy = f(x)</p>
                <ul class="list-disc pl-5 space-y-2 text-gray-600 mb-4">
                    <li>Решение = общее решение однородного + частное решение неоднородного</li>
                    <li>Характеристическое уравнение: r² + pr + q = 0</li>
                    <li>Два вещественных корня r₁≠r₂: y = C₁e^(r₁x) + C₂e^(r₂x)</li>
                    <li>Кратный корень r₁=r₂=r: y = (C₁+C₂x)e^(rx)</li>
                    <li>Комплексные корни α±βi: y = e^(αx)(C₁cos βx + C₂sin βx)</li>
                </ul>

                <h4 class="text-xl font-medium text-gray-800 mb-3">Задача Коши</h4>
                <p class="text-gray-600 mb-3">Задача нахождения решения ОДУ при начальных условиях y(x₀)=y₀, y'(x₀)=y₁, … Из общего решения определяются константы C₁, C₂, …</p>
                <div class="bg-purple-50 p-4 rounded-md border border-purple-100">
                    <h5 class="font-medium text-purple-800 mb-2">Пример:</h5>
                    <p class="text-purple-700 text-sm">
                        y'' − 3y' + 2y = 0<br>
                        Хар. уравнение: r² − 3r + 2 = 0 ⟹ r₁=1, r₂=2<br>
                        Общее решение: <strong>y = C₁eˣ + C₂e²ˣ</strong>
                    </p>
                </div>`;
            break;

        case 'pde':
            title = 'Уравнения в частных производных (УЧП)';
            content = `
                <h4 class="text-xl font-medium text-gray-800 mb-3">Что такое УЧП?</h4>
                <p class="text-gray-600 mb-4">УЧП содержат неизвестную функцию нескольких переменных и её частные производные. Широко применяются в физике, механике и теории поля для описания теплопроводности, колебаний, диффузии, электромагнетизма.</p>

                <h4 class="text-xl font-medium text-gray-800 mb-3">Классификация УЧП 2-го порядка</h4>
                <p class="text-gray-600 mb-3">Для уравнения Au_{xx} + Bu_{xy} + Cu_{yy} + … = 0 вычисляется дискриминант D = B² − 4AC:</p>
                <ul class="list-disc pl-5 space-y-2 text-gray-600 mb-4">
                    <li><strong>D &lt; 0 — Эллиптический тип</strong> (пример: уравнение Лапласа Δu=0). Описывает стационарные состояния.</li>
                    <li><strong>D = 0 — Параболический тип</strong> (пример: уравнение теплопроводности u_t = a²u_{xx}). Описывает диффузию и распространение тепла.</li>
                    <li><strong>D &gt; 0 — Гиперболический тип</strong> (пример: волновое уравнение u_{tt} = a²u_{xx}). Описывает распространение волн.</li>
                </ul>

                <h4 class="text-xl font-medium text-gray-800 mb-3">Метод разделения переменных</h4>
                <p class="text-gray-600 mb-3">Ищем решение в виде произведения функций от каждой переменной: u(x,t) = X(x)·T(t). Подстановка приводит к двум обыкновенным ДУ.</p>

                <h4 class="text-xl font-medium text-gray-800 mb-3">Краевые условия</h4>
                <ul class="list-disc pl-5 space-y-2 text-gray-600 mb-4">
                    <li><strong>1-го рода (Дирихле):</strong> задаётся значение u на границе</li>
                    <li><strong>2-го рода (Неймана):</strong> задаётся нормальная производная ∂u/∂n</li>
                    <li><strong>3-го рода (смешанные)</strong></li>
                </ul>
                <div class="bg-purple-50 p-4 rounded-md border border-purple-100">
                    <h5 class="font-medium text-purple-800 mb-2">Уравнение теплопроводности:</h5>
                    <p class="text-purple-700 text-sm">
                        u_t = a²u_{xx}, 0&lt;x&lt;L, t&gt;0<br>
                        u(0,t)=0, u(L,t)=0, u(x,0)=f(x)<br>
                        Решение через ряд Фурье: u(x,t) = Σ bₙ sin(nπx/L) e^(−a²n²π²t/L²)
                    </p>
                </div>`;
            break;

        case 'systems':
            title = 'Системы дифференциальных уравнений';
            content = `
                <h4 class="text-xl font-medium text-gray-800 mb-3">Постановка задачи</h4>
                <p class="text-gray-600 mb-4">Система ДУ описывает взаимосвязанные процессы, когда несколько неизвестных функций связаны через производные. Общий вид нормальной системы:</p>
                <pre class="bg-gray-100 p-3 rounded text-sm text-gray-800 mb-4">x₁' = f₁(t, x₁, x₂, …, xₙ)
x₂' = f₂(t, x₁, x₂, …, xₙ)
…
xₙ' = fₙ(t, x₁, x₂, …, xₙ)</pre>

                <h4 class="text-xl font-medium text-gray-800 mb-3">Линейные системы с постоянными коэффициентами</h4>
                <p class="text-gray-600 mb-3"><strong>X' = AX</strong>, где A — матрица коэффициентов, X = (x₁, …, xₙ)ᵀ</p>
                <p class="text-gray-600 mb-3">Решение ищется через собственные значения λᵢ матрицы A:</p>
                <ul class="list-disc pl-5 space-y-2 text-gray-600 mb-4">
                    <li>Находим собственные значения: det(A−λI) = 0</li>
                    <li>Для каждого λᵢ находим собственный вектор vᵢ: (A−λᵢI)vᵢ = 0</li>
                    <li>Общее решение: X = C₁e^(λ₁t)v₁ + C₂e^(λ₂t)v₂ + …</li>
                </ul>

                <h4 class="text-xl font-medium text-gray-800 mb-3">Фазовые портреты (качественный анализ)</h4>
                <ul class="list-disc pl-5 space-y-2 text-gray-600 mb-4">
                    <li><strong>Устойчивый узел:</strong> оба λ вещественны и отрицательны</li>
                    <li><strong>Неустойчивый узел:</strong> оба λ вещественны и положительны</li>
                    <li><strong>Седло:</strong> λ вещественны, разных знаков</li>
                    <li><strong>Устойчивый фокус:</strong> комплексные λ с отрицательной вещественной частью</li>
                    <li><strong>Центр:</strong> чисто мнимые λ (α=0)</li>
                </ul>

                <h4 class="text-xl font-medium text-gray-800 mb-3">Метод Эйлера (численный)</h4>
                <p class="text-gray-600 mb-3">xᵢ₊₁ = xᵢ + h·f(tᵢ, xᵢ), где h — шаг. Для большей точности используется метод Рунге–Кутты 4-го порядка.</p>

                <div class="bg-purple-50 p-4 rounded-md border border-purple-100">
                    <h5 class="font-medium text-purple-800 mb-2">Пример (2×2):</h5>
                    <p class="text-purple-700 text-sm">
                        x' = x + y<br>
                        y' = −x + y<br>
                        A = [[1,1],[−1,1]], det(A−λI) = (1−λ)²+1=0 ⟹ λ = 1±i<br>
                        <strong>Неустойчивый фокус</strong> (расходящаяся спираль)
                    </p>
                </div>`;
            break;

        default:
            title = 'Выберите тему для изучения';
            content = 'Пожалуйста, выберите конкретный раздел теории из списка выше.';
    }

    container.innerHTML = `
        <h3 class="text-2xl font-semibold text-gray-800 mb-4">${title}</h3>
        <div class="text-gray-600">${content}</div>
    `;
    container.scrollIntoView({ behavior: 'smooth' });
}

// ─── Problem solutions ────────────────────────────────────────────────────────
function showProblemSolution(problem) {
    const container = document.getElementById('problem-solution');
    const title = document.getElementById('problem-title');
    const content = document.getElementById('solution-content');
    container.classList.remove('hidden');

    const solutions = {
        determinant: {
            t: 'Нахождение определителя матрицы',
            html: `
                <div class="solution-step"><h4 class="font-medium mb-1">Дано:</h4><p class="text-gray-600">A = [[2,−1,3],[4,0,5],[1,2,−1]]</p></div>
                <div class="solution-step"><h4 class="font-medium mb-1">Шаг 1: Разложение по первой строке</h4>
                    <p class="text-gray-600">det A = 2·M₁₁ − (−1)·M₁₂ + 3·M₁₃</p></div>
                <div class="solution-step"><h4 class="font-medium mb-1">Шаг 2: Вычисляем миноры</h4>
                    <p class="text-gray-600">M₁₁ = det[[0,5],[2,−1]] = 0·(−1)−5·2 = −10<br>
                    M₁₂ = det[[4,5],[1,−1]] = 4·(−1)−5·1 = −9<br>
                    M₁₃ = det[[4,0],[1,2]] = 4·2−0·1 = 8</p></div>
                <div class="solution-step"><h4 class="font-medium mb-1">Шаг 3: Итог</h4>
                    <p class="text-gray-600">det A = 2·(−10) + 1·(−9) + 3·8 = −20 − 9 + 24 = −5</p></div>
                <div class="solution-step bg-blue-50 p-3 rounded-md"><h4 class="font-medium text-blue-800 mb-1">Ответ:</h4>
                    <p class="text-blue-700">det A = −5</p></div>`
        },
        limit: {
            t: 'Вычисление предела функции',
            html: `
                <div class="solution-step"><h4 class="font-medium mb-1">Дано:</h4><p class="text-gray-600">lim_{x→2} (x²−4)/(x−2)</p></div>
                <div class="solution-step"><h4 class="font-medium mb-1">Шаг 1: Подстановка</h4>
                    <p class="text-gray-600">При x=2: (4−4)/(2−2) = 0/0 — неопределённость.</p></div>
                <div class="solution-step"><h4 class="font-medium mb-1">Шаг 2: Факторизация числителя</h4>
                    <p class="text-gray-600">x²−4 = (x−2)(x+2)</p></div>
                <div class="solution-step"><h4 class="font-medium mb-1">Шаг 3: Сокращение</h4>
                    <p class="text-gray-600">(x−2)(x+2)/(x−2) = x+2 при x≠2</p></div>
                <div class="solution-step bg-blue-50 p-3 rounded-md"><h4 class="font-medium text-blue-800 mb-1">Ответ:</h4>
                    <p class="text-blue-700">lim = 2+2 = 4</p></div>`
        },
        diffeq: {
            t: 'Решение ДУ y\' + y = eˣ',
            html: `
                <div class="solution-step"><h4 class="font-medium mb-1">Тип:</h4><p class="text-gray-600">Линейное неоднородное ОДУ 1-го порядка.</p></div>
                <div class="solution-step"><h4 class="font-medium mb-1">Шаг 1: Однородное уравнение y' + y = 0</h4>
                    <p class="text-gray-600">dy/y = −dx ⟹ ln|y| = −x + C₁ ⟹ y₀ = Ce⁻ˣ</p></div>
                <div class="solution-step"><h4 class="font-medium mb-1">Шаг 2: Метод вариации постоянной</h4>
                    <p class="text-gray-600">y = u(x)e⁻ˣ, y' = u'e⁻ˣ − ue⁻ˣ<br>
                    Подстановка: u'e⁻ˣ = eˣ ⟹ u' = e²ˣ ⟹ u = ½e²ˣ + C</p></div>
                <div class="solution-step bg-blue-50 p-3 rounded-md"><h4 class="font-medium text-blue-800 mb-1">Ответ:</h4>
                    <p class="text-blue-700">y = ½eˣ + Ce⁻ˣ</p></div>`
        },
        derivative_chain: {
            t: 'Производная сложной функции sin(x²)',
            html: `
                <div class="solution-step"><h4 class="font-medium mb-1">Дано:</h4><p class="text-gray-600">f(x) = sin(x²)</p></div>
                <div class="solution-step"><h4 class="font-medium mb-1">Применяем правило сложной функции</h4>
                    <p class="text-gray-600">(f(g(x)))' = f'(g(x))·g'(x)<br>
                    f(u) = sin u, g(x) = x²<br>
                    f'(u) = cos u, g'(x) = 2x</p></div>
                <div class="solution-step bg-blue-50 p-3 rounded-md"><h4 class="font-medium text-blue-800 mb-1">Ответ:</h4>
                    <p class="text-blue-700">f'(x) = cos(x²)·2x = 2x·cos(x²)</p></div>`
        },
        integral_parts: {
            t: 'Интегрирование по частям: ∫x·cos(x)dx',
            html: `
                <div class="solution-step"><h4 class="font-medium mb-1">Формула:</h4><p class="text-gray-600">∫u dv = uv − ∫v du</p></div>
                <div class="solution-step"><h4 class="font-medium mb-1">Выбор u и dv</h4>
                    <p class="text-gray-600">u = x ⟹ du = dx<br>
                    dv = cos(x)dx ⟹ v = sin(x)</p></div>
                <div class="solution-step"><h4 class="font-medium mb-1">Подстановка</h4>
                    <p class="text-gray-600">∫x·cos(x)dx = x·sin(x) − ∫sin(x)dx = x·sin(x) + cos(x) + C</p></div>
                <div class="solution-step bg-blue-50 p-3 rounded-md"><h4 class="font-medium text-blue-800 mb-1">Ответ:</h4>
                    <p class="text-blue-700">x·sin(x) + cos(x) + C</p></div>`
        },
        eigen: {
            t: 'Собственные значения матрицы [[3,1],[1,3]]',
            html: `
                <div class="solution-step"><h4 class="font-medium mb-1">Характеристическое уравнение</h4>
                    <p class="text-gray-600">det(A−λI) = 0<br>|(3−λ  1)|<br>|(1  3−λ)| = (3−λ)²−1 = 0</p></div>
                <div class="solution-step"><h4 class="font-medium mb-1">Решение</h4>
                    <p class="text-gray-600">(3−λ)²=1 ⟹ 3−λ=±1 ⟹ λ₁=2, λ₂=4</p></div>
                <div class="solution-step"><h4 class="font-medium mb-1">Собственные векторы</h4>
                    <p class="text-gray-600">λ₁=2: (A−2I)v=0 ⟹ v₁=(1,−1)<br>λ₂=4: (A−4I)v=0 ⟹ v₂=(1,1)</p></div>
                <div class="solution-step bg-blue-50 p-3 rounded-md"><h4 class="font-medium text-blue-800 mb-1">Ответ:</h4>
                    <p class="text-blue-700">λ₁=2 (вектор (1,−1)), λ₂=4 (вектор (1,1))</p></div>`
        },
        ode2: {
            t: 'ОДУ 2-го порядка: y\'\' − 5y\' + 6y = 0',
            html: `
                <div class="solution-step"><h4 class="font-medium mb-1">Шаг 1: Характеристическое уравнение</h4>
                    <p class="text-gray-600">r² − 5r + 6 = 0</p></div>
                <div class="solution-step"><h4 class="font-medium mb-1">Шаг 2: Корни</h4>
                    <p class="text-gray-600">D = 25−24 = 1 ⟹ r₁=2, r₂=3</p></div>
                <div class="solution-step bg-blue-50 p-3 rounded-md"><h4 class="font-medium text-blue-800 mb-1">Ответ:</h4>
                    <p class="text-blue-700">y = C₁e²ˣ + C₂e³ˣ</p></div>`
        },
        limit_lopital: {
            t: 'Правило Лопиталя: lim_{x→0} sin(x)/x',
            html: `
                <div class="solution-step"><h4 class="font-medium mb-1">Тип</h4><p class="text-gray-600">При x=0: 0/0 — неопределённость.</p></div>
                <div class="solution-step"><h4 class="font-medium mb-1">Метод 1: Замечательный предел</h4>
                    <p class="text-gray-600">lim_{x→0} sin(x)/x = 1 — стандартный результат.</p></div>
                <div class="solution-step"><h4 class="font-medium mb-1">Метод 2: Правило Лопиталя</h4>
                    <p class="text-gray-600">lim sin(x)/x = lim cos(x)/1 = cos(0) = 1</p></div>
                <div class="solution-step bg-blue-50 p-3 rounded-md"><h4 class="font-medium text-blue-800 mb-1">Ответ:</h4>
                    <p class="text-blue-700">1</p></div>`
        }
    };

    const s = solutions[problem];
    if (s) {
        title.textContent = s.t;
        content.innerHTML = s.html;
    }
    container.scrollIntoView({ behavior: 'smooth' });
}

// ─── Graphing Calculator ──────────────────────────────────────────────────────
let chart = null;
let xMin = -10, xMax = 10;

function plotFunction() {
    const funcInput = document.getElementById('function-input').value.trim();
    if (!funcInput) return;

    const canvas = document.getElementById('function-plot');
    const ctx = canvas.getContext('2d');

    if (chart) { chart.destroy(); chart = null; }

    const N = 500;
    const step = (xMax - xMin) / N;
    const labels = [];
    const data = [];
    let compiled;

    try {
        compiled = math.compile(funcInput);
    } catch(e) {
        showGraphError('Ошибка синтаксиса: ' + e.message);
        return;
    }

    for (let i = 0; i <= N; i++) {
        const x = xMin + i * step;
        labels.push(parseFloat(x.toFixed(4)));
        try {
            const y = compiled.evaluate({ x });
            data.push(isFinite(y) ? parseFloat(y.toFixed(6)) : null);
        } catch(e) {
            data.push(null);
        }
    }

    // Auto Y range
    const validY = data.filter(v => v !== null);
    let yMin, yMax;
    if (validY.length) {
        yMin = Math.min(...validY);
        yMax = Math.max(...validY);
        const pad = (yMax - yMin) * 0.1 || 1;
        yMin -= pad; yMax += pad;
    } else {
        yMin = -10; yMax = 10;
    }

    document.getElementById('graph-error').classList.add('hidden');

    chart = new Chart(ctx, {
        type: 'line',
        data: {
            labels,
            datasets: [{
                label: 'y = ' + funcInput,
                data,
                borderColor: '#3b82f6',
                backgroundColor: 'rgba(59,130,246,0.07)',
                borderWidth: 2.5,
                fill: false,
                tension: 0,
                pointRadius: 0,
                spanGaps: false
            }]
        },
        options: {
            responsive: true,
            animation: { duration: 400 },
            scales: {
                x: {
                    type: 'linear',
                    title: { display: true, text: 'x', font: { size: 14, weight: 'bold' }, color: '#374151' },
                    ticks: {
                        maxTicksLimit: 11,
                        callback: v => Number(v).toFixed(1)
                    },
                    grid: { color: 'rgba(0,0,0,0.08)', lineWidth: 1 },
                    border: { color: '#374151' }
                },
                y: {
                    type: 'linear',
                    min: parseFloat(yMin.toFixed(2)),
                    max: parseFloat(yMax.toFixed(2)),
                    title: { display: true, text: 'y', font: { size: 14, weight: 'bold' }, color: '#374151' },
                    ticks: {
                        maxTicksLimit: 9,
                        callback: v => Number(v).toFixed(2)
                    },
                    grid: { color: 'rgba(0,0,0,0.08)', lineWidth: 1 },
                    border: { color: '#374151' }
                }
            },
            plugins: {
                legend: { position: 'top', labels: { font: { size: 13 }, color: '#1f2937' } },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                    callbacks: {
                        label: ctx => ` y = ${ctx.parsed.y !== null ? ctx.parsed.y.toFixed(4) : '—'}`
                    }
                }
            }
        }
    });
}

function showGraphError(msg) {
    const el = document.getElementById('graph-error');
    el.textContent = msg;
    el.classList.remove('hidden');
}

function zoomIn() {
    const range = xMax - xMin;
    if (range <= 2) return;
    xMin += range * 0.15;
    xMax -= range * 0.15;
    plotFunction();
}

function zoomOut() {
    const range = xMax - xMin;
    xMin -= range * 0.15;
    xMax += range * 0.15;
    plotFunction();
}

function resetZoom() {
    xMin = -10; xMax = 10;
    plotFunction();
}

// ─── Matrix Calculator ────────────────────────────────────────────────────────
function generateMatrix() {
    const rows = parseInt(document.getElementById('matrix-rows').value);
    const cols = parseInt(document.getElementById('matrix-cols').value);
    const container = document.getElementById('matrix-input-container');
    container.innerHTML = '';
    for (let i = 0; i < rows; i++) {
        const rowDiv = document.createElement('div');
        rowDiv.className = 'matrix-row';
        for (let j = 0; j < cols; j++) {
            const input = document.createElement('input');
            input.type = 'number';
            input.className = 'matrix-input';
            input.value = i === j ? '1' : '0';
            input.dataset.row = i;
            input.dataset.col = j;
            rowDiv.appendChild(input);
        }
        container.appendChild(rowDiv);
    }
}

function performMatrixOperation() {
    const operation = document.getElementById('matrix-operation').value;
    const rows = parseInt(document.getElementById('matrix-rows').value);
    const cols = parseInt(document.getElementById('matrix-cols').value);
    const matrix = [];
    for (let i = 0; i < rows; i++) {
        matrix[i] = [];
        for (let j = 0; j < cols; j++) {
            const input = document.querySelector(`.matrix-input[data-row="${i}"][data-col="${j}"]`);
            matrix[i][j] = parseFloat(input.value) || 0;
        }
    }
    const container = document.getElementById('matrix-result');
    const resultContent = document.getElementById('matrix-result-content');
    try {
        let resultText = '';
        switch(operation) {
            case 'det':
                if (rows !== cols) throw new Error('Только для квадратных матриц');
                resultText = `Определитель = <strong>${math.det(matrix).toFixed(4)}</strong>`;
                break;
            case 'inv':
                if (rows !== cols) throw new Error('Только для квадратных матриц');
                resultText = 'Обратная матрица:<br>' + formatMatrix(math.inv(matrix));
                break;
            case 'transpose':
                resultText = 'Транспонированная матрица:<br>' + formatMatrix(math.transpose(matrix));
                break;
            case 'rank':
                resultText = `Ранг матрицы = <strong>${math.rank(matrix)}</strong>`;
                break;
        }
        resultContent.innerHTML = resultText;
        container.classList.remove('hidden');
    } catch(e) {
        resultContent.innerHTML = '<span class="text-red-600">Ошибка: ' + e.message + '</span>';
        container.classList.remove('hidden');
    }
}

function formatMatrix(matrix) {
    let html = '<div class="inline-block border border-gray-300 rounded p-1 mt-2">';
    for (let i = 0; i < matrix.length; i++) {
        html += '<div class="flex">';
        for (let j = 0; j < matrix[i].length; j++) {
            html += `<span class="w-14 text-center py-0.5">${parseFloat(matrix[i][j].toFixed(3))}</span>`;
        }
        html += '</div>';
    }
    html += '</div>';
    return html;
}

// ─── Practice exercises ───────────────────────────────────────────────────────
function checkDerivative() {
    const answer = document.getElementById('derivative-answer').value.trim().toLowerCase().replace(/\s+/g, '');
    const feedback = document.getElementById('derivative-feedback');
    const ok = ['6x+2cos(x)-1/x','6x+2cosx-1/x','6*x+2*cos(x)-1/x','6x+2cos(x)−1/x'];
    feedback.innerHTML = ok.includes(answer)
        ? '<span class="text-green-600 font-medium">✓ Правильно! f\'(x) = 6x + 2cos(x) − 1/x</span>'
        : '<span class="text-red-600">✗ Неверно. Напоминание: (3x²)\' = 6x, (2sin x)\' = 2cos x, (ln x)\' = 1/x</span>';
    feedback.classList.remove('hidden');
}

function checkIntegral() {
    const answer = document.getElementById('integral-answer').value.trim().toLowerCase().replace(/\s+/g, '');
    const feedback = document.getElementById('integral-feedback');
    const hasBase = answer.includes('x^2') || answer.includes('x²');
    const hasSin = answer.includes('sin(x)') || answer.includes('sinx') || answer.includes('sin x');
    const hasC = answer.includes('+c') || answer.includes('+ c');
    feedback.innerHTML = (hasBase && hasSin && hasC)
        ? '<span class="text-green-600 font-medium">✓ Правильно! x² + sin(x) + C</span>'
        : '<span class="text-red-600">✗ Неверно. ∫2x dx = x², ∫cos x dx = sin x. Не забудьте +C!</span>';
    feedback.classList.remove('hidden');
}

function checkMatrixMult() {
    const answer = document.getElementById('matrix-mult-answer').value.trim().replace(/\s+/g, '');
    const feedback = document.getElementById('matrix-mult-feedback');
    feedback.innerHTML = answer === '[[2,1],[4,3]]'
        ? '<span class="text-green-600 font-medium">✓ Правильно! A×B = [[2,1],[4,3]]</span>'
        : '<span class="text-red-600">✗ Неверно. Правильный ответ: [[2,1],[4,3]]</span>';
    feedback.classList.remove('hidden');
}

function checkLimit() {
    const answer = document.getElementById('limit-answer').value.trim().replace(/\s+/g, '');
    const feedback = document.getElementById('limit-feedback');
    const ok = ['0', '0.0', '+0', '−0'];
    feedback.innerHTML = ok.includes(answer)
        ? '<span class="text-green-600 font-medium">✓ Правильно! lim = 0</span>'
        : '<span class="text-red-600">✗ Неверно. При x→∞: ln x растёт медленнее x, поэтому ln x / x → 0</span>';
    feedback.classList.remove('hidden');
}

function checkODE() {
    const answer = document.getElementById('ode-answer').value.trim().toLowerCase().replace(/\s+/g, '');
    const feedback = document.getElementById('ode-feedback');
    const ok = ['c1cos(x)+c2sin(x)','c₁cos(x)+c₂sin(x)','c1cosx+c2sinx','c1*cos(x)+c2*sin(x)'];
    feedback.innerHTML = ok.includes(answer)
        ? '<span class="text-green-600 font-medium">✓ Правильно! y = C₁cos(x) + C₂sin(x)</span>'
        : '<span class="text-red-600">✗ Характеристическое уравнение r²+1=0, корни r=±i. Общее решение: C₁cos(x)+C₂sin(x)</span>';
    feedback.classList.remove('hidden');
}

// ─── Random problems ──────────────────────────────────────────────────────────
const problems = {
    algebra: [
        { problem: "Решите систему: 2x + 3y = 7,  x − y = 1", solution: "Из 2-го: x = y+1. Подставляем: 2(y+1)+3y=7 ⟹ 5y=5 ⟹ y=1, x=2.\nОтвет: (2, 1)" },
        { problem: "Найдите собственные значения матрицы [[2,1],[1,2]]", solution: "Характер. ур-е: (2−λ)²−1=0 ⟹ λ=1 и λ=3.\nОтвет: λ₁=1, λ₂=3" },
        { problem: "Найдите обратную матрицу к A = [[1,2],[3,4]]", solution: "det A = 1·4−2·3 = −2\nA⁻¹ = (1/−2)·[[4,−2],[−3,1]] = [[−2,1],[1.5,−0.5]]" },
        { problem: "Вычислите определитель [[1,2,3],[0,4,5],[0,0,6]]", solution: "Треугольная матрица: det = 1·4·6 = 24" },
        { problem: "Найдите ранг матрицы [[1,2,3],[2,4,6],[3,6,9]]", solution: "2-я строка = 2·1-я, 3-я = 3·1-я. Ранг = 1" },
        { problem: "Решите систему методом Крамера: x+y=3, 2x−y=0", solution: "D=−3, Dx=3(−1)−0=−3, Dy=0−6=−6.\nx=Dx/D=1, y=Dy/D=2. Ответ: (1,2)" },
    ],
    calculus: [
        { problem: "Найдите производную f(x) = x³·eˣ", solution: "Правило произведения: (uv)'=u'v+uv'\nf'(x)=3x²eˣ + x³eˣ = eˣ(3x²+x³)\nОтвет: eˣ·x²(3+x)" },
        { problem: "Вычислите интеграл ∫x·sin(x)dx", solution: "Интегрирование по частям: u=x, dv=sin(x)dx\n∫x sin(x)dx = −x cos(x) + ∫cos(x)dx = −x cos(x) + sin(x) + C" },
        { problem: "Найдите lim_{x→0} (eˣ−1)/x", solution: "Замечательный предел или Лопиталь:\nlim (eˣ−1)/x = lim eˣ/1 = e⁰ = 1" },
        { problem: "Вычислите ∫₀¹ x·eˣdx", solution: "По частям: u=x, dv=eˣdx\n[xeˣ−eˣ]₀¹ = (e−e)−(0−1) = 0+1 = 1" },
        { problem: "Найдите точки экстремума: f(x) = x³−6x²+9x", solution: "f'(x)=3x²−12x+9=3(x−1)(x−3)=0\nf''(x)=6x−12: f''(1)=−6<0 (max), f''(3)=6>0 (min)\nf(1)=4 (макс.), f(3)=0 (мин.)" },
        { problem: "Исследуйте сходимость ряда Σ 1/n² (n=1..∞)", solution: "p-ряд с p=2>1 — сходится. Сумма = π²/6 ≈ 1.6449 (ряд Базеля)" },
    ],
    diffeq: [
        { problem: "Решите y'' + y = 0 с начальными условиями y(0)=0, y'(0)=1", solution: "Хар. ур-е: r²+1=0 ⟹ r=±i\nОбщее: y=C₁cos x+C₂sin x\nУсловия: C₁=0, C₂=1 ⟹ y = sin x" },
        { problem: "Решите y' = 2xy при y(0)=1", solution: "Разделяем: dy/y=2x dx ⟹ ln|y|=x²+C\ny=Ae^(x²). При x=0: A=1 ⟹ y=e^(x²)" },
        { problem: "Решите y'' − 4y = 0", solution: "Хар. ур-е: r²−4=0 ⟹ r=±2\nОбщее решение: y = C₁e²ˣ + C₂e⁻²ˣ" },
        { problem: "Решите y' + 2y = 4 методом нахождения частного решения", solution: "Однородное: y₀=Ce⁻²ˣ\nЧастное (константа): y*=2 (подстановка: 0+2·2=4 ✓)\nОтвет: y = Ce⁻²ˣ + 2" },
        { problem: "Решите y' = y² с y(0) = 1", solution: "Разделяем: dy/y²=dx ⟹ −1/y=x+C\ny=−1/(x+C). При x=0: C=−1 ⟹ y=1/(1−x), x≠1" },
    ],
    geometry: [
        { problem: "Найдите угол между a=(1,2) и b=(−2,1)", solution: "a·b = −2+2=0 ⟹ векторы перпендикулярны.\nОтвет: 90°" },
        { problem: "Найдите уравнение плоскости через (1,0,0),(0,1,0),(0,0,1)", solution: "Нормаль n=(1,1,1).\nПлоскость: x+y+z=1" },
        { problem: "Длина вектора a=(3,4)?", solution: "|a| = √(9+16) = √25 = 5" },
        { problem: "Векторное произведение a=(1,0,0)×b=(0,1,0)", solution: "a×b = det[[i,j,k],[1,0,0],[0,1,0]] = (0,0,1) = k\nОтвет: (0,0,1)" },
        { problem: "Расстояние от точки (1,2,3) до плоскости x+y+z=0", solution: "d = |1+2+3|/√3 = 6/√3 = 2√3 ≈ 3.46" },
    ]
};

function generateProblem(topic) {
    const list = problems[topic];
    const p = list[Math.floor(Math.random() * list.length)];
    document.getElementById('random-problem-text').textContent = p.problem;
    document.getElementById('random-solution-text').textContent = p.solution;
    document.getElementById('random-problem').classList.remove('hidden');
    document.getElementById('random-problem-solution').classList.add('hidden');
    document.getElementById('random-problem').scrollIntoView({ behavior: 'smooth' });
}

function showRandomProblemSolution() {
    document.getElementById('random-problem-solution').classList.remove('hidden');
}

// Init
window.onload = function() {
    generateMatrix();
};
