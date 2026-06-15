document.addEventListener("DOMContentLoaded", () => {
    // 1. 解析由上一页 URL 传过来的斋主基本信息
    const params = new URLSearchParams(window.location.search);
    const userName = params.get("name") || "匿名斋主";
    document.getElementById("userBadge").innerText = `斋主：${userName}`;

    // 2. 玄学科技感：动态生成背景矩阵微小流星粒子
    const particlesContainer = document.getElementById("particles");
    for (let i = 0; i < 25; i++) {
        const dot = document.createElement("div");
        dot.style.position = "absolute";
        dot.style.width = Math.random() * 3 + 1 + "px";
        dot.style.height = dot.style.width;
        dot.style.background = Math.random() > 0.5 ? "#dfb76c" : "#4facfe";
        dot.style.borderRadius = "50%";
        dot.style.top = Math.random() * 100 + "vh";
        dot.style.left = Math.random() * 100 + "vw";
        dot.style.opacity = Math.random() * 0.6 + 0.2;

        // 赋予随机星空漂流浮动动画
        dot.animate([
            { transform: 'translateY(0px) scale(1)', opacity: 0.3 },
            { transform: `translateY(-${Math.random() * 80 + 40}px) scale(1.3)`, opacity: 0.8 },
            { transform: 'translateY(0px) scale(1)', opacity: 0.3 }
        ], {
            duration: Math.random() * 4000 + 4000,
            iterations: Infinity,
            easing: 'ease-in-out'
        });
        particlesContainer.appendChild(dot);
    }

    // 3. 河图与洛书的数据量切换渲染（绚丽的 3D 矩阵形变转换）
    const btnHetu = document.getElementById("btnHetu");
    const btnLuoshu = document.getElementById("btnLuoshu");
    const svgMatrix = document.getElementById("svgMatrix");
    const storyTitle = document.getElementById("storyTitle");
    const storyText = document.getElementById("storyText");

    const dataTemplates = {
        hetu: {
            title: "龙map负图 · 天启乾坤",
            text: "伏羲氏时，有龙马从黄河浮出，背负“河图”之象。一六居下为水，二七居上为火，三八居左为木，四九居右为金，五十居中为土。此乃先天五行生成之源，预示您命中带有天生的平衡气场...",
            // 用纯数字/圆点代表河图的黑白点阵布局
            nodes: `
                <circle cx="100" cy="100" r="4" fill="#fff" class="pulse-dot" />
                <circle cx="100" cy="85" r="4" fill="#000" /><circle cx="100" cy="115" r="4" fill="#000" />
                <circle cx="85" cy="100" r="4" fill="#000" /><circle cx="115" cy="100" r="4" fill="#000" />
                <circle cx="60" cy="40" r="3" fill="#fff" /><circle cx="100" cy="40" r="3" fill="#fff" /><circle cx="140" cy="40" r="3" fill="#fff" />
                <line x1="60" y1="40" x2="140" y2="40" stroke="rgba(223,183,108,0.3)" stroke-width="1"/>
            `
        },
        luoshu: {
            title: "神龟负书 · 九宫入局",
            text: "大禹治水时，洛河浮出神龟，背负“洛书”。戴九履一，左三右七，二四为肩，六八为足，五居中央。演化出后天八卦九宫格。此数阵暗合您命理中的后天爆发力，预示在特定的九运大周期将有龙腾之势...",
            // 九宫数阵分布
            nodes: `
                <text x="94" y="105" fill="#dfb76c" font-size="14" font-weight="bold">5</text>
                <text x="94" y="45" fill="#fff" font-size="14">9</text>
                <text x="94" y="165" fill="#fff" font-size="14">1</text>
                <text x="34" y="105" fill="#fff" font-size="14">3</text>
                <text x="154" y="105" fill="#fff" font-size="14">7</text>
                <text x="34" y="45" fill="#000" font-size="14">4</text>
                <text x="154" y="45" fill="#000" font-size="14">2</text>
                <text x="34" y="165" fill="#000" font-size="14">8</text>
                <text x="154" y="165" fill="#000" font-size="14">6</text>
            `
        }
    };

    function switchMatrix(type) {
        // 先让盘面做一个绚丽的 3D 翻转淡出效果
        svgMatrix.animate([{ opacity: 1, transform: 'scale(1) rotate(0deg)' }, { opacity: 0, transform: 'scale(0.5) rotate(180deg)' }], { duration: 300, fill: 'forwards' })
        .onfinish = () => {
            // 替换内容
            svgMatrix.innerHTML = dataTemplates[type].nodes;
            storyTitle.innerText = dataTemplates[type].title;
            storyText.innerText = dataTemplates[type].text;
            // 翻转淡入还原
            svgMatrix.animate([{ opacity: 0, transform: 'scale(0.5) rotate(-180deg)' }, { opacity: 1, transform: 'scale(1) rotate(0deg)' }], { duration: 400, easing: 'ease-out' });
        };
    }

    btnHetu.addEventListener("click", () => {
        btnLuoshu.classList.remove("active"); btnHetu.classList.add("active");
        switchMatrix("hetu");
    });
    btnLuoshu.addEventListener("click", () => {
        btnHetu.classList.remove("active"); btnLuoshu.classList.add("active");
        switchMatrix("luoshu");
    });

    // 4. 模拟大体量文字的玄学“天机逐渐显现”打字机流光动画
    const typingParagraphs = document.querySelectorAll(".typing-effect");
    typingParagraphs.forEach(p => {
        const originalText = p.innerText;
        p.innerText = ""; // 先清空
        let index = 0;

        function type() {
            if (index < originalText.length) {
                p.innerText += originalText.charAt(index);
                index++;
                setTimeout(type, 25); // 控制打字速度，极具灵动感
            }
        }
        // 稍微错开一点时间开始打印，模拟批注感
        setTimeout(type, Math.random() * 600 + 400);
    });


    // 在你原本的 result.js 的 DOMContentLoaded 事件中追加以下代码：
const diagramWrapper = document.getElementById("diagramWrapper");

if (!diagramWrapper) {
    let currentRotation = 0;

    // 用极高的性能在每一帧把当前的旋转角度传递给 CSS 变量，确保文字永不倒立
    function updateTextOrientation() {
        currentRotation += (360 / (25 * 60)); // 对应 CSS 中 25s 旋转一圈的帧率计算
        if (currentRotation >= 360) currentRotation = 0;

        // 将当前的公转角度实时注入，供 CSS 计算反向平移
        diagramWrapper.style.setProperty('--global-rotation', `${currentRotation}deg`);
        requestAnimationFrame(updateTextOrientation);
    }

    requestAnimationFrame(updateTextOrientation);
}



});
