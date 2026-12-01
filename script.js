/* ==============================================================================
   QUANTUMPAY FINTECH - JAVASCRIPT CONTROLLER
   ============================================================================== */
'use strict';

document.addEventListener('DOMContentLoaded', () => {

  // 1. Interactive 3D Card Tap to Flip (for mobile / touch devices)
  const virtualCard = document.getElementById('virtualCard');
  if (virtualCard) {
    virtualCard.addEventListener('click', () => {
      virtualCard.classList.toggle('flipped');
    });
  }

  // 2. Real-Time Currency / Crypto Swap Calculator
  const rates = {
    USD: { BTC: 0.000015, ETH: 0.00038, SOL: 0.0068, EUR: 0.92, USD: 1 },
    EUR: { BTC: 0.000016, ETH: 0.00041, SOL: 0.0074, USD: 1.09, EUR: 1 },
    GBP: { BTC: 0.000019, ETH: 0.00048, SOL: 0.0086, USD: 1.28, EUR: 1.17 }
  };

  const sendAmount = document.getElementById('sendAmount');
  const sendCurrency = document.getElementById('sendCurrency');
  const receiveAmount = document.getElementById('receiveAmount');
  const receiveCurrency = document.getElementById('receiveCurrency');
  const rateText = document.getElementById('rateText');
  const swapReverseBtn = document.getElementById('swapReverseBtn');

  function calculateSwap() {
    const from = sendCurrency.value;
    const to = receiveCurrency.value;
    const amt = parseFloat(sendAmount.value) || 0;

    let multiplier = (rates[from] && rates[from][to]) ? rates[from][to] : 1;
    const converted = (amt * multiplier).toFixed(to === 'BTC' ? 4 : (to === 'ETH' || to === 'SOL' ? 3 : 2));
    receiveAmount.value = converted;
    rateText.textContent = `1 ${from} = ${multiplier} ${to}`;
  }

  if (sendAmount && sendCurrency && receiveAmount && receiveCurrency) {
    sendAmount.addEventListener('input', calculateSwap);
    sendCurrency.addEventListener('change', calculateSwap);
    receiveCurrency.addEventListener('change', calculateSwap);
    calculateSwap();
  }

  if (swapReverseBtn) {
    swapReverseBtn.addEventListener('click', () => {
      const temp = sendCurrency.value;
      if (['USD', 'EUR', 'GBP'].includes(receiveCurrency.value)) {
        sendCurrency.value = receiveCurrency.value;
        receiveCurrency.value = temp;
        calculateSwap();
      }
    });
  }

  // 3. Simulated Live Transaction Feed
  const tickerList = document.getElementById('tickerList');
  const sampleTransactions = [
    { hash: '0x8f2a...c91e', sender: 'Geneva Node #4', asset: 'USDC', amount: '$420,000', lat: '12ms' },
    { hash: '0x3b1c...7a4f', sender: 'Tokyo Exchange', asset: 'BTC', amount: '12.45 BTC', lat: '9ms' },
    { hash: '0x99e0...18d2', sender: 'London Treasury', asset: 'EUR', amount: '€180,000', lat: '14ms' },
    { hash: '0x44a1...fe09', sender: 'Silicon Valley Desk', asset: 'SOL', amount: '1,400 SOL', lat: '8ms' },
    { hash: '0x71d8...b233', sender: 'Singapore Clearing', asset: 'ETH', amount: '95.2 ETH', lat: '11ms' }
  ];

  function renderFeed() {
    if (!tickerList) return;
    tickerList.innerHTML = sampleTransactions.map(tx => `
      <div class="ticker-row">
        <span class="tx-hash">${tx.hash}</span>
        <span>${tx.sender}</span>
        <span><i class="fa-solid fa-circle-check" style="color:#10b981;font-size:0.75rem;margin-right:6px;"></i>${tx.asset}</span>
        <span class="tx-amount">${tx.amount}</span>
        <span class="tx-speed">${tx.lat}</span>
      </div>
    `).join('');
  }
  renderFeed();

  // Periodically add new item to give real-time feel
  setInterval(() => {
    const assets = ['USDC', 'ETH', 'BTC', 'SOL'];
    const randomAsset = assets[Math.floor(Math.random() * assets.length)];
    const randomAmt = (Math.random() * 50 + 1).toFixed(2);
    const newTx = {
      hash: '0x' + Math.random().toString(16).substr(2, 4) + '...' + Math.random().toString(16).substr(2, 4),
      sender: 'Global Edge Relay',
      asset: randomAsset,
      amount: `${randomAmt} ${randomAsset}`,
      lat: `${Math.floor(Math.random() * 10 + 6)}ms`
    };
    sampleTransactions.unshift(newTx);
    if (sampleTransactions.length > 5) sampleTransactions.pop();
    renderFeed();
  }, 4000);

  // --- Dynamic Quantum Hex Ledger Mesh Canvas ---
  const canvas = document.getElementById('bgCanvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let w = canvas.width = window.innerWidth;
    let h = canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    });

    const nodes = [];
    const count = 40;
    for (let i = 0; i < count; i++) {
      nodes.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.7,
        vy: (Math.random() - 0.5) * 0.7,
        radius: Math.random() * 2.5 + 1.5,
        pulse: Math.random() * Math.PI
      });
    }

    function animateLedger() {
      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 140) {
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.strokeStyle = `rgba(16, 185, 129, ${0.4 * (1 - dist / 140)})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      nodes.forEach(n => {
        n.x += n.vx;
        n.y += n.vy;
        n.pulse += 0.03;

        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;

        ctx.beginPath();
        const r = n.radius + Math.sin(n.pulse) * 0.8;
        ctx.arc(n.x, n.y, Math.max(0.5, r), 0, Math.PI * 2);
        ctx.fillStyle = '#06b6d4';
        ctx.shadowBlur = 6;
        ctx.shadowColor = '#10b981';
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      requestAnimationFrame(animateLedger);
    }
    animateLedger();
  }
});