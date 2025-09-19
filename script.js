:root{
  --bg:#0f1115;
  --card:#17181b;
  --accent:#00e6c3;
  --gold:#ffd24d;
  --muted:#8b8f95;
}
*{box-sizing:border-box;font-family:"Poppins",system-ui,Segoe UI,Roboto,Arial;outline:none}
html,body{height:100%;margin:0;background:#0f1115;color:#eef2f5;overflow-x:hidden}

/* Landing */
.landing{height:100vh;display:flex;align-items:center;justify-content:center;flex-direction:column;
  background: linear-gradient(135deg,#1a1c22,#0f1115);gap:36px;padding:24px;text-align:center;position:relative;}
.title{font-size:clamp(32px,6vw,64px);font-weight:700;letter-spacing:1px;color:var(--gold);text-shadow:0 6px 30px rgba(0,0,0,0.7);}
.subtitle{color:var(--muted);font-weight:500;margin-top:4px}

/* Book image */
.book-wrap{width:280px;height:200px;display:flex;align-items:center;justify-content:center;perspective:800px;}
.book{width:180px;height:200px;background:#ffd24d;border-radius:12px;cursor:pointer;transition:transform 0.6s ease, box-shadow 0.3s;
  display:flex;align-items:center;justify-content:center;font-weight:700;font-size:20px;color:#0f1115;text-align:center;
  box-shadow:0 8px 20px rgba(0,0,0,0.5);}
.book:hover{transform:translateY(-8px) rotateY(15deg) rotateX(-5deg) rotateZ(-5deg);box-shadow:0 20px 50px rgba(0,0,0,0.7)}

/* Calculator */
.container{display:none;min-height:100vh;padding:48px 20px;}
.card{max-width:980px;margin:0 auto;background:linear-gradient(180deg,var(--card), rgba(255,255,255,0.02));border-radius:14px;
  padding:28px;box-shadow:0 10px 40px rgba(0,0,0,0.6);}
h2{color:var(--accent);margin:0 0 18px;font-size:22px}
p.lead{color:var(--muted);margin:0 0 18px}
table{width:100%;border-collapse:separate;border-spacing:0 6px;margin-top:8px}
thead th{background:rgba(255,255,255,0.03);padding:12px;text-align:center;color:var(--gold);font-weight:600;border-radius:6px}
tbody td{padding:12px;text-align:center;background:rgba(255,255,255,0.05);border-radius:6px;transition:background 0.3s}
tbody td.subject{text-align:left;padding-left:18px;font-weight:600;color:#fff}
input.note{width:86px;padding:8px;border-radius:8px;border:1px solid rgba(255,255,255,0.04);background:#0d0f12;color:#fff;font-weight:600;text-align:center;}
.res{font-weight:700;color:#ffd24d;transition:all 0.3s ease}
.result-row{display:flex;gap:16px;align-items:center;justify-content:space-between;margin-top:20px;flex-wrap:wrap}
.result-box{padding:18px 26px;border-radius:12px;font-size:20px;font-weight:700;background:linear-gradient(90deg,rgba(255,255,255,0.02),transparent);min-width:260px;text-align:center;transition:all 0.3s ease}
.result-success{background:linear-gradient(90deg,#00ffd0,#00b388);color:#04120f;animation:pop 700ms ease-out}
.result-warning{background:linear-gradient(90deg,#ffd24d,#ffb94d);color:#271800}
.result-fail{background:linear-gradient(90deg,#ff6b6b,#d74242);color:#fff}
@keyframes pop{0%{transform:scale(.9)}60%{transform:scale(1.05)}100%{transform:scale(1)}}
.controls{display:flex;gap:12px;align-items:center;margin-top:12px;}
.btn{padding:10px 14px;border-radius:10px;border:none;cursor:pointer;font-weight:700}
.btn-ghost{background:transparent;border:1px solid rgba(255,255,255,0.06);color:var(--muted)}
.btn-primary{background:var(--accent);color:#051013}
.btn-gold{background:var(--gold);color:#1b1406}

/* Confetti */
.confetti-piece{position:fixed;width:8px;height:8px;background:red;pointer-events:none;z-index:9999;opacity:0.9;}
@keyframes fall{0%{transform:translateY(-10vh) rotate(0deg)}100%{transform:translateY(110vh) rotate(720deg);opacity:0;}}

/* Félicitations Message */
#felicitationMsg{
  position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);
  font-size:clamp(32px,8vw,80px);font-weight:800;
  color:#ffd24d;text-shadow:0 0 20px #000,0 0 40px #ff0;
  opacity:0;z-index:9999;pointer-events:none;
  animation:fadeUp 2.5s ease-out forwards;
}
@keyframes fadeUp{
  0%{opacity:0;transform:translate(-50%,-30%) scale(0.8);}
  40%{opacity:1;transform:translate(-50%,-50%) scale(1.1);}
  80%{opacity:1;transform:translate(-50%,-55%) scale(1);}
  100%{opacity:0;transform:translate(-50%,-60%) scale(0.9);}
}

@media (max-width:720px){
  .book-wrap{width:180px;height:140px}
  .card{padding:18px}
  input.note{width:70px}
  .result-row{flex-direction:column;align-items:stretch}
}
