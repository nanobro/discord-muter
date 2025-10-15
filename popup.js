document.getElementById('muteAll').addEventListener('click', async () => {
  await executeAction('mute');
});

document.getElementById('unmuteAll').addEventListener('click', async () => {
  await executeAction('unmute');
});

async function executeAction(action) {
  const statusDiv = document.getElementById('status');
  statusDiv.className = 'info';
  statusDiv.textContent = 'Processing...';
  
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    
    if (!tab.url.includes('discord.com')) {
      showStatus('Please open Discord first!', 'error');
      return;
    }
    
    const results = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      function: action === 'mute' ? muteAllServers : unmuteAllServers
    });
    
    if (results && results[0] && results[0].result) {
      showStatus(results[0].result, 'success');
    } else {
      showStatus('Action completed', 'success');
    }
  } catch (error) {
    showStatus('Error: ' + error.message, 'error');
  }
}

function showStatus(message, type) {
  const statusDiv = document.getElementById('status');
  statusDiv.className = type;
  statusDiv.textContent = message;
}

// These functions will be injected into the Discord page
function muteAllServers() {
  console.log('=== MUTE ALL SERVERS START ===');
  console.log('Step 1: Finding all elements...');

  // Find all elements to debug
  const allElements = document.querySelectorAll('[data-list-item-id^="guildsnav___"]');
  console.log(`Total elements found: ${allElements.length}`);

  // Log all IDs for debugging
  allElements.forEach((el, i) => {
    const id = el.getAttribute('data-list-item-id');
    const expanded = el.getAttribute('aria-expanded');
    console.log(`Element ${i}: ${id} (aria-expanded: ${expanded})`);
  });

  // Find folders - folders have aria-expanded="true" or "false", servers have aria-expanded="null"
  const folders = Array.from(allElements).filter(el => {
    const listItemId = el.getAttribute('data-list-item-id');
    const ariaExpanded = el.getAttribute('aria-expanded');
    // Folders can be expanded/collapsed, so they have aria-expanded set
    // Servers cannot, so aria-expanded is null
    const isFolder = ariaExpanded !== null && ariaExpanded !== 'null';
    if (isFolder) {
      console.log(`Found folder: ${listItemId} (aria-expanded: ${ariaExpanded})`);
    }
    return isFolder;
  });

  console.log(`Found ${folders.length} folders total`);

  // Track which folders were originally collapsed
  const collapsedFolders = [];

  // Count initial servers (exclude folders and special buttons)
  const initialServers = Array.from(allElements).filter(el => {
    const listItemId = el.getAttribute('data-list-item-id');
    const ariaExpanded = el.getAttribute('aria-expanded');
    // Servers have aria-expanded=null, folders have true/false
    return listItemId &&
           listItemId.startsWith('guildsnav___') &&
           ariaExpanded === null &&
           !listItemId.includes('home') &&
           !listItemId.includes('button');
  });
  console.log(`Initially visible servers: ${initialServers.length}`);

  // Step 1: Expand all folders
  folders.forEach((folder, index) => {
    setTimeout(() => {
      // Check if folder is collapsed
      const isCollapsed = folder.getAttribute('aria-expanded') === 'false';
      console.log(`Folder ${index + 1}: aria-expanded = ${folder.getAttribute('aria-expanded')}, isCollapsed = ${isCollapsed}`);

      if (isCollapsed) {
        collapsedFolders.push(folder);
        console.log(`Expanding folder ${index + 1}/${folders.length}`);
        folder.click();
      } else {
        console.log(`Folder ${index + 1} already expanded, skipping`);
      }
    }, index * 200);
  });

  // Step 2: Wait for folders to expand, then mute servers
  const expansionDelay = Math.max(folders.length * 200 + 500, 1000); // At least 1 second

  setTimeout(() => {
    console.log('Step 2: Finding all servers after expansion...');

    // Now find all servers (they should all be visible after folder expansion)
    const allElementsNow = document.querySelectorAll('[data-list-item-id^="guildsnav___"]');
    const servers = Array.from(allElementsNow).filter(el => {
      const listItemId = el.getAttribute('data-list-item-id');
      const ariaExpanded = el.getAttribute('aria-expanded');
      // Servers have aria-expanded=null, folders have true/false
      return listItemId &&
             listItemId.startsWith('guildsnav___') &&
             ariaExpanded === null &&
             !listItemId.includes('home') &&
             !listItemId.includes('button');
    });

    console.log(`Found ${servers.length} servers to mute (was ${initialServers.length} before expansion)`);
    let processed = 0;

    servers.forEach((server, index) => {
      setTimeout(() => {
        // Right-click the server
        const event = new MouseEvent('contextmenu', {
          bubbles: true,
          cancelable: true,
          view: window,
          button: 2
        });

        server.dispatchEvent(event);

        // Wait for context menu to appear, then click mute
        setTimeout(() => {
          const muteOption = document.querySelector('[id^="guild-context-mute-guild"]');
          if (muteOption) {
            muteOption.click();

            // Wait for submenu, then select "Until I turn it back on"
            setTimeout(() => {
              const untilITurnItBackOn = document.querySelector('[id^="guild-context-mute-until-i-turn-it-back-on"]');
              if (untilITurnItBackOn) {
                untilITurnItBackOn.click();
                processed++;
                console.log(`✓ Muted server ${processed}/${servers.length}`);
              }
            }, 250);
          } else {
            console.log('⚠ Mute option not found - server might already be muted');
          }
        }, 250);
      }, index * 600);
    });

    // Step 3: Collapse folders back after all muting is done
    const mutingDelay = servers.length * 600 + 1000;
    setTimeout(() => {
      console.log(`Step 3: Collapsing ${collapsedFolders.length} folders back...`);
      collapsedFolders.forEach((folder, index) => {
        setTimeout(() => {
          folder.click();
          console.log(`✓ Collapsed folder ${index + 1}/${collapsedFolders.length}`);
        }, index * 200);
      });
      setTimeout(() => {
        console.log('=== MUTE ALL SERVERS COMPLETE ===');
      }, collapsedFolders.length * 200 + 200);
    }, mutingDelay);

  }, expansionDelay);

  return `Starting process... Check console (F12) for details`;
}

function unmuteAllServers() {
  console.log('=== UNMUTE ALL SERVERS START ===');
  console.log('Step 1: Finding all elements...');

  // Find all elements to debug
  const allElements = document.querySelectorAll('[data-list-item-id^="guildsnav___"]');
  console.log(`Total elements found: ${allElements.length}`);

  // Log all IDs for debugging
  allElements.forEach((el, i) => {
    const id = el.getAttribute('data-list-item-id');
    const expanded = el.getAttribute('aria-expanded');
    console.log(`Element ${i}: ${id} (aria-expanded: ${expanded})`);
  });

  // Find folders - folders have aria-expanded="true" or "false", servers have aria-expanded="null"
  const folders = Array.from(allElements).filter(el => {
    const listItemId = el.getAttribute('data-list-item-id');
    const ariaExpanded = el.getAttribute('aria-expanded');
    // Folders can be expanded/collapsed, so they have aria-expanded set
    // Servers cannot, so aria-expanded is null
    const isFolder = ariaExpanded !== null && ariaExpanded !== 'null';
    if (isFolder) {
      console.log(`Found folder: ${listItemId} (aria-expanded: ${ariaExpanded})`);
    }
    return isFolder;
  });

  console.log(`Found ${folders.length} folders total`);

  // Track which folders were originally collapsed
  const collapsedFolders = [];

  // Count initial servers (exclude folders and special buttons)
  const initialServers = Array.from(allElements).filter(el => {
    const listItemId = el.getAttribute('data-list-item-id');
    const ariaExpanded = el.getAttribute('aria-expanded');
    // Servers have aria-expanded=null, folders have true/false
    return listItemId &&
           listItemId.startsWith('guildsnav___') &&
           ariaExpanded === null &&
           !listItemId.includes('home') &&
           !listItemId.includes('button');
  });
  console.log(`Initially visible servers: ${initialServers.length}`);

  // Step 1: Expand all folders
  folders.forEach((folder, index) => {
    setTimeout(() => {
      // Check if folder is collapsed
      const isCollapsed = folder.getAttribute('aria-expanded') === 'false';
      console.log(`Folder ${index + 1}: aria-expanded = ${folder.getAttribute('aria-expanded')}, isCollapsed = ${isCollapsed}`);

      if (isCollapsed) {
        collapsedFolders.push(folder);
        console.log(`Expanding folder ${index + 1}/${folders.length}`);
        folder.click();
      } else {
        console.log(`Folder ${index + 1} already expanded, skipping`);
      }
    }, index * 200);
  });

  // Step 2: Wait for folders to expand, then unmute servers
  const expansionDelay = Math.max(folders.length * 200 + 500, 1000); // At least 1 second

  setTimeout(() => {
    console.log('Step 2: Finding all servers after expansion...');

    // Now find all servers (they should all be visible after folder expansion)
    const allElementsNow = document.querySelectorAll('[data-list-item-id^="guildsnav___"]');
    const servers = Array.from(allElementsNow).filter(el => {
      const listItemId = el.getAttribute('data-list-item-id');
      const ariaExpanded = el.getAttribute('aria-expanded');
      // Servers have aria-expanded=null, folders have true/false
      return listItemId &&
             listItemId.startsWith('guildsnav___') &&
             ariaExpanded === null &&
             !listItemId.includes('home') &&
             !listItemId.includes('button');
    });

    console.log(`Found ${servers.length} servers to unmute (was ${initialServers.length} before expansion)`);
    let processed = 0;

    servers.forEach((server, index) => {
      setTimeout(() => {
        const event = new MouseEvent('contextmenu', {
          bubbles: true,
          cancelable: true,
          view: window,
          button: 2
        });

        server.dispatchEvent(event);

        setTimeout(() => {
          const unmuteOption = document.querySelector('[id^="guild-context-unmute-guild"]');
          if (unmuteOption) {
            unmuteOption.click();
            processed++;
            console.log(`✓ Unmuted server ${processed}/${servers.length}`);
          } else {
            console.log('⚠ Unmute option not found - server might not be muted');
          }
        }, 250);
      }, index * 600);
    });

    // Step 3: Collapse folders back after all unmuting is done
    const unmutingDelay = servers.length * 600 + 1000;
    setTimeout(() => {
      console.log(`Step 3: Collapsing ${collapsedFolders.length} folders back...`);
      collapsedFolders.forEach((folder, index) => {
        setTimeout(() => {
          folder.click();
          console.log(`✓ Collapsed folder ${index + 1}/${collapsedFolders.length}`);
        }, index * 200);
      });
      setTimeout(() => {
        console.log('=== UNMUTE ALL SERVERS COMPLETE ===');
      }, collapsedFolders.length * 200 + 200);
    }, unmutingDelay);

  }, expansionDelay);

  return `Starting process... Check console (F12) for details`;
}