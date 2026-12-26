// Wikipedia's Appearance > Color setting is a class on <html>:
// skin-theme-clientpref-day (Light), -os (Automatic) or -night (Dark).
const root = document.documentElement;

function forceDark() {
  const dark = root.className.replace(/(^|\s)skin-theme-clientpref-(?:day|os)(?=\s|$)/g, "$1skin-theme-clientpref-night");
  // Only write on change, otherwise the observer would trigger itself forever.
  if (dark !== root.className) root.className = dark;
}

forceDark();
// An inline script in <head> rewrites the class from a cookie, so keep watching.
new MutationObserver(forceDark).observe(root, { attributeFilter: ["class"] });
