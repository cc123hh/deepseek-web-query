// ==UserScript==
// @name         DeepSeek 自动填表（简写参数版）
// @namespace    http://tampermonkey.net/
// @version      1.4.0
// @description  从 URL 参数 q(内容), t(深度思考), s(智能搜索) 自动设置并发送
// @match        https://chat.deepseek.com/*
// @grant        none
// @run-at       document-idle
// ==/UserScript==

(function () {
  'use strict';

  // ---------- 堆叠消息提示 ----------
  let container = null;
  function showMsg(text, type = 'info') {
    if (!container) {
      container = document.createElement('div');
      container.style.cssText = `position:fixed;top:20px;right:20px;width:300px;z-index:999999;display:flex;flex-direction:column;gap:10px;pointer-events:none;`;
      document.body.appendChild(container);
    }
    const div = document.createElement('div');
    div.innerText = text;
    const bg = type === 'success' ? '#67c23a' : type === 'error' ? '#f56c6c' : '#909399';
    div.style.cssText = `background:${bg};color:#fff;padding:10px 16px;border-radius:8px;font-size:14px;font-family:system-ui;box-shadow:0 2px 12px rgba(0,0,0,0.15);transition:all 0.3s ease;opacity:0;transform:translateY(-10px);pointer-events:none;`;
    container.appendChild(div);
    requestAnimationFrame(() => { div.style.opacity = '1'; div.style.transform = 'translateY(0)'; });
    setTimeout(() => {
      div.style.opacity = '0';
      div.style.transform = 'translateY(-20px)';
      setTimeout(() => div.remove(), 300);
    }, 2000);
  }

  // ---------- 等待元素 ----------
  function waitEl(selector, timeout = 5000) {
    return new Promise(resolve => {
      const start = Date.now();
      const check = () => {
        const el = typeof selector === 'string' ? document.querySelector(selector) : selector();
        if (el) resolve(el);
        else if (Date.now() - start >= timeout) resolve(null);
        else setTimeout(check, 200);
      };
      check();
    });
  }

  // ---------- 根据文本获取开关按钮 ----------
  async function getBtnByText(text) {
    return waitEl(() => {
      for (const btn of document.querySelectorAll('.ds-toggle-button')) {
        const span = btn.querySelector('span span');
        if (span && span.innerText.trim() === text) return btn;
      }
      return null;
    }, 3000);
  }

  // ---------- 设置开关状态 ----------
  async function setToggle(text, enable) {
    const btn = await getBtnByText(text);
    if (!btn) { showMsg(`未找到「${text}」按钮`, 'error'); return false; }
    const isSelected = btn.classList.contains('ds-toggle-button--selected');
    if ((enable && !isSelected) || (!enable && isSelected)) {
      btn.click();
      showMsg(`${text} ${enable ? '已启用' : '已禁用'}`, 'success');
      await new Promise(r => setTimeout(r, 200));
    }
    return true;
  }

  // ---------- 主流程 ----------
  async function autoRun() {
    const url = new URL(location.href);
    const q = url.searchParams.get('q');
    if (!q) return;

    showMsg('🔍 检测到查询，开始处理...', 'info');

    // 处理深度思考 (t) 和智能搜索 (s)
    const t = url.searchParams.get('t');
    if (t !== null) await setToggle('深度思考', t === '1');
    const s = url.searchParams.get('s');
    if (s !== null) await setToggle('智能搜索', s === '1');

    // 等待输入框并填入内容
    const textarea = await waitEl('textarea[placeholder*="发送消息"], textarea[placeholder*="Ask me anything"], textarea');
    if (!textarea) { showMsg('❌ 未找到输入框', 'error'); return; }

    const nativeSetter = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value')?.set;
    if (nativeSetter) nativeSetter.call(textarea, q);
    else textarea.value = q;
    textarea.dispatchEvent(new Event('input', { bubbles: true }));

    await new Promise(r => setTimeout(r, 200));

    // 发送
    const sendBtn = document.querySelector('button[type="submit"], button:has(svg), .send-button');
    if (sendBtn && !sendBtn.disabled) {
      sendBtn.click();
      showMsg('✅ 已自动发送', 'success');
    } else {
      textarea.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', code: 'Enter', bubbles: true }));
      showMsg('⌨️ 已按 Enter 发送', 'success');
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', autoRun);
  else autoRun();
})();