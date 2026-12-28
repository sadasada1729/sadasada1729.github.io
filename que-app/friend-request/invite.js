const params = new URLSearchParams(location.search);
const root = document.documentElement;
if (root.hasAttribute('data-auto-language')) {
  const lang = params.get('lang') || navigator.language;
  root.lang = lang.toLowerCase().startsWith('ja') ? 'ja' : 'en';
}

const text = root.lang === 'ja' ? {
  title: 'Queで友達になろう',
  lead: '招待してくれた人のプロフィールを開いて、友達申請を送れます。',
  open: 'Queで開く',
  fallback: 'アプリが開かない場合',
  instructions: 'このIDをコピーして、Queの「友達」→「友達を作る」で「ユーザーIDを入力」に貼り付けてください。',
  label: 'ユーザーID',
  copy: 'コピー',
  copied: 'ユーザーIDをコピーしました。',
  manual: 'IDを長押ししてコピーしてください。',
  store: 'App StoreでQueを入手',
  invalid: '招待リンクが無効です',
  resend: '招待した人に、もう一度リンクを送ってもらってください。'
} : {
  title: 'Become friends on Que',
  lead: 'Open the profile of the person who invited you to send them a friend request.',
  open: 'Open in Que',
  fallback: 'If the app doesn’t open',
  instructions: 'Copy this ID. In Que, go to Friends → Make Friends and paste it into “Enter User ID”.',
  label: 'User ID',
  copy: 'Copy',
  copied: 'User ID copied.',
  manual: 'Press and hold the ID to copy it.',
  store: 'Get Que on the App Store',
  invalid: 'Invalid invitation link',
  resend: 'Ask the person who invited you to send a new link.'
};

const ids = params.getAll('friendId');
const id = ids[0];
const valid = ids.length === 1 && /^[A-Za-z0-9._-]{1,100}$/.test(id) && id !== '.' && id !== '..';
const byId = name => document.getElementById(name);
document.title = byId('title').textContent = valid ? text.title : text.invalid;
byId('lead').textContent = valid ? text.lead : text.resend;
byId('store').textContent = text.store;

if (valid) {
  // Only explicit user actions should leave this page, including in embedded browsers.
  const scheme = 'que-app://friend-request?friendId=' + encodeURIComponent(id);
  byId('open').href = scheme;
  byId('open').textContent = text.open;
  byId('fallback').textContent = text.fallback;
  byId('instructions').textContent = text.instructions;
  byId('label').textContent = text.label;
  byId('friend-id').textContent = id;
  byId('copy').textContent = text.copy;
  byId('invite').hidden = false;

  const url = new URL(location.pathname, 'https://sadasada1729.github.io');
  url.searchParams.set('friendId', id);
  document.querySelector('meta[name="apple-itunes-app"]').content += ', app-argument=' + url.href;

  byId('copy').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(id);
      byId('status').textContent = text.copied;
    } catch {
      byId('status').textContent = text.manual;
      window.getSelection()?.selectAllChildren(byId('friend-id'));
    }
  });
}
