<script>
   export let data;
   export let activeId;

   let tagsArray = data.template.tags.split(",").map((tag) => tag.trim());

   let isOpen = false;
   $: isOpen = activeId === data.id;

   import { cubicOut } from "svelte/easing";

   function expand(node, { duration = 100 }) {
      const height = getComputedStyle(node).height;

      return {
         duration,
         css: (t) => `height: ${t * parseFloat(height)}px; opacity: ${t}`,
      };
   }

   let language = "Українська";
   let selectedLanguageClasss = true;
   const toggle = () => {
      activeId = isOpen ? null : data.id;
   };

   const toggleLanguage = (e) => {
      language = e.target.innerText;
   };

   const copyToClipboard = async (e) => {
      let targetElement;
      if (e.nodeName == "svg" || e.nodeName == "path" || e.nodeName == "g") {
         targetElement = e.target.closest("button");
      } else {
         targetElement = e.target;
      }
      let default_state = targetElement.innerHTML;

      let textToCopy = "";
      if (language == "Українська") {
         textToCopy = data.template.ua;
      } else if (language == "Російська") {
         textToCopy = data.template.ru;
      } else if (language == "Англійська") {
         textToCopy = data.template.en;
      }
      try {
         await navigator.clipboard.writeText(textToCopy);
         targetElement.disabled = true;
         targetElement.innerHTML = "Скопійовано 😊";
         setTimeout(() => {
            targetElement.disabled = false;
            targetElement.innerHTML = default_state;
         }, 1500);
      } catch (err) {
         targetElement.disabled = true;
         targetElement.innerHTML = "Не вдалося скопіювати ☹️";
         setTimeout(() => {
            targetElement.disabled = false;
            targetElement.innerHTML = default_state;
         }, 1500);
      }
   };

   function processText(text) {
      // Заміняємо \r\n на <br>
      let result = text.replace(/\r\n/g, " <br>");

      // Заміняємо посилання на <a> теги
      // Регулярний вираз для знаходження URL (http://, https:// або www)
      result = result.replace(
         /https?:\/\/[^\s]+(?:\s|$)/g, // Змінений регулярний вираз
         (url) => `<a href="${url.trim()}">${url.trim()}</a>`
      );

      return result;
   }
   const hasUa = !!data.template.ua?.trim();
   const hasRu = !!data.template.ru?.trim();
   const hasEn = !!data.template.en?.trim();
</script>

<div class="template">
   <div class="template-heading" on:click={toggle} on:keydown role="button" tabindex="0">
      <h2>{data.template.title}</h2>
      <svg style={isOpen ? "transform: rotate(90deg);" : ""} width="20px" height="20px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"
         ><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier">
            <path
               d="M9.71069 18.2929C10.1012 18.6834 10.7344 18.6834 11.1249 18.2929L16.0123 13.4006C16.7927 12.6195 16.7924 11.3537 16.0117 10.5729L11.1213 5.68254C10.7308 5.29202 10.0976 5.29202 9.70708 5.68254C9.31655 6.07307 9.31655 6.70623 9.70708 7.09676L13.8927 11.2824C14.2833 11.6729 14.2833 12.3061 13.8927 12.6966L9.71069 16.8787C9.32016 17.2692 9.32016 17.9023 9.71069 18.2929Z"
               fill="#0F0F0F"
            ></path>
         </g></svg
      >
   </div>
   {#key isOpen}
      <div class="template-text" class:open={isOpen} transition:expand>
         <div class="template-text-header">
            <div class="language-selector">
               {#if language == "Українська"}
                  {#if hasUa}
                     <span class="language-btn active" on:click={toggleLanguage} on:keydown role="button" tabindex="0">Українська</span>
                  {/if}
                  {#if hasRu}
                     <span class="language-btn" on:click={toggleLanguage} on:keydown role="button" tabindex="0">Російська</span>
                  {/if}
                  {#if hasEn}
                     <span class="language-btn" on:click={toggleLanguage} on:keydown role="button" tabindex="0">Англійська</span>
                  {/if}
               {:else if language == "Російська"}
                  {#if hasUa}
                     <span class="language-btn" on:click={toggleLanguage} on:keydown role="button" tabindex="0">Українська</span>
                  {/if}
                  {#if hasRu}
                     <span class="language-btn active" on:click={toggleLanguage} on:keydown role="button" tabindex="0">Російська</span>
                  {/if}
                  {#if hasEn}
                     <span class="language-btn" on:click={toggleLanguage} on:keydown role="button" tabindex="0">Англійська</span>
                  {/if}
               {:else if language == "Англійська"}
                  {#if hasUa}
                     <span class="language-btn" on:click={toggleLanguage} on:keydown role="button" tabindex="0">Українська</span>
                  {/if}
                  {#if hasRu}
                     <span class="language-btn" on:click={toggleLanguage} on:keydown role="button" tabindex="0">Російська</span>
                  {/if}
                  {#if hasEn}
                     <span class="language-btn active" on:click={toggleLanguage} on:keydown role="button" tabindex="0">Англійська</span>
                  {/if}
               {/if}
            </div>
            <div class="template-text-divider"></div>
            <button on:click={copyToClipboard}>
               <svg width="16px" height="16px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"
                  ><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier">
                     <path
                        d="M20.9983 10C20.9862 7.82497 20.8897 6.64706 20.1213 5.87868C19.2426 5 17.8284 5 15 5H12C9.17157 5 7.75736 5 6.87868 5.87868C6 6.75736 6 8.17157 6 11V16C6 18.8284 6 20.2426 6.87868 21.1213C7.75736 22 9.17157 22 12 22H15C17.8284 22 19.2426 22 20.1213 21.1213C21 20.2426 21 18.8284 21 16V15"
                        stroke="#1C274C"
                        stroke-width="1.5"
                        stroke-linecap="round"
                     ></path>
                     <path
                        d="M3 10V16C3 17.6569 4.34315 19 6 19M18 5C18 3.34315 16.6569 2 15 2H11C7.22876 2 5.34315 2 4.17157 3.17157C3.51839 3.82475 3.22937 4.69989 3.10149 6"
                        stroke="#1C274C"
                        stroke-width="1.5"
                        stroke-linecap="round"
                     ></path>
                  </g></svg
               >
               Скопіювати</button
            >
         </div>
         {#if language == "Українська"}
            <p>{@html processText(data.template.ua)}</p>
         {:else if language == "Російська"}
            <p>{@html processText(data.template.ru)}</p>
         {:else if language == "Англійська"}
            <p>{@html processText(data.template.en)}</p>
         {/if}
         <!-- <div class="tags-container">
            {#each tagsArray as tag}
               <span class="tag">{tag}</span>
            {/each}
         </div> -->
      </div>
   {/key}
</div>

<style>
   .template {
      border-bottom: 1px solid #e9e5e3;
      box-sizing: border-box;
      font-family: "Inter", -apple-system, BlinkMacSystemFont, sans-serif;
      color: #37352f;
      background-color: #ffffff;
      overflow: hidden;
   }

   .template:first-of-type {
      border-radius: 8px 8px 0 0;
   }

   .template:last-of-type {
      border-radius: 0 0 8px 8px;
      border-bottom: 0;
   }

   .template h2,
   .template p {
      margin: 0;
   }

   .template-heading {
      display: flex;
      align-items: center;
      justify-content: space-between;
      cursor: pointer;
      padding: 12px 20px;
      transition: background-color 0.15s ease;
   }

   .template-heading:hover {
      background-color: rgba(55, 53, 47, 0.03);
   }

   .template-heading svg {
      transition: transform 0.2s ease;
      opacity: 0.6;
   }

   .template-text {
      overflow: hidden;
      max-height: 0;
      transition: max-height 1s ease-out;
   }

   .template-text p {
      padding: 0 20px 20px 20px;
      margin-bottom: 0;
      font-size: 13px;
      line-height: 1.5;
      color: #37352f;
   }

   div.open {
      max-height: max-content;
   }

   .template-text button {
      display: flex;
      gap: 6px;
      border-radius: 6px;
      border: 1px solid #e9e5e3;
      outline: none;
      text-align: center;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      padding: 0 12px;
      font-size: 12px;
      font-weight: 500;
      background-color: #ffffff;
      color: #37352f;
      transition: all 0.15s ease;
      height: 32px;
      font-family: "Inter", sans-serif;
   }

   .template-text button svg {
      pointer-events: none;
   }

   .template-text button:hover {
      background-color: rgba(55, 53, 47, 0.06);
   }

   .template-text button:disabled:hover {
      background-color: rgba(55, 53, 47, 0.06);
   }

   .template-text-header {
      display: flex;
      align-items: center;
      height: 48px;
      gap: 12px;
      padding: 0 20px;
      border-bottom: 1px solid #f1f1ef;
      margin-bottom: 20px;
   }

   .template-text-divider {
      height: 16px;
      width: 1px;
      background-color: #e9e5e3;
   }

   .template h2 {
      margin: 0;
      font-size: 14px;
      font-weight: 500;
      user-select: none;
      color: #37352f;
   }

   .language-selector {
      box-sizing: border-box;
      display: flex;
      border: 1px solid #e9e5e3;
      width: fit-content;
      border-radius: 6px;
      overflow: hidden;
      font-size: 12px;
      height: 32px;
      padding: 2px;
      background-color: #fafaf9;
   }

   .language-selector > span {
      padding-inline: 12px;
      cursor: pointer;
      font-weight: 400;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 4px;
      transition: all 0.15s ease;
      color: #6b6862;
   }

   .language-selector .active {
      background-color: #2383e2;
      color: #ffffff;
      font-weight: 500;
   }

   /* .tags-container {
      margin: 0 0 20px 20px;
      font-size: 12px;
      display: flex;
      gap: 5px;
   }

   .tag {
      background-color: #dde4eb;
      padding: 2px 6px;
      border-radius: 7px;
      border: 1px solid #bdcad6;
      display: flex;
      align-items: center;
      justify-content: center;
   } */

</style>
