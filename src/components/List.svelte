<script>
  import { onMount } from "svelte";
  import CategoryDetail from "./CategoryDetail.svelte";

  let translationsMap = {};
  let openStates = {};
  let tagChangesCountMap = {};
  let categoryChangesCountMap = {};

  onMount(async () => {
    try {
      const response = await fetch("/mock.json");

      // const url = localStorage.getItem("googleAppScriptUrl");
      // if (url) {
      //   try {
      //     const response = await fetch(url);
      const json = await response.json();

      console.log(json);
      let category = null;

      let index = -1;
      for (const lineEntry of json) {
        index += 1;
        if (0 === index) {
          continue;
        }

        if (
          (lineEntry[0] ?? "").toString().trim() === "" &&
          (lineEntry[1] ?? "").toString().trim() === ""
        ) {
          if (
            (json[index + 1][0] ?? "").toString().trim() === "" &&
            (json[index + 1][1] ?? "").toString().trim() === ""
          ) {
            console.log("End of data reached at index", index);
            break;
          }

          continue;
        }

        if ((lineEntry[1] ?? "").toString().trim() === "") {
          category = lineEntry[0].trim();
          translationsMap[category] = [];
          console.log("New category:", category);
          continue;
        }

        translationsMap[category].push({
          tag: lineEntry[1].toString().trim(),
          en_us: lineEntry[2].toString().trim(),
          en_au: lineEntry[3].toString().trim(),
          blank: lineEntry[4].toString().trim(),
          ja: lineEntry[6].toString().trim(),
          ceb: lineEntry[7].toString().trim(),
          tgl: lineEntry[8].toString().trim(),
        });
      }

      console.log("Fetched translations:", translationsMap);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  });

  function toggleCategoryDetail(event) {
    event.stopPropagation();

    const clickedDetails = event.currentTarget.closest("details");

    clearTimeout(clickedDetails._timeout);

    clickedDetails._timeout = setTimeout(() => {
      document
        .querySelectorAll("details.tag-detail[open]")
        .forEach((details) => {
          details.open = false;
        });

      const openedDetails = document.querySelectorAll(".category-detail[open]");

      if (openedDetails.length <= 1) {
        return;
      }

      openedDetails.forEach((categoryDetails) => {
        if (categoryDetails !== clickedDetails) {
          categoryDetails.open = false;
        }
      });
    }, 100);
  }
</script>

<div class="p-4 bg-gray-50">
  <h2 class="text-xl font-semibold mb-2">Categories</h2>
  {#each Object.entries(translationsMap) as [category, value] (category)}
    <CategoryDetail
      {category}
      {value}
      {categoryChangesCountMap}
      {tagChangesCountMap}
      {openStates}
      {toggleCategoryDetail}
    />
  {/each}
</div>
