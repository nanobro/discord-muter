// Content script that runs on Discord pages
// This can be used for additional features in the future

console.log('Discord Server Muter extension loaded');

// Listen for messages from popup if needed
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'getServerCount') {
    const servers = document.querySelectorAll('[data-list-item-id^="guildsnav___"]');
    sendResponse({ count: servers.length });
  }
  return true;
});