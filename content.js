/**
 * Google Maps Declutter — Content Script
 *
 * Strategy: CSS-first approach to avoid triggering Google's bot detection.
 *
 * 1. CSS injection (primary): Add a class to <body> that activates CSS rules
 *    hiding saved-place markers. Zero DOM queries, instant, no bot risk.
 * 2. DOM scan (on toggle only): One-time scan to catch markers that CSS misses.
 *    Runs once when the user clicks toggle, NOT on every DOM mutation.
 * 3. Mutation observer (gentle): Watches for new markers but with heavy
 *    debouncing (2s) to avoid rapid-fire DOM queries.
 */

(function() {
  'use strict';

  let isHidden = false;
  let observer = null;
  let badge = null;
  let debounceTimer = null;

  // ========== STRATEGY 1: CSS Class Toggle (primary, no DOM queries) ==========
  function setCSSHidden(hidden) {
    if (hidden) {
      document.body.classList.add('gmaps-declutter-active');
    } else {
      document.body.classList.remove('gmaps-declutter-active');
    }
  }

  // ========== STRATEGY 2: One-time DOM scan (runs only on explicit toggle) ==========

  function getSavedPlaceMarkers() {
    const markers = [];

    // Single combined selector to minimize DOM traversal
    const images = document.querySelectorAll(
      'img[src*="saved_pin"], img[src*="bookmark"], img[src*="star_pin"], img[src*="heart"]'
    );
    images.forEach(el => {
      const parent = el.closest('[role="button"]') || el.closest('[tabindex]') || el;
      if (!parent.dataset.declutterHidden) {
        markers.push(parent);
      }
    });

    // Saved place containers
    const containers = document.querySelectorAll(
      '[data-saved-place], [aria-label*="Saved place"], [aria-label*="Favorite"]'
    );
    containers.forEach(el => {
      if (!el.dataset.declutterHidden) {
        markers.push(el);
      }
    });

    return markers;
  }

  function hideMarkers() {
    const markers = getSavedPlaceMarkers();
    markers.forEach(m => {
      m.dataset.declutterHidden = 'true';
      m.style.setProperty('display', 'none', 'important');
      m.style.setProperty('visibility', 'hidden', 'important');
    });
    return markers.length;
  }

  function showMarkers() {
    document.querySelectorAll('[data-declutter-hidden="true"]').forEach(m => {
      delete m.dataset.declutterHidden;
      m.style.removeProperty('display');
      m.style.removeProperty('visibility');
    });
  }

  // ========== STRATEGY 3: Overlay pane hiding (on toggle only) ==========

  function findOverlayPanes() {
    const panes = [];
    const containers = document.querySelectorAll('.gm-style > div > div > div > div');

    containers.forEach(container => {
      if (container.style.zIndex && parseInt(container.style.zIndex) >= 100) {
        if (container.querySelector(
          'img[src*="saved"], img[src*="star"], img[src*="heart"], img[src*="bookmark"], img[src*="flag"]'
        )) {
          panes.push(container);
        }
      }
    });

    return panes;
  }

  function hidePanes() {
    const panes = findOverlayPanes();
    panes.forEach(p => {
      p.dataset.declutterPane = 'true';
      p.style.setProperty('opacity', '0', 'important');
      p.style.setProperty('pointer-events', 'none', 'important');
    });
    return panes.length;
  }

  function showPanes() {
    document.querySelectorAll('[data-declutter-pane="true"]').forEach(p => {
      delete p.dataset.declutterPane;
      p.style.removeProperty('opacity');
      p.style.removeProperty('pointer-events');
    });
  }

  // ========== Mutation Observer (heavily debounced) ==========
  // Only re-applies CSS class and does a light check, with a 2-second debounce
  // to avoid rapid DOM queries that trigger Google's bot detection.

  function startObserver() {
    if (observer) return;

    observer = new MutationObserver(() => {
      if (!isHidden) return;

      // Debounce: wait 2 seconds of DOM quiet before scanning
      if (debounceTimer) clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        // Re-ensure CSS class is active (lightweight, no DOM query)
        setCSSHidden(true);
        // Light scan for newly added markers
        hideMarkers();
      }, 2000);
    });

    // Only observe the map container, not the entire page
    const mapContainer = document.querySelector('#scene')
      || document.querySelector('.gm-style')
      || document.getElementById('content-container');

    if (mapContainer) {
      observer.observe(mapContainer, {
        childList: true,
        subtree: true,
        attributes: false
      });
    }
  }

  function stopObserver() {
    if (debounceTimer) {
      clearTimeout(debounceTimer);
      debounceTimer = null;
    }
    if (observer) {
      observer.disconnect();
      observer = null;
    }
  }

  // ========== Badge ==========
  function showBadge(text) {
    removeBadge();
    badge = document.createElement('div');
    badge.className = 'gmaps-declutter-badge';
    badge.textContent = text;
    document.body.appendChild(badge);
    setTimeout(() => {
      if (badge) {
        badge.style.opacity = '0';
        setTimeout(removeBadge, 300);
      }
    }, 2000);
  }

  function removeBadge() {
    if (badge && badge.parentNode) {
      badge.parentNode.removeChild(badge);
      badge = null;
    }
  }

  // ========== Main Toggle ==========
  function toggleSavedPlaces() {
    isHidden = !isHidden;

    if (isHidden) {
      // HIDE: CSS first (instant, no bot risk), then one-time DOM scan
      setCSSHidden(true);
      const markerCount = hideMarkers();
      const paneCount = hidePanes();
      startObserver();
      showBadge(`Saved places hidden (${markerCount} markers, ${paneCount} layers)`);
    } else {
      // SHOW: stop observer first, then restore everything
      stopObserver();
      setCSSHidden(false);
      showMarkers();
      showPanes();
      showBadge('Saved places restored');
    }

    return isHidden;
  }

  // ========== Message Handler ==========
  chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.action === 'toggle') {
      const hidden = toggleSavedPlaces();
      sendResponse({ hidden });
      return false;
    }

    if (message.action === 'getState') {
      sendResponse({ hidden: isHidden });
      return false;
    }

    if (message.action === 'hide') {
      if (!isHidden) {
        const hidden = toggleSavedPlaces();
        sendResponse({ hidden });
      } else {
        sendResponse({ hidden: isHidden });
      }
      return false;
    }

    if (message.action === 'show') {
      if (isHidden) {
        const hidden = toggleSavedPlaces();
        sendResponse({ hidden });
      } else {
        sendResponse({ hidden: isHidden });
      }
      return false;
    }
  });

  console.log('[GMaps Declutter] Content script loaded.');
})();
