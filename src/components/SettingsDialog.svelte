<script>
  import { onMount } from "svelte";

  export let show = false;
  export let onClose = () => {};

  let dialog;
  let url = "";

  $: if (show && dialog) {
    dialog.showModal();
    url = localStorage.getItem("googleAppScriptUrl") || "";
  }

  function save() {
    localStorage.setItem("googleAppScriptUrl", url);
    dialog.close();
  }

  function close() {
    dialog.close();
  }

  function handleClose() {
    onClose();
  }
</script>

<dialog
  bind:this={dialog}
  on:close={handleClose}
  class="p-6 rounded-lg shadow-lg max-w-md w-full fixed inset-0 m-auto"
>
  <h2 class="text-xl font-bold mb-4">Settings</h2>
  <label class="block mb-2">
    Google App Script Web app URL:
    <input
      type="text"
      bind:value={url}
      class="w-full p-2 border border-gray-300 rounded mt-1"
      placeholder="Enter URL"
    />
  </label>
  <div class="flex justify-end space-x-2 mt-4">
    <button
      on:click={close}
      class="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-700"
    >
      Cancel
    </button>
    <button
      on:click={save}
      class="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-700"
    >
      Save
    </button>
  </div>
</dialog>
