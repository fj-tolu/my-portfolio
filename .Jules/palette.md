## 2025-05-15 - Improving Navigation Accessibility and UX
**Learning:** Using `<button>` for navigation in single-page applications (SPAs) breaks standard browser behaviors (like right-click to open in new tab) and can be less accessible than semantic `<a>` tags. Additionally, providing visual and screen-reader feedback for the active section during scroll (ScrollSpy) significantly improves the user's sense of place within the application.
**Action:** Always prefer `<a>` tags for navigation, even in SPAs. Implement `IntersectionObserver` for ScrollSpy to provide real-time feedback on the current section. Ensure mobile menus have proper ARIA attributes (`aria-expanded`, `aria-controls`) and provide a "Skip to Content" link for keyboard users.

## 2025-05-15 - SPA Navigation and Browser Defaults
**Learning:** Relying on browser defaults for anchor navigation (`<a>` with `href="#id"`) is often better than custom JS `scrollIntoView` because it handles focus management and history correctly. When combined with CSS `scroll-smooth`, it provides a seamless UX with minimal code.
**Action:** Use CSS `scroll-smooth` and standard anchors for SPA section navigation to minimize JS complexity and maximize accessibility.
