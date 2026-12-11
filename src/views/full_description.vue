<template lang="pug">
  #full_description_page.full_description_page.other_page.section
    // 頁面標題
    .page_header.text-center
      //- 手機版頁首 icon，設計圖完成後取消註解
      //- .page_title_icon.mobile_only
      //-   img(src="/assets/images/full_description/shield.png" alt="")
      h3 保固服務與使用須知
      h1 10 年彈簧結構保固
      p.subtitle 品質承諾・安心守護

    .container
      // 頁面導覽
      nav.page_nav
        a(href="#warranty_highlight") 保固重點
        span |
        a(href="#mattress_layer") 分層說明
        span |
        a(href="#care") 使用保養
        span |
        a(href="#application") 申請服務
        span |
        a(href="#faq") FAQ

      // 01 保固重點
      section.content_section#warranty_highlight
        h2 保固重點一覽

        .highlight_grid
          .highlight_card(v-for="(item, index) in highlight_list" :key="index")
            .number_icon
              span.desktop_number {{ index + 1 }}

            //- 手機版 icon，設計圖完成後取消註解
            //- img.mobile_icon_image(:src="item.icon" alt="")

            .highlight_text
              h4 {{ item.title }}
              p {{ item.desc }}

      // 02 床墊分層保固說明
      section.content_section#mattress_layer
        h2 床墊分層保固說明

        .layer_content
          .layer_diagram
            .mattress_layers
              .mattress_layer.fabric
                span
              .mattress_layer.comfort
                span
              .mattress_layer.spring
                span

            .layer_labels
              p 布套層
              p 內襯層
              p 彈簧結構層

            small 結構示意圖，非實際產品剖面圖

          .layer_info
            .layer_info_item(v-for="(item, index) in layer_list" :key="index")

              //- 手機版 icon，設計圖完成後取消註解
              //- img.mobile_icon_image(:src="item.icon" alt="")
              .layer_info_text
                h4 {{ item.title }}
                p {{ item.desc }}

      // 03 不適用保固範圍
      section.content_section#not_covered
        h2 不適用保固範圍

        .not_covered_grid
          .not_covered_card(v-for="(item, index) in not_covered_list" :key="index")

            //- 手機版 icon，設計圖完成後取消註解
            //- img.mobile_icon_image(:src="item.icon" alt="")
            
            .not_covered_text
              h4 {{ item.title }}
              p {{ item.desc }}

      // 04 床墊使用與保養須知
      section.content_section#care
        h2 床墊使用與保養須知

        .care_grid
          .care_card(v-for="(item, index) in care_list" :key="index")
            .number_icon
              span.desktop_number {{ index + 1 }}

            //- 手機版 icon，設計圖完成後取消註解
            //- img.mobile_icon_image(:src="item.icon" alt="")

            .care_text
              h4 {{ item.title }}
              p {{ item.desc }}

      // 05 如何申請保固服務
      section.content_section#application
        h2 如何申請保固服務

        .process_list
          .process_item(v-for="(item, index) in process_list" :key="index")
            .process_card
              span.step_label 
                span.pc_only STEP 
                span 0{{ index + 1 }}
              h4 {{ item }}
            .process_arrow(v-if="index !== process_list.length - 1") →

      // 06 FAQ
      section.content_section#faq
        h2 常見保固問題

        .faq_list
          .faq_item(
            v-for="(item, index) in faq_list"
            :key="index"
            :class="{ active: activeFaq === index }"
          )
            .faq_question(
              role="button"
              tabindex="0"
              :aria-expanded="activeFaq === index"
              @click="toggleFaq(index)"
              @keydown.enter.prevent="toggleFaq(index)"
              @keydown.space.prevent="toggleFaq(index)"
            )
              span {{ item.question }}
              span.faq_icon {{ activeFaq === index ? '−' : '+' }}

            .faq_answer(v-if="activeFaq === index")
              p(v-for="(answer, answerIndex) in item.answer" :key="answerIndex") {{ answer }}

      // 07 保固服務說明
      section.content_section#terms
        h2 保固服務說明
        .terms_content
          p 上述內容為製床所床墊 10 年結構保固之適用範圍與使用說明，實際保固服務將依產品狀況、異常原因及適用保固條件進行判定。本保固說明不影響消費者依法享有之相關權益。
          p 若您對產品使用、保養方式或保固服務有任何疑問，歡迎透過官方 LINE 或原購買門市與我們聯繫，製床所將竭誠為您服務。

    // 頁尾聯絡區
    section.contact_section
      h2 需要保固服務嗎？
      p 歡迎與製床所聯繫，我們將協助確認產品使用狀況。
      a.line_button(
        href="https://line.me/ti/p/@121povpz"
        target="_blank"
        rel="noopener noreferrer"
      ) 聯繫官方 LINE
</template>

<script>
export default {
  name: "full_description",

  data() {
    return {
      activeFaq: null,

      highlight_list: [
        {
          icon: "fa-shield-alt",
          title: "10 年結構保固",
          desc: "非人為彈簧結構異常",
        },
        {
          icon: "fa-layer-group",
          title: "分層保固說明",
          desc: "區分三層材料特性",
        },
        {
          icon: "fa-bed",
          title: "使用與保養",
          desc: "正確使用與日常維護",
        },
        {
          icon: "fa-clipboard-list",
          title: "保固申請服務",
          desc: "購買紀錄與現況確認",
        },
      ],

      layer_list: [
        {
          icon: "fa-shield-alt",
          title: "彈簧結構層｜10 年結構保固",
          desc: "非人為結構異常及支撐功能明顯失效。",
        },
        {
          icon: "fa-layer-group",
          title: "舒適層｜正常使用耗損",
          desc: "自然軟化、壓痕及貼合感變化。",
        },
        {
          icon: "fa-layer-group",
          title: "表布層｜個人使用耗損",
          desc: "摩擦、髒污、褪色及環境因素造成的耗損。",
        },
      ],

      not_covered_list: [
        {
          icon: "fa-clock",
          title: "正常使用耗損",
          desc: "壓痕、軟化、材料老化",
        },
        {
          icon: "fa-exclamation-triangle",
          title: "人為因素損壞",
          desc: "刮傷、撞擊、不當搬運",
        },
        {
          icon: "fa-ban",
          title: "使用方式不當",
          desc: "翻面使用、集中踩壓",
        },
        {
          icon: "fa-tint",
          title: "清潔保養不當",
          desc: "高溫、不適當清潔劑",
        },
        {
          icon: "fa-sliders-h",
          title: "外在環境因素",
          desc: "潮濕、發霉、曝曬",
        },
        {
          icon: "fa-bed",
          title: "床架支撐不當",
          desc: "不平整、承托力不足",
        },
        {
          icon: "fa-user",
          title: "個人睡感差異",
          desc: "軟硬、支撐、舒適偏好",
        },
        {
          icon: "fa-heart",
          title: "醫療與健康因素",
          desc: "身體不適、健康問題",
        },
        {
          icon: "fa-expand-alt",
          title: "非結構性外觀細節",
          desc: "不影響使用的細微外觀",
        },
      ],
      care_list: [
        {
          icon: "fa-bed",
          title: "適當床架支撐",
          desc: "平整、穩固、足夠承托力",
        },
        {
          icon: "fa-sync-alt",
          title: "定期頭尾對調",
          desc: "水平旋轉 180°",
        },
        {
          icon: "fa-ban",
          title: "單面使用，請勿翻面",
          desc: "維持正確使用方向",
        },
        {
          icon: "fa-sliders-h",
          title: "保持乾燥通風",
          desc: "避免潮濕及發霉",
        },
        {
          icon: "fa-tint",
          title: "正確清潔方式",
          desc: "避免大量水分及高溫",
        },
        {
          icon: "fa-shield-alt",
          title: "避免集中施壓",
          desc: "避免長期固定坐壓或踩踏",
        },
      ],

      process_list: [
        "準備購買證明",
        "提供產品現況",
        "聯繫製床所官方 LINE",
        "產品異常判定",
        "後續服務處理",
      ],

      faq_list: [
        {
          question: "Q1. 10 年保固是整張床墊都有保固嗎？",
          answer: [
            "製床所提供的 10 年結構保固，主要針對床墊的「彈簧結構層」及支撐核心。在正常使用情況下，若發生非人為因素造成的彈簧結構異常、支撐功能失效或結構性損壞，皆屬於保固範圍。",
            "表布層及舒適層（如乳膠、泡棉、棉層等），因個人使用習慣、環境條件及材料特性所產生的正常耗損，不屬於 10 年結構保固範圍。",
          ],
        },
        {
          question: "Q2. 床墊睡久了有身體壓痕，算是保固嗎？",
          answer: [
            "床墊的舒適層會隨著使用時間、人體重量、睡眠姿勢及受壓頻率，逐漸產生貼合身體曲線的使用痕跡，屬於材料正常的物理變化與自然耗損，並不代表床墊結構損壞。",
            "若發現床墊有明顯異常下陷、支撐力失效或疑似彈簧結構損壞，歡迎聯繫製床所，由我們協助確認異常原因及是否符合保固條件。",
          ],
        },
        {
          question: "Q3. 床墊使用一段時間後變軟，是產品瑕疵嗎？",
          answer: [
            "床墊內部的乳膠、泡棉及其他舒適填充材料，會隨著使用時間及受壓頻率產生自然軟化、彈性及貼合感變化，屬於正常使用耗損，並不一定代表產品存在品質瑕疵。",
            "正常的材料軟硬度變化不屬於 10 年結構保固範圍。若床墊出現明顯支撐功能異常，可聯繫製床所協助判定。",
          ],
        },
        {
          question: "Q4. 床墊可以翻面使用嗎？",
          answer: [
            "製床所床墊採單面使用設計，各層材料及結構皆依照特定方向配置，因此請勿將床墊上下翻面使用。",
            "建議定期將床墊進行 180 度頭尾對調，使床墊受力更加均勻，減少長期集中受壓造成的局部耗損。",
            "若因翻面使用或錯誤放置方向造成床墊變形、結構損壞或功能異常，則不屬於 10 年結構保固範圍。",
          ],
        },
        {
          question: "Q5. 床墊發霉可以申請保固嗎？",
          answer: [
            "床墊發霉可能受到室內濕度、通風條件、汗水累積、床架透氣性及日常使用環境等因素影響。",
            "因外在環境或使用、保養不當所造成的受潮、發霉及異味，不屬於 10 年結構保固範圍。",
            "建議保持室內乾燥與空氣流通，搭配適當的床架及透氣型保潔墊使用，並避免床墊長期處於潮濕環境。若發現異常情形，仍可聯繫製床所協助確認原因。",
          ],
        },
        {
          question: "Q6. 睡了之後腰痠背痛，可以申請保固嗎？",
          answer: [
            "每個人的身體狀況、體重、睡眠姿勢及對床墊軟硬度的感受皆有所不同，因此對床墊的舒適度與支撐感也會有所差異。",
            "個人睡感偏好、腰痠背痛、身體不適及睡眠品質變化等醫療或健康相關問題，不屬於 10 年結構保固範圍。",
            "床墊主要提供睡眠時的支撐與舒適承托，並不作為醫療改善、疾病治療或症狀緩解之保證。",
            "若懷疑身體不適與床墊支撐結構異常有關，歡迎聯繫製床所協助確認產品狀況。",
          ],
        },
        {
          question: "Q7. 發現床墊有異常，應該如何處理？",
          answer: [
            "若您在使用床墊的過程中發現異常情形，請先準備以下資料：",
            "1. 原始訂單、購買紀錄或相關付款證明。",
            "2. 購買人姓名及聯絡方式。",
            "3. 床墊整體照片。",
            "4. 異常部位近照。",
            "5. 床架及底部支撐結構照片。",
            "6. 異常情形、發生時間及使用狀況說明。",
            "準備完成後，可透過製床所官方 LINE 或原購買門市提出保固服務申請。我們將依據產品結構、實際使用情況及相關保固條件協助判定，並提供後續處理方式。",
          ],
        },
      ],
    };
  },

  methods: {
    toggleFaq(index) {
      this.activeFaq = this.activeFaq === index ? null : index;
    },
  },
};
</script>
<style>
@import "/assets/scss/index/full_description.scss";
</style>
