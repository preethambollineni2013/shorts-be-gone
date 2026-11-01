{
  "manifest_version": 3,
  "name": "Shorts Be Gone",
  "version": "1.0.0",
  "description": "Hides YouTube Shorts from the homepage, search, sidebar, and subscriptions. Redirects Shorts links to the normal player.",
  "permissions": ["storage"],
  "action": {
    "default_popup": "popup.html",
    "default_title": "Shorts Be Gone"
  },
  "content_scripts": [
    {
      "matches": ["*://*.youtube.com/*"],
      "css": ["content.css"],
      "js": ["content.js"],
      "run_at": "document_start"
    }
  ]
}