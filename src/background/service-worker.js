Chrome.action.onClicked.addListener((tab) => {
    chrome.scripting.executeScript({ // inject content script into the current tab when the extension icon is clicked
        target: {tabId: tab.id}, // specify the target tab for script injection
        func: () =>{
            alert("Hello, Viewer! Prompto is here to assist you. Click the extension icon to get started!");
        }
        // files: ['src/contentScript.js'] // specify the content script file to be injected
    })
})