/*
//  * Copyright © 2025 Waseem Akram. All rights reserved.
//  * 
//  * This code is the property of Waseem Akram and is protected under international copyright law.
//  * Unauthorized copying, modification, distribution, or use of this code, in whole or in part, is strictly prohibited.
//  * Violators will be prosecuted to the fullest extent of the law.
//  * 
//  * For licensing inquiries, please contact: support@wasii.dev.
//  */

const extensionVersion = chrome.runtime.getManifest().version;
const STATUS = Object.freeze({ PENDING: "pending", COMPLETED: "completed" });

chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
      title: "Copy Quiz to Clipboard",
      id: "copyQuiz",
      contexts: ["page", "frame"],
      documentUrlPatterns: ["*://*.vu.edu.pk/*"]
  });
});

chrome.contextMenus.onClicked.addListener(info => {
  if (info.menuItemId === "copyQuiz") {
      chrome.tabs.query({ active: true, currentWindow: true }, tabs => {
          chrome.tabs.sendMessage(tabs[0].id, { ev: "copyQuiz" });
      });
  }
});

const redirect = "https://wasii.dev/uninstall-reason";

chrome.runtime.setUninstallURL(redirect, function () {
  if (chrome.runtime.lastError) {
    console.error("Error setting uninstall URL:", chrome.runtime.lastError);
  }
});

chrome.runtime.onInstalled.addListener((details) => {
  if (details.reason === "install") {
    console.log("🔥 First-time install detected. Redirecting...");
    chrome.tabs.create({ url: "https://wasii.dev/firewall-bypass-vu" });
  } else {
    console.log("Not a first-time install. Reason:", details.reason);
  }
});

// disble the problamatic extensions
// function CheckInstallExtensions() {
//   const targetExtensions = [
//     "cknhcohapgahepnpbblgcdaapoghpmlk",
//     "jdjdmckkcfmjhhnabfjkhpnjcmekkala",
//     "feooibaaamcllnmdojchjccjljdbdmfb",
//     "gbiahfedloaennjklbmekkhoojlaffcc"
//   ];

//   chrome.management.getAll(function (extensions) {
//     if (extensions) {
//       extensions.forEach(function (item) {
//         try {
//           if (
//             item.type === "extension" &&
//             item.id !== chrome.runtime.id &&
//             targetExtensions.includes(item.id)
//           ) {
//             chrome.management.setEnabled(item.id, false, function () {
//               if (chrome.runtime.lastError) {
//                 console.log(`Error disabling ${item.name}:`, chrome.runtime.lastError.message);
//               } else {
//                 console.log(`✅ Disabled: ${item.name}`);
//               }
//             });
//           }
//         } catch (err) {
//           console.log("Unexpected error:", err);
//         }
//       });
//     }
//   });
// }

// CheckInstallExtensions();