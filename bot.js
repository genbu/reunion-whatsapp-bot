const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');
const fs = require('fs');
const path = require('path');

const configPath = path.join(__dirname, 'config.json');
if (!fs.existsSync(configPath)) {
  console.error('config.json not found!');
  process.exit(1);
}
const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));

const client = new Client({
  authStrategy: new LocalAuth(),
  puppeteer: { headless: true }
});

client.on('qr', (qr) => {
  console.log('QR RECEIVED — scan with WhatsApp mobile app:');
  qrcode.generate(qr, { small: true });
});

client.on('ready', () => {
  console.log('✅ Bot ready!');
});

const cooldowns = new Map();
const COOLDOWN_MS = config.cooldown_ms || 5000;

function isGroupMessage(msg) {
  return msg.from && msg.from.includes('-');
}

function normalizedText(t) {
  return (t || '').toLowerCase();
}

client.on('message', async msg => {
  try {
    if (msg.fromMe) return;
    if (!isGroupMessage(msg)) return;

    const now = Date.now();
    const nextAllowed = cooldowns.get(msg.from) || 0;
    if (now < nextAllowed) return;
    cooldowns.set(msg.from, now + COOLDOWN_MS);

    const text = normalizedText(msg.body);
    for (const faq of config.faqs) {
      for (const kw of faq.keywords) {
        if (text.includes(kw.toLowerCase())) {
          await msg.reply(faq.answer);
          return;
        }
      }
    }
  } catch (err) {
    console.error('Message handler error:', err);
  }
});

client.initialize();