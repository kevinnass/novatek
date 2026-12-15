<template>
  <div class="flex min-h-screen flex-col bg-ink text-white">
    <LayoutSkipLink />
    <LayoutAppHeader />
    <main id="main-content" class="flex-1">
      <slot />
    </main>
    <LayoutAppFooter />
  </div>
</template>
