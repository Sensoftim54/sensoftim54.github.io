(() => {
  const lang = ['ru','en','zh-Hans','pt-BR'].indexOf(document.documentElement.lang);
  const strings = [
  [
    "для Windows",
    "Как работает HS Reconnect на Windows",
    "Пропустить бой",
    "Нажми Reconnect справа внизу. Игра вернёт тебя в текущий матч без перезапуска. Программа работает отдельно от Deck Tracker. Для этой функции не нужны ключ и Telegram.",
    "Как пользоваться Reconnect",
    "Посмотреть бой быстрее",
    "Если хочешь видеть атаки, включи ускорение боя ×5. Ускорение анимаций карт в таверне настраивается отдельно. Обе функции требуют ключ. Платный модуль меняет файл игры.",
    "Как ускорить анимации",
    "Проверить загрузку",
    "Скачай ZIP для Windows 10 или 11, сравни SHA-256 с данными выпуска, распакуй архив и запусти HsReconnect.exe. Версий для macOS и телефонов у нас нет.",
    "Пошаговая установка"
  ],
  [
    "for Windows",
    "How HS Reconnect works on Windows",
    "Skip a fight",
    "Click Reconnect in the bottom right to rejoin the current match without restarting Hearthstone. It runs independently of Deck Tracker. No license key or Telegram account is required.",
    "How to reconnect",
    "Watch combat at 5×",
    "To see every attack, turn on 5× combat playback. Faster card animations in the Tavern have a separate setting. Both require a key. The optional paid module changes a game file.",
    "How animation speed works",
    "Verify your download",
    "Download the ZIP for Windows 10 or 11, compare its SHA-256 with the release, extract it and run HsReconnect.exe. We do not offer a Mac or mobile version.",
    "Step-by-step setup"
  ],
  [
    "Windows 版",
    "如何在 Windows 上使用 HS Reconnect",
    "跳过战斗",
    "点击右下角的 Reconnect，无需重启炉石即可返回当前对局。独立运行，无需记牌器、密钥或 Telegram。",
    "重连指南（英文）",
    "以 5 倍速观看战斗",
    "战斗动画可加速至 5 倍，酒馆出牌动画可单独设置。两者都需要密钥。可选的付费模块会修改游戏文件。",
    "动画加速指南（英文）",
    "验证下载",
    "下载 Windows 10 或 11 的 ZIP，核对 SHA-256，解压后运行 HsReconnect.exe。我们没有 macOS 版或手机版。",
    "安装指南（英文）"
  ],
  [
    "para Windows",
    "Como usar o HS Reconnect no Windows",
    "Pular o combate",
    "Clique em Reconnect no canto inferior direito para voltar à partida sem reiniciar o jogo. Funciona sem o Deck Tracker, sem chave e sem Telegram.",
    "Guia de reconexão em inglês",
    "Ver o combate em 5×",
    "Veja cada ataque em 5× ou acelere as animações das cartas na Taverna separadamente. Ambos os recursos exigem uma chave. O módulo pago opcional altera um arquivo do jogo.",
    "Guia de animações em inglês",
    "Verificar o download",
    "Baixe o ZIP para Windows 10 ou 11, confira o SHA-256, extraia o arquivo e execute HsReconnect.exe. Não oferecemos uma versão para Mac ou celular.",
    "Instalação em inglês"
  ]
][lang];
  if (!strings) return;
  document.querySelector('[data-system]').textContent = strings[0];
  document.querySelector('.choices h2').textContent = strings[1];
  document.querySelectorAll('.choices article').forEach((el,i) => {
    const link = el.querySelector('a');
    if (!lang) link.href = link.href.replace('/en/guides/','/guides/');
    el.querySelector('h3').textContent = strings[2+i*3];
    el.querySelector('p').textContent = strings[3+i*3];
    link.textContent = strings[4+i*3];
  });
  const map = document.querySelector('.site-map');
  if (map) {
    map.querySelector('summary').textContent = ['Карта сайта','Site map','网站地图','Mapa do site'][lang];
    map.querySelector('.map-downloads strong').textContent = ['Скачать','Downloads','下载','Downloads'][lang];
  }
})();
