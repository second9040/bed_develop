<template lang="pug">
  #latestDiscount.latestDiscount.other_page
    .container
      .main_section
        .container
          .breadcrumb_content
            ul
              li(@click="goto('home')")
                a(href='javascript: void(0)') 首頁
              li 即時優惠
          .row
            .col-md-12
              h2.page_title 即時優惠

              .discount_content_div
                .discount_item(
                  v-for="(discount, index) in discount_list"
                  @click="showDetail(discount)"
                )
                  .img_container
                    img(:src='getImagePath(discount.img)' :alt='discount.title')
                  .text_div
                    h4 {{ discount.title }}
                    p.desc(v-html="truncateText(discount.desc)")
                    
              #pagination.pagination_style.pagination.justify-content-center
                ul.d-flex
                  li
                    a(href='#')  &lt;&lt; 
                  li
                    a(href='#') 1
                  li
                    a.current(href='#') 2
                  li
                    a(href='#') 3
                  li
                    a(href='#') 4
                  li
                    a(href='#') 5
                  li
                    a(href='#') &gt;&gt;
</template>

<script>
import { mapState, mapActions } from "vuex";

const require = (imgPath) => {
  try {
    let check_url = location.href.includes("bed_develop") ? "/bed_develop/" : "";
    const handlePath = imgPath.replace("@", "../.." + check_url);
    return new URL(handlePath, import.meta.url).href;
  } catch (err) {
    console.warn(err);
  }
};

export default {
  name: "latestDiscount",
  data() {
    return {
      discount_list: [
        {
          title: "🎉 加1元．多1件｜一元富始，好運整組帶回家！​",
          desc:
            "年末換新床，連床底也一起換新！​<br>購買指定升級床墊​<br>再加 1 元，床底直接帶回家！ 🛏️​<br><br>🛏️ 新床、新床底、新睡感​<br>🧧 年末換新，好運加倍！​<br><br>年終優惠熱鬧開跑🏃‍➡️🏃‍➡️🏃‍➡️​<br>更多優惠好禮將陸續推出，好康不間斷！​<br>趕快來門市試躺，好眠好運一起帶回家💖​<br><br>※ 活動內容及適用商品依門市現場公告為準​<br>━━━━━━━━━━━━━━━━━━━━​<br><br>📍 忠明門市​<br>☎️ 預約試躺｜04-2320-1861​<br>臺中市北區忠明路234號​<br><br>📍 東山門市​<br>☎️ 預約試躺｜04-2243-1666​<br>臺中市北屯區東山路一段35-2號​<br><br>📬 LINE 線上預約​<br>https://lin.ee/VgThfLUc​<br><br> #製床所 #加1元多1件 #一元富始  #台中床墊 #床組推薦​",
          img: "/assets/images/discount/discount_1151225.jpg",
          img_alt: "加1元．多1件｜一元富始，好運整組帶回家",
          link: "#",
          discount_id: "1151225",
        },
        {
          title: "【睡末總動員】年末換床省一波！",
          desc:
            "年末換新床，好眠迎新年！ <br>製床所推出年末限定優惠，舊床換新、新家入厝，享受換床好康！<br><br>🎁 年末雙重好禮<br><br>① 免費舊床（組）回收 <br>購買符合活動條件的商品，享舊床（組）免費回收服務。<br><br>② 新家入厝現折 $6,888 <br>符合活動資格，購買床組現折 $6,888。<br><br>歡迎預約到店試躺，體驗適合自己的好床！<br><br>三、門市與預約資訊<br><br>製床所｜忠明店 <br>電話：04-2320-1861 <br>地址：臺中市北區忠明路234號<br><br>製床所｜東山店 <br>電話：04-2243-1666 <br>地址：臺中市北屯區東山路一段35-2號<br><br>LINE 線上預約： <br> https://lin.ee/VgThfLUc <br><br> ※ 活動內容、優惠資格及相關服務條件，依製床所門市官方公告為準。<br>",
          img: "/assets/images/discount/discount_1151120.jpg",
          img_alt: "製床所睡末總動員｜台中床墊年末優惠、舊床回收、新家入厝現折6888元",
          link: "#",
          discount_id: "1151120",
        },
        {
          title: "【秋日好眠 × 臺中購物節】",
          desc:
            "【製床所 × 臺中購物節】<br>秋日好眠限定企劃 ‧ 5重好康先開跑！<br><br> ① 買床就送保潔墊<br>② 舊床免費回收(需達指定消費門檻)<br>③ 期間免運費＋免樓層搬運費<br>④ 熱銷石墨烯枕享加購優惠<br>⑤ 登錄臺中購物節活動再抽大獎<br><br>秋日好眠，選一張更懂你的床。🍂<br><br>👉製床所-忠明店<br>預約試躺專線 04-23201861<br>臺中市北區健行里忠明路234號<br><br>👉製床所-東山店<br>預約試躺專線04-22431666<br>臺中市北屯區東山路一段35-2號<br><br>線上預約_https://lin.ee/VgThfLUc<br> 活動內容以製床所門市及臺中購物節官方公告為準。<br> #製床所 #臺中購物節 #台中床墊  #免運費 #imagingmattress",
          img: "/assets/images/discount/discount_1151002.png",
          link: "#",
          discount_id: "1151001",
        },
        {
          title: "聖誕限定超「值」豪禮",
          desc:
            "大吉大利「禮卷」龍厚禮啦!!<br><br> 🐲#好運攏總來 #五福臨門送給你🎉<br><br> #新光三越禮卷 <br> #中友百貨禮卷 <br> #遠百百貨禮卷 <br> 就是要把最好的 #龍厚禮啦.ᐟ.ᐟ<br><br> ⚡我們致力於打造 #客製化夢想床墊<br> 新年立刻擁有一張好床，讓你整年都一路發ᐟ.發ᐟ.發.ᐟ.ᐟ<br> 奉上懶人包 眾多滿額贈💝<br> 🤲現在起—除夕前<br> 👉滿28,888贈<br> #中友百貨2000元禮券<br> 👉滿38,888贈<br> #遠東百貨3000元禮券<br> 👉滿58,888贈<br> #新光三越5000元禮券<br> ※以上活動擇一兌換<br> ※禮卷開放於1/25(四)-2/7(三)間領取<br> #打造夢想床墊~<br> ☎️歡迎來電 04-23201861<br> 🏠門市試躺 #台中市北區忠明路234號<br> 🛍線上選購  https://www.imagingmattress.com/<br> 📲加LINE洽詢 https://lin.ee/KwKuDdB<br> <br> #製床所御品 #台中床墊 #台中床墊推薦 #乳膠床墊 #床墊寢具 #台中獨立筒 #硬式獨立筒 #客製化床墊 #職人手作 #聖誕優惠 #聰明消費 #精打細算",
          img: "/assets/images/discount/discount_1130105.jpg",
          link: "#",
          discount_id: "1130105",
        },
        {
          title: "春遊必備_舒適PLUS",
          desc:
            "夏天太熱睡不著?<br>御柴推薦<br><br>宇宙無敵超級涼感抗暑床墊❄<br>山海最強台灣天然手工竹席❄<br>地表無敵南洋進口天然藤席❄<br><br> <br>不再害怕半夜被熱醒 <br>馬上享受沁涼睡眠品質 <br>就來御品製床所挑選吧！ <br><br>歡迎來電 04-23201861 <br>門市試躺 #台中市北區忠明路234號 Google Map：https://goo.gl/maps/zo6wGTvWbGLQfPeo6 <br>線上選購   <br>#製床所御品 #台中床墊 #台中床墊推薦 #乳膠床墊 #床墊寢具 #台中獨立筒 #硬式獨立筒 #客製化床墊 #職人手作#涼感床墊 #職人手做 #夏夜救星 #台中床墊專賣店",
          img: "/assets/images/discount/discount_1120704.jpg",
          link: "#",
          discount_id: "1120704",
        },
        {
          title: "聖誕限定超「值」豪禮",
          desc:
            "2款床墊任您挑選<br>波浪系列-乳膠薄墊，極致Q彈，不易塌陷，春遊舒適感，全都就交給它。<br>雲朵系列-獨立筒薄墊，高密度獨立筒，互不干擾，極致睡感 怎麼跳都沒問題 !<br> 御柴貼心服務：我們也可以客製化設計喲~尺寸/軟硬度/造型<br>隨心改變 打造夢想床墊~<br>#歡迎來電04-23201861　＃門市試躺 #台中市北區忠明路234號",
          img: "/assets/images/discount/discount_1120221.jpg",
          link: "#",
          discount_id: "1120221",
        },
        {
          title: "聖誕限定超「值」豪禮",
          desc:
            "我們致力於打造 #客製化夢想床墊<br> 新年立刻擁有一張好床，讓你整年都一路發發發<br> 奉上懶人包 眾多滿額贈",
          img: "/assets/images/discount/discount_1130105.jpg",
          link: "#",
          discount_id: "1130105",
        },
        {
          title: "聖誕限定超「值」豪禮",
          desc:
            "聖誕限定超「值」豪禮<br>我們致力於打造 #客製化夢想床墊<br>新年立刻擁有一張好床，讓你整年都一路發發發<br>奉上懶人包 眾多滿額贈",
          img: "/assets/images/discount/discount_1120704.jpg",
          link: "#",
          discount_id: "1120704",
        },
        {
          title: "聖誕限定超「值」豪禮",
          desc:
            "聖誕限定超「值」豪禮<br>我們致力於打造 #客製化夢想床墊<br>新年立刻擁有一張好床，讓你整年都一路發發發<br>奉上懶人包 眾多滿額贈",
          img: "/assets/images/discount/discount_1120221.jpg",
          link: "#",
          discount_id: "1120221",
        },
      ],
    };
  },
  computed: {
    ...mapState(["clickShowCart", "showCartAside", "cart_items"]),
  },
  methods: {
    ...mapActions([
      "toggleCart",
      "countItem",
      "removeItem",
      "validateAmount",
      "changeCartItemAmount",
      "emptyCart",
    ]),
    getImagePath(img) {
      return require(`@/${img}`);
    },
    truncateText(text) {
      if (text.length > 60) {
        text = text.slice(0, 60) + '...<span class="read-more">more</span>';
        // 避免截到 html 標籤
        text = text
          .replace("<...", "...")
          .replace("<b...", "...")
          .replace("<br...", "...");
      }

      return text;
    },
    showDetail(obj) {
      this.$router.push({
        name: "discount_detail",
        state: {
          discount_id: obj.discount_id,
          discount_obj: JSON.stringify(obj),
        },
      });
    },
    goto(page, hash = null) {
      this.$router.push({
        name: page,
        hash: hash,
      });
    },
  },
  mounted() {},
};
</script>

<style scoped>
@import "/assets/scss/common.scss";
@import "/assets/scss/latestDiscount/latestDiscount.scss";
</style>
