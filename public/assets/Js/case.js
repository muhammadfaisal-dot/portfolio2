  // ===============================
    // 1) INTERACTION (YOUR LOGIC)
    // ===============================
    const matchstick = document.getElementById('matchstick');
    const striker = document.getElementById('striker');
    const matchHead = matchstick.querySelector('.head');

    let isDragging = false;
    let isLit = false;
    let offsetX = 0, offsetY = 0;

    matchstick.addEventListener('pointerdown', (e) => {
      isDragging = true;
      const rect = matchstick.getBoundingClientRect();
      offsetX = e.clientX - rect.left;
      offsetY = e.clientY - rect.top;
      matchstick.style.cursor = 'grabbing';
      matchstick.style.transform = 'rotate(-3deg) scale(1.02)';
      matchstick.setPointerCapture(e.pointerId);
    });

    matchstick.addEventListener('pointerup', (e) => {
      isDragging = false;
      matchstick.style.cursor = 'grab';
      matchstick.style.transform = 'rotate(0deg) scale(1)';
      try { matchstick.releasePointerCapture(e.pointerId); } catch {}
    });

    window.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      const x = e.clientX - offsetX;
      const y = e.clientY - offsetY;
      matchstick.style.left = `${x}px`;
      matchstick.style.top = `${y}px`;

      if (!isLit) checkIgnition();
    });

    function checkIgnition() {
      const headRect = matchHead.getBoundingClientRect();
      const strikerRect = striker.getBoundingClientRect();

      const overlap = !(
        headRect.right < strikerRect.left ||
        headRect.left > strikerRect.right ||
        headRect.bottom < strikerRect.top ||
        headRect.top > strikerRect.bottom
      );

      if (overlap) ignite();
    }

    // ===============================
    // 2) CANVASES + HELPERS
    // ===============================
    const fx = document.getElementById('fx');
    const fxCtx = fx.getContext('2d', { alpha:true });

    const mask = document.getElementById('mask');
    const maskCtx = mask.getContext('2d', { alpha:true });

    const clamp = (v, a, b) => Math.min(Math.max(v, a), b);

    function resizeCanvases(){
      const dpr = Math.max(1, Math.min(2, window.devicePixelRatio || 1));

      fx.width = Math.floor(innerWidth * dpr);
      fx.height = Math.floor(innerHeight * dpr);
      fxCtx.setTransform(dpr,0,0,dpr,0,0);

      mask.width = Math.floor(innerWidth * dpr);
      mask.height = Math.floor(innerHeight * dpr);
      maskCtx.setTransform(dpr,0,0,dpr,0,0);
    }
    window.addEventListener('resize', resizeCanvases);
    resizeCanvases();

    // ===============================
    // 3) FUEL SYSTEM
    // ===============================
    const fuelSeconds = 10.5;
    let fuel = 0;

    const fuelFill = document.getElementById('fuelFill');
    const fuelPct  = document.getElementById('fuelPct');

    function setFuelUI(){
      const pct = Math.round(fuel * 100);
      fuelFill.style.width = pct + "%";
      fuelPct.textContent = pct + "%";
      if (pct <= 15 && isLit) {
        fuelFill.style.boxShadow = "0 0 26px rgba(255,90,30,0.45)";
      } else {
        fuelFill.style.boxShadow = "0 0 18px rgba(255,150,60,0.30)";
      }
    }

    function ignite(){
      isLit = true;
      fuel = 1;
      setFuelUI();
      matchstick.classList.add('burnt');
      igniteTime = performance.now();
      for (let i=0;i<18;i++) particles.push(makeParticle(flame.x, flame.y, true));
    }

    // ===============================
    // 4) FLAME + GLOW
    // ===============================
    let igniteTime = 0;
    const flame = { x:0, y:0, intensity:0, flicker:0 };
    const particles = [];

    function makeParticle(x,y, spark=false){
      const angle = spark ? (Math.random()*Math.PI*2) : (-Math.PI/2 + (Math.random()-0.5)*0.7);
      const speed = spark ? (1.8 + Math.random()*2.4) : (0.9 + Math.random()*1.6);
      return {
        x, y,
        vx: Math.cos(angle)*speed*(spark?1:0.35),
        vy: Math.sin(angle)*speed,
        life: spark?(16+Math.random()*18):(38+Math.random()*30),
        age:0,
        size: spark?(2+Math.random()*2):(9+Math.random()*15),
        spark
      };
    }

    function spawnFlame(){
      if(!isLit) return;
      if(flame.intensity <= 0.01) return;
      const c = 5 + Math.floor(12 * flame.intensity);
      for(let i=0;i<c;i++){
        particles.push(makeParticle(
          flame.x + (Math.random()-0.5)*10,
          flame.y + (Math.random()-0.5)*8,
          false
        ));
      }
      if(Math.random() < 0.16) particles.push(makeParticle(flame.x, flame.y, true));
    }

    function drawFlameBody(){
      if(flame.intensity <= 0.05) return;
      const f = flame.flicker;
      const h = 58 + flame.intensity*50 + f*5;
      const w = 24 + flame.intensity*22 + f*3;
      const x = flame.x;
      const y = flame.y - 8;

      const g = fxCtx.createRadialGradient(x, y - h*0.25, 0, x, y - h*0.25, h);
      g.addColorStop(0, `rgba(255,255,238,${0.60*flame.intensity})`);
      g.addColorStop(0.28, `rgba(255,225,140,${0.52*flame.intensity})`);
      g.addColorStop(0.74, `rgba(255,130,60,${0.28*flame.intensity})`);
      g.addColorStop(1, "rgba(0,0,0,0)");

      fxCtx.save();
      fxCtx.globalCompositeOperation = "lighter";
      fxCtx.fillStyle = g;
      fxCtx.beginPath();
      fxCtx.moveTo(x, y);
      fxCtx.bezierCurveTo(x + w, y - h*0.15, x + w*0.8, y - h*0.85, x, y - h);
      fxCtx.bezierCurveTo(x - w*0.8, y - h*0.85, x - w, y - h*0.15, x, y);
      fxCtx.closePath();
      fxCtx.fill();
      fxCtx.restore();
    }

    // ===============================
    // 5) REVEAL MASK
    // ===============================
    function drawRevealMask(){
      maskCtx.clearRect(0,0,innerWidth,innerHeight);
      maskCtx.fillStyle = "rgba(0,0,0,0.86)"; // dim outside
      maskCtx.fillRect(0,0,innerWidth,innerHeight);

      if(flame.intensity > 0.05){
        const flick = flame.flicker || 0;
        const r = 140 + flame.intensity*55 + flick*10; // smaller reveal

        maskCtx.save();
        maskCtx.globalCompositeOperation = "destination-out";
        const hole = maskCtx.createRadialGradient(flame.x, flame.y, 18, flame.x, flame.y, r);
        hole.addColorStop(0, "rgba(0,0,0,1)");
        hole.addColorStop(0.45, "rgba(0,0,0,0.85)");
        hole.addColorStop(1, "rgba(0,0,0,0)");
        maskCtx.fillStyle = hole;
        maskCtx.beginPath();
        maskCtx.arc(flame.x, flame.y, r, 0, Math.PI*2);
        maskCtx.fill();
        maskCtx.restore();
      }
    }

    // ===============================
    // 6) HEAT SHIMMER (FIXED TO CASE WRAP)
    // ===============================
    const shimmer = document.getElementById('casefileShimmer');
    const caseWrap = document.getElementById('caseWrap');
    const turb = document.getElementById('turb');
    const disp = document.getElementById('disp');

    function updateHeatShimmer(t){
      // convert flame (viewport coords) -> caseWrap local coords
      const r = caseWrap.getBoundingClientRect();
      const lx = flame.x - r.left;
      const ly = flame.y - r.top;

      document.documentElement.style.setProperty('--hx', lx + "px");
      document.documentElement.style.setProperty('--hy', ly + "px");
      document.documentElement.style.setProperty('--hr', (110 + flame.intensity*35) + "px");

      const bfX = 0.010 + Math.sin(t*2.2) * 0.0018;
      const bfY = 0.020 + Math.cos(t*2.0) * 0.0022;
      turb.setAttribute('baseFrequency', `${bfX.toFixed(4)} ${bfY.toFixed(4)}`);

      const sc = 10 + flame.intensity * 10;
      disp.setAttribute('scale', sc.toFixed(1));

      shimmer.style.opacity = (0.85 * flame.intensity).toFixed(3);
    }

    // ===============================
    // 7) MAIN LOOP
    // ===============================
    let last = performance.now();

    function loop(){
      const now = performance.now();
      const dt = Math.min(0.033, (now - last) / 1000);
      last = now;
      const t = now / 1000;

      // sync flame position to match head
      const headRect = matchHead.getBoundingClientRect();
      flame.x = headRect.left + headRect.width/2;
      flame.y = headRect.top + 4;

      fxCtx.clearRect(0,0,innerWidth,innerHeight);

      // fuel consumption & extinguish
      if(isLit){
        fuel = clamp(fuel - (dt / fuelSeconds), 0, 1);
        if(fuel <= 0){
          isLit = false;
        }
      }
      setFuelUI();

      // intensity ramp up/down
      if(isLit){
        flame.intensity = clamp(flame.intensity + 0.06, 0, 1);
      } else {
        flame.intensity = clamp(flame.intensity - dt*1.6, 0, 1);
      }

      flame.flicker =
        (Math.sin(now*0.018) + Math.sin(now*0.031))*0.5 +
        (Math.random()-0.5)*0.40;

      if(flame.intensity > 0.03){
        spawnFlame();

        const innerGlowR = 80 + flame.intensity*45 + flame.flicker*10;
        const outerGlowR = 260 + flame.intensity*70 + flame.flicker*18;

        const innerHalo = fxCtx.createRadialGradient(flame.x, flame.y, 0, flame.x, flame.y, innerGlowR);
        innerHalo.addColorStop(0, `rgba(255,210,120,${0.36*flame.intensity})`);
        innerHalo.addColorStop(1, "rgba(0,0,0,0)");

        const outerHalo = fxCtx.createRadialGradient(flame.x, flame.y, 0, flame.x, flame.y, outerGlowR);
        outerHalo.addColorStop(0, `rgba(255,140,50,${0.16*flame.intensity})`);
        outerHalo.addColorStop(0.45, `rgba(255,120,40,${0.08*flame.intensity})`);
        outerHalo.addColorStop(1, "rgba(0,0,0,0)");

        fxCtx.save();
        fxCtx.globalCompositeOperation = "screen";
        fxCtx.fillStyle = outerHalo;
        fxCtx.beginPath();
        fxCtx.arc(flame.x, flame.y, outerGlowR, 0, Math.PI*2);
        fxCtx.fill();

        fxCtx.fillStyle = innerHalo;
        fxCtx.beginPath();
        fxCtx.arc(flame.x, flame.y, innerGlowR, 0, Math.PI*2);
        fxCtx.fill();
        fxCtx.restore();

        drawFlameBody();
      }

      // particles
      fxCtx.save();
      fxCtx.globalCompositeOperation = "lighter";
      for(let i=particles.length-1;i>=0;i--){
        const p = particles[i];
        p.age++;
        p.x += p.vx;
        p.y += p.vy;

        if(!p.spark){
          p.vy *= 0.985;
          p.x += Math.sin((p.age+i)*0.12)*0.10;
        } else {
          p.vx *= 0.92; p.vy *= 0.92;
        }

        const tt = p.age / p.life;
        const alpha = (1 - tt) * (p.spark ? 0.85 : 0.9) * flame.intensity;
        const size = p.size * (1 - tt*0.75);

        const gg = Math.floor(210 - tt*110);
        const bb = Math.floor(130 - tt*150);

        const grad = fxCtx.createRadialGradient(p.x, p.y, 0, p.x, p.y, size);
        grad.addColorStop(0, `rgba(255,255,230,${alpha*0.75})`);
        grad.addColorStop(0.25, `rgba(255,${gg},${Math.max(0,bb)},${alpha*0.70})`);
        grad.addColorStop(1, `rgba(0,0,0,0)`);

        fxCtx.fillStyle = grad;
        fxCtx.beginPath();
        fxCtx.arc(p.x, p.y, size, 0, Math.PI*2);
        fxCtx.fill();

        if(p.age >= p.life) particles.splice(i,1);
      }
      fxCtx.restore();

      drawRevealMask();
      updateHeatShimmer(t);

      requestAnimationFrame(loop);
    }

    setFuelUI();
    loop();