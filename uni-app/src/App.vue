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
  background: linear-gradient(135deg, #e7edf8 0%, #f1eef9 50%, #e6f2f5 100%);
  color: var(--mk-glass-fg-primary);
}

.mk-design-glass.mk-mode-dark .screen {
  background: linear-gradient(135deg, #131826 0%, #1d182b 50%, #112029 100%);
  color: var(--mk-glass-fg-primary);
}
</style>
