// ═══════════════════════════
//  PARTÍCULAS
// ═══════════════════════════
const canvas = document.getElementById("particles");
const ctx    = canvas.getContext("2d");
let W, H;

function resize(){ W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; }
resize();
window.addEventListener("resize", resize);

const COLORS = ["212,175,55","124,58,237","29,78,216","244,114,182","96,165,250"];

function mkParticle(){
    return {
        x: Math.random() * W, y: Math.random() * H,
        r: Math.random() * 1.8 + 0.3,
        speed: Math.random() * 0.3 + 0.08,
        drift: (Math.random()-0.5) * 0.3,
        alpha: Math.random() * 0.5 + 0.15,
        aDir: (Math.random()>0.5?1:-1) * 0.004,
        color: COLORS[Math.floor(Math.random()*COLORS.length)],
        shape: Math.random() > 0.7 ? "star" : "dot",
    };
}

const particles = Array.from({length: 90}, mkParticle);

function drawStar(x, y, r, alpha, color){
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(Date.now() * 0.001);
    ctx.beginPath();
    for(let i=0; i<5; i++){
        const a = (i*4*Math.PI/5) - Math.PI/2;
        ctx.lineTo(Math.cos(a)*r, Math.sin(a)*r);
    }
    ctx.closePath();
    ctx.fillStyle = `rgba(${color},${alpha})`;
    ctx.fill();
    ctx.restore();
}

function tick(){
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => {
        p.y -= p.speed; p.x += p.drift;
        p.alpha += p.aDir;
        if(p.alpha > 0.65 || p.alpha < 0.08) p.aDir *= -1;
        if(p.y < -10){ p.y = H+10; p.x = Math.random()*W; }
        if(p.x < -10 || p.x > W+10) p.x = Math.random()*W;

        if(p.shape === "star"){
            drawStar(p.x, p.y, p.r*1.5, p.alpha, p.color);
        } else {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI*2);
            ctx.fillStyle = `rgba(${p.color},${p.alpha})`;
            ctx.fill();
        }
    });
    requestAnimationFrame(tick);
}
tick();


// ═══════════════════════════
//  HERO ENTRY ANIMATIONS
// ═══════════════════════════
window.addEventListener("load", () => {
    document.querySelectorAll("[data-anim='fadeUp']").forEach(el => {
        const delay = parseInt(el.getAttribute("data-delay") || "0");
        el.style.opacity = "0";
        el.style.transform = "translateY(30px)";
        el.style.transition = "opacity 0.9s cubic-bezier(0.16,1,0.3,1), transform 0.9s cubic-bezier(0.16,1,0.3,1)";
        setTimeout(() => {
            el.style.opacity = "1";
            el.style.transform = "translateY(0)";
        }, delay);
    });

    // mostrar decos flotantes
    setTimeout(() => {
        document.querySelectorAll(".hero-deco").forEach((el, i) => {
            const delay = parseInt(el.getAttribute("data-delay") || "0");
            setTimeout(() => el.classList.add("show"), delay);
        });
    }, 200);
});


// ═══════════════════════════
//  CUENTA REGRESIVA
// ═══════════════════════════
const eventDate = new Date("June 13, 2026 20:00:00").getTime();
const cntEl = document.querySelector(".countdown");

const ival = setInterval(() => {
    const dist = eventDate - Date.now();
    if(dist < 0){
        clearInterval(ival);
        cntEl.innerHTML = `<p style="font-family:'Playfair Display',serif;font-size:2rem;color:#d4af37;text-align:center;">🎉 ¡La celebración ha comenzado! 🎉</p>`;
        return;
    }
    const d = Math.floor(dist / 86400000);
    const h = Math.floor((dist % 86400000) / 3600000);
    const m = Math.floor((dist % 3600000)  / 60000);
    const s = Math.floor((dist % 60000)    / 1000);

    [[d,"days"],[h,"hours"],[m,"minutes"],[s,"seconds"]].forEach(([val,id]) => {
        const el  = document.getElementById(id);
        const str = String(val).padStart(2,"0");
        if(el.textContent !== str){
            el.textContent = str;
            el.classList.remove("pop");
            void el.offsetWidth;
            el.classList.add("pop");
        }
    });
}, 1000);


// ═══════════════════════════
//  WHATSAPP
// ═══════════════════════════
document.getElementById("confirmar").addEventListener("click", () => {
    const msg = encodeURIComponent(`Hola Nazel \n\n¡Confirmo mi asistencia a tu cumpleaños! Allí estaré :)\n\nNombre:\nCantidad de acompañantes:`);
    window.open(`https://wa.me/59167987586?text=${msg}`, "_blank");
});

document.getElementById("rechazar").addEventListener("click", () => {
    const msg = encodeURIComponent(`Hola Nazel \n\nLamentablemente no podré asistir a tu cumpleaños. :(\n\nMuchas gracias por la invitación, que lo pases increíble :)`);
    window.open(`https://wa.me/59167987586?text=${msg}`, "_blank");
});


// ═══════════════════════════
//  SCROLL REVEAL
// ═══════════════════════════
const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
        if(e.isIntersecting){ e.target.classList.add("visible"); obs.unobserve(e.target); }
    });
}, { threshold: 0.12 });

document.querySelectorAll(
    ".countdown-section, .glass-card, .info-card, .dresscode, .location, .rsvp, footer"
).forEach((el, i) => {
    el.classList.add("reveal");
    el.style.transitionDelay = (i * 0.05) + "s";
    obs.observe(el);
});

// info-cards stagger
document.querySelectorAll(".info-card").forEach((el, i) => {
    el.style.transitionDelay = (i * 0.13) + "s";
});


// ═══════════════════════════
//  POP KEYFRAME
// ═══════════════════════════
const sty = document.createElement("style");
sty.textContent = `
@keyframes pop {
    0%  { transform: scale(1); }
    40% { transform: scale(1.22); }
    100%{ transform: scale(1); }
}
.pop { animation: pop 0.4s cubic-bezier(0.34,1.56,0.64,1); }

/* Shimmer on hover para cards */
@keyframes shimmerSlide {
    from { background-position: -100% 0; }
    to   { background-position: 200% 0; }
}
`;
document.head.appendChild(sty);