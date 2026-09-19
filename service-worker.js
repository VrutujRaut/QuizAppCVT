/**
 * ==============================================================================
 * CODEQUEST PWA SERVICE WORKER (service-worker.js)
 * Chinmaya Vidyalaya Tarapur — Programming Quiz Platform
 * ==============================================================================
 * 
 * PURPOSE:
 * Provides Progressive Web App (PWA) offline capabilities by caching key assets 
 * (HTML, CSS, JS, SVG icons, canonical JSON database, and CSV fallback).
 * 
 * CACHE SYSTEM:
 * - CACHE_NAME: Versioned cache key (e.g. codequest-v1.0.6).
 * - APP_SHELL: List of static asset URLs cached during service worker installation.
 * ==============================================================================
 */

// Bump this whenever the app shell or database loader changes so installed
// copies pick up the latest files instead of serving an older cached version.
const CACHE_NAME = "codequest-v1.0.6";

/**
 * Static application shell assets cached for offline operation.
 */
const APP_SHELL = [
  "./",
  "./index.html",
  "./styles.css",
  "./app.js",
  "./auth.js",
  "./legal.js",
  "./supabase-config.js",
  "./terms.html",
  "./privacy.html",
  "./404.html",
  "./quiz-database.js",
  "./quiz-database.csv",
  "./quiz-database.json",
  "./manifest.webmanifest",
  "./assets/codequest-icon.svg",
];

/**
 * Service Worker Install Event: Caches all core app shell resources.
 */
self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL)));
  self.skipWaiting();
});

/**
 * Service Worker Activate Event: Purges outdated cache versions.
 */
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))))
  );
  self.clients.claim();
});

/**
 * Service Worker Fetch Event: Serves cached static assets with network fallback.
 */
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(caches.match(event.request).then((cached) => cached || fetch(event.request)));
});
