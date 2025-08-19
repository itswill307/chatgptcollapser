// Add a collapse toggle to each ChatGPT message
function addCollapseButtons() {
  const messages = document.querySelectorAll('div[data-message-author-role]');

  messages.forEach((msg) => {
    // Avoid duplicates
    if (msg.querySelector(':scope > .gpt-collapse-btn')) return;

    // Ensure the message can position absolute children
    msg.style.position = msg.style.position || 'relative';

    // Create the button
    const btn = document.createElement('button');
    btn.className = 'gpt-collapse-btn';
    btn.type = 'button';
    btn.setAttribute('aria-label', 'Collapse/expand message');
    btn.textContent = '-'; // starts expanded

    // Toggle collapsed state on the **message element**
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const collapsed = msg.classList.toggle('gpt-collapsed');
      btn.textContent = collapsed ? '+' : '-';
      btn.setAttribute('aria-pressed', String(collapsed));
    });

    // Insert as a direct child so we can hide all other children safely
    msg.prepend(btn);
  });
}

// Observe the app container for new/updated messages
function startObserver() {
  const root = document.querySelector('main') || document.body;
  if (!root) return;
  const obs = new MutationObserver(() => addCollapseButtons());
  obs.observe(root, { childList: true, subtree: true });
  addCollapseButtons();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', startObserver);
} else {
  startObserver();
}
