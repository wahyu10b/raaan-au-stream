
(function(){
  function cfg(){ return window.RAAAN_PLATFORM_CONFIG || {}; }
  function lockRegister(){
    if (cfg().registerEnabled !== false) return;
    document.querySelectorAll('[data-auth-tab="register"]').forEach(function(btn){
      btn.style.display = 'none';
      btn.disabled = true;
    });
    var panel = document.getElementById('registerPanel');
    if (panel) panel.classList.add('hidden');
    var loginTab = document.querySelector('[data-auth-tab="login"]');
    if (loginTab) loginTab.classList.add('active');
    var loginPanel = document.getElementById('loginPanel');
    if (loginPanel) loginPanel.classList.remove('hidden');
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', lockRegister);
  else lockRegister();
})();
