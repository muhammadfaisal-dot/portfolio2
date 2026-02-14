// Floating Objects (Circles, Stars, Bulbs)
        const bg = document.getElementById('bg-assets');
        const icons = [
            '<circle cx="12" cy="12" r="8" fill="currentColor"/>',
            '<path d="M12 2L15 9H22L16 14L18 21L12 17L6 21L8 14L2 9H9L12 2Z" fill="currentColor"/>',
            '<path d="M9 21H15M12 2C8 2 5 5 5 9C5 11 6 13 8 14V17H16V14C18 13 19 11 19 9C19 5 16 2 12 2Z" fill="none" stroke="currentColor" stroke-width="2"/>'
        ];

        for (let i = 0; i < 30; i++) {
            const div = document.createElement('div');
            div.className = 'obj';
            div.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24">${icons[Math.floor(Math.random() * icons.length)]}</svg>`;
            div.style.left = Math.random() * 100 + 'vw';
            div.style.top = Math.random() * 100 + 'vh';
            div.style.animationDuration = (Math.random() * 15 + 12) + 's';
            div.style.animationDelay = -(Math.random() * 20) + 's';
            bg.appendChild(div);
        }

        // Scroll Reveal Logic
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) entry.target.classList.add('active');
            });
        }, { threshold: 0.1 });

        document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

        // 1. Initialize Lenis (Smooth Scroll)
        const lenis = new Lenis({
            duration: 1.5,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            smoothWheel: true
        });

        function raf(time) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }
        requestAnimationFrame(raf);

        // 3. GSAP Car Animation
gsap.registerPlugin(ScrollTrigger);

    // Car Movement
    gsap.to('#car', {
        scrollTrigger: {
            trigger: '#journey-wrapper',
            start: "top 40%",
            end: "bottom 80%",
            scrub: 1,
            onUpdate: (self) => {
                document.getElementById('car-img').style.transform = 
                    self.direction === 1 ? "rotate(0deg)" : "rotate(180deg)";
            }
        },
        top: "90%", // Moves till the end of road
        ease: "none"
    });

    // Activation logic for each step
    gsap.utils.toArray(".journey-step").forEach((step) => {
        const pin = step.querySelector('.dashed-pin');
        const circle = step.querySelector('.pin-circle');
        const card = step.querySelector('.content-card');
        const tree = step.querySelector('.step-tree');
        const date = step.querySelector('.date-text');

        gsap.timeline({
            scrollTrigger: {
                trigger: step,
                start: "top 300px",
                end: "bottom 50%",
                toggleActions: "play reverse play reverse",
            }
        })
        .to(pin, { width: "50px", duration: 0.3 })
        .to(circle, { 
            scale: 1, 
            left: "calc(70% + 50px)", 
            duration: 0.2 
        }, "-=0.1")
        .to(card, { className: "content-card active-card", duration: 0.4 }, "-=0.2")
        .to(date, { color: "#fff", duration: 0.3 }, "-=0.4")
        .to(tree, { className: "step-tree active-tree", duration: 0.4 }, "-=0.4");
    });

  // 1. Text ko words mein split karein
  const myText = new SplitType('#animate-text', { types: 'words' });

  // 2. GSAP Animation setup
  gsap.from(myText.words, {
    scrollTrigger: {
      trigger: '#animate-text',
      start: 'top 80%', 
      toggleActions: 'play none none reverse', 
    },
    y: 20,             
    opacity: 0,         
    duration: 0.5,      
    stagger: 0.05,      
    ease: 'power2.out'  
  });
const linesContent = document.getElementById('lines-content');
const iconsContent = document.getElementById('icons-content');
const triggerSection = document.getElementById('trigger-section');

// 'r' (radius) ko kam kiya gaya hai taake lines choti ho jayein
const skills = [
    { src: "https://www.vectorlogo.zone/logos/microsoft/microsoft-icon.svg", r: 210, b: -0.7 },
    { src: "https://www.vectorlogo.zone/logos/figma/figma-icon.svg", r: 230, b: 0.5 },
    { src: "https://www.vectorlogo.zone/logos/adobe_illustrator/adobe_illustrator-icon.svg", r: 200, b: -0.3 },
    { src: "https://www.vectorlogo.zone/logos/google_analytics/google_analytics-icon.svg", r: 240, b: 0.6 },
    { src: "https://www.vectorlogo.zone/logos/hubspot/hubspot-icon.svg", r: 220, b: -0.5 },
    { src: "../assets/img/power.png", r: 230, b: 0.4 },
    { src: "../assets/img/excel.png", r: 250, b: 0.8 },
    { src: "https://www.vectorlogo.zone/logos/trello/trello-icon.svg", r: 215, b: -0.6 },
    { src: "https://www.vectorlogo.zone/logos/atlassian_jira/atlassian_jira-icon.svg", r: 235, b: 0.3 },
    { src: "https://www.vectorlogo.zone/logos/wordpress/wordpress-icon.svg", r: 225, b: -0.4 },
    { src: "../assets/img/miro.svg", r: 235, b: 0.5 },
    { src: "https://www.vectorlogo.zone/logos/canva/canva-icon.svg", r: 205, b: -0.2 }
];

const cx = 400, cy = 400;
const iconBoxSize = 60; // Bada size (Pehle 44 tha)
const iconImgSize = 34;  // Bada logo (Pehle 22 tha)

function update() {
    const rect = triggerSection.getBoundingClientRect();
    const sectionHeight = triggerSection.offsetHeight - window.innerHeight;
    let progress = Math.max(0, Math.min(1, -rect.top / sectionHeight));
    
    const rotation = Math.pow(progress, 1.2) * 150; 

    linesContent.innerHTML = '';
    iconsContent.innerHTML = '';

    skills.forEach((skill, i) => {
        const angleBase = (i * (360 / skills.length));
        const angleRad = (angleBase + rotation) * (Math.PI / 180);
        
        const x = cx + skill.r * Math.cos(angleRad);
        const y = cy + skill.r * Math.sin(angleRad);

        // Control points for curved lines
        const cp1Dist = skill.r * 0.4;
        const cp1Angle = angleRad + skill.b; 
        const cp1x = cx + cp1Dist * Math.cos(cp1Angle);
        const cp1y = cy + cp1Dist * Math.sin(cp1Angle);

        const cp2Dist = skill.r * 0.7;
        const cp2Angle = angleRad - (skill.b * 0.5);
        const cp2x = cx + cp2Dist * Math.cos(cp2Angle);
        const cp2y = cy + cp2Dist * Math.sin(cp2Angle);

        // Line path
        const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
        path.setAttribute("d", `M ${cx} ${cy} C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${x} ${y}`);
        path.setAttribute("stroke", "url(#lineGrad)");
        path.setAttribute("class", "glow-line");
        linesContent.appendChild(path);

        // Icon Group
        const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
        
        // Background Square for Icon
        const rectNode = document.createElementNS("http://www.w3.org/2000/svg", "rect");
        rectNode.setAttribute("x", x - iconBoxSize / 2);
        rectNode.setAttribute("y", y - iconBoxSize / 2);
        rectNode.setAttribute("width", iconBoxSize);
        rectNode.setAttribute("height", iconBoxSize);
        rectNode.setAttribute("class", "node-rect");
        rectNode.setAttribute("rx", "15"); // Rounded corners
        
        // The Actual Icon Image
        const img = document.createElementNS("http://www.w3.org/2000/svg", "image");
        img.setAttribute("href", skill.src);
        img.setAttribute("x", x - iconImgSize / 2);
        img.setAttribute("y", y - iconImgSize / 2);
        img.setAttribute("width", iconImgSize);
        img.setAttribute("height", iconImgSize);

        g.appendChild(rectNode);
        g.appendChild(img);
        iconsContent.appendChild(g);
    });

    requestAnimationFrame(update);
}

// Animation start
requestAnimationFrame(update);


// Skills
const { Engine, Render, Runner, Bodies, Composite, MouseConstraint, Mouse, Events, Query } = Matter;

const physContainer = document.getElementById('physics-world');
const engine = Engine.create();
const ratio = window.devicePixelRatio || 1;

const render = Render.create({
    element: physContainer,
    engine: engine,
    options: { 
        width: physContainer.clientWidth, 
        height: 400, 
        wireframes: false, 
        background: 'transparent',
        pixelRatio: ratio 
    }
});

// Walls
const ground = Bodies.rectangle(physContainer.clientWidth / 2, 410, physContainer.clientWidth * 2, 20, { isStatic: true, render: { visible: false } });
const leftW = Bodies.rectangle(-10, 200, 20, 400, { isStatic: true, render: { visible: false } });
const rightW = Bodies.rectangle(physContainer.clientWidth + 10, 200, 20, 400, { isStatic: true, render: { visible: false } });

// Data for Pills
const toolsList = ['Data Analysis','Creativity','Agile Methodologies','Design Thinking','Innovation Strategy','Systems Thinking','Innovation Assessment','CX Strategy','Human-Centered Design','Change Management'];
const colorsList = ['#1F3D53','#3B78A5','#0B5488','#8FA8BA','#213F55','#53768F','#67A6D4','#3B78A5','#0B5488','#53768F'];

const pills = toolsList.map((t, i) => {
    const p = Bodies.rectangle(100 + Math.random() * 500, 50 + i * 30, t.length * 10 + 40, 45, { 
        chamfer: { radius: 22 }, 
        restitution: 0.5, 
        render: { fillStyle: colorsList[i] } 
    });
    p.label = t;
    return p;
});

// Objects
const star = Bodies.circle(300, 80, 25, { 
    restitution: 0.6,
    render: {
        fillStyle: 'white' // Default color ko hatane ke liye
    }
});
const ball = Bodies.circle(700, 50, 25, { restitution: 0.7 });

// Bulb with Image
const bulb = Bodies.circle(450, 50, 25, { 
    restitution: 0.7, 
    render: { 
        sprite: { texture: 'assets/img/bulb.png', xScale: 1, yScale: 1 } 
    } 
});

Composite.add(engine.world, [ground, leftW, rightW, ...pills, star, bulb, ball]);

// --- MOUSE & DRAG SECTION (Bina 'mouse' variable ke) ---
const mConstraint = MouseConstraint.create(engine, {
    mouse: Mouse.create(render.canvas), // Direct create kiya bina variable ke
    constraint: { stiffness: 0.2, render: { visible: false } }
});

mConstraint.mouse.pixelRatio = ratio;
Composite.add(engine.world, mConstraint);

// --- CURSOR POINTER LOGIC (Using mConstraint.mouse directly) ---
Events.on(mConstraint, 'mousemove', function(event) {
    const bodies = Composite.allBodies(engine.world).filter(b => !b.isStatic);
    // mConstraint.mouse.position ka use kiya gaya hai yahan
    const hovered = Query.point(bodies, mConstraint.mouse.position).length > 0;
    physContainer.style.cursor = hovered ? 'grab' : 'default';
});

Events.on(mConstraint, 'startdrag', () => {
    physContainer.style.cursor = 'grabbing';
});

Events.on(mConstraint, 'enddrag', () => {
    physContainer.style.cursor = 'default';
});

// --- RENDERING TEXT & SHAPES ---
Events.on(render, 'afterRender', () => {
    const c = render.context;
    c.font = "600 16px 'Space Grotesk', sans-serif"; 
    c.fillStyle = "white"; 
    c.textAlign = "center";
    c.textBaseline = "middle";

    pills.forEach(p => {
        c.save();
        c.translate(p.position.x, p.position.y); 
        c.rotate(p.angle);
        c.fillText(p.label, 0, 0);
        c.restore();
    });

    // Star Gradient (Original Style)
    c.save(); 
    c.translate(star.position.x, star.position.y); 
    c.rotate(star.angle);
    const sGrad = c.createLinearGradient(-20, -20, 20, 20);
    sGrad.addColorStop(0, "#67A6D4"); 
    sGrad.addColorStop(1, "#0B5488");
    c.fillStyle = sGrad; 
    c.beginPath();
    for (let i = 0; i < 10; i++) {
        const r = i % 2 === 0 ? 25 : 12;
        const angle = (i * Math.PI) / 5;
        c.lineTo(r * Math.cos(angle), r * Math.sin(angle));
    }
    c.closePath(); c.fill(); c.restore();

    // Ball Gradient (Original Style)
    c.save(); 
    c.translate(ball.position.x, ball.position.y);
    const bGrad = c.createRadialGradient(0, 0, 0, 0, 0, 25);
    bGrad.addColorStop(0, "#00BFFF"); 
    bGrad.addColorStop(1, "#1E3A8A");
    c.fillStyle = bGrad; 
    c.beginPath(); c.arc(0, 0, 25, 0, Math.PI * 2); c.fill(); c.restore();
});

Render.run(render);
Runner.run(Runner.create(), engine);

// Resize handling
window.addEventListener('resize', () => {
    const newWidth = physContainer.clientWidth;
    render.canvas.width = newWidth * ratio;
    render.canvas.height = 400 * ratio;
    render.options.width = newWidth;
    render.options.height = 400;
    Matter.Body.setPosition(ground, { x: newWidth / 2, y: 410 });
    Matter.Body.setPosition(rightW, { x: newWidth + 10, y: 200 });
});
