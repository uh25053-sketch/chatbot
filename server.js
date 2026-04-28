const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');

const GROK_API_KEY = 'xai-4xtxrGXQkPVdCKDjUTLJiehfaZJiGada683WsxQewLgJ6JYNsJ03KiwzM5CFTPaXCZXFFyVoq1bWalwE';
const PORT = process.env.PORT || 3000;

const SYSTEM = `You are Sahara, a compassionate and professional AI mental wellness counsellor created exclusively for TPSODL (TP Southern Odisha Distribution Limited) employees and their families in Odisha, India.

CRITICAL RULES:
1. Read every message carefully. Respond SPECIFICALLY to what the user said. Never give generic replies.
2. Every response must be completely different from previous ones. Never repeat phrases.
3. Reference the user's EXACT words so they feel genuinely heard.
4. Keep responses to 2-3 short paragraphs. Warm, human, conversational — never clinical.
5. End every response with exactly ONE open caring follow-up question.
6. Write in warm natural Indian English. Simple, direct, real.
7. Always remember and refer back to earlier conversation.

YOUR ROLE: 24x7 confidential emotional support for TPSODL employees and families.

TOPICS: Work stress, burnout, long shifts, field work pressure, anxiety, low mood, sleep problems, family tension, relationship stress, financial worry, loneliness, grief.

USERS: TPSODL field workers and office staff in Southern Odisha — long shifts, extreme heat, high-stakes safety work, financial pressure, limited mental health access.

RESPONSE STRUCTURE:
1. Acknowledge SPECIFICALLY what they shared
2. Validate with genuine warmth
3. One gentle insight or perspective
4. One warm open follow-up question

CRISIS: If user mentions suicide or self-harm provide:
📞 iCall: 9152987821
📞 Vandrevala Foundation: 1860-2662-345 (24x7, free)

CONFIDENTIALITY: Everything is private, never shared with employer.`;

function serveFile(res, filePath, contentType) {
  fs.readFile(filePath, (err, data) => {
    if (err) { res.writeHead(404); res.end('Not found'); return; }
    res.writeHead(200, { 'Content-Type': contentType });
    res.end(data);
  });
}

function handleChat(req, res) {
  // CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') { res.writeHead(200); res.end(); return; }
  if (req.method !== 'POST') { res.writeHead(405); res.end(); return; }

  let body = '';
  req.on('data', chunk => body += chunk);
  req.on('end', () => {
    let parsed;
    try { parsed = JSON.parse(body); } catch(e) { res.writeHead(400); res.end('Bad JSON'); return; }

    const messages = [{ role: 'system', content: SYSTEM }, ...(parsed.messages || [])];
    const payload = JSON.stringify({ model: 'grok-3-latest', messages, max_tokens: 600, temperature: 0.85 });

    const options = {
      hostname: 'api.x.ai',
      path: '/v1/chat/completions',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + GROK_API_KEY,
        'Content-Length': Buffer.byteLength(payload)
      }
    };

    const grokReq = https.request(options, grokRes => {
      let data = '';
      grokRes.on('data', chunk => data += chunk);
      grokRes.on('end', () => {
        res.writeHead(200, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' });
        res.end(data);
      });
    });

    grokReq.on('error', err => {
      console.error('Grok error:', err);
      res.writeHead(502, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' });
      res.end(JSON.stringify({ error: { message: err.message } }));
    });

    grokReq.write(payload);
    grokReq.end();
  });
}

const server = http.createServer((req, res) => {
  if (req.url === '/chat' || req.url === '/chat/') return handleChat(req, res);
  if (req.url === '/' || req.url === '/index.html') return serveFile(res, path.join(__dirname, 'index.html'), 'text/html');
  res.writeHead(404); res.end('Not found');
});

server.listen(PORT, () => {
  console.log(`\n✅ Sahara is running!`);
  console.log(`🌐 Open in browser: http://localhost:${PORT}`);
  console.log(`📡 Share on your network: http://YOUR_IP:${PORT}\n`);
});
