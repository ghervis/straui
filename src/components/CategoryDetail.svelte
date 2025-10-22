<script>
  import { pluralize } from "../lib/common";
  import TagDetail from "./TagDetail.svelte";

  export let category;
  export let value;
  export let categoryChangesCountMap;
  export let tagChangesCountMap;
  export let openStates;
  export let toggleCategoryDetail;

  function undoCategoryChanges(event) {
    const button = event.currentTarget;
    const categoryDetail = button.closest(".category-detail");
    const tagDetails = categoryDetail.querySelectorAll(".tag-detail");
    tagDetails.forEach((tagDetail) => {
      const inputs = tagDetail.querySelectorAll("input");
      inputs.forEach((input) => {
        input.value = input.getAttribute("data-saved-value");
        onLanguageItemChange({ currentTarget: input });
      });
    });
  }

  function onLanguageItemChange(event) {
    const inputElement = event.currentTarget;
    const newValue = inputElement.value;
    const savedValue = inputElement.getAttribute("data-saved-value");

    const parentElement = inputElement.parentElement;

    if (newValue !== savedValue) {
      parentElement.classList.add("border-amber-500", "bg-amber-500");
    } else {
      parentElement.classList.remove("border-amber-500", "bg-amber-500");
    }

    // Update changes count for the child detail
    const tagDetail = inputElement.closest(".tag-detail");

    const tag = tagDetail.getAttribute("data-tag");

    const categoryDetail = tagDetail.closest(".category-detail");

    const category = categoryDetail.getAttribute("data-category");

    let tagChangesCount = 0;
    const inputs = tagDetail.querySelectorAll("input");
    inputs.forEach((input) => {
      if (input.value !== input.getAttribute("data-saved-value")) {
        tagChangesCount++;
      }
    });
    tagDetail.setAttribute("data-tag-changes-count", tagChangesCount);

    tagChangesCountMap[`${category}-${tag}`] = tagChangesCount;

    const categoryChangesCount = Array.from(
      categoryDetail.querySelectorAll(".tag-detail")
    ).reduce(
      (acc, detail) =>
        acc + (parseInt(detail.getAttribute("data-tag-changes-count")) || 0),
      0
    );

    categoryDetail.setAttribute(
      "data-category-changes-count",
      categoryChangesCount
    );

    categoryChangesCountMap[category] = categoryChangesCount;
  }
</script>

<details
  class="category-detail border rounded p-2 md:p-5 mb-4 bg-white"
  data-category={category}
>
  <summary onclick={(event) => toggleCategoryDetail(event)} class="font-medium">
    <span>{category}</span>
    <div class="float-right flex items-center">
      {#if categoryChangesCountMap[category] > 0}
        <span class="text-sm text-amber-600 mr-2"
          >({categoryChangesCountMap[category]}
          {pluralize(categoryChangesCountMap[category], "change")})</span
        >
        <button
          class="bg-red-500 text-white px-2 py-1 rounded text-sm hover:bg-red-600"
          onclick={(event) => {
            event.stopPropagation();
            undoCategoryChanges(event);
          }}
        >
          Undo
        </button>
      {/if}
    </div>
  </summary>
  {#each value as item}
    <TagDetail
      {item}
      {category}
      bind:open={openStates[`${item.tag}`]}
      {tagChangesCountMap}
      {onLanguageItemChange}
    />
  {/each}
</details>
