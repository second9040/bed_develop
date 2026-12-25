// src/store/productStore.js
import { hard_spring_1, pocket_spring_1, elastic_spring_1, titanium_spring_1, alternating_spring_1, handmade_spring_1, hard_spring_2, hard_spring_3, hard_spring_4, pocket_spring_2, pocket_spring_3, pocket_spring_4, pocket_spring_5 } from '@/data/products/bed';
import { lifted_storage_bed_1, cabinet_storage_bed_1, japanese_style_bed_1, leather_bed_1, leather_headboard_1, wooden_headboard_1, wooden_headboard_2, storage_headboard_1, storage_headboard_2, leather_storage_bed_1, leather_bed_2, leather_bed_3, leather_bed_4, japanese_style_bed_2, storage_headboard_3 } from '@/data/products/bed_set';

export default {
  hard_spring_1, // [bed1] 硬啦超穩｜高碳鋼硬床, tag: ['硬有服貼', '家用型', '高強度串聯', '1cm乳膠', '高碳鋼'], ['hard_and_sticky', 'home_use', 'high_strength_series', '1cm_latex', 'high_carbon_steel']
  pocket_spring_1, // [bed2] 無感翻身 | 硬式獨立筒​, tag: ['偏軟','家用型',	'獨立筒',	'1cm乳膠', '直排式'], ['soft','home_use',	'individual_spring', '1cm_latex', 'straight_through_type]
  elastic_spring_1, // [bed3] Q彈緊實｜Q彈簧, tag: ['軟硬適中', '家用型', '高強度串聯', '2.54cm乳膠', 'Q彈簧'], ['medium_hardness', 'home_use', 'high_strength_series', '2.54cm_latex', 'Q_spring']
  titanium_spring_1, // [bed4] 小奢柔軟｜飯店合金, tag: ['軟有支撐', '家用型', '高強度串聯', '2.54cm乳膠', '飯店合金'], ['soft_with_support', 'home_use', 'high_strength_series', '2.54cm_latex', 'hotel_alloy']
  alternating_spring_1, // [bed5] 夢幻之星床墊-5.08cm乳膠, tag: ['偏軟', '家用型', '獨立筒', '5.08cm乳膠', '蜂巢式'], ['soft', 'home_use', 'individual_spring', '5.08cm_latex', 'honeycomb_style']
  // handmade_spring_1, // 輕雲繚繞薄床墊, tag: ['軟硬適中', '客製(軟硬/尺寸/表布)', '高強度串聯', '2.54cm乳膠', '高碳鋼'], ['medium_hardness', 'customized_h_s_f', 'high_strength_series', '2.54cm_latex', 'high_carbon_steel']
  // hard_spring_2, // 國民舒眠床墊-厚棉襯, tag: ['偏硬', '家用型', '高強度串聯', '厚實棉襯', '高碳鋼'], ['hard', 'home_use', 'high_strength_series', 'thick_cotton_lining', 'high_carbon_steel']
  // hard_spring_3, // 波浪舒眠床墊-2.54乳膠, tag: ['軟硬適中', '家用型', '高強度串聯', '2.54cm乳膠', '高碳鋼'], ['medium_hardness', 'home_use', 'high_strength_series', '2.54cm_latex', 'high_carbon_steel']
  // hard_spring_4, // [bed9] 波浪舒眠床墊-2.54乳膠, tag: ['軟有支撐', '家用型', '高強度串聯', '5.08cm乳膠', '高碳鋼'], ['soft_with_support', 'home_use',	'high_strength_series'	'5.08cm_latex'	'high_carbon_steel']
  // pocket_spring_2, // 國民雲朵床墊-厚棉襯, tag: ['軟硬適中','家用型',	'獨立筒',	'厚實棉襯', '直排式'], ['medium_hardness','home_use',	'individual_spring', 'thick_cotton_lining', 'straight_through_type']
  // pocket_spring_3, // 雲朵舒壓床墊2.54乳膠, tag: ['偏軟','家用型',	'獨立筒',	'2.54cm乳膠', '直排式'], ['soft','home_use',	'individual_spring', '2.54cm_latex', 'straight_through_type']
  // pocket_spring_4, // 柔雲舒壓床墊-5.08乳膠, tag: ['偏軟','家用型',	'獨立筒',	'5.08cm乳膠', '直排式'], ['soft','home_use',	'individual_spring', '5.08cm_latex', 'straight_through_type']
  pocket_spring_5, // [bed13] 穩貼睏飽｜蜂巢獨立筒, tag: ['軟硬適中', '獨立筒'], ['medium_hardness', 'individual_spring']

  lifted_storage_bed_1, // 原廠油壓式掀床-有框版, tag: [油壓式掀床架],[hydraulic_bed_lift]
  cabinet_storage_bed_1, // 雙拼木心板床架-有抽屜, tag: [雙拼式床架],[double_bed_frame]
  japanese_style_bed_1, // 日式實木腳底床架, tag: [日式木腳床架],[Japanese_style_wooden_leg_bed_frame]
  leather_bed_1, // 質感皮面床架(A/B/C款), tag: [雙拼式床架],[double_bed_frame]
  leather_headboard_1, // 質感皮面床頭片(A/B款), tag: [軟墊床頭片],[upholstered_headboard]
  wooden_headboard_1, // 福氣系列床頭片-(木心板), tag: [木質床頭片],[wooden_headboard]
  wooden_headboard_2, // 星芒系列床頭片-(木心板), tag: [軟墊床頭片],[upholstered_headboard]
  storage_headboard_1, // 輕巧書櫃床頭-(木心板), tag: [書架型床頭],[bookshelf_shaped_bedside]
  storage_headboard_2, // 軟墊書櫃床頭-(木心板), tag: [書架型床頭],[bookshelf_shaped_bedside]
  leather_storage_bed_1, // 義式皮革式床組(抽屜), tag: [皮革收納鋼構床組],[leather_storage_steel_bed_set]
  leather_bed_2, // 羊絨雲朵皮革床組, tag: [皮革實木鋼構床組],[leather_solid_wood_steel_structure_bed_set]
  leather_bed_3, // 智慧夜燈澎澎皮革床組, tag: [皮革實木鋼構床組],[leather_solid_wood_steel_structure_bed_set]
  leather_bed_4, // 極簡法式皮革床組, tag: [皮革實木鋼構床組],[leather_solid_wood_steel_structure_bed_set]
  japanese_style_bed_2, // 日式木屐式床架, tag: [日式木腳床架],[Japanese_style_wooden_leg_bed_frame]
  storage_headboard_3, // 貓抓皮收納床頭箱(櫃), tag: [收納床頭櫃],[bookshelf_shaped_bedside]
}
