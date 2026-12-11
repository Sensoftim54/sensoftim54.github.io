// Localize the selector only. Every language stays reachable without JavaScript.
const translations = {
  ru: [
    'Скачивание и установка',
    'HsReconnect позволяет бесплатно пропустить бой в «Полях сражений» без перезапуска игры. Ключ и плагин Deck Tracker не нужны.',
    'Хочешь увидеть каждую атаку? Ключ позволяет смотреть бои на скорости ×5 и ускоряет анимации карт в таверне.',
    'Независимое приложение для Windows'
  ],
  'pt-BR': [
    'Download e instalação',
    'Com o HsReconnect, você pula o combate nos Campos de Batalha sem reiniciar o jogo. A reconexão é grátis e dispensa chave e plugin do Deck Tracker.',
    'Quer ver cada ataque? Com uma chave, você pode assistir ao combate em 5× e acelerar as animações das cartas na taverna.',
    'Aplicativo independente para Windows'
  ],
  'zh-Hans': [
    '下载与安装',
    'HsReconnect 可以免费一键重连，跳过酒馆战棋的战斗动画。无需重启游戏，也不需要密钥或炉石记牌器插件。',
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
