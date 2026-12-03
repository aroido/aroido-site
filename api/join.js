const fs = require('fs');
const path = require('path');
const template = fs.readFileSync(path.join(__dirname, 'join-template.html'), 'utf8');

function escapeHTML(value) {
  return value.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}
function render(requestURL) {
  const url = new URL(requestURL, 'https://photoarrival.aroido.com');
  const name = Array.from((url.searchParams.get('n') || '').replace(/[\u0000-\u001f\u007f-\u009f]/g, '').trim()).slice(0, 8).join('');
  // og:url에는 보낸 사람 이름만 남긴다. Vercel rewrite가 붙이는 host나 앱 열기 재시도 표시(t)는 뺀다.
  url.search = '';
  if (name) url.searchParams.set('n', name);
  const title = name ? `${name}님이 사진도착에 초대했어요` : '사진도착 초대가 왔어요';
  return template.replaceAll('{{TITLE}}', escapeHTML(title)).replaceAll('{{URL}}', escapeHTML(url.href));
}
module.exports = function (req, res) {
  const host = (req.headers.host || '').split(':')[0];
  const origin = host === 'aroido.com' ? 'https://aroido.com' : 'https://photoarrival.aroido.com';
  const url = new URL(req.url, origin);
  // Rewrites may expose the function path, so retain the public route.
  url.pathname = host === 'aroido.com' ? '/arrival/join' : '/join';
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
  res.status(200).send(render(url.href));
};
module.exports.render = render;
