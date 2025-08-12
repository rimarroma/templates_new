<script>
   import { onMount, onDestroy } from "svelte";
   import Template from "$lib/Template.svelte";
   import { fade } from "svelte/transition";

   let activeId = null;
   let templates = [];
   let categories = [];
   let activeCategory = "0";

   let searchBar;
   let searchQuery = "";
   let filteredItems = [];

   let scrollContainer;

   const toggleActiveCategory = (e) => {
      const clicked = e.target;
      const buttons = e.target.parentElement.querySelectorAll("button");
      buttons.forEach((button) => {
         if (button.classList.contains("category-active-btn")) {
            button.classList.remove("category-active-btn");
         }
      });
      clicked.classList.add("category-active-btn");
      activeCategory = clicked.getAttribute("db_id");
   };

   function handleKeydown(event) {
      if (event.ctrlKey && event.code === "KeyK") {
         event.preventDefault(); // запобігає відкриттю пошуку в браузері
         searchBar?.focus();
      }
   }

   function filterItems() {
      const query = searchQuery.toLowerCase().trim();

      if (!query) {
         filteredItems = templates;
         return;
      }

      // filteredItems = templates.filter((item) => {
      //    const tagsArray = item.tags.split(",").map((tag) => tag.trim().toLowerCase());

      //    return tagsArray.some((tag) => tag.includes(query));
      // });
      filteredItems = templates.filter((item) => item.title.toLowerCase().includes(query.toLowerCase()));
   }

   function handleWheel(event) {
      if (event.deltaY !== 0) {
         scrollContainer.scrollBy({
            left: event.deltaY, // Прокрутка по горизонталі
            behavior: "smooth",
         });
         event.preventDefault(); // Забороняємо стандартну вертикальну прокрутку
      }
   }

   let mounted = false;
   onMount(async () => {
      const res = await fetch("/api/fetchData");
      // const res = await fetch("fetchData.json");
      templates = await res.json();
      const res2 = await fetch("/api/fetchCategory");
      // const res2 = await fetch("fetchCategory.json");
      categories = await res2.json();

      window.addEventListener("keydown", handleKeydown);

      filteredItems = templates;

      mounted = true;
   });
</script>

<div class="templates-container">
   <div class="categories-container" bind:this={scrollContainer} on:wheel={handleWheel}>
      <div class="categories">
         {#if mounted}
            <h3>Шаблони</h3>
            <button db_id="0" class="category-active-btn" on:click={toggleActiveCategory} transition:fade>All</button>
            {#each categories as category}
               <button db_id={category.id} on:click={toggleActiveCategory} transition:fade>{category.name_displayed}</button>
            {/each}
         {:else}
            <div class="preload">
               <div class="spinner"></div>
            </div>
         {/if}
      </div>
   </div>
   <div class="content">
      {#if mounted}
         <div class="search-bar" transition:fade>
            <div class="search-icon">
               <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="lucide lucide-search"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg
               >
            </div>
            <input type="search" name="Search" placeholder="Пошук шаблонів..." bind:this={searchBar} bind:value={searchQuery} on:input={filterItems} />
            <div class="ctrl-icon">Ctrl</div>
            <div class="k-icon">K</div>
         </div>
         <div class="templates-wrapper" transition:fade>
            <div class="templates-shadow">
               {#each filteredItems as template, index}
                  {#if activeCategory === "0"}
                     <Template data={{ id: index + 1, template: template }} bind:activeId />
                  {:else if activeCategory === template.category}
                     <Template data={{ id: index + 1, template: template }} bind:activeId />
                  {/if}
               {/each}
            </div>
            <div class="bottom-spacer"></div>
         </div>
      {:else}
         <div class="preload">
            <div class="spinner"></div>
         </div>
      {/if}
   </div>
</div>

<!-- <footer>
   <p>No rights are reserved. You can steal this resource at any time</p>
   <span>© 2025</span>
</footer> -->

<style>
   @import url("https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap");

   :global(html) {
      height: 100vh;
   }

   :global(body) {
      background-color: #ffffff;
      font-family: "Inter", -apple-system, BlinkMacSystemFont, sans-serif;
      margin: 0;
      padding: 0;
      box-sizing: border-box;
      height: 100vh;
      color: #37352f;
   }

   .templates-container {
      display: flex;
      min-height: 100vh;
   }

   .categories-container {
      display: flex;
      flex-shrink: 0;
      flex-direction: column;
      width: 280px;
      height: 100vh;
      position: sticky;
      top: 0;
      border-right: 1px solid #e9e5e3;
      background-color: #fafaf9;
   }

   .categories {
      display: flex;
      flex-direction: column;
      gap: 4px;
      padding: 24px 20px;
      height: 100%;
      background-color: transparent;
   }
   .categories button {
      outline: none;
      border: 0;
      background-color: transparent;
      font-size: 14px;
      color: #6b6862;
      font-weight: 400;
      cursor: pointer;
      box-sizing: border-box;
      padding: 8px 12px;
      text-align: left;
      border-radius: 6px;
      transition: all 0.15s ease;
      position: relative;
   }

   .categories button:hover {
      background-color: rgba(55, 53, 47, 0.08);
      color: #37352f;
   }

   .categories button:active {
      background-color: rgba(55, 53, 47, 0.12);
   }

   .categories button.category-active-btn {
      font-weight: 500;
      color: #37352f;
      background-color: rgba(55, 53, 47, 0.12);
   }

   .categories h3 {
      padding: 0 12px 16px 12px;
      margin: 0;
      font-size: 16px;
      font-weight: 600;
      color: #37352f;
      border-bottom: none;
      margin-bottom: 8px;
   }

   .content {
      display: flex;
      flex-direction: column;
      align-items: center;
      flex: 1;
      background-color: #ffffff;
      padding: 24px 24px 48px 24px;
      overflow-y: auto;
      min-height: 0;
   }

   .templates-wrapper {
      max-width: 800px;
      width: 100%;
      margin-bottom: 0;
      flex: 1;
      min-height: 0;
   }

   .templates-shadow {
      border: 1px solid #e9e5e3;
      border-radius: 8px;
      background-color: #ffffff;
      overflow: hidden;
   }

   .bottom-spacer {
      height: 48px;
      flex-shrink: 0;
   }

   /* footer {
      height: 150px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      background-color: #24272b;
      background-repeat: repeat;
      width: 100%;
      margin-top: auto;
      flex-shrink: 0;
      color: #ebebeb;
      font-size: 14px;
      font-weight: 500;
   } */

   .search-bar {
      background-color: #ffffff;
      border: 1px solid #e9e5e3;
      display: flex;
      width: 400px;
      height: 40px;
      min-height: 40px;
      border-radius: 8px;
      overflow: hidden;
      align-items: center;
      margin-bottom: 24px;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
      position: sticky;
      top: 0;
      z-index: 10;
      flex-shrink: 0;
   }

   .search-bar input {
      width: 100%;
      margin-left: 12px;
      margin-right: 12px;
      outline: none;
      border: none;
      background-color: transparent;
      font-family: "Inter", sans-serif;
      font-size: 13px;
      color: #37352f;
   }

   .search-bar input::placeholder {
      color: #9b9a97;
   }

   .search-bar:focus-within {
      border: 1px solid #2383e2;
      box-shadow: 0 0 0 2px rgba(35, 131, 226, 0.1);
   }

   .search-icon {
      display: flex;
      justify-content: center;
      align-items: center;
      height: 100%;
      transition: background-color 0.2s ease-in-out;
   }

   .search-icon svg {
      margin-inline: 12px 8px;
      color: #9b9a97;
   }

   .ctrl-icon,
   .k-icon {
      font-size: 12px;
      padding: 4px 6px;
      border: 1px solid #e9e5e3;
      border-radius: 4px;
      margin-right: 6px;
      color: #9b9a97;
      background-color: #fafaf9;
      font-weight: 500;
   }

   .preload {
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
   }
   .spinner {
      width: 15px;
      height: 15px;
      border: 5px solid rgba(0, 0, 0, 0.1);
      border-top-color: #3d3d3d;
      border-radius: 50%;
      animation: spin 1s linear infinite;
   }


   @keyframes spin {
      0% {
         transform: rotate(0deg);
      }
      100% {
         transform: rotate(360deg);
      }
   }

   /* 
   @media (max-width: 575.98px) {
      .templates-wrapper {
         width: 400px;
      }
   }

   @media (min-width: 576px) and (max-width: 767.98px) {
      .templates-wrapper {
         width: 550px;
      }
   }

   @media (min-width: 768px) and (max-width: 1023.98px) {
      .templates-wrapper {
         width: 750px;
      }
   }

   @media (min-width: 1024px) {
      .templates-wrapper {
         width: 1000px;
      }
   } */
</style>
