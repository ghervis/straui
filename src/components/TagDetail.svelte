<script>
  import { pluralize } from "../lib/common";

  export let item;
  export let category;
  export let open;
  export let tagChangesCountMap;
  export let onLanguageItemChange;

  const tagChangesKey = `${category}-${item.tag}`;

  const eachLanguage = ["en_us", "en_au", "ja", "ceb", "tgl"];

  function toggleTagDetail(event) {
    event.stopPropagation();

    const clickedDetails = event.currentTarget.closest("details");

    clearTimeout(clickedDetails._timeout);

    clickedDetails._timeout = setTimeout(() => {
      const openedDetails = clickedDetails
        .closest(".category-detail")
        .querySelectorAll(".tag-detail[open]");

      if (openedDetails.length <= 1) {
        return;
      }

      openedDetails.forEach((details) => {
        if (details !== clickedDetails) {
          details.open = false;
        }
      });
    }, 100);
  }

  function undoTagChanges(event) {
    const button = event.currentTarget;
    const tagDetail = button.closest(".tag-detail");
    const inputs = tagDetail.querySelectorAll("input");
    inputs.forEach((input) => {
      input.value = input.getAttribute("data-saved-value");
      // Trigger change to update styles and counts
      onLanguageItemChange({ currentTarget: input });
    });
  }
</script>

<details
  bind:open
  class="tag-detail relative border rounded p-2 md:p-5 my-2 bg-blue-50"
  data-tag={item.tag}
>
  <summary
    class={open ? "mb-4 font-medium" : "font-medium"}
    onclick={(event) => toggleTagDetail(event)}
  >
    <span>{item.tag}</span>
    <div class="float-right flex items-center">
      {#if tagChangesCountMap[`${tagChangesKey}`] > 0}
        <span class="text-sm text-amber-600 mr-2"
          >({tagChangesCountMap[`${tagChangesKey}`]}
          {pluralize(tagChangesCountMap[`${tagChangesKey}`], "change")})</span
        >
        <button
          class="bg-red-500 text-white px-2 py-1 rounded text-sm hover:bg-red-600"
          onclick={(event) => {
            event.stopPropagation();
            undoTagChanges(event);
          }}
        >
          Undo
        </button>
      {/if}
    </div>
  </summary>
  <div class="each-language space-y-2">
    {#each eachLanguage as lang}
      {@const forKey = `${item.tag}-${lang}`}
      <div class="flex items-center space-x-2 px-1 md:px-3 py-1">
        <label class="w-16 text-sm font-medium" for={forKey}>{lang}</label>
        <input
          id={forKey}
          class="flex-1 border border-gray-300 rounded px-2 py-1 bg-white"
          type="text"
          value={item[lang]}
          data-saved-value={item[lang]}
          onkeyup={(event) => onLanguageItemChange(event)}
        />
      </div>
    {/each}
  </div>
</details>
