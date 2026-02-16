/**
 * Remove and destroy loading
 * It is placed here rather than inside the app tag in index.html because it avoids abruptness and prevents flickering from fast rendering.
 * The experience is improved by first adding a CSS animation to hide, then removing the loading node after the animation ends.
 * The drawback is that it increases code volume.
 * For custom loading, see: https://doc.vben.pro/guide/in-depth/loading.html
 */
export function unmountGlobalLoading() {
  // Find the global loading element
  const loadingElement = document.querySelector('#__app-loading__');

  if (loadingElement) {
    // Add hidden class to trigger transition animation
    loadingElement.classList.add('hidden');

    // Find all injected loading elements that need to be removed
    const injectLoadingElements = document.querySelectorAll(
      '[data-app-loading^="inject"]',
    );

    // When the transition animation ends, remove the loading element and all injected loading elements
    loadingElement.addEventListener(
      'transitionend',
      () => {
        loadingElement.remove(); // Remove loading element
        injectLoadingElements.forEach((el) => el.remove()); // Remove all injected loading elements
      },
      { once: true },
    ); // Ensure event is triggered only once
  }
}
