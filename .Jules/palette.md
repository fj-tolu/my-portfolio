## 2025-05-15 - [ScrollSpy and Semantic Navigation]
**Learning:** For single-page applications, using `IntersectionObserver` for ScrollSpy combined with semantic `<a>` tags and `scroll-smooth` provides a much more native and accessible experience than custom JS scroll-to-section functions. It also keeps the URL hash in sync and allows for better browser history behavior.
**Action:** Always prefer `<a>` tags with `href="#id"` and `scroll-smooth` for SPA internal navigation. Use `IntersectionObserver` to track the active section for visual feedback and `aria-current="page"`.
