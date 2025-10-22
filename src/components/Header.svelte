<script>
  import SettingsDialog from "./SettingsDialog.svelte";

  let showSettings = false;
</script>

<div class="flex justify-between items-center p-4 border-b border-gray-300">
  <h1 class="text-2xl font-bold">Static Translations</h1>
  <button
    class="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-700"
    on:click={() => (showSettings = true)}
  >
    Settings
  </button>
</div>

<SettingsDialog
  bind:show={showSettings}
  onClose={() => (showSettings = false)}
/>
