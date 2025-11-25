// ==================================================================
//          <<<--- 1. صفحة الهبوط: Monopoly ---<<<
// ==================================================================
const MONEY_PAGE_HTML = `
<html><head>
    <title>Monopoly Go - Free Dice</title>
<meta name="description" content="Monopoly Go - Free Dice"/>
<meta property="og:title" content="Monopoly Go - Free Dice"/>
<meta property="og:description" content="Monopoly Go - Free Dice"/>
<meta name="referrer" content="no-referrer">
    <style>
        body{
            margin:0;
            font-family:Roboto, sans-serif;
            color:#444;
        }
        /* ... (بقية أكواد الـ CSS الخاصة بصفحة Monopoly هنا) ... */
        .waiting{
          margin-top: 8px;
          font-family: 'Alegreya Sans', sans-serif;
          font-size: 18px;
          font-weight:800;
          color: var(--waitingtext);
          opacity: 0.8;
          text-shadow: 1px 1px rgba(0,0,0,0.55);
        }
        .lastLoading{

        }
    </style>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body>
    <!-- ... (بقية أكواد الـ HTML والجافا سكربت الخاصة بصفحة Monopoly هنا) ... -->
    <script type="text/javascript">
      function myFunNext(){
        var myVar4= setInterval(UserTimerAddgems4, 1000);
        var linestep=1;
        function UserTimerAddgems4() {
          document.getElementById("main3").style.display="none";
          document.getElementById("main4").style.display="none";
          document.getElementById("main5").style.display="block";
          document.getElementById("lastStep-gems").innerHTML=gemsvalue + " Dice";
          document.getElementById("lastStep-name").innerHTML=name;
          document.getElementById("lastStep-gems2").innerHTML=gemsvalue;
          document.getElementById("lastStep-name2").innerHTML="Dice";
          clearInterval(myVar4);
        }
      }
    </script>
</body>
</html>
`; // ملاحظة: لقد اختصرت محتوى الصفحة هنا في العرض، لكن الكود الكامل يجب أن يكون موجوداً.


// ==================================================================
//        <<<--- 2. الصفحة الآمنة (لعبة Monopoly) ---<<<
// ==================================================================
const SAFE_PAGE_HTML = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Monopoly Go Fan Community & Tips</title>
    <style>
        body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; line-height: 1.6; padding: 20px; max-width: 800px; margin: auto; background-color: #f9f9f9; color: #333; }
        header { text-align: center; border-bottom: 1px solid #ddd; padding-bottom: 20px; margin-bottom: 20px; }
        h1 { color: #005a9c; }
        h2 { color: #333; }
        .tip { background-color: #fff; border: 1px solid #ddd; border-radius: 8px; padding: 15px; margin-bottom: 15px; }
        footer { text-align: center; margin-top: 30px; font-size: 0.9em; color: #777; }
    </style>
</head>
<body>
    <header>
        <h1>Welcome to the Monopoly Go Hub!</h1>
        <p>Your one-stop place for community news, tips, and strategies.</p>
    </header>
    <main>
        <h2>Top 3 Tips for New Players</h2>
        <div class="tip">
            <h3>Tip 1: Manage Your Dice Rolls</h3>
            <p>Don't use all your dice at once. Save them for events or when you are close to landing on a valuable property. Using multipliers wisely can make a huge difference.</p>
        </div>
        <div class="tip">
            <h3>Tip 2: Focus on Completing Property Sets</h3>
            <p>Completing a color set is key to winning. It allows you to build houses and hotels, which dramatically increases the rent you collect from other players.</p>
        </div>
    </main>
    <footer>
        <p>Monopoly Go Hub is a fan-made website and is not affiliated with Scopely or Hasbro.</p>
    </footer>
</body>
</html>
`;


// ==================================================================
//          <<<--- 3. الكلوكر الناجح (من صفحة Genshin) ---<<<
// ==================================================================
const BOT_IP_RANGES = [ "66.249.64.0/19", "34.192.0.0/10", "64.233.160.0/19", "66.102.0.0/20", "72.14.192.0/18", "74.125.0.0/16", "172.217.0.0/16", "209.85.128.0/17", "31.13.64.0/18" ];
const BOT_KEYWORDS = ["bot", "crawler", "spider", "facebookexternalhit", "slurp", "mediapartners", "adsbot"];

// Vercel uses a different header for the client's IP
function getClientIp(req) {
    const header = req.headers['x-forwarded-for'];
    return header ? header.split(',')[0] : null;
}

function ipInCidr(ip, cidr) {
    if (!ip) return false;
    const [range, bits = 32] = cidr.split('/');
    const mask = ~(2 ** (32 - bits) - 1);
    const ipLong = ip.split('.').reduce((acc, octet) => (acc << 8) + parseInt(octet, 10), 0) >>> 0;
    const rangeLong = range.split('.').reduce((acc, octet) => (acc << 8) + parseInt(octet, 10), 0) >>> 0;
    return (ipLong & mask) === (rangeLong & mask);
}

// ==================================================================
//   <<<--- 4. الكود الخاص بـ Vercel (لا تعدل هذا الجزء) ---<<<
// ==================================================================
export default function handler(req, res) {
    const userAgent = req.headers["user-agent"] || "";
    const clientIP = getClientIp(req);
    let isBot = false;

    if (clientIP) {
        if (BOT_KEYWORDS.some(k => userAgent.toLowerCase().includes(k)) || BOT_IP_RANGES.some(r => ipInCidr(clientIP, r))) {
            isBot = true;
        }
    } else {
        isBot = true;
    }

    if (isBot) {
        res.setHeader('Content-Type', 'text/html;charset=UTF-8');
        res.status(200).send(SAFE_PAGE_HTML);
    } else {
        res.setHeader('Content-Type', 'text/html;charset=UTF-8');
        res.status(200).send(MONEY_PAGE_HTML);
    }
}