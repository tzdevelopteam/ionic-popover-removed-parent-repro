# Ionic: an inline popover outlives the component that holds it

Minimal reproduction for `@ionic/angular` 9.0.14, Angular 22.

```sh
pnpm install
pnpm start
```

1. Tap **Open popover** and wait three seconds: the component that holds the popover is removed.
2. The popover stays in `ion-app`, presented, and its backdrop still covers the page.
3. Reload and do the same with **Open modal**: the modal is dismissed when its component is removed.

All the code is in `src/main.ts`.
