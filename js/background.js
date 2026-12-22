// 点击工具栏图标：在新标签页打开游戏开始页。
// 所有资源都通过 chrome.runtime.getURL 取插件包内的相对路径，不依赖任何本地目录。
chrome.action.onClicked.addListener(() => {
  chrome.tabs.create({ url: chrome.runtime.getURL('start.html') });
});
