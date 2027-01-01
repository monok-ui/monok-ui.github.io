<script lang="ts">
export default {};
</script>

<style>
@import '@monok-ui/design-sculpted-solid/mp/core.wxss';
@import '@monok-ui/design-liquid-glass/mp/core.wxss';

.screen {
  display: flex;
  flex-direction: column;
  justify-content: center;
  box-sizing: border-box;
  min-height: 100vh;
  padding: 20px;
  font: 15px / 1.5 system-ui, sans-serif;
  background: var(--mk-solid-canvas);
  color: var(--mk-solid-fg-primary);
}

.mk-design-glass .screen {
  background: var(--mk-glass-canvas);
  color: var(--mk-glass-fg-primary);
}
</style>
