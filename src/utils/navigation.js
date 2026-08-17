/**
 * Navigation utility for clean URL routing and in-page section scrolling.
 * Ensures URLs never expose hash fragments (e.g. /#faq) while enabling
 * seamless cross-page navigation to homepage sections.
 */

/**
 * Smoothly scroll to a section on the homepage without changing the URL hash.
 * @param {string} sectionId - The ID of the target section (without #)
 * @param {string} currentPath - Current router pathname
 * @param {function} onNavigate - Router state update function
 */
export function navigateToSection(sectionId, currentPath, onNavigate) {
  if (currentPath !== '/') {
    // Navigate to homepage first
    onNavigate('/');
    // Poll briefly until DOM element is mounted on homepage
    let attempts = 0;
    const interval = setInterval(() => {
      attempts++;
      const element = document.getElementById(sectionId);
      if (element) {
        clearInterval(interval);
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else if (attempts > 20) {
        clearInterval(interval);
      }
    }, 50);
  } else {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
}
