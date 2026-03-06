## Recap

1. `element.querySelector`
      1. returns the browser's **DOM** model of the HTML
      2. for the data, everything turns into a **string**
      3. works with real or fake child
2. `fixture.debugElement.query(...).inject.get(...)` -> Angular component
      1. returns **Angular**'s component instance
      2. for the data, it uses **objects** in JavaScript land (instead of strings)
      3. works with real or fake child
