       // Loader
        window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    const progressBar = document.getElementById('progress-bar');
    
    // Progress bar animation
    let width = 0;
    const interval = setInterval(() => {
        if (width >= 100) {
            clearInterval(interval);
            // Hide Loader
            setTimeout(() => {
                loader.classList.add('opacity-0', 'pointer-events-none');
                document.body.classList.remove('loading');
            }, 500);
        } else {
            width += Math.random() * 15;
            if(width > 100) width = 100;
            progressBar.style.width = width + '%';
        }
    }, 100);
});

document.body.classList.add('loading');
// ROBOT 
const ideaBox = document.getElementById('idea-text');
    let audioCtx = null;

    function playSound(freq, duration, vol) {
        try {
            if(!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            if(audioCtx.state === 'suspended') audioCtx.resume();
            
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
            gain.gain.setValueAtTime(vol, audioCtx.currentTime);
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start();
            osc.stop(audioCtx.currentTime + duration);
        } catch(e) { console.log("Audio play blocked"); }
    }

    const ideas = [
  "Innovation is clarity + courage.",
  "Small experiments. Big learning.",
  "Turn friction into feature.",
  "Make it simple. Make it useful.",
  "Prototype first, polish later.",
  "Ideas are cheap—execution is art.",
  "Data informs. Humans decide.",
  "Design for people, build for scale.",
  "Progress beats perfection—daily.",
  "Let’s turn ‘what if’ into ‘what’s next’."
];


    let typingTimer;

    function startTyping() {
        clearTimeout(typingTimer);
        ideaBox.innerText = "";
        
        playSound(600, 0.1, 0.1);
        setTimeout(() => playSound(900, 0.2, 0.1), 100);

        const randomIndex = Math.floor(Math.random() * ideas.length);
        const fullText = ideas[randomIndex];
        let index = 0;

        setTimeout(() => {
            function typeNextChar() {
                if (index < fullText.length) {
                    ideaBox.innerText += fullText.charAt(index);
                    playSound(150, 0.02, 0.05);
                    index++;
                    typingTimer = setTimeout(typeNextChar, 50); 
                }
            }
            typeNextChar();
        }, 800);
    }

    // Eye Tracking & Blinking Logic
    const leftEye = document.getElementById('left-eye');
    const rightEye = document.getElementById('right-eye');

    // Smooth Mouse Tracking
    document.addEventListener('mousemove', (e) => {
        [leftEye, rightEye].forEach(eye => {
            const rect = eye.getBoundingClientRect();
            const x = rect.left + rect.width / 2;
            const y = rect.top + rect.height / 2;
            
            const angle = Math.atan2(e.clientY - y, e.clientX - x);
            // Distance limit increased for better visibility
            const moveX = Math.cos(angle) * 8; 
            const moveY = Math.sin(angle) * 10;
            
            eye.style.transform = `translate(${moveX}px, ${moveY}px)`;
        });
    });

    // Auto Blinking Function
    function blink() {
        leftEye.classList.add('blinking');
        rightEye.classList.add('blinking');
        
        setTimeout(() => {
            leftEye.classList.remove('blinking');
            rightEye.classList.remove('blinking');
        }, 150);

        // Random time for next blink (between 2 to 5 seconds)
        setTimeout(blink, Math.random() * 3000 + 2000);
    }
    
    // Start blinking loop
    blink();

// HERO TEXT 
const texts = [
  "Chaos into <span class='text-clarity font-bold'>Clarity</span>.",
  "Problems into <span class='text-clarity font-bold'>Profits</span>.",
  "Data into <span class='text-clarity font-bold'>Decisions</span>.",
  "“What if” into <span class='text-clarity font-bold'>“What is”</span>."
];

const typingElement = document.getElementById('typing-text');
let textIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
  const currentFullText = texts[textIndex];
  
  if (!isDeleting) {
    // Agar agla character '<' hai, toh pura tag skip karke closing '>' tak jayein
    if (currentFullText.charAt(charIndex) === '<') {
      charIndex = currentFullText.indexOf('>', charIndex) + 1;
    } else {
      charIndex++;
    }
  } else {
    if (currentFullText.charAt(charIndex - 1) === '>') {
      charIndex = currentFullText.lastIndexOf('<', charIndex - 1);
    } else {
      charIndex--;
    }
  }

  typingElement.innerHTML = currentFullText.substring(0, charIndex);

  // Speed Logic
  let currentSpeed = isDeleting ? 50 : 80;

  if (!isDeleting && charIndex === currentFullText.length) {
    currentSpeed = 1200; // Pause at end
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    textIndex = (textIndex + 1) % texts.length;
    currentSpeed = 500; // Pause before next sentence
  }

  setTimeout(typeEffect, currentSpeed);
}

typeEffect();
// HERO background initializations
lucide.createIcons();
const canvas = document.getElementById("galaxy");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const STAR_COUNT = 150; 
const CONNECTION_DIST = 120; 
const MOUSE_RADIUS = 150;

let mouse = { x: null, y: null };

class Star {
    constructor() {
        this.init();
    }

    init() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 1.5 + 0.5;
        
        // Movement speed
        this.vx = (Math.random() - 0.5) * 0.5; 
        this.vy = (Math.random() - 0.5) * 0.5;
        
        this.baseX = this.x;
        this.baseY = this.y;
        this.density = (Math.random() * 30) + 1;
        
        // --- Updated: Stars with 0.4 opacity for a subtle look ---
        const colors = [
            'rgba(255, 255, 255, 0.4)', // White
            'rgba(170, 221, 255, 0.4)', // Blue-ish
            'rgba(255, 244, 204, 0.4)'  // Warm-ish
        ];
        this.color = colors[Math.floor(Math.random() * colors.length)];
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
    }

    update() {
        // Continuous Floating Motion
        this.x += this.vx;
        this.y += this.vy;

        // Screen wrap
        if (this.x < 0) this.x = canvas.width;
        if (this.x > canvas.width) this.x = 0;
        if (this.y < 0) this.y = canvas.height;
        if (this.y > canvas.height) this.y = 0;

        // Mouse Interaction (Push Effect)
        if (mouse.x != null) {
            let dx = mouse.x - this.x;
            let dy = mouse.y - this.y;
            let distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < MOUSE_RADIUS) {
                const force = (MOUSE_RADIUS - distance) / MOUSE_RADIUS;
                const directionX = dx / distance;
                const directionY = dy / distance;
                this.x -= directionX * force * 5;
                this.y -= directionY * force * 5;
            }
        }
    }
}

const starsArray = [];
for (let i = 0; i < STAR_COUNT; i++) {
    starsArray.push(new Star());
}

function connect() {
    for (let a = 0; a < starsArray.length; a++) {
        for (let b = a; b < starsArray.length; b++) {
            let dx = starsArray[a].x - starsArray[b].x;
            let dy = starsArray[a].y - starsArray[b].y;
            let distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < CONNECTION_DIST) {
                // Lines opacity reduced to 0.1 for better aesthetics
                let opacity = 1 - (distance / CONNECTION_DIST);
                ctx.strokeStyle = `rgba(255, 255, 255, ${opacity * 0.1})`;
                ctx.lineWidth = 0.5;
                ctx.beginPath();
                ctx.moveTo(starsArray[a].x, starsArray[a].y);
                ctx.lineTo(starsArray[b].x, starsArray[b].y);
                ctx.stroke();
            }
        }
    }
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    starsArray.forEach(star => {
        star.update();
        star.draw();
    });
    
    connect();
    requestAnimationFrame(animate);
}

// Events
window.addEventListener('mousemove', (e) => {
    mouse.x = e.x;
    mouse.y = e.y;
});

window.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
});

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    starsArray.length = 0; 
    for (let i = 0; i < STAR_COUNT; i++) starsArray.push(new Star());
});

animate();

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
        // Projects JS aur updated Data
const projectData = [
    {
        title: "Housing Program <br> Transformation",
        desc: "A national initiative to redesign how rental defaults are managed across the Kingdom — shifting from government-funded support toward a sustainable, insurance-backed model.",
        link: "housing.html"
    },
    {
        title: "Banking <br> Digitalization",
        desc: "A nationwide innovation and digital transformation initiative with United Bank Limited (UBL), aimed at reshaping how citizens pay bills — shifting from branch-based transactions to a secure, inclusive digital payments ecosystem.",
        link: "banking.html" 
    },
    {
        title: "Go Green <br> Sustainability",
        desc: "To shift customers away from expensive, paper-based statements toward digital e-statements — by giving them a motivational factor — reducing operational cost and environmental footprint for one of Pakistan’s largest banks.",
        link: "go-green.html" 
    }
];

let currentIndex = 0;

function switchProject(index) {
    if (index === currentIndex) return;

    const tabs = document.querySelectorAll('.tab-btn');
    const images = document.querySelectorAll('.project-image-wrapper');
    const textContainer = document.querySelector('#text-content');

    // Tab Active Class
    tabs.forEach(tab => tab.classList.remove('active'));
    tabs[index].classList.add('active');

    // Image Transition (GSAP)
    gsap.to(images[currentIndex], {
        opacity: 0,
        scale: 1.1,
        filter: "blur(10px)",
        duration: 0.5,
        ease: "power2.inOut"
    });

    gsap.fromTo(images[index], 
        { opacity: 0, scale: 0.9, filter: "blur(10px)", visibility: "visible" },
        { opacity: 1, scale: 1, filter: "blur(0px)", duration: 0.7, ease: "power2.out", delay: 0.1 }
    );

    // Text & Button Transition
    gsap.to(textContainer, {
        opacity: 0,
        y: 10,
        duration: 0.2,
        onComplete: () => {
            textContainer.innerHTML = `
                <div class="project-text">
                    <h3 class="text-4xl 2xl:text-6xl font-light leading-tight mb-6">${projectData[index].title}</h3>
                    <p class="text-gray-400 text-base 2xl:text-xl max-w-md mb-8 leading-relaxed font-light">${projectData[index].desc}</p>
                    
                    <button 
                        onclick="window.location.href='${projectData[index].link}'"
                        class="bg-white text-[#0092FD] px-8 py-3.5 text-[10px] 2xl:text-[16px] font-bold uppercase rounded-lg transition-all duration-300 hover:bg-white hover:shadow-[0_0_25px_5px_rgba(1,91,183,0.6)] active:scale-95">
                        Full Case Study
                    </button>
                </div>
            `;
            gsap.fromTo(textContainer, { opacity: 0, y: -10 }, { opacity: 1, y: 0, duration: 0.4 });
        }
    });

    currentIndex = index;
}
// Flip Card Section
const CARDS = [
    { id:"01", front:"./assets/cards/card-01-front.png", back:"./assets/cards/card-01-back.png" },
    { id:"02", front:"./assets/cards/card-02-front.png", back:"./assets/cards/card-02-back.png" },
    { id:"03", front:"./assets/cards/card-3.png", back:"./assets/cards/card-3-back.png" },
    { id:"04", front:"./assets/cards/card-4.png", back:"./assets/cards/card-4-back.png" },
    { id:"05", front:"./assets/cards/card-5.png", back:"./assets/cards/card-5-back.png" },
    { id:"06", front:"./assets/cards/card-7.png", back:"./assets/cards/card-7-back.png" },
    { id:"07", front:"./assets/cards/card-8.png", back:"./assets/cards/card-8-back.png" },
    { id:"08", front:"./assets/cards/card-9.png", back:"./assets/cards/card-9-back.png" },
    { id:"09", front:"./assets/cards/card-10.png", back:"./assets/cards/card-10-back.png" },
    { id:"10", front:"./assets/cards/card-11.png", back:"./assets/cards/card-11-back.png" },
    { id:"11", front:"./assets/cards/card-12.png", back:"./assets/cards/card-12-back.png" },
    { id:"12", front:"./assets/cards/card-13.png", back:"./assets/cards/card-13-back.png" },
    { id:"13", front:"./assets/cards/card-14.png", back:"./assets/cards/card-14-back.png" },
    { id:"14", front:"./assets/cards/card-15.png", back:"./assets/cards/card-15-back.png" },
    { id:"15", front:"./assets/cards/card-16.png", back:"./assets/cards/card-16-back.png" },
    { id:"16", front:"./assets/cards/card-17.png", back:"./assets/cards/card-17-back.png" },
    { id:"17", front:"./assets/cards/card-18.png", back:"./assets/cards/card-18-back.png" },
    { id:"18", front:"./assets/cards/card-19.png", back:"./assets/cards/card-19-back.png" },
];

let currentIndex1 = 0;
const deckImg = document.getElementById('deckImg');
const cardContainer = document.getElementById('cardContainer');
const frontImg = document.getElementById('frontImg');
const backImg = document.getElementById('backImg');

// 1. Function to Shuffle Cards (Randomize array)
function shuffleDeck() {
    for (let i = CARDS.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [CARDS[i], CARDS[j]] = [CARDS[j], CARDS[i]];
    }
    currentIndex1 = 0; // Reset index after shuffle
}

// Vibrate deck only
function vibrateDeck() {
    deckImg.classList.remove('animate-vibrate');
    void deckImg.offsetWidth; 
    deckImg.classList.add('animate-vibrate');
}

// Draw card with travel animation
function drawCard() {
    vibrateDeck(); 

    cardContainer.classList.remove('animate-fly', 'is-flipped');
    void cardContainer.offsetWidth;

    // Update images based on current shuffled order
    frontImg.src = CARDS[currentIndex1].front;
    backImg.src = CARDS[currentIndex1].back;
    
    cardContainer.classList.add('animate-fly');
    
    // Move to next card, if end reached, reshuffle and start over
    currentIndex1++;
    if (currentIndex1 >= CARDS.length) {
        shuffleDeck();
    }
}

// Event Listeners
document.getElementById('drawBtn').addEventListener('click', drawCard);

// Shuffle button ab vibrate bhi karega aur cards mix bhi!
document.getElementById('shuffleBtn').addEventListener('click', () => {
    vibrateDeck();
    shuffleDeck();
}); 

document.getElementById('deckWrapper').addEventListener('click', drawCard);

cardContainer.addEventListener('click', () => {
    cardContainer.classList.toggle('is-flipped');
});

// Page load par pehle cards shuffle karein phir pehla card dikhaye
shuffleDeck();
drawCard();
        // card
         const textTarget = document.getElementById('text-target');
  const magnifier = document.getElementById('magnifier');
  const lens = document.getElementById('lens');

  // --- 1. Scroll Animation Logic ---
  const observerOptions = {
    threshold: 0.2 // Jab 20% text nazar aaye tab start ho
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Animation trigger: remove blur and move up
        entry.target.classList.remove('opacity-0', 'translate-y-10', 'blur-md');
        entry.target.classList.add('opacity-100', 'translate-y-0', 'blur-0');
      }
    });
  }, observerOptions);

  observer.observe(textTarget);

  // --- 2. Magnifier Logic ---
  const radius = 90; 
  let mouseX = 0, mouseY = 0;
  let currentX = 0, currentY = 0;
  let isHovering = false;

  function updatePosition() {
    if (!isHovering) return;

    currentX += (mouseX - currentX) * 0.12;
    currentY += (mouseY - currentY) * 0.12;

    magnifier.style.clipPath = `circle(${radius}px at ${currentX}px ${currentY}px)`;
    lens.style.left = `${currentX - radius}px`;
    lens.style.top = `${currentY - radius}px`;

    requestAnimationFrame(updatePosition);
  }

  textTarget.addEventListener('mousemove', (e) => {
    const rect = textTarget.getBoundingClientRect();
    mouseX = e.clientX - rect.left;
    mouseY = e.clientY - rect.top;

    if (!isHovering) {
      isHovering = true;
      lens.style.opacity = '1';
      currentX = mouseX;
      currentY = mouseY;
      updatePosition();
    }
  });

  textTarget.addEventListener('mouseleave', () => {
    isHovering = false;
    lens.style.opacity = '0';
    magnifier.style.clipPath = `circle(0px at 0% 0%)`;
  });
  /* ==============================
   FORCE SCROLL THROUGH PHYSICS
============================== */

const physicsSection = document.getElementById('physics-world');

if (physicsSection) {
  physicsSection.addEventListener(
    'wheel',
    function (e) {
      e.stopPropagation();        // kisi aur JS ko na milay
      window.scrollBy({
        top: e.deltaY,
        behavior: 'auto'
      });
    },
    { passive: false }
  );
}





