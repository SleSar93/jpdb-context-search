chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "search-jpdb",
    title: "Jpdb", 
    contexts: ["selection"]
  });
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === "search-jpdb") {
    const url = `https://jpdb.io/search?q=${encodeURIComponent(info.selectionText)}`;
    chrome.tabs.create({ url: url });
  }
});