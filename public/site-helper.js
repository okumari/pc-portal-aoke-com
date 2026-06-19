// public/site-helper.js
(function () {
  'use strict';

  // 配置数据
  const CONFIG = {
    baseUrl: 'https://pc-portal-aoke.com',
    keyword: '澳客',
    cardTitle: '欢迎访问',
    cardMessage: '请仔细阅读以下说明，以获得最佳体验。',
    badgeColors: ['#3498db', '#e67e22', '#2ecc71', '#9b59b6']
  };

  // 提示卡片结构
  function createTipCard() {
    const card = document.createElement('div');
    card.className = 'tip-card';
    card.style.cssText = `
      position: fixed;
      bottom: 20px;
      right: 20px;
      background: #fff;
      border: 1px solid #ddd;
      border-radius: 12px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.08);
      padding: 20px 24px;
      max-width: 320px;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      z-index: 9999;
      transition: opacity 0.3s ease;
    `;

    const title = document.createElement('h3');
    title.textContent = CONFIG.cardTitle;
    title.style.cssText = 'margin: 0 0 12px 0; font-size: 18px; font-weight: 600; color: #2c3e50;';

    const msg = document.createElement('p');
    msg.textContent = CONFIG.cardMessage;
    msg.style.cssText = 'margin: 0 0 16px 0; font-size: 14px; color: #555; line-height: 1.5;';

    const link = document.createElement('a');
    link.href = CONFIG.baseUrl;
    link.textContent = '访问 ' + CONFIG.keyword + ' 门户';
    link.target = '_blank';
    link.style.cssText = 'display: inline-block; padding: 8px 16px; background: #3498db; color: #fff; border-radius: 6px; text-decoration: none; font-size: 14px; font-weight: 500;';

    const closeBtn = document.createElement('button');
    closeBtn.textContent = '✕';
    closeBtn.style.cssText = 'position: absolute; top: 8px; right: 8px; background: none; border: none; font-size: 18px; cursor: pointer; color: #aaa;';
    closeBtn.addEventListener('click', function () {
      card.style.opacity = '0';
      setTimeout(function () { card.remove(); }, 300);
    });

    card.appendChild(title);
    card.appendChild(msg);
    card.appendChild(link);
    card.appendChild(closeBtn);
    document.body.appendChild(card);
  }

  // 关键词徽章
  function createKeywordBadges() {
    const keywords = [CONFIG.keyword, '门户', '指南', '快速入门'];
    const badgeContainer = document.createElement('div');
    badgeContainer.style.cssText = `
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin: 16px 0;
      justify-content: center;
    `;

    keywords.forEach(function (word, index) {
      const badge = document.createElement('span');
      badge.textContent = word;
      badge.style.cssText = `
        display: inline-block;
        padding: 4px 14px;
        background: ${CONFIG.badgeColors[index % CONFIG.badgeColors.length]};
        color: #fff;
        border-radius: 20px;
        font-size: 12px;
        font-weight: 500;
        letter-spacing: 0.3px;
      `;
      badgeContainer.appendChild(badge);
    });

    // 插入到页面合适位置（例如主内容区前）
    const main = document.querySelector('main') || document.body;
    main.insertBefore(badgeContainer, main.firstChild);
  }

  // 访问说明模块
  function createAccessGuide() {
    const guide = document.createElement('div');
    guide.style.cssText = `
      background: #f8f9fa;
      border-left: 4px solid #3498db;
      padding: 14px 18px;
      margin: 20px 0;
      border-radius: 0 8px 8px 0;
      font-size: 14px;
      color: #333;
    `;

    const items = [
      '平台地址：' + CONFIG.baseUrl,
      '推荐使用 Chrome、Firefox 或 Edge 最新版本浏览器',
      '如遇加载问题，请尝试刷新页面或清除缓存',
      '如需帮助，请联系管理员或查看帮助文档'
    ];

    const title = document.createElement('strong');
    title.textContent = '访问说明（' + CONFIG.keyword + '）';
    guide.appendChild(title);

    const list = document.createElement('ul');
    list.style.cssText = 'margin: 10px 0 0 0; padding-left: 20px;';
    items.forEach(function (text) {
      const li = document.createElement('li');
      li.textContent = text;
      li.style.cssText = 'margin-bottom: 6px;';
      list.appendChild(li);
    });
    guide.appendChild(list);

    const content = document.querySelector('.content') || document.querySelector('article') || document.body;
    content.appendChild(guide);
  }

  // 初始化所有功能
  function init() {
    createTipCard();
    createKeywordBadges();
    createAccessGuide();
  }

  // 等待 DOM 加载完成后执行
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();