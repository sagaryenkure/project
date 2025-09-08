// Chrome Extension Background Script (Service Worker)
chrome.runtime.onInstalled.addListener(() => {
  console.log("AuthFlow Extension installed");

  // Create context menu items
  chrome.contextMenus.create({
    id: "get-testimonial-screenshot",
    title: "Get Testimonial Screenshot",
    contexts: ["page"],
  });

  chrome.contextMenus.create({
    id: "extract-text-screenshot",
    title: "Extract Text from Screenshot",
    contexts: ["page"],
  });
});
