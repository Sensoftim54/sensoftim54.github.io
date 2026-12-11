// Localize the selector only. Every language stays reachable without JavaScript.
const translations = {
  ru: [
    'Скачивание и установка',
    'Пропускай оставшуюся часть боя одним нажатием. Реконнект бесплатный и работает без ключа.',
    'Хочешь увидеть каждую атаку? Ключ позволяет смотреть бои на скорости ×5 и ускоряет анимации карт в таверне.',
    'Независимое приложение для Windows'
  ],
  'pt-BR': [
    'Download e instalação',
    'Pule o restante do combate com um clique. A reconexão é grátis e não exige chave.',
    'Quer ver cada ataque? Com uma chave, você pode assistir ao combate em 5× e acelerar as animações das cartas na taverna.',
    'Aplicativo independente para Windows'
  ],
  'zh-Hans': [
    '下载与安装',
    '一键重连，跳过剩余的战斗动画。重连功能免费，无需密钥。',
    '想看完整场战斗？激活密钥后，可以 5 倍速观看战斗，还能加快酒馆内的出牌动画。',
    '独立的 Windows 应用'
  ]
};
const lang = ({ru: 'ru', pt: 'pt-BR', zh: 'zh-Hans'})[navigator.language.split('-')[0]] || 'en';
if (translations[lang]) {
  document.documentElement.lang = lang;
  ['pick', 'intro', 'extra', 'note'].forEach((id, i) => {
    document.getElementById(id).textContent = translations[lang][i];
  });
}
const selected = document.querySelector('nav a[hreflang="' + lang + '"]');
selected.setAttribute('aria-current', 'true');
selected.parentElement.prepend(selected);
