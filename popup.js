/**
 * Popup script — communicates with the content script on the active Maps tab.
 */

const mainView = document.getElementById('main-view');
const notMapsView = document.getElementById('not-maps-view');
const toggleBtn = document.getElementById('toggle-btn');
const btnLabel = document.getElementById('btn-label');
const statusDot = document.getElementById('status-dot');
const statusText = document.getElementById('status-text');

function updateUI(hidden) {
  if (hidden) {
    toggleBtn.className = 'toggle-btn hidden';
    btnLabel.textContent = 'Show Saved Places';
    toggleBtn.querySelector('.icon').textContent = '📍';
    statusDot.className = 'status-dot hidden';
    statusText.textContent = 'Saved places are hidden';
  } else {
    toggleBtn.className = 'toggle-btn showing';
    btnLabel.textContent = 'Hide Saved Places';
    toggleBtn.querySelector('.icon').textContent = '👁️‍🗨️';
    statusDot.className = 'status-dot visible';
    statusText.textContent = 'Saved places are visible';
  }
}

async function getActiveTab() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  return tab;
}

function isMapsTab(tab) {
  return tab && tab.url && (
    tab.url.includes('google.com/maps') || 
    tab.url.includes('maps.google.com')
  );
}

async function init() {
  const tab = await getActiveTab();
  
  if (!isMapsTab(tab)) {
    notMapsView.style.display = 'block';
    mainView.style.display = 'none';
    return;
  }

  mainView.style.display = 'block';
  notMapsView.style.display = 'none';

  // Get current state from content script
  try {
    const response = await chrome.tabs.sendMessage(tab.id, { action: 'getState' });
    if (response) {
      updateUI(response.hidden);
    }
  } catch (e) {
    // Content script might not be loaded yet — that's fine, default to "showing"
    console.log('Content script not ready yet, using defaults');
  }

  // Toggle button click
  toggleBtn.addEventListener('click', async () => {
    toggleBtn.disabled = true;
    toggleBtn.style.opacity = '0.7';
    
    try {
      const response = await chrome.tabs.sendMessage(tab.id, { action: 'toggle' });
      if (response) {
        updateUI(response.hidden);
      }
    } catch (e) {
      // If content script isn't injected, try injecting it first
      try {
        await chrome.scripting.executeScript({
          target: { tabId: tab.id },
          files: ['content.js']
        });
        await chrome.scripting.insertCSS({
          target: { tabId: tab.id },
          files: ['content.css']
        });
        // Retry the toggle
        const response = await chrome.tabs.sendMessage(tab.id, { action: 'toggle' });
        if (response) {
          updateUI(response.hidden);
        }
      } catch (e2) {
        console.error('Failed to inject content script:', e2);
      }
    } finally {
      toggleBtn.disabled = false;
      toggleBtn.style.opacity = '1';
    }
  });
}

init();
