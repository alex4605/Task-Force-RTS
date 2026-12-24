export interface Vector2D {
  x: number;
  y: number;
}

export type Era = 'era1' | 'era2' | 'era3' | 'era4' | 'era5';

export type ShipType =
  | 'carrier'
  | 'battleship'
  | 'cruiser'
  | 'destroyer'
  | 'submarine'
  | 'patrol_boat'
  | 'lcvp'
  | 'lst'
  | 'lsm_r'
  | 'cve'
  | 'cv63'    // 時代四 偽鷹號 (CV-63 Kitty Hawk) 超級航空母艦
  | 'cg'      // 時代四 貝爾納普級 (CG-26 Belknap) 導向飛彈巡洋艦
  | 'ddg'     // 時代四 亞當斯級 (DDG-2 Charles F. Adams) 導向飛彈驅逐艦
  | 'dd'      // 時代四 福雷斯特·薛曼級 (DD-931 Forrest Sherman) 主力驅逐艦
  | 'ffg'     // 時代四 諾克斯級 (FFG-1052 Knox) 反潛巡防艦
  | 'lph'     // 時代四 硫磺島級 (LPH-2 Iwo Jima) 兩棲直升機突擊艦
  | 'lcm8'    // 時代四 LCM-8 麥克登陸艇
  | 'komar_ptg' // 時代四 蚊子級 (Project 183R Komar) 飛彈快艇
  | 'kashin'  // 時代四 卡辛級 (Project 61 Kashin) 導向飛彈驅逐艦 (全燃氣渦輪)
  | 'riga'    // 時代四 里加級 (Project 50 Riga) 護衛艦 (北越海軍主力旗艦)
  | 'foxtrot' // 時代四 狐步級 (Project 641 Foxtrot) 遠洋長程攻擊潛艇 (10x 533mm魚雷)
  | 'sverdlov' // 時代三 斯維爾德洛夫級 (Project 68bis Sverdlov) 輕巡洋艦
  | 'kynda'    // 時代四 肯達級 (Project 58 Kynda) 導向飛彈巡洋艦
  | 'petya'    // 時代四 別佳級 (Project 159 Petya) 輕型反潛巡防艦
  | 'akizuki'  // 時代一/二 秋月級 (Akizuki) 防空驅逐艦
  | 'chokai'   // 時代一 鳥海號 (Chokai) 重巡洋艦
  | 'kongo'    // 時代二 金剛級 (Kongo) 高速戰艦
  | 'osa'      // 時代四 歐薩級 (Project 205 Osa) 重型飛彈快艇
  // 時代五 (1973-1991 冷戰終局 / 歐戰第三次世界大戰假想) 美軍特遣艦隊
  | 'cvn'          // CVN-68 尼米茲級 (Nimitz) 核動力航空母艦
  | 'cg_tico'      // CG-47 提康德羅加級 (Ticonderoga - 神盾系統 Mk 26/Mk 41)
  | 'cg_virginia'  // CGN-38 維吉尼亞級 (Virginia) 核動力導向飛彈巡洋艦
  | 'dd_spruance'  // DD-963 史普魯恩斯級 (Spruance) 長程反潛驅逐艦
  | 'ddg_kidd'     // DDG-993 紀德級 (Kidd - 提康簡化防空版) 導向飛彈驅逐艦
  | 'ffg_ohp'      // FFG-7 派里級 (Oliver Hazard Perry) 導向飛彈巡防艦
  | 'ssn_la'       // SSN-688 洛杉磯級 (Los Angeles) 攻擊型核潛艦
  | 'bb_iowa_mod'  // BB-61 愛荷華級 (Iowa Modernized 戰斧巡弋飛彈/魚叉/方陣CIWS近代化改裝)
  | 'lpd'          // LPD-4 奧斯汀級 (Austin) 兩棲船塢運輸艦
  | 'lcac'         // LCAC 氣墊登陸載具 (高速兩棲氣墊重載運兵艇)
  // 時代五 OPFOR 蘇聯紅旗北方艦隊 / 波羅的海艦隊
  | 'cvhg_kiev'    // Project 1143 基輔級 (Kiev) 航空巡洋艦 (Yak-38 / P-500 玄武岩)
  | 'cgn_kirov'    // Project 1144 基洛夫級 (Kirov) 重型核動力飛彈巡洋艦 (20x P-700 Granit)
  | 'dd_sovremenny' // Project 956 現代級 (Sovremenny) 導向飛彈驅逐艦 (P-270 白蛉超音速反艦)
  | 'dd_udaloy'    // Project 1155 無畏級 (Udaloy) 大型反潛驅逐艦
  | 'ssgn_oscar'   // Project 949A 奧斯卡級 (Oscar II) 巡弋飛彈核潛艦 (24x P-700 Granit);
  | 'cg_slava'     // Project 1164 Atlant (斯拉瓦級飛彈巡洋艦 · 16 枚 P-500 玄武岩 · S-300F)
  | 'lha_tarawa'   // USS Tarawa (LHA-1) 塔拉瓦級兩棲突擊艦
  | 'pbr'          // Patrol Boat, River Mk II (越戰褐水海軍河川巡邏艇)
  | 'river_gunboat'; // 敵方河川艇: 武裝機帆船 (時代三/四) / Project 1204 Shmel 河川砲艇 (時代五)

export type GroundUnitType =
  | 'usmc_rifle_42'      // 時代一 1942 USMC 陸戰隊步槍排 (春田M1903 / 早期M1加蘭德)
  | 'usmc_rifle_45'      // 時代二 1945 USMC 陸戰隊步槍排 (M1加蘭德 / 巴祖卡 / 火焰噴射器)
  | 'usmc_korea_rifle'   // 時代三 1950-53 USMC 陸戰第1師突擊排 (M1加蘭德 / M20超級巴祖卡)
  | 'us_army_infantry_korea' // 時代三 美國陸軍前線突擊步兵排 (M14/無後座力砲)
  | 'usmc_air_assault_65' // 時代四 1965 USMC 陸戰隊空中突擊排 (M16A1 / M60 / M79 / 垂直機動空降)
  | 'us_army_rifle_platoon_65' // 時代四 美陸軍常規步槍排 (M16A1 / M60 / M79)
  | 'us_army_m113_mech'        // 時代四 M113 裝甲運兵機械化步兵排
  | 'us_army_chaparral_sam'    // 時代四 MIM-72 榭樹 (Chaparral) 履帶防空飛彈車
  | 'usmc_armor_m48'      // 時代四 M48A3 Patton 90mm 主力戰車排
  | 'usmc_ontos_m50'      // 時代四 M50 Ontos 6聯裝106mm無後座力砲反裝甲自走車
  | 'us_m551_sheridan'    // 時代四 M551 謝里登空降突擊偵察車 (152mm 砲射飛彈兩用砲 / 鋁合金車體 / 可空投涉水)
  | 'us_m26_pershing'     // 時代三 M26 潘興重戰車 (90mm M3 · 1950 年 8 月釜山環形防線首批抵韓)
  | 'usmc_lvtp5a1'        // 時代四 LVTP-5A1 兩棲重裝步戰車 (強烈火力支援與灘頭重載突擊)
  | 'usmc_armor_m3'      // 時代一 USMC M3 Stuart 裝甲排
  | 'usmc_armor_m4'      // 時代二 USMC M4A2 Sherman 裝甲排
  | 'us_m4_calliope'     // 時代二 M4A3 Sherman "Calliope" 60聯裝4.5吋火箭車 (MLRS 飽和火箭齊射)
  | 'us_m7_priest'       // 時代二 M7 Priest 牧師式 105mm 自走砲 (SPG · 反砲擊 Counter-Battery)
  | 'us_m44_spg'         // 時代三 M44 155mm 自走榴彈砲 (SPG · 反砲擊 Counter-Battery)
  | 'us_m109_spg'        // 時代四 M109 155mm 自走榴彈砲 (SPG · 反砲擊 Counter-Battery)
  | 'us_m109a3_83'       // 時代五 M109A3 155mm 自走榴彈砲 (SPG · M185 39倍徑 · 反砲擊)
  | 'us_m109a6_paladin'  // 時代六 (1991-2014 · 保留待擴充) M109A6 Paladin 帕拉丁 155mm 數位自走砲
  | 'usmc_patton_m46'    // 時代三 USMC M46 巴頓 (Patton) 90mm主力戰車排
  | 'usmc_howitzer_155'  // 時代三 美軍 M114 155mm 重榴彈砲排
  | 'usmc_duster_m42'    // 時代三 M42 清道夫雙管40mm防空自走砲 (Duster)
  | 'usmc_lvt_42'        // 時代一 USMC LVT-1/2 水牛兩棲機步排
  | 'usmc_lvt_45'        // 時代二 USMC LVT-4 / LVT(A)-4 兩棲火力排
  | 'usmc_lvtp5'         // 時代三 USMC LVT-P5 兩棲重裝步戰排
  | 'usmc_engineer'      // USN Seabees 海軍工兵團 / 戰鬥工兵排 (可闢建新前進野戰機場)
  | 'usmc_artillery_105' // 美軍 M2A1 105mm 砲兵支援排 (遠程榴彈砲群)
  // 時代五 BLUFOR 陸上戰鬥編裝 (1983-1991 高科技冷戰地面戰)
  | 'us_army_rifle_83'    // 時代五 美軍步槍班(83') (M16A2 / M249 班機槍 / AT4 反裝甲火箭)
  | 'usmc_rifle_83'       // 時代五 陸戰步槍班(83') (SMAW火箭筒 / M16A2 / 勇猛搶灘突擊)
  | 'us_dragon_atgm'      // 時代五 反戰車飛彈班 (M47 龍式導引飛彈 - 射程遠精準穿透重裝甲)
  | 'usmc_aav7a1'         // 時代五 AAV-7A1 兩棲突擊載具 (浮渡登陸搶灘 · 搭載Mk19榴彈砲)
  | 'usmc_lav25'          // 時代五 LAV-25 輪型裝甲偵察車 (25mm M242 鏈砲高速機動)
  | 'us_m60a1_rise'       // 時代五 M60A1 RISE (Passive) 主力戰車 (105mm線膛砲 / ERA反應裝甲)
  | 'us_m1ip_abrams'      // 時代五 M1IP 艾布蘭主力戰車 (105mm M68A1 / 複合裝甲 / 燃氣渦輪高速穿插)
  | 'us_m1a1_abrams'     // 時代五 M1A1 艾布蘭 (120mm M256 滑膛砲 · 1985 起 · 沙漠風暴主力)
  | 'us_m198_155'         // 時代五 M198 155mm 牽引重榴彈砲 (雙模砲擊：遠程曲射+直瞄平射坦克殺手)
  | 'usmc_lav_ad'         // 時代六 (1991-2014 · 保留待擴充) LAV-AD 輪型防空車 (25mm格林火神 + 刺針防空飛彈)
  | 'us_m163_vads'        // 時代五 M163 火神防空自走砲 (20mm M61A1 履帶極速密集彈幕)
  | 'us_m2_bradley'       // 時代五 M2 布雷德利裝甲機步戰車 (25mm M242 巨蝮鏈砲 + 雙聯裝 BGM-71 TOW 重型反戰車飛彈)
  | 'us_m270_mlrs'        // 時代五 M270 多管火箭系統 (Steel Rain 鋼鐵之雨 · M39 集束子母彈廣域飽和)
  | 'us_m270_atacms'      // 時代五 MGM-140 ATACMS 陸軍戰術彈道飛彈車 (M57 單一高爆碉堡剋星 · 6500m 點穴要塞)
  | 'us_atacms_nuclear'   // 時代五 MGM-140/Lance 戰術核彈頭 SSM 發射車 (W70 戰術熱核彈頭 · 巨型極限破壞)
  // 美軍各時代增補編裝 (Additional US formations)
  | 'usmc_raider_42'      // 時代一 陸戰隊突擊營 (Marine Raiders: 湯普森 / BAR / 詹森輕機槍)
  | 'usmc_37mm_at'        // 時代一 M3 37mm 反戰車砲班
  | 'us_army_rifle_45'    // 時代二 美陸軍步兵排 (沖繩 · 第7/77/96步兵師)
  | 'usmc_m4a3r3_flame'   // 時代二 M4A3R3「打火機」噴火戰車排 (硫磺島 / 沖繩)
  | 'us_m24_chaffee'      // 時代三 M24 霞飛輕戰車排 (1950 年首批抵韓)
  | 'us_redeye_team'      // 時代四 FIM-43 紅眼 (Redeye) 肩射防空飛彈小組 (1968 起配發陸戰隊與陸軍)
  | 'us_stinger_team'     // 時代五 FIM-92 刺針 (Stinger) 肩射防空飛彈小組
  | 'opfor_sa7_strela'    // 時代四 9K32 箭-2 (SA-7 Grail) 肩射防空飛彈小組 (北越 1972 年起)
  | 'opfor_igla_team'     // 時代五 9K310 針-1 (SA-16 Gimlet) 肩射防空飛彈小組
  | 'usmc_90mm_aa_42'     // 時代一 USMC 第3防衛營 90mm M1 高射砲連 (牽引 · 瓜島韓德森機場防空)
  | 'usmc_40mm_bofors_45' // 時代二 USMC 防空營 40mm M1 波佛斯高射砲 (牽引)
  | 'us_m16_quad50'       // 時代三 M16 四聯裝 .50 半履帶防空車「絞肉機」
  | 'us_m113_acav'        // 時代四 M113 ACAV 裝甲騎兵突擊車 (三挺機槍與防盾)
  | 'us_m107_175'         // 時代四 M107 175mm 自走加農砲 (32 km)
  | 'us_hmmwv_tow'        // 時代五 M966 悍馬 TOW 反戰車飛彈車
  | 'us_avenger'          // 時代五 M1097 復仇者 刺針防空車 (1990 起)
  // 盟軍地面部隊 (Allied ground forces, AI-controlled)
  | 'cw_infantry_ww2'     // 時代一/二 澳洲第2帝國軍步兵排 (歐文衝鋒槍 / 布倫機槍)
  | 'au_matilda'          // 時代一/二 澳軍瑪蒂達 II 步兵戰車 (新幾內亞 / 婆羅洲)
  | 'rok_infantry_50'     // 時代三 南韓陸軍步兵排
  | 'cw_infantry_50'      // 時代三 大英國協第1師步兵排 (格洛斯特團 / 布倫機槍)
  | 'cw_centurion'        // 時代三 百夫長 Mk 3 戰車排 (第8皇家愛爾蘭驃騎兵)
  | 'rok_marine_65'       // 時代四 南韓海軍陸戰隊青龍部隊排
  | 'arvn_ranger_65'      // 時代四 越南共和國陸軍遊騎兵排
  | 'au_rar_65'           // 時代四 澳洲皇家步兵團排 (第1特遣隊 · L1A1 SLR)
  | 'arvn_m41'            // 時代四 越南共和國陸軍 M41A3 華克猛犬輕戰車排
  | 'frg_infantry_83'     // 時代五 西德聯邦國防軍裝甲擲彈兵排 (G3 / MG3)
  | 'frg_marder'          // 時代五 黃鼠狼 1A3 步兵戰車 (20mm + 米蘭飛彈)
  | 'frg_leopard2'        // 時代五 豹 2A4 主力戰車 (120mm Rh)
  | 'uk_challenger1'      // 時代五 英國挑戰者 1 主力戰車 (120mm L11)
  | 'uk_warrior'          // 時代五 英國武士步兵戰車 (30mm 拉登砲)
  | 'nz_infantry_43'        // 時代一 紐西蘭第3師步兵排 (所羅門群島 · 布倫機槍)
  | 'fj_commando_43'        // 時代一 斐濟突擊隊叢林偵搜排 (所羅門群島)
  | 'cw_25pdr'              // 時代一至三 大英國協 25 磅野戰砲連 (QF 25-pounder)
  | 'au_commando_45'        // 時代二 澳洲第2/x 獨立突擊中隊 (婆羅洲)
  | 'ph_guerrilla_45'       // 時代二 菲律賓美軍游擊隊 (USAFIP-NL) 排
  | 'au_matilda_frog'       // 時代二 澳軍瑪蒂達「青蛙」噴火戰車排 (婆羅洲)
  | 'tr_infantry_50'        // 時代三 土耳其旅步兵排 (軍隅里 · 刺刀衝鋒)
  | 'rok_m36'               // 時代三 南韓陸軍 M36 傑克森驅逐戰車排 (90mm)
  | 'rok_tiger_65'          // 時代四 南韓陸軍首都師「猛虎部隊」排
  | 'au_centurion_68'       // 時代四 澳洲第1裝甲團 百夫長 Mk 5/1 戰車排
  | 'arvn_m113_acav'        // 時代四 越南共和國陸軍 M113「綠龍」裝騎排
  | 'nz_l5_pack'            // 時代四 紐西蘭皇家砲兵第161砲兵連 L5 105mm 山砲
  | 'frg_gepard'            // 時代五 西德獵豹式 35mm 自走防空砲 (Flakpanzer Gepard)
  | 'frg_m109g'             // 時代五 西德 M109G 155mm 自走榴彈砲連
  | 'sof_coastwatcher_42'     // 時代一 SOF 澳紐海岸監視員偵搜組 (費迪南行動 · 無線電預警)
  | 'sof_alamo_scouts_45'     // 時代二 SOF 第6軍阿拉莫偵察隊 (卡巴納圖安突襲)
  | 'sof_udt_45'              // 時代二 SOF 海軍水下爆破隊 UDT (灘頭障礙爆破)
  | 'sof_ranger_50'           // 時代三 SOF 第8軍遊騎兵連 (滲透突擊)
  | 'sof_udt_50'              // 時代三 SOF UDT-1 水下爆破隊 (韓國海岸鐵路爆破)
  | 'sof_seal_65'             // 時代四 SOF 海豹第一分隊 (湄公河三角洲)
  | 'sof_macv_sog_65'         // 時代四 SOF MACV-SOG 跨境偵察小組 (RT)
  | 'sof_force_recon_83'      // 時代五 SOF 陸戰隊武裝偵察排 (Force Recon)
  | 'sof_seal_83'             // 時代五 SOF 海豹第四分隊 (格瑞那達)
  | 'sof_ranger_83'           // 時代五 SOF 第75遊騎兵團排 (緊急狂怒行動)
  | 'opfor_ija_hmg_42'        // 時代一/二 日軍九二式重機槍隊
  | 'opfor_ija_takasago_42'   // 時代一/二 高砂義勇隊 (臺灣原住民叢林斥候)
  | 'opfor_ija_47mm_at'       // 時代一/二 日軍一式機動四十七粍速射砲
  | 'opfor_ija_kami'          // 時代一/二 特二式內火艇「カミ」水陸戰車
  | 'opfor_ija_banzai_45'     // 時代二 日軍挺身斬込隊 (刺突爆雷)
  | 'opfor_pva_infantry_50'   // 時代三 中國人民志願軍步兵排 (棉衣 · 衝鋒號)
  | 'opfor_zis3_76'           // 時代三 ZiS-3 76mm 師屬加農砲連
  | 'opfor_su76m'             // 時代三 SU-76M 自走突擊砲排
  | 'opfor_vc_guerrilla_65'   // 時代四 越共地方游擊隊 (黑衣 · 斗笠)
  | 'opfor_rpg_team_65'       // 時代四 北越 B-40/B-41 火箭筒組
  | 'opfor_m46_130mm'         // 時代四 M-46 130mm 加農砲連 (射程壓制美軍砲兵)
  | 'opfor_dshk_aa'           // 時代四 DShK 12.7mm 防空機槍陣地
  | 'opfor_spetsnaz_83'       // 時代五 蘇軍 GRU 特種偵察排 (Spetsnaz)
  | 'opfor_bmd1'              // 時代五 蘇軍空降兵 BMD-1 傘兵戰車排
  | 'opfor_btr70'             // 時代五 蘇軍摩步 BTR-70 輪型裝甲運兵車排
  | 'opfor_t64b'              // 時代五 蘇軍 T-64B 主力戰車排
  | 'cw_bren_carrier'         // 時代一至三 大英國協通用載具 (布倫機槍運載車)
  | 'au_vickers_mg_45'        // 時代二 澳軍維克斯重機槍排
  | 'cw_churchill_50'         // 時代三 第7皇家坦克團 邱吉爾鱷魚戰車排
  | 'gr_infantry_50'          // 時代三 希臘遠征軍斯巴達營步兵排
  | 'fr_infantry_50'          // 時代三 法國營步兵排 (砥平里)
  | 'th_cobra_67'             // 時代四 泰國皇家志願團「女王眼鏡蛇」排
  | 'arvn_m48a3'              // 時代四 越南共和國陸軍 M48A3 戰車排 (第20戰車團)
  | 'au_sasr_66'              // 時代四 澳洲特種空勤團巡邏隊 (SASR)
  | 'nl_leopard1'             // 時代五 荷蘭第1軍 豹1V 戰車排
  | 'nl_infantry_83'          // 時代五 荷蘭第1軍 機械化步兵排
  | 'frg_jaeger_83'             // 時代五 西德獵兵營 獵兵排 (輕步兵 · G3 / MG3 / MILAN)
  | 'frg_heimatschutz_83'       // 時代五 西德國土防衛軍 (Heimatschutz) 防衛排
  | 'fr_infantry_83'            // 時代五 法國第2軍 機械化步兵排 (VAB · FAMAS · MILAN)
  | 'fr_amx30b2'                // 時代五 法國第2軍 AMX-30B2 戰車排
  | 'uk_infantry_83'            // 時代五 英國萊茵軍團 機械化步兵排 (FV432 · SLR / L7 GPMG)
  | 'arvn_rfpf_65'              // 時代四 越南共和國地方軍/民團 (RF/PF) 排
  | 'opfor_nlf_main_force_65'   // 時代四 越南南方民族解放陣線 (越共) 主力營 排
  | 'rok_police_50'             // 時代三 大韓民國警察 戰鬥警察大隊 排
  | 'opfor_kpa_infantry_50'     // 時代三 朝鮮人民軍 步兵排 (PPSh-41 / DP-28)
  | 'opfor_ija_type92_70'       // 時代一/二 九二式步兵砲 (70mm 大隊砲 · 日軍步兵大隊制式直協火砲)
  | 'opfor_ija_type98_aa'       // 時代一/二 九八式高射機關砲 (20mm 野戰防空 · 陸軍制式)
  | 'opfor_bm13_katyusha'       // 時代三 BM-13 喀秋莎 132mm 多管火箭 (志願軍 / 人民軍火箭砲師)
  | 'us_armor_m4a3e8'           // 時代三 M4A3E8「Easy Eight」薛曼 (76mm · HVSS · 韓戰美軍數量最多的戰車)
  | 'si_scouts_42'              // 時代一 所羅門群島保衛隊 土著偵察兵 (Clemens 偵察隊)
  | 'opfor_giyutai_45'          // 時代二 國民義勇隊 (在留邦人 / 地區義勇隊 · 竹槍、三八式、手榴彈)
  | 'sof_lrrp_65'               // 時代四 美陸軍 長程偵察巡邏隊 (LRRP · 第75遊騎兵團前身)
  | 'opfor_rail_troops_83'      // 時代五 蘇軍 鐵道兵 (Железнодорожные войска) 搶修/警衛排
  | 'opfor_mvd_vv_83'           // 時代五 蘇聯內務部 內衛部隊 (ВВ МВД) 後方警備排
  | 'frg_luchs'               // 時代五 西德山貓式 8x8 裝甲偵察車
  | 'uk_sas_83'               // 時代五 英國第22特種空勤團 (SAS) 巡邏隊
  | 'usmc_paramarine_42'      // 時代一 陸戰隊第1傘兵營 傘兵排 (Paramarines)
  | 'us_airborne_45'          // 時代二 美陸軍空降傘兵排 (第11空降師 / 第503傘兵團)
  | 'us_airborne_50'          // 時代三 第187空降團戰鬥群 傘兵排
  | 'us_airborne_65'          // 時代四 第173空降旅 傘兵排
  | 'us_airborne_83'          // 時代五 第82空降師 傘兵排
  | 'us_cav_air_assault_65'   // 時代四 第1騎兵師(空中機動) 空中突擊排
  | 'us_m1a1_pack_75'         // 時代二/三 M1A1 75mm 空降山砲排 (傘降綑包)
  | 'us_m102_105'             // 時代四/五 M102 105mm 空降輕型榴彈砲排
  | 'usmc_mortar_81_42'       // 時代一/二 M1 81mm 迫擊砲排 (陸戰隊營屬武器連)
  | 'us_mortar_42in_45'       // 時代二 M2 4.2吋 化學迫擊砲連 (陸軍化學迫擊砲營 · 沖繩)
  | 'usmc_mortar_42in_50'     // 時代三 M2 4.2吋 重迫擊砲連 (團屬)
  | 'usmc_mortar_81_65'       // 時代四 M29 81mm 迫擊砲排
  | 'us_m106_65'              // 時代四 M106 4.2吋 自走迫擊砲 (M113 底盤)
  | 'usmc_mortar_m252_83'     // 時代五 M252 81mm 迫擊砲排
  | 'us_m106a2_83'            // 時代五 M106A2 107mm 自走迫擊砲
  | 'uk_milan_team'         // 時代五 英國萊茵軍團 MILAN 反戰車飛彈組
  // OPFOR 歷史各時代守軍
  | 'opfor_infantry_42'  // 時代一 日軍海軍特別陸戰隊步槍排 (SNLF)
  | 'opfor_infantry_45'  // 時代二 日軍要塞守備步兵排 / 萬歲突擊排 (Late-war IJA)
  | 'opfor_hummel'       // 時代二 Sd.Kfz. 165 Hummel 野蜂式 150mm 自走砲 (SPG · 反砲擊)
  | 'opfor_coldwar_infantry' // 時代三 遠東聯軍突擊步兵連 (PPSh-41衝鋒槍 / RPG-2)
  | 'opfor_su100'        // 時代三 SU-100 / ISU-152 突擊自走砲 (SPG · 反砲擊)
  | 'opfor_vietnam_sapper' // 時代四 敵軍精銳特工爆破連 (AK-47 / RPG-7 / Sapper)
  | 'opfor_2s3'          // 時代四 2S3 Akatsiya 金合歡 152mm 自走榴彈砲 (SPG · 反砲擊)
  | 'opfor_pt76_amphib'   // 時代四 PT-76 水陸兩棲輕戰車排
  | 'opfor_t54_tank'      // 時代四 T-54/55 100mm主力戰車排
  | 'opfor_zsu23_shilka'  // 時代四 ZSU-23-4 石勒喀河 4聯裝雷達導引防空自走砲
  | 'opfor_zu23_aa'       // 時代四 ZU-23-2 雙管防空砲陣地
  | 'opfor_mortar_platoon' // 迫擊砲排
  | 'opfor_ija_knee_mortar_42' // 時代一/二 八九式重擲彈筒班 (膝射迫擊砲)
  | 'opfor_ija_mortar_320_45'  // 時代二 九八式臼砲 320mm (硫磺島 · 沖繩)
  | 'opfor_kpa_mortar_120_50'  // 時代三 朝鮮人民軍 PM-38 120mm 迫擊砲連
  | 'opfor_pva_mortar_82_50'   // 時代三 中國人民志願軍 82mm 迫擊砲排
  | 'opfor_vc_mortar_60_65'    // 時代四 越共 60mm 迫擊砲組
  | 'opfor_pavn_mortar_82_65'  // 時代四 越南人民軍 82mm 迫擊砲排
  | 'opfor_pavn_mortar_120_65' // 時代四 越南人民軍 120mm 重迫擊砲連
  | 'opfor_2b14_mortar_83'     // 時代五 蘇軍 2B14 托盤 82mm 迫擊砲排
  | 'opfor_2s9_nona_83'        // 時代五 蘇軍空降兵 2S9 Nona-S 120mm 自走迫擊砲
  | 'opfor_infantry_ambush' // 隱蔽坑道突擊衝鋒部隊
  | 'opfor_type95_tank'    // 敵軍九五式輕戰車小隊
  | 'opfor_type97_tank'    // 敵軍九七式改中戰車中隊
  | 'opfor_t34_85'         // 時代三 T-34/85 突擊裝甲排
  | 'opfor_is3_heavy'      // 時代三 IS-3 重戰車突擊排 (122mm巨砲)
  | 'opfor_s60_flak'       // 時代三 S-60 57mm 雷達導引防空連
  | 'opfor_ks19_heavy'     // 時代三 KS-19 100mm 重高射砲連
  | 'opfor_field_artillery' // 敵軍機動野戰砲兵連 (機動砲兵陣地)
  // 時代五 OPFOR 蘇聯摩托化近衛軍裝甲部隊
  | 'opfor_motor_rifle_83' // 時代五 蘇軍摩托化近衛步槍連 (AK-74 / RPG-7V / PKM機槍)
  | 'opfor_bmp2'           // 時代五 BMP-2 履帶步兵戰車 (30mm 2A42機砲 / 9M113 競賽反戰車飛彈)
  | 'opfor_t72b'           // 時代五 T-72B 主力戰車 (125mm 2A46M 滑膛砲 / 接觸-1 ERA 反應裝甲)
  | 'opfor_t80b'           // 時代五 T-80B 燃氣渦輪主力戰車 (125mm砲射 9M112 眼鏡蛇導引飛彈)
  | 'opfor_2s1'            // 時代五 2S1 石竹 122mm 自走榴彈砲 (雙模砲擊：遠程曲射+直瞄穿甲)
  | 'opfor_2s19'           // 時代五 2S19 Msta-S 姆斯塔 152mm 自走榴彈砲 (SPG · 自動反砲擊)
  | 'opfor_tunguska'       // 時代五 2S6 通古斯卡 彈砲合一防空系統 (雙聯30mm砲 + 8x 9M311飛彈)
  | 'opfor_strela10'       // 時代五 9K35 箭-10 履帶防空飛彈車 (9M37M 紅外光學尋標飛彈)
  | 'opfor_bm21_grad'      // 時代五 BM-21 冰雹 122mm 多管火箭自走砲 (40聯裝 9M22U 飽和火箭齊射)
  | 'opfor_bm27_uragan'    // 時代五 BM-27 颶風 220mm 重型多管火箭系統 (16聯裝重型破片反砲兵打擊)
  | 'opfor_scud_tel'       // 時代五 9K72 飛毛腿-B 重型輪型自走戰術彈道飛彈發射車 (Scud-B TEL)
  | 'opfor_scud_nuclear'   // 時代五 9K72 核飛毛腿重型戰術核彈道飛彈車 (Nuclear Scud TEL)
  // 時代四 & 時代五 華約/蘇聯史實野戰防空自走砲與機動防空飛彈連 (Historical Warsaw Pact SAM & Field SPAAG)
  | 'opfor_zsu57_2'        // 時代四 ZSU-57-2「雙管57」履帶重型自走防空砲 (雙聯 S-68 57mm 高射砲)
  | 'opfor_sa6_kub'        // 時代四 2K12 立方體 (SA-6 Gainful) 三聯裝履帶中程防空飛彈車 (3M9 半主動雷達)
  | 'opfor_sa9_strela1'    // 時代四 9K31 箭-1 (SA-9 Gaskin) BRDM-2 四聯裝輪型野戰紅外線防空車
  | 'opfor_sa8_osa'        // 時代五 9K33 黃蜂 (SA-8 Gecko) 6x6 水陸兩棲獨立防空飛彈車 (自帶搜索/照射雷達)
  | 'opfor_sa11_buk'       // 時代五 9K37 山毛櫸 (SA-11 Gadfly) 履帶四聯裝中程多目標防空飛彈車 (9M38)
  | 'opfor_sa15_tor'       // 時代五 9K330 道爾 (SA-15 Gauntlet) 垂直發射野戰防空/反飛彈戰車 (攔截戰機與來襲飛彈)
  | 'opfor_btr_zd';        // 時代五 BTR-ZD「喀嚓」空降兵履帶雙管 23mm + SA-7 防空自走砲

export interface GroundTerrainInfo {
  /** Terrain name, e.g. 叢林 / 水稻田 / 市街. */
  name: string;
  /** Height above sea level (m). */
  elevationM: number;
  onRoad: boolean;
  /** Speed multiplier for this unit here. */
  move: number;
  /** Spotting-range multiplier: how close an enemy must be to see it. */
  concealment: number;
  /** Multiplier on damage from air attack (canopy). */
  airDamage: number;
  /** Deep river: vehicles need a bridge. */
  deepRiver: boolean;
}

export interface GroundUnit {
  /** Allied rear-area patrol raised at a captured point: hunts downed enemy airmen, otherwise patrols round its post. */
  rearPatrol?: { home: Vector2D; post: string };
  id: string;
  type: GroundUnitType;
  name: string;
  side: ShipSide;
  era: Era;
  pos: Vector2D;
  vel: Vector2D;
  heading: number;
  speed: number;
  maxSpeed: number;
  health: number;
  maxHealth: number;
  armor: number;
  range: number;
  damage: number;
  cooldown: number;
  reloadTime: number;
  order: UnitOrder;
  embarkedInShipId?: string; // If embarked aboard LCVP or LST
  isAmphibious?: boolean;   // LVT can traverse both water and land!
  isBanzaiCharging?: boolean;
  isDestroyed: boolean;
  // 陸軍雙參數系統 (Dual Parameters System)
  organization: number;       // 組織度 0-100% (反映士氣、組織完整度與回應指揮作戰能力)
  maxOrganization: number;    // 最大組織度 (通常為 100)
  strength: number;           // 建制度 0-100% (反映武器與人員完好狀況)
  maxStrength: number;        // 最大建制度 (通常為 100)
  isSupplied?: boolean;       // 全島補給線是否連通 (需島上有運作中港口或基石)
  isSurrendered?: boolean;    // 是否已繳械投降 (組織度歸零遭包圍觸發)
  disorganized?: boolean;     // 混亂狀態 (組織度 < 20%)
  isNPCAlliedFrontline?: boolean; // 時代三 美國陸軍自動前線進攻部隊
  echelon?: 'platoon' | 'company' | 'battery' | 'battalion'; // NATO APP-6 編制階級標記
  isInUrbanCover?: boolean; // 處於城市/城鎮/定居點掩體內 (空襲減傷70%、步火減傷50%)
  /** 散兵坑: dig-in progress 0..1 (1 = dug in, cannot move until it climbs out). */
  foxhole?: number;
  /** Cover from field works this tick: inside a friendly trench or dug into its own foxhole. */
  fieldCover?: 'trench' | 'foxhole';
  /** Speed factor from a hostile obstacle belt it is crossing (1 = clear). */
  obstacleSlow?: number;
  // 漸進式火力壓制系統 (Progressive Suppression System: 0~100%, 30%~80% 移速懲罰)
  suppression?: number; // 0 to 100%
  suppressionTimer?: number; // 遭火力射擊倒數
  isPinned?: boolean; // suppression > 65 (減速50%~80%)
  // 雙模砲兵打擊 (Dual-Mode Artillery: 直瞄平射 < 700m vs 遠程曲射 > 700m)
  isArtillery?: boolean;
  artilleryMode?: 'bombardment' | 'direct_fire';
  // 跨時代自走砲 (SPG) 與反砲擊 (Counter-Battery Fire)
  isSPG?: boolean;
  isCounterBatteryFiring?: boolean;
  isNuclearTEL?: boolean;
  isMLRS?: boolean;
  /** What the ground under the unit does to it (refreshed every tick; shown in the unit panel). */
  terrainInfo?: GroundTerrainInfo;
  /** Special forces: seconds left visible after firing. */
  revealTimer?: number;
  /** Special forces: currently placing charges on an installation. */
  sabotaging?: boolean;
  /** Allied garrison post (a captured stronghold) this unit holds. */
  holdPost?: Vector2D;
  /** Terrain route for AI movement that is not a standing order (chases, charges). */
  route?: Vector2D[];
  routeIdx?: number;
  routeGoal?: Vector2D;
  routeAge?: number;
  /** Seconds spent crawling (river, swamp) on a straight-line fallback; triggers a re-plan. */
  routeStuck?: number;
}

export type ShipSide = 'player' | 'enemy' | 'neutral' | 'allied';

export interface Turret {
  relX: number;
  relY: number;
  caliber: string;
  range: number;
  cooldown: number;
  reloadTime: number;
  barrelCount: number;
  angle: number;
  damage: number;
}

export type UnitOrderType = 'idle' | 'move' | 'attack' | 'patrol' | 'rtb' | 'escort';

export interface UnitOrder {
  type: UnitOrderType;
  targetPos?: Vector2D;
  targetId?: string;
  patrolOrigin?: Vector2D;
  /** CAP area dragged out by the player: the patrol flies its edge and engages only what enters it. */
  patrolBox?: { x0: number; y0: number; x1: number; y1: number };
  waypoints?: Vector2D[];
  activeWaypointIndex?: number;
  pendingUnload?: boolean;
  pendingSonobuoyPos?: Vector2D;
  /** A terrain route has been planned for this order (ground units). */
  routed?: boolean;
  /** Riverine craft following a river channel (naval/riverine.ts). */
  riverine?: boolean;
}

export interface ShipArmamentSpec {
  name: string;
  count: string;
  type: 'main' | 'secondary' | 'aa' | 'torpedo' | 'asw';
  desc?: string;
}

export interface GunRoe {
  ships: boolean;
  installations: boolean;
  ground: boolean;
}

/** Plan-view layout of a small combatant: hull form, deckhouse, torpedo tubes, missile canisters. */
export interface SmallCraftPlan {
  hull: 'planing' | 'displacement' | 'hydrofoil' | 'wooden';
  /** Deckhouse: centre x and length as fractions of the boat's length. */
  house: [number, number];
  tubes?: number;
  canisters?: number;
  /** Depth-charge racks or mine-sweeping gear at the stern. */
  stern?: 'racks' | 'sweep';
  deck?: string;
}

export interface Ship {
  id: string;
  name: string;
  /** Lifeguard station: an area this ship patrols, picking up every airman or survivor in the water there. */
  sarZone?: { x0: number; y0: number; x1: number; y1: number };
  /** The raft the ship is steaming for on its lifeguard station. */
  sarTargetId?: string;
  /** Headway watchdog on a move order: best distance to the current waypoint, seconds without gain, failures. */
  navWatch?: { wp: number; best: number; t: number; fails: number };
  /** Last stretch to a destination (x, y): shortest lane left so far, seconds without gain. */
  lastStretch?: { x: number; y: number; best: number; t: number };
  /** Small-craft plan for boats drawn by the generic small-craft drawer (PT boats, gunboats, hydrofoils...). */
  craft?: SmallCraftPlan;
  codeName?: string;
  type: ShipType;
  side: ShipSide;
  era: Era;
  pos: Vector2D;
  vel: Vector2D;
  heading: number;
  targetHeading: number;
  speed: number;
  targetSpeed: number;
  maxSpeed: number;
  turnRate: number;
  length: number;
  width: number;
  health: number;
  maxHealth: number;
  armor: number;
  turrets: Turret[];
  detailedArmaments?: ShipArmamentSpec[];
  torpedoCooldown?: number;
  torpedoReloadTime?: number;
  hasTorpedoes?: boolean;
  hasDepthCharges?: boolean;
  depthChargeCooldown?: number;
  hasHedgehog?: boolean; // 前拋式反潛武器 (刺蝟砲 / Squid / Limbo / Bofors 375mm)
  aheadThrower?: 'hedgehog' | 'squid' | 'limbo' | 'bofors375' | 'rbu';
  hedgehogCooldown?: number;
  isFlagship?: boolean;
  isSunk: boolean;
  sinkProgress: number;
  /** Seconds since the ship went down: fires die out once she is under, the oil slick lingers then thins. */
  sunkTime?: number;
  wakePoints: { x: number; y: number; life: number; width: number }[];
  order: UnitOrder;
  flakCooldown: number;
  flakRange: number;
  isSubmerged?: boolean;
  detectionRange: number;
  sonarRange?: number;
  isSpotted?: boolean;
  spottedTimer?: number;
  isSpottedByEnemy?: boolean;
  enemySpottedTimer?: number;
  subVariant?: 'uboat' | 'ijn_sub' | 'whiskey' | 'zulu' | 'foxtrot' | 'victor3' | 'akula' | 'oscar2' | 'ssn_la' | 'kilo';
  repathCooldown?: number;
  battery?: number; // 柴電潛艦電池電量 (0-1)：水下高速航行急速耗電，呼吸管航行充電
  rbuCooldown?: number; // 敵艦反潛火箭 / 深水炸彈再裝填
  /** River craft: the reach it patrols, and seconds until it re-plans its patrol or chase. */
  riverHome?: Vector2D;
  riverReplan?: number;
  /** Seconds the player still has an enemy river boat in sight (canopy hides it otherwise). */
  riverSpotted?: number;
  /** Seconds a river boat stays revealed after firing (muzzle flash, tracer, noise). */
  riverReveal?: number;
  /** Health at the last AI tick, to notice being fired on. */
  riverLastHealth?: number;
  /** Player already told this ship was stopped by shoal water. */
  shoalWarned?: boolean;
  isSnorkeling?: boolean;
  diveTimer?: number; // 緊急下潛剩餘秒數：仍浮在水面、可被砲火與航彈攻擊
  belowLayer?: boolean; // 潛艦潛入溫躍層下方：水面艦艦殼聲納大幅失效
  layerTimer?: number;
  aswHunting?: boolean; // 護航艦自動減速反潛搜索中
  evadeTimer?: number; // 潛艦規避機動剩餘秒數
  evadeHeading?: number;
  datumPos?: Vector2D; // 最後已知位置 (Datum)：失去接觸後的搜索中心
  datumAge?: number; // 呼吸管航行 / 上浮充電中：噪音大增且可被雷達發現
  navAvoidSide?: number; // 繞行陸地時記住的轉向側 (+1 右 / -1 左)，避免左右抖動
  navCheckPos?: Vector2D; // 進度檢查點：一段時間未前進即判定受困並重新規劃航線
  navCheckTimer?: number;
  navStuck?: boolean;
  carrierPlanes?: {
    ready: Record<string, number>;
    hangar: Record<string, number>;
    maxPerType: Record<string, number>;
  };
  /**
   * Main-battery rules of engagement (player ships): which targets entering gun range are engaged
   * without an order. Absent = ships only (the default); an explicit attack order always fires.
   */
  gunRoe?: GunRoe;
  /** Troops aboard a reinforcement run (Tokyo Express): landed on the nearest contested coast. */
  troopLanding?: { units: { type: GroundUnitType; name: string }[]; landed?: boolean; beach?: Vector2D; islandId?: string };
  /** A surface combatant's own aircraft: catapult floatplanes or a helicopter deck (see shipAviation.ts). */
  flightDeck?: 'floatplane' | 'helicopter';
  aviationFitted?: boolean;
  /** AI: seconds until the ship next considers launching its aircraft. */
  shipAirTimer?: number;
  embarkedUnitIds?: string[];
  /** Allied ships on a scripted task (beach landing) steer by AlliedOps, not the surface-action AI. */
  alliedTask?: 'landing';
  /** Tank landing ships: deck space and berths in use, for the selection panel. */
  holdNote?: string;
  cargoCapacity?: number;
  rocketCooldown?: number;
  isTokyoExpress?: boolean;
  // 艦體沉沒、斷裂兩截與彈藥庫殉爆狀態 (Ship Sinking, Splitting & Magazine Detonation)
  isBrokenInTwo?: boolean;
  breakProgress?: number; // 0 to 1
  bowAngleOffset?: number; // 艦首下沉或偏轉角度
  sternAngleOffset?: number; // 艦尾翹起或偏轉角度
  breakLineOffset?: number; // 斷裂線相對艦身中心位置 (例如 -0.05 煙囪/艦橋後方)
  magazineDetonated?: boolean;
  magazineFlashTimer?: number;
  // 雙重生命條系統 (Dual Health Bars): 武器指管系統 (WCS) 與 人員艦體狀態 (HCI)
  weaponControlHealth?: number;
  maxWeaponControlHealth?: number;
  hullCrewHealth?: number;
  maxHullCrewHealth?: number;
  // 時代四/時代五 導向飛彈艦與兩棲母艦擴充 (SAM, CIWS, Harpoon & Amphibious)
  hasSAM?: boolean;
  samCooldown?: number;
  samRange?: number;
  samModel?: string;
  maxSAMs?: number;
  readySAMs?: number;
  isAmphibious?: boolean;
  // 艦載 ASROC 反潛火箭與 Mk 32 艦側三聯裝魚雷管 (Shipboard ASROC & SVTT)
  hasASROC?: boolean;
  asrocCooldown?: number;
  asrocRange?: number;
  maxASROC?: number;
  readyASROC?: number;
  hasSVTT?: boolean;
  hasVLASROC?: boolean; // Mk 41 垂直發射 ASROC (1993 起服役)
  standoffAswWeapon?: 'ASROC' | 'Ikara' | 'Malafon' | 'VL-ASROC';
  svttCooldown?: number;
  /** 電磁管制: radars off (no ESM signature, no radar picture); broken automatically when missiles close in. */
  emcon?: boolean;
  /** Decoy launcher rounds left (chaff / IR) and noisemakers / MOSS left. */
  decoyChaff?: number;
  decoyIr?: number;
  noisemakers?: number;
  mossLeft?: number;
  /** Towed torpedo decoy streamed. */
  nixieOut?: boolean;
  decoyCooldown?: number;
  // 近迫防空彈幕與反艦飛彈警報冷卻 (Point Defense AAA Barrage & Alarm)
  pointDefenseCooldown?: number;
  // 時代五 CIWS 近迫防衛與反艦飛彈系統 (Era 5 CIWS & Anti-Ship Missiles)
  hasCIWS?: boolean;
  ciwsCooldown?: number;
  ciwsRange?: number;
  ciwsType?: 'phalanx' | 'ak630';
  ciwsMounts?: number; // 獨立射控 CIWS 砲座數量 (Iowa: 4座, Tico: 2座, Kirov: 8座)
  ciwsTargetId?: string; // 史實單一閉環射控追瞄鎖定中的反艦飛彈 ID (一次打一顆)
  hasHarpoon?: boolean;
  harpoonCooldown?: number;
  harpoonRange?: number;
  readyHarpoons?: number;
  maxHarpoons?: number;
  ashmReady?: number; // 敵艦反艦飛彈發射架剩餘彈數 (P-15 / P-270 / P-500 / P-700)
  ashmType?: 'harpoon' | 'exocet_mm40' | 'exocet_mm38';
  hasGranit?: boolean;
  granitCooldown?: number;
  readyGranit?: number;
  maxGranit?: number;
  // 時代五神盾區域防空作戰系統 (Aegis Combat System & SM-2MR)
  hasAegis?: boolean;
  aegisChannels?: number;
  // 時代一至時代五友軍水面作戰群 (Allied SAG) 與現代艦砲防空
  isAlliedSAG?: boolean;
  alliedSAGName?: string;
  hasModernNavalGunAA?: boolean;
  navalGunAACooldown?: number;
}

export type AircraftPayloadType =
  | 'clean_guns'          // Machine guns / Pure Air Superiority
  | 'hvar_rockets'        // HVAR 5" Air-to-Surface Rockets
  | 'bomb_500'            // 500lb Bomb (Fighter-Bomber strike)
  | 'bomb_1000'           // 1000lb Armor Piercing Bomb
  | 'bomb_1600'           // 1600lb Heavy AP Bomb
  | 'bombs_dual_500'      // Dual 500lb Bombs
  | 'aerial_torpedo'      // Mark 13 Aerial Torpedo
  | 'depth_bombs'         // 4x Depth / Ground Bombs
  | 'scout_fuel'          // Long-Range Aux Fuel (Radar Boost)
  | 'scout_depth_charge'  // Light ASW Depth Charge
  // 陸航多元自訂掛載方案 (Heavy Bomber & Attack Craft Loadouts):
  | 'bombs_carpet_250'    // 16x 250lb 密集高爆航彈 (重轟地毯轟炸)
  | 'bombs_quad_500'      // 8x 500lb 通用航彈群 (重轟/雙發攻擊機)
  | 'bombs_dual_1000'     // 4x 1000lb 穿甲航彈 (重轟高空穿甲打擊)
  | 'bomb_1600_ap'        // 2x 1600lb 超重型穿甲航彈 (重轟主力艦致命毀滅)
  | 'mixed_bombs_rockets' // 4x HVAR火箭 + 2x 500lb航彈 混編方案 (攻擊機)
  | 'asw_depth_bombs'     // 重型反潛深水炸彈組 (攻擊機專用)
  // 時代三冷戰/韓戰特種掛載方案 (Era 3 Jet & Cold War Weapons):
  | 'tiny_tim_rocket'     // 11.75吋「小蒂姆」巨型穿甲火箭彈 (重型防空工事與戰列艦毀滅者)
  | 'napalm_canister'     // 凝固汽油彈 (Napalm Canister - 灘頭陣地與坑道廣域焦土覆蓋)
  | 'asw_torpedo'         // Mk 24 / Mk 34 航空聲自導反潛魚雷
  | 'bomb_2000'           // 2,000磅重型低阻通用炸彈 (巨型打擊)
  | 'tactical_nuke'       // ☢️ Mk 4 / Mk 6 戰術原子彈 (消耗 PP 1125 · 全島要塞部隊瞬間汽化)
  // 時代四導引飛彈與立體垂直突擊特遣武器 (Era 4 Guided Missiles & Heliborne Assault):
  | 'aim9_sidewinder'      // AIM-9 響尾蛇紅外線空空飛彈 (近戰格鬥攔截)
  | 'aim7_sparrow'         // AIM-7 麻雀半主動雷達導引空空飛彈 (超視距截擊/反飛彈)
  | 'agm12_bullpup'        // AGM-12 犢牛犬無線電導引空艦/空地飛彈 (穿透重裝甲)
  | 'agm45_shrike'         // AGM-45 百 strike 反輻射飛彈 (專門摧毀敵雷達/防空飛彈陣地)
  | 'agm62_walleye'        // AGM-62 鼓眼魚電視導引精確滑翔炸彈 (遠程精確打擊)
  | 'bombs_snakeye_retarded' // Mk 82 蛇眼高阻減速炸彈組 (超低空高速投彈不傷本機)
  | 'b52_megaton_carpet'   // B-52 BUFF 108枚 500lb/750lb 巨型地毯覆蓋轟炸
  | 'ffar_rockets_pod'     // 70mm FFAR 密集火箭巢 (武裝直升機/強擊機)
  | 'helo_assault_troops'  // 空中突擊機降登陸 (直升機垂直包圍)
  | 'c1_paratroopers'      // C-1 貿易商型傘兵空降作戰
  | 'para_sof_team'
  | 'para_pack_howitzer'
  | 'heavy_drop_sheridan'
  | 'helo_sling_artillery'
  | 'helo_vehicle_lift'
  | 'asw_acoustic_torpedo' // Mk 44 / Mk 46 主動聲自導航空反潛魚雷 (SH-2 / P-3C)
  | 'b52_megaton_nuke'     // ☢️ B-52 B28/B41 戰略百萬噸級熱核重彈 (消耗 PP 1500 · 萬米平流層投擲)
  | 'tactical_b61_nuke'    // ☢️ F-4 / A-6 / A-4 B61/B43 戰術核炸彈 (消耗 PP 1000 · 減速傘低空突防)
  | 'opfor_tactical_nuke'  // ☢️ OPFOR 蘇聯顧問團 RDS-4 戰術核炸彈 (Il-28 絕望突擊)
  // 時代四 BLUFOR 升級自訂特化掛載 (Optimized Vietnam Era Loadouts):
  | 'aim7_aim9_combo'      // AIM-7 麻雀 + AIM-9 響尾蛇 雙重空優混編 (F-4 / F-8)
  | 'gbu10_laser_paveway'  // GBU-10 鋪路雷射導引穿甲炸彈 (A-6 / A-7 / F-4 精準打擊)
  | 'cbu_cluster_bombs'    // CBU-24 / Rockeye 集束子母彈群 (A-7 / A-4 / F-105 廣域軟目標粉碎)
  | 'blu27_napalm'         // BLU-27 凝固汽油燃燒彈 (F-4 / A-4 / A-7 / OV-10 叢林火海焦土)
  | 'agm78_standard_arm'   // AGM-78 標準長程反輻射飛彈 (A-6B Weasel / F-105 3600m 防空壓制)
  | 'mer_iron_bombs'       // MER 多聯掛架 18-24枚 500lb 通用高爆彈群 (F-105 / A-6 / B-52 彈幕走廊)
  // 時代五海空現代戰術打擊載荷 (Era 5 Modern Guided Missiles & Standoff Weapons):
  | 'heli_asm'             // 艦載直升機輕型反艦飛彈 (AGM-119 企鵝 / 海賊鷗 Sea Skua)
  | 'rgm84_harpoon'        // RGM-84 / AGM-84 魚叉主動雷達導引反艦巡弋飛彈 (掠海突防)
  | 'aim54_phoenix'        // AIM-54 鳳凰超遠程主動雷達空空飛彈 (F-14A 專屬超視距攔截超音速轟炸機與反艦飛彈)
  | 'p700_granit'          // P-700 花崗岩超音速重型反艦巡弋飛彈 (基洛夫/奧斯卡 飽和集體突防)
  | 'kh22_burya'           // Kh-22 暴風雨超音速高空大俯衝重型反艦飛彈 (Tu-22M3/Tu-95 重型打擊)
  | 'agm65_maverick'       // AGM-65 小牛電視/紅外精確導引空地飛彈 (A-10A/FA-18A 裝甲工事毀滅者)
  | 'agm88_harm'           // AGM-88 高速反輻射飛彈 (EA-6B/FA-18A 野鼬雷達獵殺)
  | 'tow_missiles'         // BGM-71 拖式重型線導反裝甲飛彈 (AH-1W/LAV-AT)
  | 'hellfire_missiles';   // AGM-114 地獄火半主動雷達/雷射導引反戰車飛彈 (AH-64A 阿帕契)

export interface NuclearDetonation {
  id: string;
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  timer: number;
  duration: number;
  targetIslandName?: string;
}

export interface AirWingLoadout {
  fighters: number;
  diveBombers: number;
  torpedoBombers: number;
  scouts: number;
  preLaunchCAP: boolean;
  preLaunchScout: boolean;
  fighterPayload: AircraftPayloadType;
  diveBomberPayload: AircraftPayloadType;
  torpedoBomberPayload: AircraftPayloadType;
  scoutPayload: AircraftPayloadType;
}

export interface PayloadOption {
  id: AircraftPayloadType;
  role: AircraftRole;
  name: string;
  desc: string;
  badge: string;
  era: 'era1' | 'era2' | 'era3' | 'era4' | 'era5' | 'both' | 'all';
  damage: number;
  speedModifier: number; // e.g. 1.15 = +15% speed, 0.9 = -10% speed
  ammoCount: string;
  pros: string;
  purposeBadge?: string; // 作戰用途標籤, 如 【全島要塞汽化】 / 【地毯面狀毀滅】 / 【重甲穿甲破壞】
  blastRadius?: number;  // 殺傷爆炸半徑 (m)
  cpCost?: number;       // 政治授權成本 (舊 CP 數值，換算見 economy.nuclearCost) (如核彈 4500)
  visualTag?: string;    // 模型外觀特徵標籤, 如 [彈艙降落傘核彈] / [24枚連環掛架]
}

export const PAYLOAD_CATALOG: Record<AircraftPayloadType, PayloadOption> = {
  clean_guns: {
    id: 'clean_guns',
    role: 'fighter',
    name: '純空優截擊 (無外掛)',
    desc: '僅攜帶機槍/機砲與流線副油箱。航速最快，專職奪取制空權與阻截敵轟炸機隊。',
    badge: 'CAP 空優',
    era: 'both',
    damage: 55,
    speedModifier: 1.15,
    ammoCount: '6x .50cal / 4x 20mm',
    pros: '航速+15% · 盤旋敏捷 · 強化空戰咬尾火力',
    purposeBadge: '【空中制空截擊】',
    blastRadius: 0,
    visualTag: '[純機槍/機砲流線構型]',
  },
  hvar_rockets: {
    id: 'hvar_rockets',
    role: 'fighter',
    name: 'HVAR 5吋航空火箭彈',
    desc: '掛載 8 枚高速火箭。500米超遠距掠海連射，重創敵方驅逐艦、防空陣地與碉堡。',
    badge: '8x 火箭',
    era: 'both',
    damage: 230,
    speedModifier: 0.98,
    ammoCount: '8x HVAR 5" 火箭 (總傷1840)',
    pros: '超遠距500m齊射 · 壓制驅逐艦與防空工事',
    purposeBadge: '【遠程火箭壓制】',
    blastRadius: 42,
    visualTag: '[雙翼下 8聯裝導軌]',
  },
  bomb_500: {
    id: 'bomb_500',
    role: 'fighter',
    name: '500磅通用航彈 (對海/對地攻擊)',
    desc: '機腹掛載 500 磅通用航彈。各式戰機皆可改掛！高空投擲命中率受風速與機動影響，但一旦直接命中將造成毀滅性重創！',
    badge: '500lb 航彈',
    era: 'both',
    damage: 850,
    speedModifier: 0.94,
    ammoCount: '1x 500lb GP 航彈',
    pros: '各式戰機通用 · 直擊重創850 (近失彈激起水柱)',
    purposeBadge: '【戰術俯衝轟炸】',
    blastRadius: 45,
    visualTag: '[機腹中線掛架 500lb]',
  },
  bomb_1000: {
    id: 'bomb_1000',
    role: 'dive_bomber',
    name: '1000磅穿甲炸彈 (重型打擊)',
    desc: '海軍標準穿甲航彈。高空俯衝或重裝水平轟炸，直接命中穿透戰艦裝甲甲板引爆彈藥庫！直擊威力極為致命！',
    badge: '1000lb 穿甲',
    era: 'both',
    damage: 1650,
    speedModifier: 0.98,
    ammoCount: '1x 1000lb AP 航彈',
    pros: '極高貫穿 · 直擊破甲1650 · 航母戰列艦剋星',
    purposeBadge: '【重甲穿甲破壞】',
    blastRadius: 55,
    visualTag: '[重型梯形掛架 1000lb]',
  },
  bombs_dual_500: {
    id: 'bombs_dual_500',
    role: 'dive_bomber',
    name: '雙聯 500磅航彈 (面狀覆蓋)',
    desc: '雙枚 500 磅通用航彈。投彈波及面廣，迅速壓制敵方驅逐艦、防空陣地與碉堡。',
    badge: '2x 500lb 雙彈',
    era: 'both',
    damage: 750,
    speedModifier: 0.96,
    ammoCount: '2x 500lb GP 航彈 (總傷1500)',
    pros: '雙彈覆蓋打擊 · 迅速癱瘓輕艦與防砲',
    purposeBadge: '【雙重面狀殺傷】',
    blastRadius: 48,
    visualTag: '[雙翼根雙掛架 2x500lb]',
  },
  bomb_1600: {
    id: 'bomb_1600',
    role: 'dive_bomber',
    name: '1600磅超重型穿甲彈 (終極毀滅)',
    desc: '針對巨型主力艦設計的重型炸彈。毀滅性破壞力，直擊穿透大和級與重裝甲航母！',
    badge: '1600lb 超重AP',
    era: 'era2',
    damage: 2400,
    speedModifier: 0.90,
    ammoCount: '1x 1600lb 超重航彈',
    pros: '超重型終極破甲 · 直擊毀滅傷害2400',
    purposeBadge: '【主力艦穿甲絕殺】',
    blastRadius: 65,
    visualTag: '[重型加強桁架 1600lb]',
  },
  aerial_torpedo: {
    id: 'aerial_torpedo',
    role: 'torpedo_bomber',
    name: 'Mk 13 高速航空魚雷 (反艦重創)',
    desc: '掠海釋放重型航空魚雷。改良推進機構大幅提升水中航速！從水線下直穿艦底裝甲，忽略65%裝甲造成毀滅性結構破壞。',
    badge: 'Mk13 高速魚雷',
    era: 'both',
    damage: 1450,
    speedModifier: 0.94,
    ammoCount: '1x Mk 13 高速航空魚雷',
    pros: '水中高速340kt · 水線破甲 · 忽略65%裝甲 · 致命重創1450',
    purposeBadge: '【水線穿甲魚雷】',
    blastRadius: 50,
    visualTag: '[半埋入機腹重型魚雷]',
  },
  depth_bombs: {
    id: 'depth_bombs',
    role: 'torpedo_bomber',
    name: '4聯裝航空深水炸彈 (反潛壓制)',
    desc: '機腹掛載 4 枚航空深水炸彈。連續投擲覆蓋水面，全面獵殺伏擊潛艇與近海要塞。',
    badge: '4x 深彈',
    era: 'both',
    damage: 420,
    speedModifier: 1.0,
    ammoCount: '4x 航空深水炸彈 (總傷1680)',
    pros: '大面積反潛 · 徹底肅清敵方潛水艇',
    purposeBadge: '【反潛密集轟殺】',
    blastRadius: 40,
    visualTag: '[彈艙 4聯裝深水炸彈]',
  },
  scout_fuel: {
    id: 'scout_fuel',
    role: 'scout',
    name: '長程空中觀測 (主砲校射引導)',
    desc: '加裝長程副油箱與偵察相機。揭開群島大範圍迷霧，並為友軍戰艦巡洋艦提供 +25% 射程與校射修正！',
    badge: '長程校射',
    era: 'both',
    damage: 0,
    speedModifier: 1.1,
    ammoCount: '光學相機 + 長程油箱',
    pros: '視野+60% · 友艦艦砲射程與命中+25%',
    purposeBadge: '【校射戰場偵察】',
    blastRadius: 0,
    visualTag: '[雙浮筒長程航空副油箱]',
  },
  scout_depth_charge: {
    id: 'scout_depth_charge',
    role: 'scout',
    name: '輕型反潛巡邏武裝',
    desc: '雙浮筒下掛載 2 枚輕型航空深水炸彈。偵察同時兼具反潛巡邏自立攻擊能力。',
    badge: '輕反潛',
    era: 'both',
    damage: 280,
    speedModifier: 0.95,
    ammoCount: '2x 輕型深水炸彈',
    pros: '空中偵巡 + 反潛獵殺',
    purposeBadge: '【巡邏反潛兩用】',
    blastRadius: 36,
    visualTag: '[浮筒兩側雙輕型深彈]',
  },
  bombs_carpet_250: {
    id: 'bombs_carpet_250',
    role: 'level_bomber',
    name: '16-24枚 250磅地毯式地表轟炸',
    desc: '重型轟炸機專用！機腹彈艙滿載 16-24 枚高爆航彈連續投擲，大面積地毯式覆蓋灘頭、步兵、砲兵陣地與港口！',
    badge: '地毯轟炸',
    era: 'both',
    damage: 380,
    speedModifier: 0.92,
    ammoCount: '16-24x 250lb 密集彈雨',
    pros: '極大散佈範圍 · 徹底粉碎敵防砲與步兵工事',
    purposeBadge: '【地毯面狀毀滅】',
    blastRadius: 52,
    visualTag: '[全彈艙 24枚連環掛架]',
  },
  bombs_quad_500: {
    id: 'bombs_quad_500',
    role: 'level_bomber',
    name: '8-16枚 500磅通用航彈集群',
    desc: '重轟炸機/雙發攻擊機通用！8-16枚通用航彈連續密集轟炸，兼具貫穿力與毀滅範圍。',
    badge: '500lb 彈群',
    era: 'both',
    damage: 650,
    speedModifier: 0.90,
    ammoCount: '8-16x 500lb 通用航彈',
    pros: '兼具穿透與面打擊 · 迅速癱瘓敵港口與水面艦',
    purposeBadge: '【高爆工事拆除】',
    blastRadius: 58,
    visualTag: '[彈艙 16枚雙排500lb]',
  },
  bombs_dual_1000: {
    id: 'bombs_dual_1000',
    role: 'level_bomber',
    name: '4-8枚 1000磅穿甲重型炸彈',
    desc: '重型轟炸機穿甲專屬！自萬呎高空呼嘯落下，貫穿戰艦與要塞厚重裝甲！',
    badge: '千磅重轟',
    era: 'both',
    damage: 1350,
    speedModifier: 0.88,
    ammoCount: '4-8x 1000lb AP 彈',
    pros: '極限高空穿甲 · 重創敵戰列艦大和號與大鳳號',
    purposeBadge: '【重甲要塞穿甲】',
    blastRadius: 68,
    visualTag: '[彈艙 8枚千磅穿甲彈]',
  },
  bomb_1600_ap: {
    id: 'bomb_1600_ap',
    role: 'level_bomber',
    name: '2-4枚 1600磅超重型穿甲巨彈',
    desc: '美軍最大口徑航空穿甲彈！專打超級戰列艦核心裝甲艙與地下永久要塞工事！',
    badge: '1600lb 巨型穿甲',
    era: 'era2',
    damage: 2200,
    speedModifier: 0.85,
    ammoCount: '2-4x 1600lb 超重AP彈',
    pros: '毀滅性裝甲貫穿 · 超重裝甲巨艦剋星',
    purposeBadge: '【地下碉堡貫穿】',
    blastRadius: 76,
    visualTag: '[彈艙 4枚1600lb巨彈]',
  },
  mixed_bombs_rockets: {
    id: 'mixed_bombs_rockets',
    role: 'attacker',
    name: '火箭彈與航彈混編掛載 (雙重打擊)',
    desc: '攻擊機雙重任務配置！4枚 HVAR 5吋火箭遠距壓制防空，隨後俯衝投下 2枚 500磅通用炸彈滅頂直擊！',
    badge: '火箭+炸彈 混編',
    era: 'both',
    damage: 980,
    speedModifier: 0.92,
    ammoCount: '4x HVAR火箭 + 2x 500lb炸彈',
    pros: '超遠距火箭壓制 + 俯衝投彈直擊 · 多功能通用',
    purposeBadge: '【海空防空壓制】',
    blastRadius: 46,
    visualTag: '[翼下火箭 + 機腹雙彈]',
  },
  asw_depth_bombs: {
    id: 'asw_depth_bombs',
    role: 'attacker',
    name: '重型航空深水炸彈群 (反潛特化)',
    desc: '攻擊機與魚雷機反潛特化！6枚重型反潛深彈連續投放，水下震盪激波全面撕裂伏擊潛水艦！',
    badge: '6x 重型深彈',
    era: 'both',
    damage: 550,
    speedModifier: 0.96,
    ammoCount: '6x 重型航空深彈',
    pros: '反潛專精 · 忽視水下隱蔽 · 撕裂潛艇龍骨',
    purposeBadge: '【專門獵殺潛水艦】',
    blastRadius: 48,
    visualTag: '[機腹 6聯裝重深彈]',
  },
  tiny_tim_rocket: {
    id: 'tiny_tim_rocket',
    role: 'attacker',
    name: '小蒂姆 11.75吋 重型穿甲火箭',
    desc: '二戰末期至韓戰美軍最大型空射反艦/破障火箭！重達1,284磅，500磅穿甲戰鬥部可貫穿花崗岩碉堡與戰列艦主裝甲。',
    badge: '小蒂姆 穿甲火箭',
    era: 'era3',
    damage: 1850,
    speedModifier: 0.94,
    ammoCount: '2x 11.75" Tiny Tim 巨型火箭',
    pros: '重裝要塞與戰艦剋星 · 500m 遠程直射 · 貫穿重裝甲',
    purposeBadge: '【防空要塞粉碎】',
    blastRadius: 56,
    visualTag: '[雙翼下 11.75吋巨型火箭]',
  },
  napalm_canister: {
    id: 'napalm_canister',
    role: 'fighter',
    name: '凝固汽油燃燒彈 (廣域火海)',
    desc: '韓戰美軍海空軍廣泛使用之凝固汽油燃燒罐。投擲後化為烈焰火海，長達數十秒持續灼燒敵方坑道、陣地與露天砲位！',
    badge: '凝固汽油彈',
    era: 'era3',
    damage: 1200,
    speedModifier: 0.95,
    ammoCount: '2x 凝固汽油燃燒罐',
    pros: '範圍燃燒 · 摧毀步兵陣地與防空砲 · 壓制組織度',
    purposeBadge: '【廣域陣地焦土】',
    blastRadius: 62,
    visualTag: '[機翼兩側鋁製凝固汽油罐]',
  },
  asw_torpedo: {
    id: 'asw_torpedo',
    role: 'torpedo_bomber',
    name: '聲自導反潛航空魚雷 (主動鎖定)',
    desc: '冷戰初期聲自導反潛魚雷。入水後自動搜尋水下螺旋槳噪聲進行主動導引鎖定，精準追蹤敵潛艇！',
    badge: '聲自導反潛魚雷',
    era: 'era3',
    damage: 1100,
    speedModifier: 0.96,
    ammoCount: '1x 聲自導反潛魚雷',
    pros: '主動聲自導 · 精準命中伏擊潛艇 · 忽視迴避',
    purposeBadge: '【主動聲自導反潛】',
    blastRadius: 45,
    visualTag: '[流線聲導反潛魚雷]',
  },
  bomb_2000: {
    id: 'bomb_2000',
    role: 'dive_bomber',
    name: '2000磅低阻通用重型炸彈 (巨型爆破)',
    desc: '巨型空投炸彈，巨大的裝藥量能造成極大範圍震盪與破壞，直接摧毀深水港口突堤與重型岸防砲台。',
    badge: '2000lb 巨炸彈',
    era: 'era3',
    damage: 2200,
    speedModifier: 0.90,
    ammoCount: '1-2x 2000lb GP 航彈',
    pros: '極限爆破 · 摧毀重型港口工事與戰列艦',
    purposeBadge: '【港口工事極限爆破】',
    blastRadius: 86,
    visualTag: '[機腹 2000lb 巨型低阻彈]',
  },
  tactical_nuke: {
    id: 'tactical_nuke',
    role: 'level_bomber',
    name: 'Mk 4 / Mk 6 戰術原子彈 (☢️ PP 1125 戰略打擊)',
    desc: '冷戰戰略威懾終極兵器。自 B-29 超高空彈艙投下，於目標島嶼上空引爆毀滅性核分裂反應，瞬間汽化全島要塞工事與守備部隊！伴隨極高政治代價（消耗 PP 1125）。',
    badge: '☢️ PP 1125 戰術核武',
    era: 'era3',
    damage: 120000,
    speedModifier: 0.88,
    ammoCount: '1x Mk 4 戰術核航彈 (毀滅半徑520m)',
    pros: '整座島嶼瞬間汽化 · 摧毀全島要塞守軍 · 消耗 PP 1125',
    purposeBadge: '【全島要塞瞬間汽化】',
    blastRadius: 520,
    cpCost: 4500,
    visualTag: '[彈艙外露 Mk 4 降落傘原子彈]',
  },
  aim9_sidewinder: {
    id: 'aim9_sidewinder',
    role: 'fighter',
    name: 'AIM-9 響尾蛇紅外線導引空空飛彈',
    desc: '近身格鬥王者。鎖定敵機噴射尾氣，發射後自動追蹤敵機，命中即造成致命破片毀滅！',
    badge: 'AIM-9 響尾蛇',
    era: 'era4',
    damage: 1450,
    speedModifier: 1.05,
    ammoCount: '4x AIM-9 空空飛彈',
    pros: '紅外線主動追蹤 · 格鬥高命中率 · 雙機編隊防空',
    purposeBadge: '【紅外線格鬥飛彈】',
    blastRadius: 35,
    visualTag: '[雙翼側掛 4x AIM-9]',
  },
  aim7_sparrow: {
    id: 'aim7_sparrow',
    role: 'fighter',
    name: 'AIM-7 麻雀半主動雷達導引空空飛彈',
    desc: '超視距（BVR）雷達截擊導引飛彈。可用於超遠程獵殺敵戰機，並可攔截逼近的空艦反艦飛彈！',
    badge: 'AIM-7 麻雀',
    era: 'era4',
    damage: 2100,
    speedModifier: 1.0,
    ammoCount: '4x AIM-7 雷達導引飛彈',
    pros: '超視距攔截 · 兼具反飛彈攔截能力 · 重創大型空中目標',
    purposeBadge: '【超視距雷達截擊】',
    blastRadius: 45,
    visualTag: '[機腹半埋 4x AIM-7]',
  },
  agm12_bullpup: {
    id: 'agm12_bullpup',
    role: 'attacker',
    name: 'AGM-12 犢牛犬無線電導引空艦/空地飛彈',
    desc: '第一代實戰化精準導引反艦飛彈。飛行員以手動操縱桿指揮飛彈撲向敵艦水線或重型岸防工事，威力巨大！',
    badge: '犢牛犬空艦飛彈',
    era: 'era4',
    damage: 2800,
    speedModifier: 0.94,
    ammoCount: '2x AGM-12 導引飛彈',
    pros: '精確打擊 · 穿透重裝甲 · 毀滅水面戰艦與橋樑',
    purposeBadge: '【精確導引空艦飛彈】',
    blastRadius: 65,
    visualTag: '[翼下 2x AGM-12 犢牛犬]',
  },
  agm45_shrike: {
    id: 'agm45_shrike',
    role: 'attacker',
    name: 'AGM-45 百靈鳥反輻射飛彈 (防空雷達壓制)',
    desc: '野鼬（Wild Weasel）任務核心！鎖定敵方 Fan Song 雷達陣地之電磁輻射自動尋標，癱瘓防空飛彈指揮網！',
    badge: 'AGM-45 反輻射',
    era: 'era4',
    damage: 2400,
    speedModifier: 0.96,
    ammoCount: '2-4x AGM-45 反輻射飛彈',
    pros: '自動鎖定敵雷達陣地 · 摧毀雷達即癱瘓周邊所有 SAM 防空飛彈',
    purposeBadge: '【反輻射野鼬壓制】',
    blastRadius: 55,
    visualTag: '[野鼬雙翼 4x AGM-45]',
  },
  agm62_walleye: {
    id: 'agm62_walleye',
    role: 'dive_bomber',
    name: 'AGM-62 鼓眼魚電視導引精確滑翔炸彈',
    desc: '電視光學對比鎖定滑翔炸彈。高空投下後電視鏡頭鎖定目標，精準撲向指揮所、橋樑與港口設施！',
    badge: '電視導引滑翔彈',
    era: 'era4',
    damage: 3200,
    speedModifier: 0.92,
    ammoCount: '2x AGM-62 電視滑翔彈',
    pros: '光學電視高精度鎖定 · 避開低空防空砲火 · 850lb 聚能穿透戰鬥部',
    purposeBadge: '【電視導引精確滑翔】',
    blastRadius: 70,
    visualTag: '[機腹掛架 2x AGM-62 鼓眼魚]',
  },
  bombs_snakeye_retarded: {
    id: 'bombs_snakeye_retarded',
    role: 'attacker',
    name: 'Mk 82 蛇眼高阻減速炸彈組 (超低空高速突防)',
    desc: '折疊減速傘片翼面設計。攻擊機以超低空高速掠過敵艦或陣地投擲，炸彈展開十字阻力翼減速，防止破片傷及本機。',
    badge: '6x 蛇眼減速彈',
    era: 'era4',
    damage: 1800,
    speedModifier: 0.98,
    ammoCount: '6-12x Mk 82 蛇眼減速炸彈',
    pros: '超低空高速突防 · 密集覆蓋敵艦與防空陣地',
    purposeBadge: '【超低空高速突擊】',
    blastRadius: 60,
    visualTag: '[翼下多聯裝掛架 12x 蛇眼]',
  },
  b52_megaton_carpet: {
    id: 'b52_megaton_carpet',
    role: 'level_bomber',
    name: 'B-52 弧光行動 108枚重型地毯式航彈走廊',
    desc: '傳奇 B-52D 巨型同溫層堡壘！內置加外掛共 108 枚 500lb / 750lb 航彈，在目標島嶼劃出 2000 米地動山搖之毀滅走廊！',
    badge: '108枚 弧光走廊',
    era: 'era4',
    damage: 14500,
    speedModifier: 0.85,
    ammoCount: '108x 500lb/750lb 航彈走廊',
    pros: '108枚密集連續投擲 · 巨型面狀殺傷 · 徹底摧毀全防線防禦',
    purposeBadge: '【巨型地毯轟炸走廊】',
    blastRadius: 180,
    cpCost: 1200,
    visualTag: '[大肚子彈艙 + 巨型外翼掛架 108彈]',
  },
  ffar_rockets_pod: {
    id: 'ffar_rockets_pod',
    role: 'attacker',
    name: '70mm 密集火箭巢與 20mm 機砲莢艙',
    desc: '眼鏡蛇攻擊直升機與前進空中管制機專屬。高密度火箭齊射與每分鐘 6000 發火神旋轉機砲，壓制地面與水上快艇。',
    badge: '火箭巢+機砲',
    era: 'era4',
    damage: 1600,
    speedModifier: 1.0,
    ammoCount: '38x 70mm 火箭 + 1000發 20mm 火神砲',
    pros: '低空懸停密接支援 · 迅速掃除步兵、防空砲與登陸灘頭威脅',
    purposeBadge: '【密接火箭壓制】',
    blastRadius: 50,
    visualTag: '[兩側短翼 2x 19聯裝火箭巢]',
  },
  helo_assault_troops: {
    id: 'helo_assault_troops',
    role: 'rescue',
    name: '直升機空中突擊排 (機降)',
    desc: 'UH-1 載第1騎兵師空中突擊排、CH-46 載陸戰隊空中突擊排、CH-53E 一次載兩個步兵排。不受灘頭地形限制，直接機降至內陸高地或敵後。',
    badge: '垂直機動突擊',
    era: 'era4',
    damage: 0,
    speedModifier: 0.92,
    ammoCount: 'UH-1/CH-46 1 排 / CH-53E 2 排',
    pros: '無視灘頭地形限制 · 任意陸地機降 · 奪取內陸要塞與制高點',
    purposeBadge: '【直升機垂直機降】',
    blastRadius: 0,
    visualTag: '[機艙搭載全副武裝陸戰隊]',
  },
  c1_paratroopers: {
    id: 'c1_paratroopers',
    role: 'scout',
    name: '空降傘兵排 (傘降)',
    desc: '運輸機飛抵目標上空投下傘兵：C-47 載一個傘兵排 (28 人)，C-130 載兩個排 (64 人)。各時代為陸戰傘兵、第503傘兵團、第187空降團、第173空降旅、第82空降師。',
    badge: '傘兵空降',
    era: 'era4',
    damage: 0,
    speedModifier: 0.95,
    ammoCount: 'C-47 1 排 / C-130 2 排',
    pros: '遠程高速戰術空投 · 降落傘覆蓋敵後要害 · 加速戰區推進',
    purposeBadge: '【高空傘兵突降】',
    blastRadius: 0,
    visualTag: '[機尾跳板空投傘兵群]',
  },
  para_sof_team: {
    id: 'para_sof_team',
    role: 'scout',
    name: '特種部隊傘降滲透',
    desc: '特種部隊小組自運輸機跳傘滲透敵後：遊騎兵低空傘降奪取機場、海豹部隊海上傘降、MACV-SOG 高空跳傘。',
    badge: '特種部隊傘降',
    era: 'era4',
    damage: 0,
    speedModifier: 0.95,
    ammoCount: '1x 特種部隊小組',
    pros: '隱蔽滲透 · 敵後偵察與爆破',
    purposeBadge: '【特戰傘降】',
    blastRadius: 0,
    visualTag: '[機尾跳板 · 特戰小組]',
  },
  para_pack_howitzer: {
    id: 'para_pack_howitzer',
    role: 'scout',
    name: '空降砲兵 (山砲傘降 / 重裝空投)',
    desc: 'C-47 以傘降綑包空投 M1A1 75mm 山砲；C-130 以重裝平台空投 M102 105mm 榴彈砲，讓空降部隊擁有自己的砲兵。',
    badge: '空降砲兵',
    era: 'era2',
    damage: 0,
    speedModifier: 0.95,
    ammoCount: '1x 空降砲兵排',
    pros: '空降頭堡即有砲兵火力支援',
    purposeBadge: '【空降砲兵】',
    blastRadius: 0,
    visualTag: '[貨艙重裝空投平台]',
  },
  heavy_drop_sheridan: {
    id: 'heavy_drop_sheridan',
    role: 'scout',
    name: 'M551 謝里登 LAPES 低空抽取空投',
    desc: 'C-130 以數公尺高度掠地飛行，以抽取傘把 M551 謝里登空降戰車連同墊板拉出貨艙落地，美軍唯一能空投的戰車。',
    badge: 'LAPES 戰車空投',
    era: 'era4',
    damage: 0,
    speedModifier: 0.95,
    ammoCount: '1x M551 謝里登空降戰車排',
    pros: '空降部隊的裝甲火力 · 152mm 砲 / 橡樹棍飛彈',
    purposeBadge: '【戰車空投】',
    blastRadius: 0,
    visualTag: '[低空抽取傘 · 重裝墊板]',
  },
  helo_sling_artillery: {
    id: 'helo_sling_artillery',
    role: 'rescue',
    name: 'CH-53E 吊掛 M198 155mm 榴彈砲',
    desc: 'CH-53E 超級種馬以機腹吊鉤吊掛 M198 155mm 榴彈砲，連同砲班與彈藥一起機降到內陸射擊陣地。',
    badge: '吊掛砲兵',
    era: 'era5',
    damage: 0,
    speedModifier: 0.95,
    ammoCount: '1x M198 155mm 砲排',
    pros: '砲兵直接機降內陸 · 不受灘頭限制',
    purposeBadge: '【直升機吊掛】',
    blastRadius: 0,
    visualTag: '[機腹吊鉤 · 155mm 榴彈砲]',
  },
  helo_vehicle_lift: {
    id: 'helo_vehicle_lift',
    role: 'rescue',
    name: 'CH-53E 機艙運載悍馬 TOW',
    desc: 'CH-53E 機艙可容納一輛悍馬，把 TOW 反戰車班直接送到敵裝甲接近路線上。',
    badge: '機降反裝甲',
    era: 'era5',
    damage: 0,
    speedModifier: 0.95,
    ammoCount: '1x 悍馬 TOW 班',
    pros: '快速部署反裝甲火力',
    purposeBadge: '【車輛機降】',
    blastRadius: 0,
    visualTag: '[機艙裝載悍馬]',
  },
  asw_acoustic_torpedo: {
    id: 'asw_acoustic_torpedo',
    role: 'torpedo_bomber',
    name: 'Mk 46 主動聲自導航空反潛魚雷',
    desc: 'SH-2 海妖直升機與 P-3C 獵戶座專用主動聲自導航空反潛魚雷。入水降落傘脫離後自動啟動主動高頻聲納，追蹤敵潛艇！',
    badge: 'Mk 46 航空聲導魚雷',
    era: 'era4',
    damage: 1350,
    speedModifier: 0.98,
    ammoCount: '2x Mk 46 主動聲導反潛魚雷',
    pros: '主動高頻聲納導引 · 專克潛艇 · 傘降精確入水',
    purposeBadge: '【主動聲自導獵潛】',
    blastRadius: 52,
    visualTag: '[機腹/側架 2x Mk 46 聲導魚雷]',
  },
  b52_megaton_nuke: {
    id: 'b52_megaton_nuke',
    role: 'level_bomber',
    name: 'B28 / B41 戰略百萬噸級熱核重彈 (☢️ PP 225)',
    desc: 'B-52 巨型同溫層堡壘專屬平流層萬噸級熱核打擊武器。萬米高空投擲，產生毀滅性熱核反應與 EMP 電磁脈衝，瞬間汽化方圓 750m 內一切陣地！消耗 PP 225，將觸發 OPFOR 相互保證毀滅 (MAD) 核報復！',
    badge: '☢️ PP 225 戰略熱核',
    era: 'era5',
    damage: 250000,
    speedModifier: 0.85,
    ammoCount: '1x 戰略熱核重彈',
    pros: '萬米平流層投擲 · 毀滅半徑750m + EMP · 消耗 PP 225',
    purposeBadge: '【平流層戰略熱核毀滅】',
    blastRadius: 750,
    cpCost: 900,
    visualTag: '[平流層 B28/B41 巨型熱核重彈]',
  },
  tactical_b61_nuke: {
    id: 'tactical_b61_nuke',
    role: 'attacker',
    name: 'B61 / B43 戰術核炸彈 (☢️ PP 1000 低空投擲)',
    desc: 'F-4、A-6、A-4 戰轟機專用低空核武器。配備尼龍減速傘，可在極低高度高速投擲後安全拉升脫離，精準汽化要塞工事！消耗 PP 1000。',
    badge: '☢️ PP 1000 戰術核武',
    era: 'era4',
    damage: 90000,
    speedModifier: 0.92,
    ammoCount: '1x B61 戰術核航彈',
    pros: '減速傘低空突防 · 毀滅半徑420m · 消耗 PP 1000',
    purposeBadge: '【戰術核突防打擊】',
    blastRadius: 420,
    cpCost: 4000,
    visualTag: '[機腹 B61 減速傘戰術核彈]',
  },
  opfor_tactical_nuke: {
    id: 'opfor_tactical_nuke',
    role: 'level_bomber',
    name: 'RDS-4 蘇聯特遣戰術核突襲 (OPFOR 絕望反擊)',
    desc: 'OPFOR 於總部危急時發動之絕望核反擊，由 Il-28 突破防線投向特遣隊！',
    badge: '☢️ 敵軍絕望核武',
    era: 'era4',
    damage: 150000,
    speedModifier: 0.9,
    ammoCount: '1x 蘇聯戰術核彈',
    pros: '末日絕望突襲 · 考驗特遣隊遠距防空防禦',
    purposeBadge: '【敵軍絕望核突襲】',
    blastRadius: 480,
    visualTag: '[Il-28 機腹外露核彈]',
  },
  aim7_aim9_combo: {
    id: 'aim7_aim9_combo',
    role: 'fighter',
    name: '麻雀+響尾蛇 雙重空優混編 (BVR超視距+格鬥)',
    desc: '海軍與空軍幽靈戰機全天候標準空優配置！配備 2 枚 AIM-7 麻雀半主動雷達導引飛彈（2400m 遠程攔截）及 2 枚 AIM-9 響尾蛇紅外導引飛彈（近戰纏鬥），兼顧超視距與近身格鬥！',
    badge: '麻雀+響尾蛇 雙制空',
    era: 'era4',
    damage: 1800,
    speedModifier: 1.02,
    ammoCount: '2x AIM-7 + 2x AIM-9 (共4枚)',
    pros: '遠距超視距雷達攔截 + 近身紅外格鬥雙重切換 · 完美空優制空',
    purposeBadge: '【遠近兼具雙重制空】',
    blastRadius: 40,
    visualTag: '[機腹半埋 2x 麻雀 + 翼下 2x 響尾蛇]',
  },
  gbu10_laser_paveway: {
    id: 'gbu10_laser_paveway',
    role: 'attacker',
    name: 'GBU-10 鋪路雷射導引穿甲炸彈 (外科手術式打擊)',
    desc: '雷射導引精確打擊劃時代兵器！由機載雷射標定儀鎖定地面核心目標，重型2000磅穿甲戰鬥部精準沿雷達反射光束直撲要害，重創地下指揮所、大型岸防砲台與防空雷達！',
    badge: 'GBU-10 雷射導引',
    era: 'era4',
    damage: 3800,
    speedModifier: 0.93,
    ammoCount: '2x GBU-10 雷射導引炸彈',
    pros: '雷射精準導引 · 穿透超重裝甲碉堡 · 毀滅高價值岸防要塞',
    purposeBadge: '【外科手術穿甲破障】',
    blastRadius: 75,
    visualTag: '[翼下掛架 2x GBU-10 雷射尋標彈首]',
  },
  cbu_cluster_bombs: {
    id: 'cbu_cluster_bombs',
    role: 'attacker',
    name: 'CBU-24 / Rockeye 廣域集束子母彈群',
    desc: '廣域面狀壓制彈藥。高空投下後外殼炸開，數百枚高爆子彈藥形成覆蓋網，瞬間摧毀灘頭雷達、露天高射機槍陣地與輕裝步兵連！',
    badge: 'CBU 集束子母彈',
    era: 'era4',
    damage: 2600,
    speedModifier: 0.95,
    ammoCount: '4x CBU 集束炸彈莢艙',
    pros: '80m 超大爆炸半徑 · 多點連鎖震盪 · 快速癱瘓分散防空陣地',
    purposeBadge: '【防空工事廣域掃除】',
    blastRadius: 82,
    visualTag: '[翼下 4x CBU-24 橄欖綠集束莢艙]',
  },
  blu27_napalm: {
    id: 'blu27_napalm',
    role: 'attacker',
    name: 'BLU-27 凝固汽油燃燒彈 (叢林火海焦土覆蓋)',
    desc: '經典越戰近接空中支援燃燒彈！低空投擲後引燃鋁熱凝固汽油，造成長達75m的滾滾烈焰火海，持續焚燒叢林碉堡、防空掩體與坑道守軍！',
    badge: 'BLU-27 凝固汽油',
    era: 'era4',
    damage: 2200,
    speedModifier: 0.94,
    ammoCount: '4x BLU-27 750lb 燃燒罐',
    pros: '超大範圍火海持續燃燒 · 摧毀陣地士氣 · 壓制地面一切輕防空',
    purposeBadge: '【焦土火海持續灼燒】',
    blastRadius: 78,
    visualTag: '[雙翼掛架 4x BLU-27 鋁製火球罐]',
  },
  agm78_standard_arm: {
    id: 'agm78_standard_arm',
    role: 'attacker',
    name: 'AGM-78 標準長程反輻射飛彈 (野鼬3600m防空壓制)',
    desc: '海軍標準防空飛彈改裝之重型反輻射導引飛彈！射程高達 3600m，具備記憶尋標雷達，即使敵 Fan Song 雷達關機仍可依舊鎖定並將雷達天線粉碎！',
    badge: 'AGM-78 超長程ARM',
    era: 'era4',
    damage: 3400,
    speedModifier: 0.95,
    ammoCount: '2x AGM-78 標準反輻射飛彈',
    pros: '3600m 超遠視距壓制 · 記憶抗雷達關機 · 直接破壞雷達站與SAM陣地',
    purposeBadge: '【超長程野鼬雷達獵殺】',
    blastRadius: 65,
    visualTag: '[翼下掛架 2x AGM-78 白色大型飛彈]',
  },
  mer_iron_bombs: {
    id: 'mer_iron_bombs',
    role: 'attacker',
    name: 'MER 多聯掛架 18-24枚 500lb 通用高爆彈群',
    desc: 'F-105 雷公、A-6 入侵者與 B-52 特有重載配置！多聯裝彈架（MER）於目標上空以 0.1 秒間隔連環投下 18 枚 500 磅低阻炸彈，撕裂整個防禦走廊！',
    badge: 'MER 18枚彈幕',
    era: 'era4',
    damage: 5800,
    speedModifier: 0.88,
    ammoCount: '18x 500lb Mk 82 航彈波次',
    pros: '18枚連環低阻密集投擲 · 巨大面狀殺傷 · 粉碎一切陸地建築',
    purposeBadge: '【多聯彈幕走廊覆蓋】',
    blastRadius: 92,
    visualTag: '[雙翼 MER 複式六聯掛架 18彈]',
  },
  heli_asm: {
    id: 'heli_asm',
    role: 'attacker',
    name: '艦載直升機輕型反艦飛彈 (AGM-119 企鵝 / Sea Skua 海賊鷗)',
    desc: '反水面作戰 (ASuW) 掛載：直升機在艦隊雷達視距外以搜索雷達接觸敵艦，射出兩枚輕型反艦飛彈，專打快艇、巡邏艦與護衛艦的上層結構。',
    badge: '輕型反艦飛彈',
    era: 'era5',
    damage: 1100,
    speedModifier: 0.95,
    ammoCount: '2x 輕型反艦飛彈',
    pros: '直升機 ASuW · 約 25–34 km 射程 · 掠海紅外/半主動導引',
    purposeBadge: '【直升機反水面作戰 ASuW】',
    blastRadius: 30,
    visualTag: '[機身兩側 2x 輕型反艦飛彈]',
  },
  rgm84_harpoon: {
    id: 'rgm84_harpoon',
    role: 'attacker',
    name: '魚叉主動雷達導引反艦巡弋飛彈 (掠海突防)',
    desc: '海軍全天候掠海反艦主力飛彈！主動雷達終端尋標，具備末端跳躍俯衝穿甲打擊能力，能重創一切水面驅逐艦與巡洋艦！',
    badge: '魚叉反艦飛彈',
    era: 'era5',
    damage: 4200,
    speedModifier: 0.95,
    ammoCount: '2x AGM-84 魚叉反艦飛彈',
    pros: '超遠程4200m射程 · 掠海雷達尋標 · 終端穿甲高爆',
    purposeBadge: '【遠程掠海反艦穿甲】',
    blastRadius: 60,
    visualTag: '[機翼掛架 2x AGM-84 掠海飛彈]',
  },
  aim54_phoenix: {
    id: 'aim54_phoenix',
    role: 'fighter',
    name: 'AIM-54 鳳凰超遠程主動雷達空空飛彈 (BVR/反飛彈)',
    desc: 'F-14A 雄貓戰鬥機專屬之長程空空霸主！配合 AWG-9 雷達射程達 5000m，可同時截擊超音速轟炸機並摧毀空中來襲之敵方反艦巡弋飛彈！',
    badge: '鳳凰超長程BVR',
    era: 'era5',
    damage: 3200,
    speedModifier: 0.98,
    ammoCount: '4x AIM-54 鳳凰長程飛彈',
    pros: '5000m 超視距主動雷達導引 · 具反飛彈攔截能力 · 一擊必殺',
    purposeBadge: '【超長程空優與反飛彈攔截】',
    blastRadius: 45,
    visualTag: '[機腹半埋 4x AIM-54 巨型飛彈]',
  },
  p700_granit: {
    id: 'p700_granit',
    role: 'attacker',
    name: 'P-700 花崗岩超音速重型反艦巡弋飛彈 (蜂群飽和突防)',
    desc: '蘇聯海軍基洛夫級與奧斯卡級專屬重型反艦巡弋飛彈！7公噸巨型彈體以2.5馬赫高速群體突防，配備蜂群領航演算法，毀滅航艦戰鬥群！',
    badge: 'P-700 花崗岩超音速',
    era: 'era5',
    damage: 8500,
    speedModifier: 0.9,
    ammoCount: '1x P-700 花崗岩重型飛彈',
    pros: '2.5馬赫超音速 · 7噸巨型彈頭 · 忽略70%裝甲 · 毀滅航艦',
    purposeBadge: '【航艦毀滅重型超音速】',
    blastRadius: 95,
    visualTag: '[垂直傾斜發射井 巨型衝壓巡弋飛彈]',
  },
  kh22_burya: {
    id: 'kh22_burya',
    role: 'level_bomber',
    name: 'Kh-22 暴風雨超音速高空俯衝重型反艦飛彈',
    desc: 'Tu-22M3 逆火與 Tu-95 專屬反艦殺手！自高空釋放後加速至 4 馬赫，以大角度天頂俯衝攻擊航艦甲板，常規裝甲難以防禦！',
    badge: 'Kh-22 暴風雨',
    era: 'era5',
    damage: 7200,
    speedModifier: 0.92,
    ammoCount: '1x Kh-22 重型超音速反艦飛彈',
    pros: '4馬赫天頂大俯衝 · 1000kg 高爆成型戰鬥部 · 破甲無敵',
    purposeBadge: '【高空超音速天頂俯衝】',
    blastRadius: 90,
    visualTag: '[機腹半埋 Kh-22 巨型超音速飛彈]',
  },
  agm65_maverick: {
    id: 'agm65_maverick',
    role: 'attacker',
    name: 'AGM-65 小牛電視/紅外精確導引空地飛彈',
    desc: 'A-10A 疣豬與 F/A-18A 裝甲殺手！光學電視/紅外成像導引，射程遠精確直擊敵軍主力戰車、防空陣地與加固機堡！',
    badge: '小牛精確飛彈',
    era: 'era5',
    damage: 3100,
    speedModifier: 0.95,
    ammoCount: '4x AGM-65 小牛飛彈',
    pros: '精確光學導引 · 破甲深度巨大 · 專克重戰車與岸防砲台',
    purposeBadge: '【光學精確外科反裝甲】',
    blastRadius: 55,
    visualTag: '[翼下三聯掛架 4x AGM-65 小牛]',
  },
  agm88_harm: {
    id: 'agm88_harm',
    role: 'attacker',
    name: 'AGM-88 高速反輻射飛彈 (野鼬防空獵殺)',
    desc: 'EA-6B 與 F/A-18A 防空壓制利刃！極速 3.5 馬赫撲向敵方雷達信號發射源，在敵方防空飛彈尚未起飛前即摧毀其雷達天線！',
    badge: 'AGM-88 HARM',
    era: 'era5',
    damage: 3600,
    speedModifier: 0.97,
    ammoCount: '2x AGM-88 HARM 高速反輻射飛彈',
    pros: '3.5馬赫高速獵殺 · 摧毀一切雷達發射源 · 野鼬核心裝備',
    purposeBadge: '【超高速雷達信號獵殺】',
    blastRadius: 65,
    visualTag: '[翼下掛架 2x AGM-88 HARM]',
  },
  tow_missiles: {
    id: 'tow_missiles',
    role: 'attacker',
    name: 'BGM-71 拖式重型線導反裝甲飛彈',
    desc: 'AH-1W 超級眼鏡蛇武裝直升機專屬反裝甲主力！操作員十字瞄準線追蹤，精準破壞敵主力戰車與岸防工事！',
    badge: '拖式反裝甲飛彈',
    era: 'era5',
    damage: 2800,
    speedModifier: 0.96,
    ammoCount: '8x BGM-71 拖式飛彈莢艙',
    pros: '精確光學線導 · 連續點穴攻擊 · 陸戰隊對地核心',
    purposeBadge: '【光學線導點穴反裝甲】',
    blastRadius: 40,
    visualTag: '[兩側短翼 2x 四聯拖式飛彈發射管]',
  },
  hellfire_missiles: {
    id: 'hellfire_missiles',
    role: 'attacker',
    name: 'AGM-114 地獄火雷射導引反戰車飛彈',
    desc: 'AH-64A 阿帕契主力毀滅武器！雷射半主動尋標，具備高拋弧線攻頂能力，穿透任何現代主力戰車車頂薄弱裝甲！',
    badge: '地獄火攻頂飛彈',
    era: 'era5',
    damage: 3800,
    speedModifier: 0.95,
    ammoCount: '8x AGM-114 地獄火飛彈',
    pros: '高拋弧線攻頂 · 雷射照射導引 · 瞬間擊毀重裝甲群',
    purposeBadge: '【雷射半主動弧線攻頂】',
    blastRadius: 50,
    visualTag: '[短翼 2x 四聯地獄火發射導軌]',
  },
};

// 8 大日軍戰術空中任務編組 (Enemy Air Tactical Mission Doctrines)
/**
 * Fighter and strike missions. cap: orbit over the defended asset; barcap: a barrier station on the
 * threat axis; sweep: hunt fighters over the target area ahead of a strike; escort: stay with a
 * strike package and engage only fighters threatening it; strike: fly with the package at its
 * slowest member's speed to the target.
 */
/** Insignia an aircraft wears; by default its model's air arm, overridable per aircraft (e.g. a JASDF F-15J). */
export type AircraftNation =
  | 'usn'          // US Navy / Marine Corps (Star & Bars, dark sea blue disc)
  | 'usaf'         // USAAF / USAF / US Army (Star & Bars, insignia blue disc)
  | 'japan'        // Imperial Japanese Navy / Army Hinomaru
  | 'uk'           // RAF / Fleet Air Arm roundel
  | 'rok'          // Republic of Korea Air Force
  | 'west_germany' // Luftwaffe / Marineflieger Balkenkreuz
  | 'france'       // Armée de l'Air cocarde
  | 'australia'    // RAAF: Pacific blue/white 1942-46, RAF-style in Korea, red kangaroo from 1956
  | 'new_zealand'  // RNZAF: Pacific blue/white 1942-46, RAF-style afterwards
  | 'canada'       // RCAF / RCN: RAF-style roundel until 1965, maple leaf afterwards
  | 'south_africa' // SAAF: orange-centred roundel
  | 'netherlands'  // Royal Netherlands Air Force / Navy
  | 'british_pacific' // British Pacific Fleet 1945: blue/white roundel with white bars
  | 'ussr';

export type AirMission = 'cap' | 'barcap' | 'sweep' | 'escort' | 'strike';

export type EnemyAirMissionType =
  | 'dca'               // 1. DCA (防空攔截): 戰鬥機防空攔截，敵基地/艦隊受威脅時緊急升空阻截
  | 'air_sweep'         // 2. Air Sweep/Superiority (制空掃蕩): 零戰/紫電改主力主動尋殲友機搶奪制空權
  | 'scramble'          // 3. Scramble (緊急起飛): 友軍轟炸機接近 1400m 範圍時基地警報緊急昇空
  | 'strike_flagship'   // 4. Strike package (旗艦打擊大編隊): 護航戰機+魚雷機+俯衝轟炸機大編隊專打旗艦
  | 'strike_fleet'      // 5. Strike package (艦隊反艦中編隊): 針對友軍驅逐艦、巡洋艦與護航艦的反艦突擊
  | 'strike_airbase'    // 6. Strike package (陸基轟炸大編隊): 針對友軍前進機場與港口跑道的破壞性重型空襲
  | 'cas'               // 7. CAS (密接空中支援小編隊): 針對地面陸戰隊、裝甲排、兩棲搶灘艇之低空俯衝掃射
  | 'cap'               // 8. CAP (常態防空巡邏): 日軍航母與要塞周邊圓形航線戒備巡邏
  | 'asw_patrol';       // 9. ASW Patrol (時代四/五 OPFOR 反潛巡邏獵殺): Be-12 / Il-38 / Ka-27 搜潛魚雷攻擊

// Aircraft Specific Models for Era 1, Era 2 & Era 3
export type AircraftModel =
  // Era 1 Carrier Air Wing
  | 'f4f'   // F4F Wildcat (Fighter)
  | 'sbd'   // SBD Dauntless (Dive Bomber)
  | 'tbd'   // TBD Devastator (Torpedo Bomber)
  | 'os2u'  // OS2U Kingfisher (Scout / Recon)
  // Era 1 Land-Based Aircraft (友軍陸基重型水平轟炸機、陸基戰鬥機、陸基攻擊機)
  | 'b17'   // B-17 Flying Fortress (4發重型水平轟炸機 · 地毯式航彈打擊)
  | 'p40'   // P-40 Warhawk (陸基主力戰鬥機 · 鯊魚嘴機首 6挺.50機槍)
  | 'a20'   // A-20 Havoc (雙發陸基攻擊機 · 低空跳彈與機槍掃射)
  // Era 2 Carrier Air Wing
  | 'f6f'   // F6F Hellcat (Fighter)
  | 'f4u'   // F4U Corsair (Fighter-Bomber)
  | 'f8f'   // F8F Bearcat (Late-war / Cold War Interceptor)
  | 'sb2c'  // SB2C Helldiver (Dive Bomber)
  | 'tbf'   // TBF Avenger (Torpedo Bomber)
  | 'sc1'   // SC-1 Seahawk (Late-war Recon / Floatplane replacing OS2U)
  // Era 2 Land-Based Aircraft (友軍陸基巨型水平轟炸機、主力戰鬥機、重型攻擊機)
  | 'b24'   // B-24 Liberator (4發遠程水平重轟炸機 · 密集地毯式連環航彈)
  | 'p51'   // P-51D Mustang (野馬戰鬥機 · 6x .50機槍 · 長程高速空優護航)
  | 'p47'   // P-47D Thunderbolt (雷霆式重裝甲戰鬥轟炸機 · 8x .50機槍 · 火箭/雙航彈)
  | 'p38'   // P-38 Lightning (雙身惡魔長程重型戰鬥機 · 20mm機砲 + 4挺.50)
  | 'a26'   // A-26 Invader (雙發高速重型攻擊機 · 機首重火砲群與航彈)
  // Era 3 Land-Based Air Force (韓戰空軍配置: F-86軍刀機、B-29超級堡壘、A-26入侵者)
  | 'f86'   // F-86 Sabre (軍刀噴射戰鬥機 · 後掠翼空優王者 · 6x .50 M3 高速機砲)
  | 'b29'   // B-29 Superfortress (超級堡壘戰略轟炸機 · 24x 地毯式連環炸彈/2000lb巨彈)
  // Era 3 Carrier Air Wing (韓戰 / 冷戰遠東特遣隊 1950-1953)
  | 'f9f'   // F9F-2 Panther (海軍第一代艦載噴射戰鬥機 · 4x 20mm 柯爾特機砲)
  | 'f2h'   // F2H-2 Banshee (雙發艦載噴射戰鬥機 · 長程全天候攔截)
  | 'ad1'   // AD-1 / A-1 Skyraider (天襲者重型活塞攻擊機 · 萬磅外掛怪物)
  | 'f4u4'  // F4U-4 Corsair (後期型海盜攻擊戰鬥機 · 火箭/凝固汽油彈支援)
  | 'af_guardian' // AF-2 Guardian (獵潛衛士 · 雙機編隊反潛機 · 聲自導魚雷與雷達)
  | 'ad3w'  // AD-3W Skyraider AEW (空中預警機 · 腹部巨型 AN/APS-20 雷達罩)
  | 'ho3s1' // HO3S-1 Dragonfly (西科斯基搜救醫療直升機 · 飛行員搜救打撈與傷患後送)
  // Era 4 Carrier Air Wing (越戰 / 導引飛彈航艦大洋特遣隊 1965-1973)
  | 'f8'    // F-8 Crusader (最後的槍騎兵 · 4x 20mm 機砲 · 響尾蛇飛彈)
  | 'f4b'   // F-4B Phantom II (艦隊防空重截擊機 · 麻雀/響尾蛇飛彈)
  | 'f4j'   // F-4J Phantom II (都卜勒雷達俯視俯射 · AIM-7E-2/AIM-9G)
  | 'a4'    // A-4 Skyhawk (輕型攻擊機 · 蛇眼減速炸彈 · 犢牛犬空艦飛彈)
  | 'a6a'   // A-6A Intruder (全天候重攻擊機 · 28枚航彈/電視導引彈)
  | 'a6b_weasel' // A-6B Wild Weasel (防空壓制野鼬機 · AGM-45 反輻射飛彈)
  | 'e1'    // E-1B Tracer (艦載空中預警機 · 8000m全天候雷達哨)
  | 's2'    // S-2 Tracker (雙發艦載反潛機 · 聲吶浮標 · 聲自導魚雷)
  | 'uh2'   // UH-2 Seasprite (艦載搜救/聯絡直升機 · 戰鬥落海飛行員打撈)
  | 'sh2'   // SH-2 Seasprite (艦載反潛直升機 · 聲吶浮標 · Mk 46聲自導反潛魚雷 · 支援LPH/CG/DDG/FFG/DD停機坪)
  | 'c1'    // C-1 Trader (艦載空投運輸機 · 傘兵空降後勤)
  | 'c47'   // C-47 Skytrain「空中列車」戰術傘兵空投運輸機 (時代一~三空降突擊)
  // Era 4 Land-Based Aircraft (友軍野戰陸航)
  | 'p3'    // P-3C Orion (獵戶座陸基四發長程反潛巡邏機 · 磁異探測器MAD · 聲吶浮標網 · 航空魚雷)
  | 'f4e'   // F-4E Phantom II (空軍型幽靈 · 內建 20mm M61 火神砲)
  | 'f105'  // F-105D Thunderchief (雷公超音速戰鬥轟炸機)
  | 'b52'   // B-52D Stratofortress (大肚子巨型同溫層堡壘 · 108枚航彈地毯轟炸走廊)
  | 'a7'    // A-7 Corsair II (精準攻擊機 · 抬頭顯示/電腦投彈)
  | 'ov10'  // OV-10 Bronco (前進空中管制 FAC · 白磷指示火箭 · 輕攻擊)
  | 'uh1'   // UH-1 Iroquois (休伊空中突擊直升機 · 垂直機動作戰機降陸戰隊)
  | 'ah1'   // AH-1G Cobra (眼鏡蛇武裝直升機 · 20mm機砲 · 70mm火箭巢)
  // Enemy Models (多樣化日軍戰機)
  | 'zero'       // A6M Zero 通用代碼
  | 'zero_a6m2'  // A6M2 零戰二一型 (早期靈巧纏鬥王)
  | 'zero_a6m5'  // A6M5 零戰五二型 (推力排氣管、高速空優型)
  | 'ki61'       // Ki-61 飛燕 (陸軍液冷高速戰鬥機 / 攔截機)
  | 'george'     // N1K2-J 紫電改 (重裝防空戰鬥機 · 4x 20mm機砲)
  | 'val'        // D3A 九九艦爆 (俯衝轟炸機)
  | 'judy'       // D4Y 彗星 (液冷高速俯衝轟炸機)
  | 'kate'       // B5N 九七艦攻 (航空魚雷攻擊機)
  | 'jill'       // B6N 天山 (重型大推力艦上攻擊機)
  // Era 2 Kamikaze Special Attack & Missile Carriers
  | 'g4m'        // Mitsubishi G4M2e "Betty" (Twin-engine Ohka rocket mother ship)
  | 'ohka'       // MXY-7 Ohka "Cherry Blossom" (Rocket-powered anti-ship suicide missile)
  | 'kamikaze_zero' // A6M5 Zero Kamikaze (Dedicated dive-bomb suicide strike)
  | 'kamikaze_judy' // D4Y Suisei Kamikaze (High-speed suicide dive strike)
  // Era 3 OPFOR Jet & Strike Aircraft (冷戰遠東聯軍 - 徹底移除日軍機)
  | 'mig15'      // MiG-15 (後掠翼噴射戰鬥機 · 1x 37mm + 2x 23mm 重砲 · 高空高速空優截擊)
  | 'tu14'       // Tu-14 Bosun (雙噴射魚雷/水平轟炸機 · 高速掠海突擊)
  | 'la11'       // La-11 (活塞式遠程護航戰鬥機 · 3x 23mm NS-23 · 志願軍空軍與蘇聯第64殲擊航空軍)
  | 'yak9'       // Yak-9 (活塞式輕型戰鬥機 · 靈巧盤旋、機首 20mm 機砲)
  | 'il10'       // IL-10 (鐵獸裝甲強擊機 · 23mm雙翼砲 · 堅固重裝甲低空俯衝掃射)
  // Era 4 OPFOR Aircraft & Missile Attack Craft (蘇聯海空軍 + 北越人民軍空軍 聯合打擊編裝)
  | 'mig17'      // MiG-17 Fresco (高亞音速纏鬥機 · 37mm/23mm機砲 · VPAF 923團)
  | 'mig19'      // MiG-19 Farmer (超音速戰鬥機 · 3x 30mm NR-30重砲 · VPAF 925團)
  | 'mig21'      // MiG-21 Fishbed (2馬赫三角翼攔截機 · K-13 環礁空空飛彈 · VPAF 921團)
  | 'su7'        // Su-7 Fitter (蘇聯空軍超音速強擊機 · 30mm機砲 / 500kg炸彈 / 57mm火箭)
  | 'il28'       // IL-28 Beagle (雙噴射輕轟炸機 · 魚雷/反艦火箭)
  | 'tu16'       // Tu-16 Badger (蘇聯海軍航空兵長程飛彈轟炸機 · KSR-5 / AS-5 重型超音速反艦飛彈)
  // Era 5 BLUFOR Carrier Air Wing (現代神盾與超視距航母大洋艦隊 1973-1991)
  | 'f14a'   // F-14A Tomcat (雄貓可變後掠翼重截擊機 · AWG-9 雷達 · AIM-54 鳳凰長程飛彈/反飛彈)
  | 'fa18a'  // F/A-18A Hornet (大黃蜂多用途戰鬥攻擊機 · 9M 響尾蛇 / 麻雀 / 魚叉)
  | 's3a'    // S-3A Viking (維京雙噴射艦載長程反潛機 · 魚雷 / 水雷 / 魚叉反艦)
  | 'a6e'    // A-6E Intruder (全天候全天候重型攻擊機 · TRAM 紅外夜視光電轉塔 · 鋪路雷射炸彈)
  | 'e2c'    // E-2C Hawkeye (鷹眼空中早期預警機 · APS-125 巨型旋轉天線罩 · 艦隊指管中繼)
  | 'ea6b'   // EA-6B Prowler (徘徊者四座全頻率電子作戰機 · ALQ-99 干擾莢艙 · AGM-88 HARM)
  | 'c2a'    // C-2A Greyhound (灰狗艦載戰術 COD 運輸機 · 關鍵人員物資特快投送)
  | 'sh3f'   // SH-3F Sea King (海王遠洋重型反潛直升機 · 吊放聲吶 · 聲自導反潛魚雷)
  | 'av8b'   // AV-8B Harrier II (海獵鷹垂直起降密接支援攻擊機 · 25mm 機砲 · 火箭/小牛)
  | 'ch53'   // CH-53 Sea Stallion (海種馬重型運輸突擊直升機 · 吊掛重裝甲與大批陸戰隊)
  // Era 5 BLUFOR Land-Based Aircraft (北約/美國空軍與陸軍航空隊)
  | 'a10a'   // A-10A Thunderbolt II (疣豬雷霆二式 · 30mm GAU-8 復仇者轉管巨砲 · AGM-65 小牛)
  | 'ah64a'  // AH-64A Apache (阿帕契重裝武裝直升機 · 16x 地獄火攻頂飛彈 · 30mm 鏈砲)
  | 'ah1w'   // AH-1W SuperCobra (超級眼鏡蛇武裝直升機 · 拖式飛彈 · 響尾蛇空空防衛)
  | 'f15a'   // F-15A Eagle (純空優制空鷹 · 9G 機動 · AIM-7F 麻雀 / AIM-9L 全向響尾蛇)
  | 'f16a'   // F-16A Fighting Falcon (戰隼極致機動戰機 · 電傳飛控 · 機砲/響尾蛇/小牛)
  | 'e3a'    // E-3A Sentry (哨兵望樓預警機 · 波音707機載巨型雷達 · 全戰區情資鏈接)
  | 'f111'   // F-111 Aardvark (土豚超音速變後掠翼低空突防戰術轟炸機 · 地形跟隨雷達 · 鋪路穿甲)
  | 'c130'   // C-130 Hercules (大力士戰術運輸機 · 前進野戰戰區快速空投)
  // Era 1 Player Aircraft Additions & Expansions
  | 'p36a'  // P-36A Hawk (珍珠港迎擊星型引擎截擊機 · .50+.30機槍 · 極佳盤旋)
  | 'b25'   // B-25B Mitchell (雙引擎中型轟炸機 · 杜立德特遣隊 · 3x 500lb航彈)
  | 'p39d'  // P-39D Airacobra (空中眼鏡蛇 · 機首 37mm 穿甲機砲 · 仙人掌航空隊對地重砲)
  // Era 1 Allied AI Aircraft (綠色英軍皇家空軍/海軍航空隊)
  | 'hurricane'   // Hawker Hurricane Mk.II (颶風式戰鬥機 · 8x .303 機槍)
  | 'spitfire_v'  // Supermarine Spitfire Mk.V (早期噴火五型 · 2x 20mm 機砲)
  | 'beaufighter' // Bristol Beaufighter (美福特雙發重打擊機 · 4x 20mm + 航空魚雷)
  | 'swordfish'   // Fairey Swordfish (劍魚式雙翼魚雷轟炸機 · Mark 12 航空重魚雷)
  // Era 2 Player Aircraft Additions
  | 'b17_late' // B-17G Flying Fortress Late (飛行堡壘後期型 · 前下頜雙聯機槍塔/刺針尾砲)
  // Era 2 Allied AI Aircraft (綠色英軍皇家空軍/海航)
  | 'spitfire_xiv' // Supermarine Spitfire Mk.XIV (格里芬發動機噴火十四 · 高空高速截擊)
  | 'tempest'      // Hawker Tempest Mk.V (暴風五型火箭戰轟機 · 4x 20mm + 8x RP-3火箭)
  | 'mosquito'     // de Havilland Mosquito FB.VI (蚊式木製戰術轟炸機 · 高速點穴穿甲)
  | 'lancaster'    // Avro Lancaster B.I (蘭開斯特四發重轟炸機 · 6x 1000lb地毯轟炸走廊)
  // Era 3 Allied AI & US Cross-Add Aircraft (韓戰聯合國軍/英聯邦/大韓民國空軍)
  | 'meteor'      // Gloster Meteor F.8 (流星八型噴射戰鬥機 · 澳軍 RAAF 駐韓主力)
  | 'sea_fury'    // Hawker Sea Fury FB.11 (海怒式極速活塞戰鬥機 · 皇家海軍擊落MiG-15戰神)
  | 'f82'         // North American F-82 Twin Mustang (雙野馬長程夜間截擊機 · 韓戰首開紀錄)
  | 'rokaf_p51'   // North American F-51D Mustang (大韓民國空軍「信仰之隊」密接打擊機)
  | 'firefly_as5' // Fairey Firefly AS.5 (螢火蟲艦載反潛對地打擊機 · 16x 60磅火箭)
  // Era 4 Allied AI & US Cross-Add Aircraft (南越空軍 VNAF / 早期北約 / 美軍戰術部隊)
  | 'a1h'         // A-1H Skyraider (天襲者重攻擊機 · 越戰 Sandy 搜救護航 · 萬磅載彈)
  | 'a37b'        // A-37B Dragonfly (蜻蜓式反叛亂雙噴射輕攻擊機 · 7.62mm轉管砲)
  | 'f5a'         // F-5A Freedom Fighter (自由鬥士超音速戰鬥機 · 2x 20mm機砲 + 響尾蛇)
  | 'f104g'       // F-104G Starfighter (西德海航星式反艦機 · 2x AS.34 鸕鶿超音速反艦飛彈)
  | 'mirage3'     // Dassault Mirage IIIE (幻象三型無尾三角翼截擊機 · R.530 飛彈)
  | 'hunter_fga9' // Hawker Hunter FGA.9 (獵鷹式經典攻擊機 · 4x 30mm 亞丁重砲)
  // Era 5 Allied AI Aircraft (晚期冷戰北約多國空軍 · 嚴格止步於 SARH 半主動雷達導引)
  | 'f4f_phantom' // F-4F Phantom II (西德空軍幽靈二式 · AN/APQ-120雷達 · 4x AIM-7F 麻雀 SARH)
  | 'tornado_gr1' // Panavia Tornado GR.1 (狂風電戰突防打擊機 · 2x ALARM 反輻射 + 海鷹反艦)
  | 'tornado_ids' // Panavia Tornado IDS (狂風反跑道/反裝甲打擊機 · 2x JP233 穿甲集束子母彈)
  | 'tornado_adv' // Panavia Tornado ADV F.3 (狂風長程防空截擊機 · 4x Skyflash SARH)
  | 'mirage2000'  // Dassault Mirage 2000C (法國空軍幻象 2000C · 2x Super 530D SARH)
  | 'jaguar_gr1'  // SEPECAT Jaguar GR.1 (美洲豹超音速攻擊機 · 翼頂響尾蛇 + 雷射炸彈)
  // Era 5 OPFOR Soviet Navy & Air Force (蘇聯海空軍冷戰終極打擊部隊)
  | 'tu95'   // Tu-95 Bear (熊式長程戰略飛彈轟炸機 · 掠海遠程超音速巡弋飛彈突襲)
  | 'tu22m3' // Tu-22M3 Backfire-C (逆火超音速變後掠翼轟炸機 · 3x Kh-22 暴風雨超音速反艦飽和突襲)
  | 'yak38'  // Yak-38 Forger (鐵匠垂直起降戰鬥機 · 基輔級航母專屬輕攔截)
  | 'ka27'   // Ka-27 Helix (螺旋同軸雙旋翼反潛直升機 · 吊放聲吶 · APR-2 航空魚雷)
  | 'mig29a' // MiG-29A Fulcrum (支點前線超音速戰鬥機 · 頭盔瞄準鏡 · R-73 高離軸格鬥彈)
  | 'su27'   // Su-27 Flanker (側衛重型遠程空優戰鬥機 · 超遠程 R-27 · 眼鏡蛇機動)
  | 'a50'    // A-50 Mainstay (主桅長程空中早期預警機 · 伊留申-76 改裝)
  | 'su25'   // Su-25 Frogfoot (蛙足重裝甲近接支援強擊機 · 雙管30mm · S-24大火箭)
  | 'mi24'   // Mi-24 Hind (雌鹿空中飛行戰車 · 12.7mm四聯旋轉機槍 · 9M114 螺旋反裝甲)
  // Era 1-2 Allied AI Aircraft Additions (澳洲 / 英國 · Allied)
  | 'beaufort'    // 時代一 Bristol Beaufort (澳洲 DAP 生產 · RAAF 第100中隊魚雷轟炸機)
  | 'boomerang'   // 時代一 CAC Boomerang 回力鏢 (澳洲自製戰鬥 / 陸軍協同機)
  | 'seafire'     // 時代二 Supermarine Seafire 海火 (艦隊航空隊艦載噴火)
  | 'barracuda'   // 時代二 Fairey Barracuda 梭魚 (艦隊航空隊魚雷 / 俯衝轟炸機)
  | 'walrus' // 時代一/二 Supermarine Walrus 海象式水陸兩用偵察機 (英國/澳洲巡洋艦與戰艦彈射機)
  // Era 4-5 Allied AI Aircraft Additions (英聯邦 / 北約 · Allied)
  | 'canberra'    // 時代四 English Electric Canberra B.20 坎培拉 (RAAF 第2中隊 · 越南)
  | 'buccaneer'   // 時代五 Blackburn Buccaneer S.2B 海盜式 (英國低空海上打擊機)
  | 'sea_harrier' // 時代五 BAe Sea Harrier FRS.1 海獵鷹 (福克蘭戰爭艦載戰鬥機)
  | 'lynx'   // 時代四/五 Westland Lynx HAS.2 山貓艦載直升機 (北約巡防艦/驅逐艦 · Sea Skua / Mk 46)
  // Enemy Models Additions (日軍水上機與陸軍戰鬥機)
  | 'e13a'   // 時代一/二 愛知 E13A 零式水上偵察機 Jake (重巡/戰艦彈射水上偵察機 · 三座雙浮筒)
  | 'rufe'   // 時代一 A6M2-N 二式水上戰鬥機 Rufe (所羅門群島水上戰鬥機隊)
  | 'ki84'   // 時代二 Ki-84 四式戰鬥機 疾風 Frank (陸軍末期最強戰鬥機)
  // Era 3-5 OPFOR Aircraft Additions (北韓 / 蘇聯)
  | 'po2'    // 時代三 Po-2 夜間騷擾雙翼機 Bedcheck Charlie (韓戰北韓夜襲)
  | 'be12'   // 時代四 Beriev Be-12 Chaika (別里耶夫 Be-12 海鷗式雙發反潛水上飛機 · 磁異探測尾針 · APR-1 航空魚雷)
  | 'mig23'  // 時代五 MiG-23ML Flogger-G (鞭撻者可變後掠翼戰鬥機 · R-23/R-24 · 華約數量最多的第三代戰機)
  | 'mig31'  // 時代五 MiG-31 Foxhound 獵狐犬 (遠程截擊機 · R-33 · Zaslon 相控陣雷達)
  | 'il38'   // 時代五 Ilyushin Il-38 May (伊留申 Il-38 五月遠洋四發反潛巡邏機 · 聲吶浮標網 · AT-1/APR-2 魚雷)
  // Player Aircraft Additions (美軍)
  | 'pby'    // 時代一/二 PBY-5A Catalina (卡特琳娜水陸兩用巡邏機 · 黑貓夜間反艦 / 反潛 / 搜救)
  | 'f84'    // 時代三 F-84E/G Thunderjet (雷霆噴射戰鬥轟炸機 · 韓戰聯合國軍主力對地攻擊機)
  | 'ac47'   // 時代四 AC-47D Spooky 幽靈砲艇機 (三挺 GAU-2 迷你砲 · 夜間支援)
  | 'f100'   // 時代四 F-100D Super Sabre 超級軍刀 (越戰戰轟 / Misty 快速前進管制)
  | 'ch46'   // 時代四 CH-46 Sea Knight 海騎士 (陸戰隊縱列雙旋翼突擊運輸直升機)
  | 'sh60b'; // 時代五 SH-60B Seahawk (海鷹 LAMPS III 艦載反潛直升機 · Mk 46 魚雷 / 企鵝反艦飛彈)

export type AircraftRole =
  | 'fighter'
  | 'dive_bomber'
  | 'torpedo_bomber'
  | 'scout'
  | 'level_bomber'
  | 'attacker'
  | 'aew'       // 空中早期預警機 (AD-3W)
  | 'rescue'    // 搜救/醫療直升機 (HO3S-1)
  | 'transport'; // 戰術空投運輸機 (C-1)

export interface LifeRaft {
  id: string;
  side: 'player' | 'enemy';
  pos: Vector2D;
  /** The aircraft the crew came from; absent for a ship's raft. */
  planeModel?: AircraftModel;
  planeName: string;
  pilotName: string;
  /** Men aboard (aircrew who got out, or a ship's survivors). Default 1. */
  crew?: number;
  /** Raft from a sunk ship rather than a downed aircraft. */
  fromShip?: boolean;
  timer: number;       // 存活倒數 (秒，預設 90s)
  maxTimer: number;    // 90s
  rescued: boolean;
  rescueProgress: number; // 0 to 3s when unit is in proximity
  isOnLand?: boolean;  // 降落於陸地島嶼/大陸之跳傘飛行員
  isCapturedPOW?: boolean; // 是否已被作為戰俘收押
  /** A downed airman on land making for his own side's command post (its id / position). */
  walkingTo?: { id: string; name: string; pos: Vector2D };
  /** Game time until which the other side's troops know where he is (an airman on land hides). */
  spottedUntil?: number;
}

export type AircraftState =
  | 'climbing'
  | 'cruising'
  | 'patrolling'
  | 'diving'
  | 'pullout' // 俯衝投彈後大G值拉起脫離 (High-G Pullout with wingtip vortex)
  | 'attacking'
  | 'bombing_run' // 專屬直線穿越目標平飛轟炸走廊 (Straight-Line Bombing Corridor)
  | 'returning'
  | 'landing'
  | 'shot_down'
  | 'kamikaze_dive';

export interface Aircraft {
  id: string;
  squadronId: string;
  model: AircraftModel;
  role: AircraftRole;
  side: ShipSide;
  pos: Vector2D;
  vel: Vector2D;
  heading: number;
  targetHeading: number;
  speed: number;
  maxSpeed: number;
  altitude: number; // 0 to 1 (1 = high cruise, 0.15 = sea level attack)
  state: AircraftState;
  pulloutTimer?: number;
  breakawayTimer?: number;
  health: number;
  maxHealth: number;
  order: UnitOrder;
  targetPos?: Vector2D;
  hasPayload: boolean;
  ammoRemaining?: number;
  maxAmmo?: number;
  gunAmmo?: number;
  maxGunAmmo?: number;
  /** Gun ammunition set from the historical battery (aircraftArmament.ts). */
  gunsInitialised?: boolean;
  flightName?: string;
  flightCallsign?: string;
  flightNumber?: number;
  payloadType?: AircraftPayloadType;
  payloadName?: string;
  carrierId?: string;
  shootCooldown: number;
  deathTimer?: number;
  wingmanOffset: Vector2D;
  name: string;
  isKamikaze?: boolean;
  hasOhkaAttached?: boolean;
  // 直線穿透轟炸走廊屬性 (Straight-Line Bombing Run Corridor)
  bombingRunHeading?: number;
  bombingRunTarget?: Vector2D;
  bombingDropsTotal?: number;
  bombingDropsLeft?: number;
  bombingDropCooldown?: number;
  missionType?: EnemyAirMissionType;
  nation?: AircraftNation; // 機徽覆寫：同一機型由不同國家操作時 (如日本航空自衛隊 F-15J)
  /** Flown from a cruiser's / destroyer's own deck (AI recovers it to the same ship). */
  shipDetachment?: boolean;
  homeBaseId?: string; // 母基地：返航降落的機場 (Installation id) 或航艦 (Ship id)
  ferryTo?: string; // 轉場目的地 (機場或航艦 id)：抵達後降落並計入該基地庫存
  sonobuoyDropTimer?: number; // 反潛巡邏自動布放聲納浮標計時
  airMission?: AirMission; // 戰術任務：CAP / BARCAP / 戰鬥掃蕩 / 護航 / 打擊編隊
  packageId?: string; // 所屬打擊編隊 (護航機與打擊機共用)
  missionTimer?: number; // 掃蕩滯空剩餘時間
  interceptTargetId?: string; // 目前鎖定的攔截目標 (避免每格切換)
  /** Seconds the player side's air picture still holds this aircraft (radar / visual track). */
  trackedByPlayer?: number;
  /** Seconds the enemy side's air picture still holds this aircraft. */
  trackedByEnemy?: number;
  // 半主動雷達導引機頭照射狀態 (SARH Nose Radar Illumination)
  sarhIlluminatingTargetId?: string;
  sarhHoldTimer?: number;
  // 轟炸機與攻擊機自衛機槍火力 (Defensive Tail/Dorsal Gunners)
  hasDefensiveTurret?: boolean;
  rearGunnerCooldown?: number;
  hasFiredRockets?: boolean;
  // 戰機多元墜毀物理與解體模式 (Multi-mode Aircraft Crash Physics)
  crashMode?: 'smoke' | 'burn' | 'breakup' | 'spin';
  crashSpinSpeed?: number;
  crashDebris?: {
    x: number;
    y: number;
    vx: number;
    vy: number;
    rot: number;
    rotSpeed: number;
    type: 'wing' | 'tail' | 'prop';
  }[];
  // 時代四機載自我防禦系統 (Era 4 Chaff / Flare & Evasive Break Maneuvers)
  chaffCount?: number;
  maxChaff?: number;
  flareCount?: number;
  maxFlare?: number;
  cmCooldown?: number; // 誘餌發射間隔
  sonarPingCooldown?: number; // 反潛機聲吶浮標/吊放聲吶探測脈衝冷卻
  sonobuoyAmmo?: number; // 機載可投擲被動聲納浮標剩餘數量 (Era 3-5 ASW)
  maxSonobuoyAmmo?: number; // 機載被動聲納浮標最大攜帶量
  sonobuoyModel?: string; // 史實被動聲納浮標型號 (AN/SSQ-2 / SSQ-41 / SSQ-53)
  isEvading?: boolean;
  evasionTimer?: number;
  evasionTurnSign?: number;
  /** The missile being evaded, steered against every frame until the evasion ends. */
  evadeMissileId?: string;
  /** Player-assigned close escort: the friendly aircraft this fighter stays with and protects. */
  escortTargetId?: string;
  /** Hovering with the dipping sonar lowered: where, seconds in the dip, next ping. */
  dipping?: { pos: Vector2D; time: number; pingTimer: number; lastPingAt?: number };
  evasionTactic?: 'notching' | 'breaking';
  lastSeadCounterfireTime?: number;
  // 時代四蘇越「一擊脫離」戰術狀態 (Era 4 Soviet Hit-and-Run Intercept AI)
  isHitAndRunActive?: boolean;
  disengageTimer?: number;
  bugOutHeading?: number;
  /** Turn points an escalated raid flies before running in on its target. */
  ingress?: Vector2D[];
}

export type InstallationType =
  | 'airfield'
  | 'coastal_gun'
  | 'radar_station'
  | 'ammo_depot'
  | 'ship_repair_dock'   // 友軍船舶維修設施 / 應急造船廠浮塢
  | 'pontoon_pier'       // 浮式人工棧橋港 (急造港口 - 可供海運卸載與建立全島補給線)
  | 'major_naval_port'   // 正規深水軍港 (由工兵駐守棧橋港升級或直接採購之全功能戰略深水大港)
  | 'supply_depot'       // 戰地輜重補給樞紐 (加速地面部隊建制度整備與彈藥調配)
  | 'field_hospital'     // 戰地野戰醫院 (救治傷患、快速恢復陸上部隊組織度與兵員)
  | 'infantry_squad'     // 步兵班 (NATO Infantry X with squad dot)
  | 'infantry_platoon'   // 步兵排 (NATO Infantry X with platoon pips)
  | 'tank_platoon'       // 戰車排 (NATO Armor oval with platoon pips)
  | 'tank_battalion'     // 戰車大隊 (NATO Armor oval with battalion ticks)
  | 'towed_artillery'    // 拖曳砲型兵陣地 (NATO Field Artillery solid dot)
  | 'flak_battery'       // 防空高射砲陣地 (NATO Air Defense)
  | 'command_post'       // 指揮所 (NATO HQ Command Post Staff Flag)
  | 'battalion_cp'       // 營指揮所 (前進作戰指揮部 - 呼叫支援選單與地面部隊增援集結出生點)
  | 'hidden_tunnel'      // 地下坑道隱蔽點 (Tunnel Ambush Spawner)
  | 'city'               // 城市/城鎮核心市區 (密集街區與混凝土建築，提供部隊城市戰掩體)
  | 'town'               // 城鎮市集 (提供部隊城市戰掩蔽)
  | 'settlement'         // 沿海漁村與定居點 (平民居住區)
  | 'rail_station'       // (原)民用鐵路車站 (地面部隊進駐即可控制 · 我方控制時鐵路縮短運補時程 · 提供時間值 TP)
  | 'motor_pool'         // 調車場 (車輛集結整備場 · 呼叫裝甲/車輛/火砲增援)
  | 'pow_camp'           // 戰俘營 (雙方皆有：我方構工建造、敵方預設於後方)
  | 'copra_plantation'   // 椰乾種植園 (時代一/二 · 勢力範圍時產出 RP/MP)
  | 'civil_wharf'        // 民用碼頭/漁港 (控制時產出時間值 TP)
  | 'sugar_mill'         // 南洋興發 製糖所 (時代二 · RP)
  | 'power_plant'        // 發電廠 (時代三 水力 / 時代五 燃煤 · RP/PP)
  | 'pagoda'             // 佛寺 (時代四 · 受保護文化設施 · PP)
  | 'factory'            // 工業區/工廠 (時代五 · RP/TP)
  | 'civil_hospital'     // 中立民間醫院 (教會醫院 / 市立醫院 · 我方勢力範圍時救治附近部隊並提供政治值 PP)
  | 'refugee_camp'       // 戰地難民收容營 (聯合國/紅十字帳篷區，遭受火力攻擊扣除政治值 PP)
  // 時代四特種防空與前進雷達作戰設施 (Era 4 Cold War / Vietnam Installations)
  | 'sa2_sam_site'       // SA-2 導針 (Guideline) 地空防空飛彈發射營
  | 'sa3_sam_site'       // S-125 涅瓦河 / SA-3 Goa 低空強化地空防空飛彈發射營
  | 'fan_song_radar'     // Fan Song 扇歌火控制導雷達陣地 (摧毀後癱瘓聯網之 SA-2 發射陣地)
  | 'forward_fob'        // 美軍野戰前進作戰基地 (Forward Operating Base · 直升機補給突擊點)
  | 'sam_hawk'           // 美軍陸戰隊 MIM-23 鷹式防空飛彈排 (Hawk SAM Site)
  | 'bunker_nest'        // 加固鋼筋混凝土機槍/迫擊砲掩體 (Fortified Bunker)
  | 'rubber_plantation'  // 中立橡膠種植園加工廠 (提供叢林步兵掩蔽)
  | 'river_ferry'        // 沿河渡口碼頭與浮筒棧橋 (交通要道)
  | 'radio_station'      // 廣播電台/通訊中繼站 (雷達視野中繼)
  | 'ammo_cache'         // 前沿彈藥庫存點
  | 'watchtower'         // 邊境瞭望高塔哨所
  // 時代五現代防空與遠程巡弋飛彈陣地 (Era 5 Modern Missile Installations)
  | 'sam_patriot'        // MIM-104 愛國者長程防空/反飛彈發射連 (Mach 4.5 攔截超音速戰機與巡弋反艦飛彈)
  | 's300_sam_site'      // S-300PMU 驕子長程防空飛彈營 (SA-10 / 48N6 遠程區域防空)
  | 'coastal_harpoon'    // 岸置魚叉反艦飛彈連 (RGM-84 岸對海掠海突防)
  | 'coastal_rubezh'     // 4K51 邊界岸置反艦飛彈營 (P-15M / Redut 超重型岸艦打擊)
  | 'glcm_site'          // BGM-109G 陸基戰斧巡弋飛彈陣地 (遠程外科手術打擊敵要塞基地)
  | 'scud_site';         // 華約 9K72 飛毛腿-B 戰術彈道飛彈發射營 (Scud-B SSM 重型戰術地對地彈道打擊)

export interface Installation {
  id: string;
  type: InstallationType;
  name: string;
  weaponDesc?: string;
  pos: Vector2D;
  angle: number;
  health: number;
  maxHealth: number;
  armor?: number;
  damage?: number;
  blastRadius?: number;
  range: number;
  cooldown: number;
  reloadTime: number;
  isDestroyed: boolean;
  side: ShipSide;
  spawnTimer?: number;
  strongholdId?: string;
  isASuWOnly?: boolean;
  upgradeTimer?: number; // 工兵駐守升級累積時間 (例如急造棧橋港達 35s 升級為正規軍港)
  civilianZoneRadius?: number; // 城市/城鎮/定居點/難民營之平民區影響半徑 (米)
  isCivilian?: boolean;        // 是否為非軍事平民保護區 (受擊將觸發附帶損害警告與扣除政治值 PP)
  isRadarEmitting?: boolean;   // 雷達發射信號 (供 AGM-45 反輻射飛彈追蹤)
  samMissilesReady?: number;   // 鷹式/SA-2 飛彈備射量
  samMaxMissiles?: number;
  captureProgress?: number;    // 陣地/設施佔領進度 (0~100)
  /** Who is taking the installation (airfields). */
  captureBy?: 'player' | 'enemy';
  /** Whose troops hold the ground round a civilian site (villages, towns, stations, airports). */
  controlledBy?: 'player' | 'enemy';
  /** Airfield knocked out by conventional attack: runway cratered, repair progress 0..1. */
  cratered?: { progress: number };
  /** Destroyed outright by a nuclear burst (only rebuilding by engineers brings it back). */
  nuclearDestroyed?: boolean;
  /** Rebuild progress of a destroyed installation (engineers on site), 0..1. */
  rebuildProgress?: number;
  /** Settlements: built fabric (BLD) and its maximum, and how full of people the place is (POP, 0..1). */
  bld?: number;
  maxBld?: number;
  pop?: number;
  /** Seconds since the last fighting or explosion in or near the settlement. */
  quietFor?: number;
  /** Refugee band last reported: 0 = full, 1 = half gone, 2 = nearly empty. */
  popBand?: number;
  /** Engineers are repairing this damaged installation (for the start / finish reports). */
  underRepair?: boolean;
  /** A FARP: an airfield for helicopters and V/STOL jets only. */
  rotaryOnly?: boolean;
  /** Built on what was a civilian site (airport, station): drawn as such. */
  wasCivil?: boolean;
  /** Prisoners held (POW camps, at most 80 each). */
  prisoners?: number;
  /** Prisoners taken beyond the camps' room, waiting for a place. */
  prisonersWaiting?: number;
}

export interface IslandStronghold {
  id: string;
  name: string;
  cpPos: Vector2D;
  isCaptured: boolean;
  captureProgress: number; // 0 to 100
  garrisonIds: string[];
  hasTriggeredAmbush?: boolean;
  hasTriggeredBanzai?: boolean;
  /** The banzai charge's second wave: seconds until it comes, and where it was first aimed. */
  secondBanzai?: { delay: number; aim: Vector2D };
}

export interface ForestBelt {
  id: string;
  points: Vector2D[]; // Continuous organic polygon boundary
  density: number;
  biome: 'rainforest' | 'mangrove' | 'bamboo' | 'palms';
}

export interface MountainRidge {
  id: string;
  spine: Vector2D[]; // Connected ridgeline points
  width: number;
  height: number;
  peaks: { pos: Vector2D; elevation: number; label: string }[];
}

export interface LagoonWater {
  center: Vector2D;
  radius: number;
  points: Vector2D[]; // Lagoon interior water polygon
  depth?: number;
  channelBreaches?: { angle: number; width: number }[];
  /** Reef-pass water polygons (mouth corners first and last, the lagoon edge in the middle), for drawing. */
  channels?: Vector2D[][];
}

export interface TerrainZone {
  kind: 'delta' | 'karst' | 'heath' | 'upland' | 'plateau' | 'tidal_flat' | 'plantation';
  points: Vector2D[];
}

export interface Island {
  id: string;
  name: string;
  center: Vector2D;
  radius: number;
  points: Vector2D[];
  contours: Vector2D[][];
  installations: Installation[];
  strongholds?: IslandStronghold[];
  isFriendlyBase?: boolean;
  isFullyCaptured?: boolean;
  isMainland?: boolean;
  isAtoll?: boolean;
  lagoons?: LagoonWater[];
  forestBelts?: ForestBelt[];
  mountainRidges?: MountainRidge[];
  jungles?: { x: number; y: number; radius: number; density: number }[];
  roads?: { points: Vector2D[]; type: 'road' | 'trail' | 'highway' | 'rail' }[];
  hills?: { x: number; y: number; radius: number }[];
  /** `straight` keeps a canal ruler-straight (no meander); `name` labels it on the map. */
  rivers?: { points: Vector2D[]; width: number; straight?: boolean; name?: string }[];
  /** Inland lakes and reservoirs (impassable to ground units). */
  lakes?: { id: string; name?: string; points: Vector2D[] }[];
  /** Regions with a distinct land form: river delta, karst towers, heath, uplands, tidal flats ... */
  terrainZones?: TerrainZone[];
}

export type ProjectileType =
  | 'shell'
  | 'bullet'
  | 'torpedo'
  | 'bomb'
  | 'depth_charge'
  | 'rocket'
  | 'hedgehog'
  // 時代四導引飛彈系統 (Era 4 Guided Missiles)
  | 'missile_aam'   // 空對空飛彈 (AIM-9 響尾蛇 / AIM-7 麻雀 / K-13 環礁) - 具反機與反飛彈攔截
  | 'missile_sam'   // 面對空飛彈 (Terrier / Tartar / Sea Sparrow / SA-2 / Hawk) - 攔截敵機與飛彈
  | 'missile_ashm'  // 空艦/艦艦飛彈 (AGM-12 犢牛犬 / P-15 冥河反艦飛彈 / RGM-84 / P-700) - 重甲貫穿
  | 'missile_arm'   // 反輻射飛彈 (AGM-45 百靈鳥 / AGM-88 HARM / Kh-31P) - 專門追蹤雷達信號
  | 'missile_cruise' // 巡弋飛彈 (戰斧 TLAM / 陸基 GLCM / RK-55 石榴石 / 潛射戰斧) - 長程精確外科手術打擊
  | 'missile_ssm'   // 地對地戰術彈道/巡弋飛彈 (9K72 飛毛腿-B Scud-B / 9K79 圓點 Tochka-U / ATACMS)
  | 'slbm_trident'  // 俄亥俄級潛射彈道核飛彈 (UGM-133 Trident II D5)
  | 'slbm_r39';     // 颱風級潛射彈道核飛彈 (R-39 Rif)

export type AshmVariant =
  | 'harpoon_rgm84'
  | 'harpoon_ugm84'
  | 'harpoon_agm84'
  | 'exocet_mm40'
  | 'exocet_mm38'
  | 'p700_granit'
  | 'p500_bazalt'
  | 'p270_moskit'
  | 'p15_styx'
  | 'kh22_burya'
  | 'ksr5_kelt'
  | 'agm12_bullpup';

export type AshmFlightProfile =
  | 'pop_up_dive'
  | 'ultra_sea_skim'
  | 'datalink_leader'
  | 'datalink_follower'
  | 'supersonic_sprint'
  | 'high_plunge'
  | 'subsonic_cruise';

export interface Projectile {
  id: string;
  type: ProjectileType;
  side: ShipSide;
  pos: Vector2D;
  vel: Vector2D;
  originPos: Vector2D;
  targetPos: Vector2D;
  flightProgress: number;
  maxDistance: number;
  distanceTraveled: number;
  damage: number;
  blastRadius: number;
  speed: number;
  heading: number;
  isDead: boolean;
  trail: Vector2D[];
  fuseTimer?: number;
  attackerName?: string;
  /** Fired by a unit the player does not command (AI frontline forces): no collateral penalty. */
  autonomous?: boolean;
  sourceModel?: AircraftModel;
  bombType?: AircraftPayloadType;
  /** Warhead class deciding effect per target type (aircraftArmament.ts). */
  warhead?: 'he' | 'ap' | 'heat' | 'cluster' | 'incendiary' | 'gun';
  /** Fraction of a gun round's or rocket's damage that gets through tank armour. */
  vsArmour?: number;
  isNapalm?: boolean;
  /** A gout of burning fuel from a flame tank or flamethrower (drawn as a fireball). */
  isFlame?: boolean;
  isTinyTim?: boolean;
  isAcousticHoming?: boolean;
  /** Squid / Limbo / Bofors / RBU rounds sink to a set depth instead of needing a contact hit. */
  isDepthFused?: boolean;
  arcAltitude?: number;
  tumbleAngle?: number;
  isBeamTracer?: boolean; // 仿 M61 火神砲 / GSh-23 連續高亮光束彈幕
  isNuclear?: boolean;
  isSLBM?: boolean;
  targetEntityId?: string;
  targetEntityType?: 'aircraft' | 'ship' | 'installation' | 'projectile' | 'ground';
  guidanceType?: 'ir' | 'sarh' | 'radio' | 'tv' | 'anti_radiation' | 'passive_radar_arm' | 'active_radar' | 'command_radar' | 'semi_active_radar' | 'radar_homing' | 'infrared' | 'laser';
  turnRate?: number;
  isInterceptionMissile?: boolean;
  isSeaSkimming?: boolean;
  // ASROC 反潛火箭助飛魚雷與聲自導魚雷 (ASROC & Acoustic Homing Torpedo)
  isASROC?: boolean;
  asrocStage?: 'boost' | 'glide' | 'parachute' | 'water_homing';
  asrocTimer?: number;
  acousticPingTimer?: number;
  sarhIlluminatorId?: string; // 機頭/艦載射控雷達照射源 ID
  isDecoyed?: boolean; // 被箔條雲/熱焰彈誘騙偏航
  /** 53-65K-type wake homer: follows the ship's wake, deaf to acoustic decoys. */
  wakeHoming?: boolean;
  /** Decoy the seeker has taken instead of its target. */
  decoyId?: string;
  /** Decoys this seeker has already looked at (one seduction roll each). */
  seenDecoys?: string[];
  /** Time to the next seeker evaluation against decoys and jamming. */
  seekerTimer?: number;
  // 時代五 ATACMS / MLRS 戰術陸基火箭特徵
  isClusterSubmunition?: boolean;
  clusterBombletsCount?: number;
  isBunkerBuster?: boolean;
  isAtacms?: boolean;
  isMLRS?: boolean;
  minLockRange?: number; // 早期麻雀最小解鎖射程 (1200m)
  lostLock?: boolean; // 失去雷達照射錐或遭遇地雜波盲區失鎖
  isRearAspectOnly?: boolean; // 早期紅外尋標頭嚴格後向尾噴限制
  // 飛彈承受防空火網累積傷害 (Missile Structural Health vs AAA barrage)
  missileHealth?: number;
  maxMissileHealth?: number;
  flakHitAccum?: number;
  // 歷史反艦飛彈 (AShM) 學說差異化欄位
  ashmVariant?: AshmVariant;
  ashmProfile?: AshmFlightProfile;
  missileAltitude?: number; // 0.05 (超低掠海 Exocet) ~ 0.90 (P-700 領彈高空資料鏈 / Kh-22 高空俯衝)
  isLeadMissile?: boolean;
  salvoGroupId?: string;
  leadMissileId?: string;
  datalinkLost?: boolean;
  terminalWeavePhase?: number;
}

export interface Particle {
  id: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  radius: number;
  color: string;
  type:
    | 'spark'
    | 'smoke'
    | 'flak_puff'
    | 'splash'
    | 'shockwave'
    | 'shrapnel'
    | 'geyser'
    | 'tracer'
    | 'oil_slick'
    | 'fire'
    | 'muzzle_flash'
    | 'gun_smoke';
  shape?: 'circle' | 'line' | 'ring';
  length?: number;
  rot?: number;
  rotSpeed?: number;
}

export interface SectorIntel {
  sectorNumber: number;
  sectorName: string;
  era: Era;
  theater: string;
  briefing: string;
  primaryObjective: string;
  secondaryObjective: string;
}

export interface FleetUpgrades {
  hullArmorLevel: number;
  aaFirepowerLevel: number;
  radarRangeLevel: number;
  carrierCapacityLevel: number;
  artilleryDamageLevel: number;
  depthChargeSonarLevel: number;
}

export interface GameScore {
  enemyShipsSunk: number;
  enemyPlanesDowned: number;
  installationsDestroyed: number;
  sectorsCleared: number;
  totalScore: number;
  stars: number;
}

export interface SelectionBox {
  startX: number;
  startY: number;
  currentX: number;
  currentY: number;
  isActive: boolean;
}

export type CombatLogCategory = 'all' | 'air' | 'naval' | 'aa' | 'sunk';

export interface CombatDiceRoll {
  dieType: 'd100' | 'd20';
  roll: number;
}

export interface CombatLogEntry {
  id: string;
  timestamp: number;
  /** Routine reports of one kind folded into this line, and its text before the count. */
  repeat?: number;
  baseText?: string;
  timeStr: string;
  category: 'air' | 'naval' | 'aa' | 'sunk';
  sourceSide: ShipSide;
  sourceName: string;
  targetName: string;
  actionType:
    | 'bomb_hit'
    | 'bomb_crit'
    | 'bomb_near_miss'
    | 'torpedo_hit'
    | 'rocket_hit'
    | 'gun_hit'
    | 'aa_down'
    | 'dogfight_down'
    | 'ship_sunk'
    | 'installation_down'
    | 'recon_spotted';
  text: string;
  damage?: number;
  isCrit?: boolean;
  diceRoll?: CombatDiceRoll;
}

// ══════════════════════════════════════════════════════════
// 戰區資源點數 (Command Points / Logistics Requisition System)
// ══════════════════════════════════════════════════════════

export type RequisitionCategory = 'ships' | 'aircraft' | 'ground' | 'installations';

export interface RequisitionItem {
  id: string;
  category: RequisitionCategory;
  name: string;
  cost: number;
  era: 'era1' | 'era2' | 'era3' | 'era4' | 'era5' | 'both' | 'all';
  badge: string;
  desc: string;
  statsDesc: string;
  typeTag: string; // e.g. ShipType, AircraftModel, GroundUnitType, InstallationType
  requiresIsland?: boolean;
  /** Ground entries: the unit this requisition raises (drives the menu card artwork). */
  unitType?: GroundUnitType;
  /** Aircraft entries: how many airframes the card delivers. */
  airCount?: number;
}

/** War economy snapshot (MP / RP / PP / TP, see game/economy.ts). */
export type ResourceBundle = Record<'mp' | 'rp' | 'pp' | 'tp', number>;

export interface ResourceState {
  stock: ResourceBundle;
  /** Income per second. */
  rate: ResourceBundle;
  earned: ResourceBundle;
  spent: ResourceBundle;
  /** Current mobilisation level name. */
  mobilisation: string;
}

export interface CasualtiesReport {
  playerShipsLost: number;
  enemyShipsLost: number;
  playerPlanesLost: number;
  enemyPlanesLost: number;
  playerGroundLost: number;
  enemyGroundLost: number;
  playerInstallationsLost: number;
  enemyInstallationsLost: number;
  playerTonnageLost: number;
  enemyTonnageLost: number;
  directHitsScored: number;
  torpedoHitsScored: number;
  critsScored: number;
  /** Aircrew killed when their aircraft went down (not counting those later captured). */
  playerAircrewLost?: number;
  enemyAircrewLost?: number;
}

/** 防禦構工: obstacle belts, trenches, booby traps and minefields (see game/fieldWorks.ts). */
export type FieldWorkKind = 'obstacle' | 'trench' | 'trap' | 'minefield';

export interface FieldWork {
  id: string;
  kind: FieldWorkKind;
  side: ShipSide;
  name: string;
  era: Era;
  pos: Vector2D;
  angle: number;
  health: number;
  maxHealth: number;
  /** Work done, 0..1; it takes effect at 1. */
  progress: number;
  builders: number;
  /** Minefield charges left (a trap has one). */
  mines?: number;
  maxMines?: number;
  /** An enemy work our troops have found (hidden works are not drawn). */
  revealed?: boolean;
  isDestroyed?: boolean;
}

/** Neutral sea life: a whale pod that surfaces to breathe and sounds again. */
export interface WhalePod {
  id: string;
  species: 'humpback' | 'sperm' | 'fin';
  pos: Vector2D;
  heading: number;
  speed: number;
  count: number;
  /** Seconds left in the current surfacing or dive. */
  phaseT: number;
  surfaced: boolean;
  /** Time since the last blow, for the spout effect. */
  spoutT: number;
  /** Already reported as a sonar false contact this dive. */
  reported?: boolean;
}

/** A countermeasure in the water or the air: flare, chaff, ship decoys, noisemakers, MOSS. */
export interface Decoy {
  id: string;
  kind: 'flare' | 'chaff' | 'ship_chaff' | 'ship_ir' | 'noisemaker' | 'nixie' | 'moss';
  side: ShipSide;
  ownerId: string;
  pos: Vector2D;
  vel: Vector2D;
  age: number;
  life: number;
  /** Where a ship decoy rocket bursts (it flies there first). */
  burstAt?: Vector2D;
  launchPos?: Vector2D;
  heading?: number;
  /** Recent positions (flare smoke trail, MOSS track). */
  trail?: Vector2D[];
  /** Random seed for the cloud's look. */
  seed: number;
}

/** A hostile emitter picked up by our ESM: bearing from the intercepting platform. */
export interface EsmContact {
  key: string;
  from: Vector2D;
  bearing: number;
  /** How far to draw the strobe. */
  reach: number;
  label: string;
  age: number;
}

export interface Sonobuoy {
  id: string;
  side: ShipSide;
  era: Era;
  modelLabel: string;
  pos: Vector2D;
  detectionRadius: number;
  lifetime: number;
  maxLifetime: number;
  pingInterval: number;
  pingTimer: number;
  revealDuration: number;
  hasActiveContact?: boolean;
  contactFlashTimer?: number;
  lastContactPos?: Vector2D;
}

export interface PendingMissileLaunch {
  id: string;
  launcherId: string;
  targetId: string;
  side: ShipSide;
  missileType: 'missile_ashm';
  missileName: string;
  speed: number;
  damage: number;
  blastRadius: number;
  isSeaSkimming?: boolean;
  delayRemaining: number;
  salvoIndex: number;
  ashmVariant?: AshmVariant;
  ashmProfile?: AshmFlightProfile;
  salvoGroupId?: string;
  isLeadMissile?: boolean;
  turnRate?: number;
  spreadAngle?: number;
}
