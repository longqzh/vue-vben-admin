# Global Loading

Global loading refers to the loading effect that appears when the page refreshes, typically a spinning icon:

![Global loading spinner](/guide/loading.png)

## Principle

Implemented by the `vite-plugin-inject-app-loading` plugin, which injects a global `loading html` into each application.

## Disabling

If you don't need global loading, you can disable it in the `.env` file:

```bash
VITE_INJECT_APP_LOADING=false
```

## Customization

If you want to customize the global loading, you can create a `loading.html` file at the same level as `index.html` in your application directory. The plugin will automatically read and inject it. This HTML file can define its own styles and animations.

::: tip

- You can use the same syntax as `index.html`, such as the `VITE_APP_TITLE` variable, to get the application title.
- Must have an element with `id="__app-loading__"`.
- Add a `hidden` class to the element with `id="__app-loading__"`.
- Must have an element with `style[data-app-loading="inject-css"]`.

```html{1,4}
<style data-app-loading="inject-css">
  #__app-loading__.hidden {
    pointer-events: none;
    visibility: hidden;
    opacity: 0;
    transition: all 1s ease-out;
  }
  /* ... */
</style>
<div id="__app-loading__">
  <!-- ... -->
  <div class="title"><%= VITE_APP_TITLE %></div>
</div>
```

:::
