// This script runs in the background and listens for the command.

chrome.commands.onCommand.addListener((command) => {
  if (command === "close_tab") {
    // Get the currently active tab
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs.length > 0) {
        const tabId = tabs[0].id;
        // Close the tab
        chrome.tabs.remove(tabId);
      }
    });
  }
});
