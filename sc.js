document.addEventListener("DOMContentLoaded", () => {
    const btnSubmit = document.getElementById("btnSubmit");

    const ritualOverlay = document.getElementById("ritualOverlay");
    const ritualText = document.getElementById("ritualText");
    const usernameInput = document.getElementById("username");
    const birthTimeInput = document.getElementById("birthTime");

    // 模拟测算时的玄学话术流转
    const ritualSteps = [
        "正在排盘观星，汇聚八字元神...",
        "河图洛书起演，推算六十四卦...",
        "乾坤定位完毕，天机图谱正在生成..."
    ];

    btnSubmit.addEventListener("click", () => {
        // 1. 简单的输入校验
        if (!usernameInput.value.trim()) {
            alert("请输入测算人姓名，以凝聚气场。");
            return;
        }
        // if (!birthTimeInput.value) {
        //     alert("请选择生辰八字，方可推演乾坤。");
        //     return;
        // }


        // 3. 打开全屏测算“天机仪式”遮罩
        setTimeout(() => {
            ritualOverlay.classList.add("active");
            runRitualTexts(0);
        }, 300); // 略微延迟，让用户先看到转盘加速
    });

    // 递归跑马灯文案动效
    function runRitualTexts(stepIndex) {
        if (stepIndex < ritualSteps.length) {
            ritualText.innerText = ritualSteps[stepIndex];

            // 每一个步骤给个1.2秒的感官停留
            setTimeout(() => {
                runRitualTexts(stepIndex + 1);
            }, 1300);
        } else {
            // 4. 测算流程结束
            ritualText.innerText = "天机已定，正在为您破译...";
            setTimeout(() => {
                ritualOverlay.classList.remove("active");

                // 【App 内嵌核心逻辑处】
                // 这里如果是混合开发（Hybrid），可以直接调用 Native 提供的桥梁跳转至结果页
                // 或者直接通过 location.href 跳转到你的 H5 结果路由
                // alert("🔮 测算成功！由于是在 App 内置测试，这里可以触发跳转到您的 H5 报告结果页。");

                // 在上一页 script.js 的最末尾处，将原本的 alert 改写为：
                const name = encodeURIComponent(usernameInput.value);
                const birth = encodeURIComponent(birthTimeInput.value);
                window.location.href = `result.html?name=${name}&birth=${birth}`;


            }, 1000);
        }
    }





    const csCompass = document.getElementById("csCompass");
    const baguaRing = document.getElementById("baguaRing");
    const wuxingRing = document.getElementById("wuxingRing");
    const canvas = document.getElementById("meteorCanvas");
    const ctx = canvas.getContext("2d");

    // ---------------- 1. 初始化 Canvas 自适应大小 ----------------
    function resizeCanvas() {
        const rect = canvas.getBoundingClientRect();
        canvas.width = rect.width * window.devicePixelRatio;
        canvas.height = rect.height * window.devicePixelRatio;
        ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    }
    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();

    // ---------------- 2. 顶级高性能流星雨引擎 ----------------
    let meteors = [];
    let meteorIntensity = 2; // 基础流星密度

    class Meteor {
        constructor(isSuper = false) {
            this.reset(isSuper);
        }
        reset(isSuper) {
            // 从画布四周随机切入，汇聚冲向中心或斜向下划过
            this.x = Math.random() * canvas.clientWidth;
            this.y = Math.random() * (canvas.clientHeight * 0.3) - 20;
            this.length = Math.random() * 60 + (isSuper ? 80 : 30);
            this.speed = Math.random() * 4 + (isSuper ? 12 : 3);
            this.angle = Math.PI / 4 + (Math.random() * 0.1 - 0.05); // 约45度斜下划
            this.opacity = Math.random() * 0.6 + 0.4;
            this.color = Math.random() > 0.4 ? "#4facfe" : "#dfb76c"; // 赛博双色
        }
        draw() {
            ctx.beginPath();
            const grad = ctx.createLinearGradient(this.x, this.y, this.x - Math.cos(this.angle)*this.length, this.y - Math.sin(this.angle)*this.length);
            grad.addColorStop(0, this.color);
            grad.addColorStop(1, "transparent");
            ctx.strokeStyle = grad;
            ctx.lineWidth = 1.5;
            ctx.moveTo(this.x, this.y);
            ctx.lineTo(this.x - Math.cos(this.angle)*this.length, this.y - Math.sin(this.angle)*this.length);
            ctx.stroke();
        }
        update() {
            this.x += Math.cos(this.angle) * this.speed;
            this.y += Math.sin(this.angle) * this.speed;
            if (this.x > canvas.clientWidth || this.y > canvas.clientHeight) {
                this.reset(meteorIntensity > 5);
            }
        }
    }

    function animateMeteors() {
        ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);

        // 维持流星池数量
        while(meteors.length < Math.floor(meteorIntensity * 5)) {
            meteors.push(new Meteor());
        }
        if(meteors.length > Math.floor(meteorIntensity * 5)) {
            meteors.splice(0, meteors.length - Math.floor(meteorIntensity * 5));
        }

        meteors.forEach(m => {
            m.update();
            m.draw();
        });
        requestAnimationFrame(animateMeteors);
    }
    animateMeteors();

    // ---------------- 3. 手动操控旋转与五行八卦联动算法 ----------------
    let isDragging = false;
    let startAngle = 0;
    let currentRotation = 0;
    let lastRotation = 0;
    let velocity = 0;
    let lastTime = Date.now();

    // 融入时辰初始算法：根据当前小时数，让盘面初始偏转对应的角度（体现时间天机）
    const currentHour = new Date().getHours();
    currentRotation = (currentHour % 12) * 30;
    lastRotation = currentRotation;

    function getAngle(clientX, clientY) {
        const rect = csCompass.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        return Math.atan2(clientY - centerY, clientX - centerX);
    }

    function handleStart(e) {
        isDragging = true;
        const pageX = e.touches ? e.touches[0].clientX : e.clientX;
        const pageY = e.touches ? e.touches[0].clientY : e.clientY;
        startAngle = getAngle(pageX, pageY) * (180 / Math.PI) - currentRotation;
        velocity = 0;
        lastTime = Date.now();
    }

    function handleMove(e) {
        if (!isDragging) return;
        const pageX = e.touches ? e.touches[0].clientX : e.clientX;
        const pageY = e.touches ? e.touches[0].clientY : e.clientY;
        const nowAngle = getAngle(pageX, pageY) * (180 / Math.PI);

        currentRotation = nowAngle - startAngle;

        // 计算速度与动力学阻尼
        const now = Date.now();
        const dt = now - lastTime;
        if (dt > 0) {
            velocity = (currentRotation - lastRotation) / dt;
        }
        lastRotation = currentRotation;
        lastTime = now;

        // 疯狂转动时，引爆流星雨数量和速度！
        meteorIntensity = Math.min(25, 2 + Math.abs(velocity) * 15);

        applyRotation();
    }

    function handleEnd() {
        isDragging = false;
        // 释放后的惯性滚屏动画
        function inertia() {
            if (Math.abs(velocity) < 0.01 || isDragging) {
                meteorIntensity = 2; // 恢复平常流星量
                return;
            }
            velocity *= 0.95; // 阻尼衰减
            currentRotation += velocity * 16;
            meteorIntensity = Math.min(20, 2 + Math.abs(velocity) * 12);
            applyRotation();
            requestAnimationFrame(inertia);
        }
        inertia();
    }

    function applyRotation() {
        // 八卦顺时针转，五行中圈为了打破死板，设计为逆时针 1.5 倍错位联动，高级感炸裂
        baguaRing.style.transform = `translateZ(0px) rotateZ(${currentRotation}deg)`;
        wuxingRing.style.transform = `translateZ(20px) rotateZ(${-currentRotation * 1.5}deg)`;

        // 整体 3D 骨架随之发生轻微的倾斜角面视差互动
        csCompass.style.transform = `rotateX(${28 + Math.sin(currentRotation * Math.PI / 180) * 5}deg) rotateY(${-8 + Math.cos(currentRotation * Math.PI / 180) * 5}deg) rotateZ(0deg)`;
    }

    // 绑定全端事件（兼容 PC 端鼠标和手机端 Touch）
    const wrapper = document.querySelector('.compass-wrapper');
    wrapper.addEventListener("mousedown", handleStart);
    window.addEventListener("mousemove", handleMove);
    window.addEventListener("mouseup", handleEnd);

    wrapper.addEventListener("touchstart", handleStart, { passive: true });
    window.addEventListener("touchmove", handleMove, { passive: false });
    wrapper.addEventListener("touchend", handleEnd);
    // 首次应用初始时辰偏转
    applyRotation();







});

