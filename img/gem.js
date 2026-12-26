/* 시세 탭의 스킬 젬, 정신력 젬, 보조 젬, 칼구르 젬. 모든 시세 아이템의 거래소 버튼과 튄 값 표시도 여기서 붙인다.
   poe.ninja 에는 완성된 젬 시세가 없어서 재료 시세를 값으로 쓴다. 젬 값으로 보이지 않게 줄마다 재료 값이라고 적는다.
   - 스킬·정신력 젬: 20레벨 미가공 젬. 보조 젬: 그 등급 이상인 미가공 보조 젬 중 가장 싼 것.
     한 줄 = 영어 이름|한글 이름|등급(새길 수 있는 가장 낮은 레벨)|그림
   - 칼구르 젬: 미가공 젬으로 못 새기고 탐험의 룬 유적에서 룬을 맞춰 얻는다. 스킬은 20레벨로 올리는 마석학 유동체 값만 있고, 보조 젬은 시세가 없다.
     한 줄 = 영어 이름|한글 이름|스킬 s, 보조 u|그림|20레벨 조합|낮은 조합|낮은 조합의 지역 레벨
   이름·등급·그림·조합은 poe2db.tw, 등급은 Path of Building 자료와도 맞췄다. 더는 못 얻는 젬과 장비·전직이 주는 스킬은 뺐다. */
(()=>{
const D={s:`Gas Grenade|가스 유탄|5|toxicgrenade
Gas Arrow|가스 화살|7|rangergascloudskill
Rake|갈퀴질|3|huntressbloodhunt
Shockburst Shards|감전 파열 파편|9|burstshotstormblast
Shockchain Arrow|감전연쇄 화살|11|rangershockchainskill
Rain of Steel|강철 비|13|duelistswordstormrain
Walking Calamity|걸어다니는 대재난|13|druidwalkingcalamity
Gladiator's Prowess|검투사의 기량|9|duelistdualwildreadystanceglory
Eye of Winter|겨울의 눈|13|sorceresseyeofwinter
Shattering Palm|격파 장법|11|monkshatteringpalm
High Velocity Rounds|고속 탄환|3|powershotphysical
Pain Offering|고통의 공물|5|witchpainoffering
Resonating Shield|공명하는 방패|5|bruteresonatingshield
Siege Ballista|공성 쇠뇌|9|mercartilleryballista
Siege Cascade|공성 폭포|13|siegecascadephysical
Rampage|광란|11|druidbearrampage
Engage|교전|1|duelistengage
Ball Lightning|구형 번개|11|sorceressballlightning
Shadow Assault|그림자 공격|5|shadowassault
Shadow Extraction|그림자 추출|7|shadowextraction
Pounce|급습|3|druidwolfleapattack
Oil Grenade|기름 유탄|9|oilgrenade
Oil Barrage|기름 포화|9|druidelectricspittle
Detonate|기폭|9|shadowmachinations
Skewer|꿰기|7|duelistopenwound
Spiral Volley|나선 사격 공세|13|rangerspiralvolleyskill
Wing Blast|날개 돌풍|3|druidwingblast
Eviscerate|내장 적출|11|duelistkillzone
Molten Forge|녹아내린 용광로|1|anviloffaithskill
Molten Blast|녹아내린 폭발|5|brutemoltenblast
Thunderstorm|뇌우|5|lightningstormskill
Concussive Trap|뇌진탕 덫|3|shadowconcussivetrap
Lunar Assault|달의 공격|1|druidlunarassault
Lunar Blessing|달의 축복|13|druidlunarblessing
Forge Hammer|대장간 망치|9|warriorforgehammer
Earthrend|대지 분리|3|duelistburiedblades
Vine Arrow|덩굴 화살|3|rangerpoisonvinearrowskill
Leap Slam|도약 강타|7|bruteleapslam
Poison Trap|독 덫|7|shadownoxioustrap
Poisonburst Arrow|독 폭발 화살|1|rangerpoisonburstarrow
Viper's Bite|독사의 이빨|9|shadowvipersbite
Twister|돌개바람|1|twisterskillicon
Snap|돌발|3|sorceresscoldsnap
Freezing Trap|동결의 덫|1|shadowfreezingtrap
Freezing Mark|동결의 징표|7|freezingmarkskill
Falling Thunder|떨어지는 천둥|1|monklightningstrike
Vaulting Impact|뜀틀 충격|5|monkvaultingimpact
Mana Tempest|마나 폭풍|7|sorceressmanatempest
Viper Strike|맹독 타격|1|shadowvirulentstrike
Toxic Domain|맹독성 영역|13|rangertoxicdomain
Toxic Growth|맹독성 종양|5|rangerpoisonbloomskill
Echoing Strikes|메아리치는 타격|9|duelistechoingstrikes
Sand Scour|모래 휩쓸기|1|duelistsandblade
Sandblast|모래돌풍|13|duelistsandvortex
Gathering Storm|몰려드는 폭풍|13|monkgatheringstorm
Rolling Slam|몰려오는 강타|1|brutedoubleslam
Rolling Magma|몰려오는 마그마|3|druidrollingmagma
Thrashing Vines|몸부림치는 덩굴|9|druidawakenedforest
Null Trap|무의 덫|11|shadownulltrap
Wind Serpent's Fury|바람 독사의 광분|13|windserpentsfuryskillicon
Wind Blast|바람 폭발|3|monkgalestrikeswing
Mortar Cannon|박격포 대포|11|grenadeballistaskillicon
Unearth|발굴|1|witchunearth
Blade of Night|밤의 칼날|3|shadowbladeofnight
Armour Piercing Rounds|방어구 관통 탄환|1|rapidshotphysical
Armour Breaker|방어구 파괴자|3|bruteheavystrike
Shield Charge|방패 돌진|3|bruteshieldcharge
Shield Wall|방패의 벽|7|bruteshieldwall
Lightning Conduit|번개 도관|13|sorceresslightningconduit
Lightning Warp|번개 차원 이동|9|sorceresslightningwarp
Lightning Spear|번개 창|3|huntressstormspear
Lightning Arrow|번개 화살|1|rangerlightningarrow
Fortifying Cry|보강하는 함성|9|warriorshieldingcry
Profane Ritual|부정한 의식|7|witchprofaneritual
Furious Slam|분개한 강타|1|druidbearslam
Ember Fusillade|불씨 일제 사격|5|sorceressblazingcluster
Contingency Plan|비상 대책|11|shadowcontingencyplan
Emergency Reload|비상 재장전|11|mercemergencyreload
Glacial Bolt|빙하 볼트|7|powershotpermafrost
Glacial Lance|빙하 창|7|huntressglaciallance
Glacial Cascade|빙하 폭포|1|monkglacialcascade
Bone Offering|뼈 공물|11|witchboneoffering
Boneshatter|뼈 박살|1|bruteboneshatter
Bone Cage|뼈 창살|3|witchbonecage
Bonestorm|뼈 폭풍|5|witchbonestorm
Ferocious Roar|사나운 포효|7|druidbearwarcry
Hexblast|사술 폭발|11|witchhexblast
Sunder|산산조각|9|brutesunder
Fury of the Mountain|산의 광분|5|druidfuryofthemountain
Killing Palm|살상 장법|1|monkkillingpalm
Living Bomb|살아있는 폭탄|3|livingbombweaponskill
Frostbolt|서리 구체|5|sorceressfrostbolt
Frost Wall|서리 방벽|9|sorceressfrostwall
Frost Bomb|서리 폭탄|1|sorceressfrostbomb
Frost Darts|서리 화살침|3|frostdartsskillicon
Fangs of Frost|서리의 송곳니|3|fangsoffrostskillicon
Wave of Frost|서리의 파도|7|monkfreezingbackflip
Ancestral Warrior Totem|선대의 전사 토템|13|bruteancestralwarriortotem
Ancestral Cry|선대의 함성|13|warriorancestralcry
Whirling Assault|선회 공격|11|monkwhirlingassault
Flash Grenade|섬광 유탄|3|flashbanggrenade
Worldcutter|세계절단자|11|duelistbigswordworldcutterbase
Incinerate|소각|9|sorceressincinerate
Whirling Slash|소용돌이 베기|1|huntresswhirlingslash
Incendiary Shot|소이 사격|3|burstshotincendiary
Spear of Solaris|솔라리스의 창|13|solarisspearskillicon
Stampede|쇄도|11|brutestampede
Enfeeble|쇠약화|3|/Art/2DArt/SkillIcons/4K/enfeeble.webp
Temporal Chains|시간의 사슬|7|/Art/2DArt/SkillIcons/4K/temporalchains.webp
Detonate Dead|시체 폭발|7|witchdetonatedead
Hammer of the Gods|신들의 망치|13|brutehammerofthegods
Rapid Assault|신속한 공격|5|huntressrapidassault
Rapid Shot|신속한 사격|5|rapidshotincendiary
Haemorrhage|실혈|3|duelistbloodlossslash
Cross Slash|십자 베기|7|druidcrossslash
Nightmare|악몽|13|shadownightmare
Cull The Weak|약자 솎아내기|3|frenziedlungeskillicon
Dark Effigy|어둠의 제웅|9|witchdarkeffigy
Freezing Salvo|얼어붙는 포화|3|rangerfreezingsalvoskill
Frozen Locus|얼어붙은 궤적|1|monkiceambush
Ice Strike|얼음 타격|5|monkcomboattack
Ice Shards|얼음 파편|5|rapidshotpermafrost
Ice Nova|얼음 폭발|1|sorceressicenova
Ice Shot|얼음 화살|5|rangericeshot
Ice-Tipped Arrows|얼음촉 화살|9|rangershearingbolts
Entangle|얽어매기|1|druidentangle
Weaver's Trap|엮는 자의 덫|13|shadowweavertrap
Shroud|연막|1|shadowsmokebomb
Barrage|연발 사격|5|rangerbarrageskill
Arc|연쇄 번개|5|sorceressarc
Permafrost Bolts|영구 결빙 볼트|1|burstshotpermafrost
Soul Offering|영혼 공물|13|witchpoweroffering
Soul Extraction|영혼 추출|11|witchblight
Whirlwind Lance|와류 기병창|11|windstormlanceskillicon
Perfect Strike|완벽한 타격|5|bruteperfectstrike
Hailstorm Rounds|우박폭풍 탄환|11|siegecascadepermafrost
Elemental Weakness|원소 약화|7|/Art/2DArt/SkillIcons/4K/elementalweakness.webp
Elemental Sundering|원소 작렬|11|huntressextraelements
Primal Strikes|원시 타격|9|primalstrikesskillicon
Intimidate|위협|3|duelistinsultingcry
Duplicity|이중성|9|shadowduplicity
Eclipse|일식|13|shadoweclipse
Magnetic Salvo|자성 포화|13|rangermagneticsalvo
Snipe|저격|3|rangersnipeshotarrow
Sniper's Mark|저격수의 징표|7|/Art/2DArt/SkillIcons/4K/projectileweakness.webp
Slicing Winds|저미는 바람|7|duelistslicingwinds
Whispers of the Damned|저주받은 자의 속삭임|5|shadowdarkwhispers
Electrocution Trap|전기 처형 덫|9|shadowparalysistrap
Electrocuting Arrow|전기 처형의 화살|5|rangerelectrocutingrodskill
Spark|전기불꽃|1|sorceressspark
Voltaic Grenade|전도성 유탄|7|shockgrenade
Voltaic Mark|전도성 징표|7|shockingmarkskill
Contagion|전염|1|witchcontagion
Pestilent Volley|전염성 사격 공세|3|shadowpestilentvolley
Despair|절망|9|/Art/2DArt/SkillIcons/4K/Despair.webp
Flicker Strike|점멸 타격|13|monkflickerstriketeleport
Essence Drain|정수 흡수|3|witchessencedrain
Raise Zombie|좀비 소환|5|witchraisezombie
Spell Totem|주문 토템|7|druidspelltotem
Earthshatter|지면 분쇄|7|bruteearthshatter
Infernal Cry|지옥불 함성|3|bruteinfernalcry
Earthquake|지진|1|bruteearthquake
Seismic Cry|지진 함성|11|bruteseismiccry
Tame Beast|짐승 길들이기|7|huntresstamebeast
Cluster Trap|집속 덫|13|shadowclustertrap
Cluster Grenade|집속 유탄|13|mercclustergrenade
Rending Dash|찢는 질주|5|duelistdash
Hand of Chayula|차율라의 손|9|monkhandofchayula
Siphoning Strike|착취 타격|7|monksiphoningstrike
Spearfield|창의 지대|5|huntressspearfield
Perforate|천공|5|duelistperforate
Thunderous Leap|천둥 같은 도약|9|thunderousleapskillicon
Ethereal Knives|천상의 단도|1|shadowetherealknives
Disengage|철수|1|impaleskillicon
Supercharged Slam|초과 충전 강타|11|brutesuperchargedslam
Staggering Palm|충격 장법|3|monkwindpalm
Galvanic Rounds|충격 탄환|5|rapidshotstormblast
Shock and Awe|충격과 경외|13|duelistlightninggloryskill
Shockwave Totem|충격파 토템|3|bruteshockwavetotem
Charged Slash|충전 베기|1|duelistlightningassault
Charged Staff|충전 지팡이|9|monkchargedstaff
Vulnerability|취약성|7|/Art/2DArt/SkillIcons/4K/vulnerability.webp
Blade Plunge|칼날 내리꽂기|5|duelistplungingblade
Blade Conduit|칼날 도관|9|duelistshockedgroundswordcall
Whirling Blades|칼날 선회|7|shadowwhirlingblades
Blade Vortex|칼날 소용돌이|11|shadowbladevortex
Cobra Lash|코브라 채찍|5|shadowcobralash
Escape Shot|탈출 사격|1|rangerfrostescapeshot
Stormblast Bolts|태풍 파열 볼트|11|siegecascadestormblast
Mantra of Destruction|파괴의 주문|9|monkmantraofdestruction
Fragmentation Rounds|파편 탄환|1|burstshotphysical
Artillery Ballista|포대 쇠뇌|7|mercripwireballista
Devour|포식|5|druiddevourshock
Explosive Grenade|폭발 유탄|1|explosivegrenade
Explosive Spear|폭발 창|1|huntressremoteminespear
Detonating Arrow|폭발 화살|9|rangerdetonatingarrowskill
Explosive Shot|폭발성 사격|7|powershotincendiary
Orb of Storms|폭풍 보주|5|sorceressorbofstorms
Stormcaller Arrow|폭풍 소환사 화살|3|rangershockingarrow
Storm Wave|폭풍 파도|7|monkstormwave
Tempest Bell|폭풍의 종|3|monktempestbell
Tempest Flurry|폭풍의 질풍|5|monktempestflurry
Storm Lance|폭풍의 창|5|huntressoverchargedspear
Plasma Blast|플라스마 폭발|13|powershotstormblast
Bloodied Blade|피 묻은 칼날|1|duelistbloodychannelleddash
Lightning Rod|피뢰침|1|rangerlightningrodrainskill
Bloodhound's Mark|피사냥개의 징표|9|markofthebloodhoundskillicon
Blood Rage|피의 격노|7|duelistbloodrage
Blood Hunt|피의 사냥|7|huntressbloodhuntskillicon
Arctic Howl|한기의 울부짖음|5|druidtundrahunter
Skeletal Reaver|해골 강탈자|9|witchreaverskeleton
Skeletal Brute|해골 돌격병|13|witchbruteskeleton
Skeletal Arsonist|해골 방화범|3|witcharsonistskeleton
Skeletal Frost Mage|해골 서리 마법사|5|witchfrostskeleton
Skeletal Cleric|해골 성직자|13|witchclericskeleton
Skeletal Sniper|해골 저격수|1|witcharcherskeleton
Skeletal Storm Mage|해골 폭풍 마법사|11|witchstormskeleton
Comet|혜성|11|sorceresscomet
Volcano|화산|1|druidvolcano
Volcanic Fissure|화산 균열|7|brutevolcanicfissure
Rain of Arrows|화살비|9|rangerrainofarrowsskill
Fire Trap|화염 덫|5|shadowfiretrap
Flame Wall|화염 벽|1|sorceressflamewall
Flame Breath|화염 숨결|13|druidflamebreath
Firestorm|화염 폭풍|11|witchfirestorm
Fireball|화염구|3|sorceressgreaterfireball
Flameblast|화염파|13|sorceressflameblast
Tornado|회오리|11|druidtornado
Tornado Shot|회오리 사격|11|rangertornadoshotskill
Cyclone|회오리바람|7|duelistswordcyclone`,p:`Briarpatch|가시밭|4|druidbriarpatch
Raging Spirits|격노의 유령|4|witchreservationraginspirits
Withering Presence|고사시키는 존재|4|witchwitheringpresence
Scrap Collector|고철 수집가|4|shadowpartsscavenger
Dread Banner|공포의 깃발|14|dreadbannerskill
Berserk|광폭|14|beserkskill
Ravenous Swarm|굶주린 무리|4|witchravenousswarm
Time of Need|긴요한 시기|8|timeofneedskill
Barkskin|껍질피부|8|druidbarkskin
Seething Metal|끓어오르는 금속|4|seethingmetal
Wolf Pack|늑대 무리|8|druidsummonwolf
Archmage|대마법사|14|archmageskill
Plague Bearer|독성 운반자|4|rangerplaguebearerskill
Rhoa Mount|로아 탈것|14|rhoamountskillicon
Magma Barrier|마그마 장벽|4|brutemagmabarrier
Mana Remnants|마나 잔류물|4|sorceressenergyremnants
Trail of Caltrops|마름쇠의 발자취|8|caltropsondodgeskillicon
Wind Dancer|바람의 무희|4|rangerwinddancerskill
Barrier Invocation|방어 기원|8|sorceressbarrierinvocation
Arcane Parry|비전 흘려보내기|4|duelistarcaneparry
Jagged Edge|삐죽삐죽한 칼날|4|shadowjaggededge
Trinity|삼위일체|14|huntresstrinityskillicon
Attrition|소모|4|attritionskill
Cast on Minion Death|소환수 사망 시 시전|8|castonminiondeath
Spirits of Solerai|솔레라이의 혼백|4|spiritsofsolerai
Reaper's Invocation|수확자의 기원|14|meleeinvocationskill
Blasphemy|신성 모독|8|witchblasphemy
Overwhelming Presence|압도적인 존재감|8|overwhelmingpressureskill
Savage Fury|야만적인 광분|4|druidwildbeast
Feral Invocation|야생의 기원|14|druidferalinvocation
Cloak of Darkness|어둠의 망토|14|shadowcloakofdarkness
Herald of Ice|얼음의 전령|4|heraldoficeskill
Herald of Plague|역병의 전령|8|heraldofagonyskill
Alchemist's Boon|연금술사의 은혜|4|alchemistsboonskill
Eternal Rage|영원한 격노|14|ceaselessrageskill
Convalescence|요양|4|convalescenceskillicon
Elemental Invocation|원소 기원|8|elementalinvocationskill
Cast on Elemental Ailment|원소 상태 이상 시 시전|14|castonfreezeshockignite
Elemental Conflux|원소 융합|14|elementalconfluxskill
Siphon Elements|원소 착취|8|siphonelements
Grim Feast|으스스한 연회|4|witchgrimfeast
Grim Bargain|음울한 협상|8|shadowgrimbargain
Herald of Ash|재의 전령|4|heraldofashskill
Defiance Banner|저항의 깃발|8|defiancebannerskill
War Banner|전쟁 깃발|4|warbannerskill
Combat Frenzy|전투 격분|8|rangercombatfrenzyskill
Blink|점멸|8|sorceressblinkreservation
Scavenged Plating|주운 판금|4|brutescavengedplating
Lingering Illusion|지속되는 환상|8|monklingeringillusion
Herald of Thunder|천둥의 전령|4|heraldofthunderskill
Iron Ward|철의 수호|4|wardingsteel
Charge Regulation|충전 제어|14|chargemasterydeath
Cast on Critical|치명타 시 시전|14|castoncritskill
Projected Mirage|투사된 신기루|8|lingeringmirageskill
Shard Scavenger|파편 청소부|8|mercsharddespoiler
Herald of Blood|피의 전령|4|heraldofbloodskill
Arctic Armour|한기의 방어구|4|sorceressarcticarmour
Ghost Dance|혼의 춤|4|monkghostdance
Cast on Dodge|회피 구르기 시 시전|14|castondodgerollskill
Sacrifice|희생|14|harvesterskill`,u:`Nimble Reload|가뿐한 재장전|4|reloadspeedsupport
Accelerated Growth|가속된 성장|2|explosivegrowth
Quill Burst|가시 격발|3|spikedgauntletssupport
Brambleslam|가시나무 강타|5|briarpatchsupport
Thornskin I|가시피부 I|2|thornskinsupport
Thornskin II|가시피부 II|4|thornskinsupport
Relentless Stun|가차 없는 기절|5|overpowersupport
Fork|갈래|3|forksupport
Shock|감전|1|conductionsupport
Shocking Leap|감전 도약|2|shockingleapsupport
Shock Conduction I|감전 전도 I|2|shockingproliferationsupport
Strong Hearted|강심장|3|strongheartedsupport
Hardy Totems I|강인한 토템 I|2|moretotemlifesupport
Hardy Totems II|강인한 토템 II|4|moretotemlifesupport
Defy I|거역 I|2|defysupport
Defy II|거역 II|5|defysupport
Rage I|격노 I|1|ragesupport
Rage II|격노 II|4|ragesupport
Rage III|격노 III|5|ragesupport
Rageforged I|격노벼림 I|4|rageforgedsupport
Rageforged II|격노벼림 II|5|rageforgedsupport
Raging Cry|격노하는 함성|2|ragingcrysupport
Clash|격돌|3|clashsupport
Intense Agony|격렬한 고통|2|intenseagonysupport
Burst Nova|격발 폭발|4|novaprojectilessupport
Upheaval|격변|1|upheavalsupport
Feeding Frenzy I|격분 주입 I|3|feedingfrenzysupport
Feeding Frenzy II|격분 주입 II|4|feedingfrenzysupport
Acute Affliction|격심한 고통|5|swiftafflictionsupport
Enraged Warcry I|격앙된 함성 I|4|enragedwarcrysupport
Enraged Warcry II|격앙된 함성 II|5|enragedwarcrysupport
Escalating Poison|격화되는 중독|1|multiplepoisonsupport
Escalating Totems|격화되는 토템|3|totemplacementspeedsupport
Deep Freeze|결빙|1|deepfreezesupport
Crystalline Shards|결정체 파편|1|crystallineshardssupport
Muster|결집|3|variedtroopssupport
Calculated Traps|계산된 덫|4|plannedtrapsupport
Measured Ammo Conservation|계획적인 탄약 보존|5|chancetonotconsumeammosupport
Icicle|고드름|2|icecrystallesslifesupport
Pin|고정|1|pinsupport
Pinned|고정|2|pinnedsupport
Culmination I|고조 I|3|culminationsupport
Culmination II|고조 II|5|culminationsupport
Heightened Curse|고조된 저주|5|curseeffectsupport
Heightened Accuracy I|고조된 정확도 I|1|additionalaccuracy
Heightened Accuracy II|고조된 정확도 II|3|additionalaccuracy
Heightened Charges|고조된 충전|2|potencysupport
Swift Affliction I|고통 격화 I|1|swiftafflictionsupport
Swift Affliction II|고통 격화 II|3|swiftafflictionsupport
Overabundance I|과잉 I|1|increaselimitsupport
Overabundance II|과잉 II|4|increaselimitsupport
Overamplification|과증폭|4|overchargesupport
Overchannel|과집중|2|readierstancesupport
Pierce I|관통 I|1|piercesupport
Pierce II|관통 II|3|piercesupport
Pierce III|관통 III|5|piercesupport
Expanse|광장|1|execratesupport
Battershout|구타하는 고함|1|battershoutsupport
Refraction I|굴절 I|2|temperedvaloursupport
Refraction II|굴절 II|3|temperedvaloursupport
Breaking Pin|궁지 탈출|1|breakingpinsupport
Stoicism I|극기 I|3|nofearsupport
Stoicism II|극기 II|5|nofearsupport
Polar Sparks|극지 전기불꽃|4|empoweredsparks
Direstrike I|극한타격 I|2|direstrikesupport
Direstrike II|극한타격 II|4|direstrikesupport
Close Combat I|근접 전투 I|3|closecombatsupport
Close Combat II|근접 전투 II|5|closecombatsupport
Burgeon I|급성장 I|1|channellingdamagesupport
Burgeon II|급성장 II|4|channellingdamagesupport
Mobility|기동성|3|mobilitysupport
Momentum|기세|2|momentumsupport
Surprise Attack|기습 공격|2|blindsupport
Stun I|기절 I|2|overpowersupport
Stun II|기절 II|4|overpowersupport
Stunforged|기절벼림|1|stunforgedsupport
Window of Opportunity I|기회의 창 I|1|windowofopportunitysupport
Window of Opportunity II|기회의 창 II|5|windowofopportunitysupport
Long Fuse I|긴 퓨즈 I|4|longfusesupport
Long Fuse II|긴 퓨즈 II|5|longfusesupport
Urgent Totems I|긴급한 토템 I|2|totemplacementspeedsupport
Urgent Totems II|긴급한 토템 II|3|totemplacementspeedsupport
Deep Cuts I|깊은 상처 I|3|deepcutssupport
Deep Cuts II|깊은 상처 II|5|deepcutssupport
Brittle Armour|깨지기 쉬운 방어구|3|brittlearmour
Impale|꿰뚫기|4|impalesupport
Impaling Blade I|꿰뚫는 칼날 I|1|fowardswordsupport
Impaling Blade II|꿰뚫는 칼날 II|3|fowardswordsupport
Impaling Blade III|꿰뚫는 칼날 III|5|fowardswordsupport
Tireless|끈기|1|tirelesssupport
Wildshards I|난무하는 파편 I|3|wildshardssupport
Wildshards II|난무하는 파편 II|5|wildshardssupport
Durability I|내구도 I|2|durabilitysupport
Durability II|내구도 II|4|durabilitysupport
Inner Rage|내면의 격노|5|deathsfurysupport
Resilient Shades I|내성 있는 음영 I|2|resilientshadessupport
Resilient Shades II|내성 있는 음영 II|5|resilientshadessupport
Cold Exposure|냉기 노출|4|coldexposuresupport
Cold Mastery|냉기 숙련|5|coldmasterysupport
Cold Inhibitor|냉기 억제자|4|coldinfusioninhibitorsupport
Cold Attunement|냉기 조율|1|addedcolddamagesupport
Charge Profusion I|넘치는 충전 I|1|multiplechargessupport
Charge Profusion II|넘치는 충전 II|5|multiplechargessupport
Exposing Cry|노출의 함성|4|expositionsupport
Concussive Spells|뇌진탕 주문|4|dazeoncrit
Blinding Potency|눈부신 효력|5|blindsupport
Slow Potency|느린 효력|1|encumberancesupport
Perfected Endurance|다듬어진 인내|4|endurancechargeonperfecttimingsupport
Multitrap|다중 덫|4|multitrapsupport
Multishot I|다중 사격 I|1|multipleprojectilessupport
Multishot II|다중 사격 II|2|multipleprojectilessupport
Imminent Doom|닥쳐오는 멸망|1|imminentdoomsupport
Tectonic Ground|단층 지대|5|jaggedgroundsupport
Skittering Stone I|달리는 돌 I|2|skitteringstone
Skittering Stone II|달리는 돌 II|4|skitteringstone
Lunar Bombardment|달의 포격|2|empoweredmoonbeamssupport
Atmospheric Mana|대기의 마나|5|atmosphericmanasupport
Double Barrel I|더블배럴 I|1|doublebarrelsupport
Double Barrel II|더블배럴 II|2|doublebarrelsupport
Double Barrel III|더블배럴 III|5|doublebarrelsupport
Wildfire|도깨비불|2|igniteproliferationsupport
Gambleshot|도박 사격|3|gambleshotsupport
Poison Spores|독 포자|3|poisonsporessupport
Cloud Of Vipers|독사 구름|3|cloudofviperssupport
Freeze|동결|2|hypothermiasupport
Warm Blooded|따뜻한 피|3|warmbloodedsupport
Rip|뜯기|3|ripsupport
Mana Flare|마나 섬광|2|manaflaresupport
Mana Leech|마나 흡수|2|manaleechsupport
Font of Mana|마나의 샘|2|manafountainsupport
Caltrops|마름쇠|3|caltropssupport
Culling Strike I|마무리 타격 I|4|cullingstrikesupport
Culling Strike II|마무리 타격 II|5|cullingstrikesupport
Last Gasp|마지막 헐떡임|1|lastgaspsupport
Pervasive Profanity|만연한 불경|5|profanitysupport
Echoing Cry|메아리치는 함성|4|echoingcrysupport
Clarity I|명상 I|1|claritysupport
Clarity II|명상 II|4|claritysupport
Sandstorm|모래 폭풍|2|sandstormsupport
Hourglass|모래시계|1|hourglasssupport
Sand and Death|모래와 죽음|4|sandreavesupport
Brink I|목전 I|1|brinksupport
Brink II|목전 II|3|brinksupport
Heavy Projectiles I|무거운 투사체 I|1|slowerprojectilessupport
Heavy Projectiles II|무거운 투사체 II|3|slowerprojectilessupport
Boundless Energy I|무한한 에너지 I|2|impetussupport
Boundless Energy II|무한한 에너지 II|4|impetussupport
Heavy Swing|묵직한 휘두르기|4|meleephysicaldamagesupport
Physical Mastery|물리 숙련|5|physicalmasterysupport
Barbs I|미늘 I|3|barbssupport
Barbs II|미늘 II|5|barbssupport
Crazed Minions|미쳐버린 소환수|4|crazedminionssupport
Rising Tempest|밀려오는 폭풍|2|tempesttemposupport
Knockback|밀어내기|3|knockbacksupport
Wind Blades|바람 칼날|5|windbladesonhitsupport
Shattering Parry|박살 흘려보내기|1|applyingparriedbreaksarmoursupport
Defensive Stance|방어 태세|2|guardonreadystancesupport
Armour Implosion|방어구 내파|3|armourimplosionsupport
Armour Demolisher I|방어구 철거자 I|1|increasedarmourbreaksupport
Armour Demolisher II|방어구 철거자 II|3|increasedarmourbreaksupport
Armour Explosion|방어구 폭발|1|armourexplosionsupport
Concoct I|배합 I|2|concoctsupport
Concoct II|배합 II|4|concoctsupport
Lightning Exposure|번개 노출|4|lightningexposuresupport
Lightning Mastery|번개 숙련|5|lightningmasterysupport
Lightning Inhibitor|번개 억제자|4|lightninginfusioninhibitorsupport
Lightning Attunement|번개 조율|1|addedlightningdamagesupport
Immolate|번제|3|immolationsupport
Concentrated Area|범위 집중|1|concentratedeffectsupport
Magnified Area I|범위 확대 I|1|increasedareaofeffectsupport
Magnified Area II|범위 확대 II|3|increasedareaofeffectsupport
Verglas|베르글라|3|verglassupport
Abiding Hex|변치 않는 사술|2|powerchargetogivecursedurationsupport
Shifting Rapid Casting|변화하는 빠른 시전|5|fastercastsupport
Retaliate I|보복 I|2|steelynervesupport
Retaliate II|보복 II|4|steelynervesupport
Delayed Gratification|보상 유예|2|adversitysupport
Compound Fracture|복합 분열|3|rupturesupport
Corrosion|부식|1|corrosionsupport
Decay|부패|3|decaysupportsupport
Zenith I|북극성 I|1|manatenancesupport
Zenith II|북극성 II|3|manatenancesupport
Font of Anger|분노의 샘|1|fontofragesupport
Derange|분란|4|derangesupport
Crater|분화구|2|fissureonlandingsupport
Quench|불 끄기|1|quenchsupport
Profanity|불경|1|profanitysupport
Malignant Growth|불길한 성장|5|explosivegrowth
Fan The Flames I|불난 집 부채질 I|2|fantheflames
Fan The Flames II|불난 집 부채질 II|4|fantheflames
Unstable Ground|불안정한 지대|1|jaggedgroundsupport
Fiery Death|불타는 죽음|2|fierydeathsupport
Arcane Surge|비전 쇄도|1|arcanesurgesupport
Glacier|빙하|2|icecrystalmorelifesupport
Rapid Attacks I|빠른 공격 I|1|fasterattack
Rapid Attacks II|빠른 공격 II|4|fasterattack
Rapid Casting I|빠른 시전 I|1|fastercastsupport
Rapid Casting II|빠른 시전 II|4|fastercastsupport
Bone Shrapnel|뼈 파편|2|boneshrapnelsupport
Hex Bloom|사술의 꽃|2|hexbloomsupport
Living Lightning I|살아 있는 번개 I|2|livinglightningsupport
Living Lightning II|살아 있는 번개 II|4|livinglightningsupport
Biting Frost I|살을 에는 서리 I|3|bitingfrostsupport
Biting Frost II|살을 에는 서리 II|5|bitingfrostsupport
Thrill of the Kill I|살인의 전율 I|1|thrillofthekillsupport
Thrill of the Kill II|살인의 전율 II|3|thrillofthekillsupport
Holy Descent|상서로운 비탈|5|holydescentsupport
Open Wound|상처 벌리기|1|vulnerablewhilebleedingsupport
Open Wound II|상처 벌리기 II|5|vulnerablewhilebleedingsupport
Drain Ailments|상태 이상 흡수|3|drainedailmentsupport
Fresh Clip|새 탄창|2|damageperboltreloadedrecentlysupport
Second Wind I|새로운 활력 I|2|secondwindsupport
Second Wind II|새로운 활력 II|4|secondwindsupport
Second Wind III|새로운 활력 III|5|secondwindsupport
Life Drain|생명력 고갈|1|lifeoncull
Lifetap|생명력 전환|2|bloodmagicsupport
Life Leech I|생명력 흡수 I|2|lifeleechsupport
Life Leech II|생명력 흡수 II|3|lifeleechsupport
Life Leech III|생명력 흡수 III|5|lifeleechsupport
Frost Nexus|서리 연결부|2|frozennexussupport
Frostfire|서리화염|3|frostfiresupport
Ancestral Call I|선대의 부름 I|4|ancestralcallsupport
Ancestral Call II|선대의 부름 II|5|ancestralcallsupport
Ancestral Advantage|선대의 우위|3|consumeparryempowersupport
Ancestral Inferno|선대의 지옥불|4|infernalancestorssupport
Ancestral Crescendo|선대의 크레센도|5|extendedcombo
Vanguard I|선봉대 I|1|guardonstunsupport
Vanguard II|선봉대 II|3|guardonstunsupport
Planned Fuse|설계된 퓨즈|5|longfusesupport
Danse Macabre|섬뜩한 무도|2|dansemacabresupport
Coursing Current|세차게 흐르는 전류|1|deadlycurrent
Wasting Hex|소진의 사술|3|decayinghexsupport
Minion Pact I|소환수 맹약 I|1|minionpactsupport
Minion Pact II|소환수 맹약 II|4|minionpactsupport
Minion Splash I|소환수 방사 I|2|minionmeleesplashsupport
Minion Splash II|소환수 방사 II|5|minionmeleesplashsupport
Minion Instability|소환수 불안정|2|minioninstabilitysupport
Minion Mastery|소환수 숙련|5|physicalmasterysupport
Decaying Hex|쇠퇴의 사술|3|decayinghexsupport
Practiced Combo|숙련된 연계|3|practicedcombosupport
Pure Brutality|순수한 잔인성|5|brutalitysupport
Corpse Conservation|시체 보존|3|corpseconservationsupport
Cannibalism I|식인 I|3|cannibalismsupport
Cannibalism II|식인 II|4|cannibalismsupport
Neural Overload|신경 과부하|3|neuraloverloadsupport
Acrimony|신랄|2|acrimonysupport
Mysticism I|신비주의 I|2|mysticismsupport
Mysticism II|신비주의 II|4|mysticismsupport
Rapid Clip|신속한 탄창|4|damageperboltreloadedrecentlysupport
Deliberation|신중|3|cessationsupport
Considered Casting|신중한 시전|2|consideredcastingsupport
Practical Magic|실전 마법|3|stunningmagic
Sitting Duck|앉은 오리|3|sittingducksupport
Ambrosia I|암브로시아 I|2|ambrosiasupport
Ambrosia II|암브로시아 II|3|ambrosiasupport
Overpowering Fury|압도적인 분노|3|furysupport
Exploit Weakness|약점 이용|2|exploitweaknesssupport
Find Weakness|약점 찾기|1|ambushsupport
Herbalism I|약초학 I|2|herbalismsupport
Herbalism II|약초학 II|4|herbalismsupport
Dark Torture|어두운 고문|5|darktorturesupport
Frozen Spite|얼어붙은 악의|2|frozenspitesupport
Ice Bite I|얼음 쐐기 I|1|icebitesupport
Ice Bite II|얼음 쐐기 II|3|icebitesupport
From the Icy Brink|얼음의 끝에서|4|crazedminionssupport
Creeping Chill|엄습하는 오한|1|creepingchillsupport
Energy Retention|에너지 유지|3|energyretentionsupport
Energy Capacitor|에너지 축전기|3|capacitorsupport
Aftershock I|여진 I|2|aftershocksupport
Aftershock II|여진 II|4|aftershocksupport
Combo Finisher I|연계 마무리 I|1|combofinishersupport
Combo Finisher II|연계 마무리 II|3|combofinishersupport
Sharpened Blades|연마된 칼날|2|sharpenedbladessupport
Combustion|연소|3|immolationsupport
Spell Cascade|연속 주문|1|spellcascadesupport
Chain Reaction|연쇄 반응|3|chainreactionsupport
Chain I|연쇄 I|1|chainsupport
Chain II|연쇄 II|2|chainsupport
Chain III|연쇄 III|5|chainsupport
Frenzied Riposte|열광적인 반격|2|retortsupport
Perpetual Charge|영속적인 충전|1|perpetualchargesupport
Eternal Mark|영원한 징표|3|undeterred
Eternal Flame I|영원한 화염 I|1|eternalflamesupport
Eternal Flame II|영원한 화염 II|3|eternalflamesupport
Spectral Volley|영체 사격 공세|4|spectralarrowssupport
Spectral Staggershot|영체 순차사격|5|spectralarrowssupport
Spectral Twinshot|영체 쌍사격|5|spectralarrowssupport
Soul Drain|영혼 고갈|3|manaoncull
Subjugation|예속|5|temperedvaloursupport
Perfection|완벽|4|perfectionsupport
Fortress I|요새 I|1|wallfortresssupport
Fortress II|요새 II|3|wallfortresssupport
Steadfast I|요지부동 I|1|channellingailmentthresholdsupport
Steadfast II|요지부동 II|3|channellingailmentthresholdsupport
Jagged Ground|요철 지대|2|jaggedgroundsupport
Fluke|요행|3|randomisedtriggersupport
Burning Inscription|용암 명문|4|burningrunessupport
Astral Projection|우주의 영사|3|astralprojectionsupport
Cadence|운율|2|measuredspeedsupport
Longshot I|원거리 사격 I|2|farcombatsupport
Longshot II|원거리 사격 II|3|farcombatsupport
Skitterbots|원격 기폭 장치|5|skitterbotssupport
Elemental Penetration|원소 관통|2|coldpenetrationsupport
Elemental Discharge|원소 방출|3|elementaldischargesupport
Elemental Armament I|원소 병기 I|1|weaponelementaldamagesupport
Elemental Armament II|원소 병기 II|2|weaponelementaldamagesupport
Elemental Focus|원소 집중|3|elementalfocussupport
Elemental Confluence|원소 합일|5|weaponelementaldamagesupport
Elemental Army|원소의 군단|1|elementalarmysupport
Withering Touch|위축의 손길|1|witheringtouchsupport
Streamlined Rounds|유선형 탄환|3|autoshotgunsupport
Reprieve|유예|3|reprievesupport
Persistent Ground I|유지되는 대지 I|2|domainsupport
Persistent Ground II|유지되는 대지 II|5|domainsupport
Hulking Minions|육중한 소환수|4|enormitysupport
Meat Shield I|육탄 방어 I|1|meatshield
Meat Shield II|육탄 방어 II|3|meatshield
Conceal|은폐|1|gaindarknessstealthsupport
Beguiling Shades|음흉한 음영|3|beguilingshadessupport
Ritualistic Curse|의식의 저주|3|ritualisticcursesupport
Searing Flame I|이글거리는 화염 I|2|searingflamesupport
Searing Flame II|이글거리는 화염 II|3|searingflamesupport
Searing Flame III|이글거리는 화염 III|4|searingflamesupport
Lasting Shock|이어지는 충격|2|lastingshocksupport
Selfless Remnants|이타적인 잔류물|5|figureheadsupport
Puppet Master I|인형사 I|2|upwellingsupport
Puppet Master II|인형사 II|4|upwellingsupport
Impending Doom|임박한 멸망|1|impendingdoomsupport
Innervate|자극|1|innervate
Galvanising Blades I|자극하는 칼날 I|1|increaseddamageperswordsupport
Galvanising Blades II|자극하는 칼날 II|3|increaseddamageperswordsupport
Break Posture|자세 파괴|3|dazedbreaksupport
Remnant Potency|잔류물 효력|3|interludesupport
Remnant Resonance|잔류하는 공명|5|interludesupport
Encroaching Ground|잠식하는 지대|2|expandinggroundsupport
Rearm I|재무장 I|1|rearmsupport
Rearm II|재무장 II|5|rearmsupport
Cooldown Recovery I|재사용 대기시간 회복 I|3|cooldownreductionsupport
Cooldown Recovery II|재사용 대기시간 회복 II|4|cooldownreductionsupport
Cursed Ground|저주받은 지대|3|cursedgroundsupport
Excision|적출|3|excisionsupport
Electrocute|전기 처형|2|electrocutesupport
Volt|전압|2|voltsupport
Electromagnetism|전자기력|3|shockingriftsupport
Fist of War I|전쟁의 주먹 I|1|fistofwarsupport
Fist of War II|전쟁의 주먹 II|3|fistofwarsupport
Fist of War III|전쟁의 주먹 III|5|fistofwarsupport
Advancing Storm|전진하는 폭풍|4|movingstorms
Ignite I|점화 I|1|ignitionsupport
Ignite II|점화 II|3|ignitionsupport
Ignite III|점화 III|5|ignitionsupport
Grounding Rod|접지침|3|groundingrodsupport
Adhesive Grenades I|접착 유탄 I|2|stickybombsupport
Adhesive Grenades II|접착 유탄 II|3|stickybombsupport
Alignment I|정렬 I|3|alignmentsupport
Alignment II|정렬 II|4|alignmentsupport
Precision I|정밀함 I|1|precisionsupport
Precision II|정밀함 II|4|precisionsupport
Essence Harvest|정수 수확|3|essenceharvestsupport
Static Shocks|정전기 감전|3|groundingshockssupport
Controlled Hazard|제어된 위해 요소|4|controlledhazard
Controlled Destruction|제어된 파괴|1|controlleddestructionsupport
Harmonic Remnants I|조화로운 잔류물 I|2|rushedremnantssupport
Harmonic Remnants II|조화로운 잔류물 II|3|rushedremnantssupport
Spell Echo|주문 메아리|2|spellechosupport
Master's Will|주인의 뜻|5|biddingsupport
Infusion Inhibitor|주입 억제자|2|infusioninhibitorallsupport
Mark for Death I|죽음의 징표 I|2|singleoutsupport
Mark for Death II|죽음의 징표 II|4|singleoutsupport
Deathmarch|죽음의 행군|2|cleansingsupport
Deatheater|죽음포식자|4|deatheatersupport
Heft|중량|5|heftsupport
Amplification|증폭|2|overchargesupport
Seismic Upheaval|지각 격변|5|upheavalsupport
Prolonged Electrocution|지속되는 전기 처형|3|prolongedelectrocutionsupport
Enduring Impact I|지속되는 충격 I|1|enduranceonheavystunsupport
Enduring Impact II|지속되는 충격 II|4|enduranceonheavystunsupport
Compressed Duration I|지속시간 압축 I|1|lessdurationsupport
Compressed Duration II|지속시간 압축 II|3|lessdurationsupport
Prolonged Duration I|지속시간 연장 I|1|moredurationsupport
Prolonged Duration II|지속시간 연장 II|3|moredurationsupport
Bidding I|지시 I|2|biddingsupport
Bidding II|지시 II|4|biddingsupport
Delayed Reaction|지연 반응|4|delayedreactionsupport
Inferno|지옥불|4|infernosupport
Infernal Legion I|지옥불 군단 I|2|infernallegionsupport
Infernal Legion II|지옥불 군단 II|5|infernallegionsupport
Infernal Empowerment|지옥불의 강화|1|empoweredfireexplosionsupport
Tectonic Slams|지층 강타|2|cascadingslams
Focused Curse|집중된 저주|2|focusedhexsupport
Stomping Ground|짓밟는 지대|1|stompinggroundsupport
Short Fuse I|짧은 퓨즈 I|2|expeditesupport
Short Fuse II|짧은 퓨즈 II|4|expeditesupport
Cleaving Stance|쪼개기 태세|3|readyforareasupport
Tear|찢기|3|tearsupport
Cool Headed|차가운 머리|3|coolheadedsupport
Phasing|차원 능력|4|fasterprojectilessupport
Mark of Siphoning I|착취의 징표 I|1|markedfordrain
Mark of Siphoning II|착취의 징표 II|4|markedfordrain
Glorious Carnage|찬란한 학살|1|gloryonkillsupport
Behead I|참수 I|2|beheadsupport
Behead II|참수 II|3|beheadsupport
Execute I|처형 I|1|executesupport
Execute II|처형 II|4|executesupport
Execute III|처형 III|5|executesupport
Opening Move|첫 수|1|openingmovesupport
Supercritical|초치명타|3|increasedcritdamagesupport
Unleash|촉발|1|unleashsupport
Catalysing Elements|촉진시키는 원소|5|catalysingelementssupport
Pursuit I|추격 I|1|pursuitsupport
Pursuit II|추격 II|3|pursuitsupport
Pursuit III|추격 III|5|pursuitsupport
Extraction|추출|3|extractionsupport
Impact Shockwave|충돌 충격파|1|impactshockwavesupport
Loyalty|충성심|2|trustycompanionsupport
Charged Shots I|충전 사격 I|3|chargedshotssupport
Charged Shots II|충전 사격 II|5|chargedshotssupport
Charge Inhibitor|충전 억제자|2|inhibitorsupport
Charged Sparks|충전된 전기불꽃|2|empoweredsparks
Charged Mark|충전된 징표|5|chargedmark
Hit and Run|치고 빠지기|4|mobileassaultsupport
Deadly Herald|치명적인 전령|3|deadlyheraldssupport
Deadly Poison I|치명적인 중독 I|2|deadlypoisonsupport
Deadly Poison II|치명적인 중독 II|4|deadlypoisonsupport
Deadly Resolve|치명적인 투지|3|dangerousresolvesupport
Eroding Sands|침식하는 모래|1|sanddisksbreakarmoursupport
Chaos Mastery|카오스 숙련|5|chaosmasterysupport
Chaos Attunement|카오스 조율|3|addedchaosdamagesupport
Blade Eruption|칼날 분출|1|buriedbladeonhitsupport
Growing Storm|커지는 폭풍|4|growingstormssupport
Crescendo I|크레센도 I|1|extendedcombo
Crescendo II|크레센도 II|4|extendedcombo
Corrupting Cry I|타락시키는 비명 I|3|corruptingcrysupport
Corrupting Cry II|타락시키는 비명 II|5|corruptingcrysupport
Blazing Critical|타오르는 치명타|4|blazingcritssupport
Ammo Conservation I|탄약 보존 I|2|chancetonotconsumeammosupport
Ammo Conservation II|탄약 보존 II|4|chancetonotconsumeammosupport
Gorge|탐식|2|mortuary
Stormfire|태풍불길|3|stormfiresupport
Bursting Plague|터져 나오는 역병|2|burstingplaguesupport
Retreat I|퇴각 I|1|retreatingassaultsupport
Retreat II|퇴각 II|3|retreatingassaultsupport
Retreat III|퇴각 III|5|retreatingassaultsupport
Projectile Acceleration|투사체 가속|1|fasterprojectilessupport
Ricochet I|튕겨 쏘기 I|2|terrainchainsupport
Ricochet II|튕겨 쏘기 II|4|terrainchainsupport
Gouge|파내기|2|gougesupport
Splinter Totem I|파편 토템 I|3|splintertotemsupport
Splinter Totem II|파편 토템 II|5|splintertotemsupport
Splintering Ice|파편화하는 얼음|1|frozenfragmentssupport
Brutality I|포악함 I|1|brutalitysupport
Brutality II|포악함 II|2|brutalitysupport
Salvo|포화|3|salvosupport
Nova Projectiles|폭발 투사체 I|2|novaprojectilessupport
Volatile Shades|폭발성 음영|1|explosiveshadesupport
Explosive Retreat|폭발적인 퇴각|2|explosiveretreatsupport
Abundant Remnants I|풍부한 잔류물 I|2|additionalremnantsupport
Abundant Remnants II|풍부한 잔류물 II|4|additionalremnantsupport
Blood Reave|피 약탈|4|bloodcoatingsupport
Bloodthirst|피의 갈증|2|bloodragesupport
Font of Blood|피의 샘|2|fontofbloodsupport
Bounty|하사품|2|lifeflasksupport
Dismember I|해체 I|1|fleshfragmentssupport
Dismember II|해체 II|3|fleshfragmentssupport
Haemocrystals|혈액수정|2|haemocrystalssupport
Embitter|혹독|2|embittersupport
Chaotic Freeze|혼돈의 동결|3|chaoticfreezesupport
Payload|화물|4|payloadsupport
Volcanic Eruption|화산 분출|2|volcaniceruptionsupport
Fire Exposure|화염 노출|4|fireexposuresupport
Fire Mastery|화염 숙련|5|firemasterysupport
Fire Inhibitor|화염 억제자|4|fireinfusioninhibitorsupport
Fire Attunement|화염 조율|1|addedfiredamagesupport
Expand|확장|5|expandsupport
Vitality I|활력 I|1|vitalitysupport
Vitality II|활력 II|4|vitalitysupport
Potent Exposure|효력 있는 노출|2|stripawaysupport
Efficiency I|효율 I|1|inspiration
Efficiency II|효율 II|4|inspiration
Punch Through|흘려 치기|3|punchthroughsupport
Vampirism|흡혈|1|vampiricstrikesupport
Sacrificial Lamb I|희생양 I|1|sacrificallambsupport
Sacrificial Lamb II|희생양 II|3|sacrificallambsupport
Sacrificial Offering|희생의 공물|3|ablationsupport
Maim|힘줄 절단|2|maimsupport`,k:`Hollow Shell|공허의 껍데기|s|expeditionhollowshell|Arcane,Sky,Bloodletting,Prismatic,Life,Ward|Arcane,Sky,Earth|30-74
Fragments Of The Past|과거의 조각|s|expeditionfragmentsofthepast|Cyclonic,Tempest,Lightning,Toxic,Life|Cyclonic,Tidal,Lightning|30-74
Runic Reprieve|룬의 유예|s|expeditionkalguuranward|Bloodletting,Prismatic,Rebirth,Ward,Wisdom,Soul|Bloodletting,Prismatic,Rebirth,Ward|65-74
Repulsion|반발|s|expeditionmarkofrepulsion|Cyclonic,Earth,Protective,Lightning,Life|Cyclonic,Earth,Protective|30-74
Powered by Verisium|베리시움 동력 공급|s|expeditionverisiuminfusion|Arcane,Earth,Ward,Vision,Soul|Arcane,Earth,Ward|30-74
Verisium Manifestations|베리시움 현신|s|expeditionrunewordmanifest|Rebirth,Lightning,Ward,Cold,Soul|Rebirth,Rage,Ward|30-74
Detonate Living|생체 폭발|s|expeditiondetonateliving|Cyclonic,Volcanic,Celestial,Fire,Life|Cyclonic,Cold,Celestial|30-74
Frostflame Nova|서리불꽃 폭발|s|expeditionfrostfirenova|Cyclonic,Lightning,Fire,Momentum,Life|Cyclonic,Cold,Fire|30-74
Wardbound Minions|수호결속 소환수|s|expeditionwardboundminions|Rebirth,Sky,Toxic,Protective,Oath,Ward|Tempest,Sky,Cyclonic|30-74
Animus Exchange|아니무스 교환|s|expeditionanimusexhange|Arcane,Prismatic,Electrocuting,Ward,Wisdom,Oath|Cyclonic,Prismatic,Electrocuting,Ward|65-74
Animus Splinters|아니무스 파편|s|expeditionfalselife|Bloodletting,Sky,Adaptive,Rage,Soul,Ward|Cold,Sky,Tempest|30-74
Eternal March|영원한 행진|s|expeditionwardforgedminions|Cyclonic,Prismatic,Protective,Rebirth,Life|Cyclonic,Cold,Protective|30-74
Bitter Dead|원통한 망자|s|expeditionbitterdead|Rebirth,Prismatic,Ward,Toxic,Soul|Rebirth,Cold,Ward|30-74
Grim Pillars|으스스한 기둥|s|expeditiongrimpillars|Volcanic,Earth,Ward,Momentum,Soul|Volcanic,Cold,Ward|30-74
Conductive Runes|전도성 룬|s|expeditionrunewordhazard|Cyclonic,Lightning,Vision,Vision,Life|Cyclonic,Lightning,Vision|30-74
Voltaic Barrier|전도성 방어막|s|expeditioncracklingbarrier|Protective,Sky,Earth,Stone,Death,Ward|Ward,Sky,Lightning|30-74
Leylines|지맥|s|expeditionleylines|Arcane,Celestial,Rebirth,Ward,Wisdom,Life|Lightning,Celestial,Rebirth,Ward|65-74
Remnants of Kalguur|칼구르의 잔류물|s|expeditionremnantsofkalguur|Sky,Tempest,Ward,Lightning,Soul|Sky,Tidal,Ward|30-74
Rain of Blades|칼날의 비|s|expeditionrainofblades|Tempest,Sky,Ward,Arcane,Stone,Rage|Arcane,Sky,Tempest|30-74
Triskelion Cascade|트리스켈리온의 폭포|s|expeditiontriskelioncascade|Arcane,Celestial,Stone,Ward,Wisdom,Bond|Cold,Celestial,Stone,Ward|65-74
Explosive Transmutation|폭발성 변형|s|expeditionexplosivetransmutation|Volcanic,Sky,Fire,Volcanic,Bond,Ward|Cold,Sky,Fire|30-74
Skyfall|하늘 붕괴|s|expeditionverisiumcomet|Tempest,Celestial,Protective,Ward,Wisdom,Oath|Tempest,Celestial,Protective,Ward|65-74
Concussive Runes|뇌진탕 룬|u|expeditionpummel||Cyclonic,Prismatic,Moon|30-74
Runic Infusion|룬 주입|u|expeditionrunicinfusion||Electrocuting,Sky,Tempest|30-74
Runeforged Blades|룬벼림 칼날|u|blankwhitesupport||Volcanic,Electrocuting,Ward|30-74
Runic Extraction|룬의 추출|u|expeditionrunicextraction||Rebirth,Sky,Cyclonic|30-74
Scouring Flame|정제의 불길|u|expeditionscouringflame||Volcanic,Fire,Ward|30-74
Healing Runes|치유 룬|u|expeditionhealingrunes||Electrocuting,Prismatic,Protective,Ward|65-74
Fist Of Kalguur|칼구르의 주먹|u|expeditionfistofkalguur||Bloodletting,Sky,Rage|30-74`},
RN=Object.fromEntries('Celestial:천공의 룬:RemnantRuneCelestial|Wisdom:지혜 룬:RemnantRuneWisdom|Prismatic:분광 룬:RemnantRunePrismatic|Fire:화염 룬:RemnantRuneFire|Death:죽음 룬:RemnantRareRuneDeath|Earth:대지 룬:RemnantRareRuneEarth|Protective:보호 룬:RemnantRuneProtective|Bond:유대 룬:RemnantRareRuneBond|Rage:격노 룬:RemnantRuneEnrage|Volcanic:화산의 룬:RemnantRuneGasp|Life:생명 룬:RemnantRareRuneLife|Ward:수호 룬:RemnantRareRuneWard|Lightning:번개 룬:RemnantRuneLightning|Soul:영혼 룬:RemnantRareRuneSoul|Arcane:비전 룬:RemnantRuneArcane|Toxic:맹독성 룬:RemnantRuneToxic|Moon:달 룬:RemnantRuneMoon|Tidal:해일 룬:RemnantRuneTidal|Oath:서약 룬:RemnantRareRuneOath|Cold:냉기 룬:RemnantRuneCold|Rebirth:부활 룬:RemnantRuneRebirth|Adaptive:적응형 룬:RemnantRuneAdaptive|Stone:돌 룬:RemnantRuneStone|Sky:하늘 룬:RemnantRareRuneSky|Tempest:폭풍 룬:RemnantRuneTempest|Vision:환영 룬:RemnantRuneVision|Cyclonic:회오리바람 룬:RemnantRuneCyclonic|Electrocuting:전기 처형 룬:RemnantRuneElectrocuting|Bloodletting:출혈 과다 룬:RemnantRuneBloodletting|Momentum:기세 룬:RemnantRuneMomentum'.split('|').map(x=>{const a=x.split(':');return[a[0],a]})),
/* 이름이 패시브나 장비와 겹쳐서 map.js 에 이 젬 툴팁이 없는 것 */
TT={"Momentum":[["기세","보조"],[[0,"등급: 2 (아이템 레벨 16)"],[0,"유형: 기세"],[0,"소모 배율: 120%"],[0,"보조 요구사항: +5 민첩"],[2,"직접 사용하여 피해를 주는 스킬에 적용됩니다. 보조 대상 스킬을 사용하면서 일정 거리 이상 이동하면 피해가 커집니다. 순간이동은 이동한 거리에 반영되지 않습니다."],[1,"보조 대상 스킬을 1회 사용하는 동안 2미터 이상 이동한 후, 그 보조 대상 스킬이 남은 사용 시간 동안 주는 피해 40% 증폭"]]],"Unleash":[["촉발","보조"],[[0,"주문"],[0,"등급: 1"],[0,"유형: 봉인"],[0,"소모 배율: 150%"],[0,"보조 요구사항: +5 지능"],[2,"직접 시전하는 반복 가능 주문에 적용되어, 해당 주문이 지속적으로 봉인됩니다. 시전 시 봉인이 파괴되고, 그때마다 해당 주문이 반복됩니다. 재사용 대기시간이 있는 스킬이나 이미 봉인을 획득하는 스킬에는 적용되지 않습니다."],[1,"보조 대상 주문이 시전 시간의 200%가 경과할 때마다 봉인 획득"],[1,"보조 대상 스킬의 봉인 최대치 2개"],[1,"파괴된 봉인 하나당 보조 대상 스킬이 1회 반복"],[1,"반복 시 보조 대상 스킬로 주는 피해 50% 감폭"]]],"Impending Doom":[["임박한 멸망","보조"],[[0,"주문, 발동, 효과 범위, 카오스"],[0,"등급: 1"],[0,"유형: 멸망"],[0,"소모 배율: 130%"],[0,"보조 요구사항: +5 지능"],[2,"직접 사용하는 저주 스킬에 적용됩니다. 저주받은 대상이 사망할 때 멸망 폭발을 발동합니다."],[1,"보조 대상 스킬의 저주에 걸린 대상 사망 시 멸망 폭발 발동"],[2,"이전에 저주받은 적의 주변 지역에 카오스 피해를 줍니다."],[1,"(10—304)~(18—565) 카오스 피해"],[1,"폭발 반경 2.5미터"]]],"Whirling Assault":[["선회 공격","공격"],[[0,"근접, 타격, 효과 범위"],[0,"등급: 11"],[0,"레벨: (11—20)"],[0,"소모: 마나 (59—126)"],[0,"추가 공격 시간: +1.5 초"],[0,"공격 피해: 기본 수치의 (87—163)%"],[0,"요구 사항: 레벨 (41—90), (41—86) 민첩, (41—86) 지능"],[0,"요구 사항: 육척봉"],[2,"연속 회전 타격으로 주변의 적들에게 공격을 적중시키며 전진합니다."],[1,"근접 타격 범위 +1.4미터"],[1,"기절 축적 (0—30)% 증폭"],[1,"주는 물리 피해 (0—20)% 증폭"]]],"Deep Freeze":[["결빙","보조"],[[0,"냉기"],[0,"등급: 1"],[0,"유형: 결빙"],[0,"소모 배율: 120%"],[0,"보조 요구사항: +5 지능"],[2,"명중하는 스킬에 적용되어, 스킬이 유발하는 동결의 지속시간을 연장합니다."],[1,"보조 대상 스킬이 적에게 적용하는 동결 지속시간 50% 증가"]]],"Staggering Palm":[["충격 장법","공격"],[[0,"버프, 근접, 타격, 투사체, 효과 범위, 물리, 지속시간, 바람"],[0,"등급: 3"],[0,"레벨: (3—20)"],[0,"소모: 마나 (9—47)"],[0,"공격 속도: 기본 수치의 75%"],[0,"공격 피해: 기본 수치의 (97—250)%"],[0,"요구 사항: 레벨 (6—90), (9—86) 민첩, (9—86) 지능"],[0,"요구 사항: 육척봉"],[2,"적에게 질주한 후 타격하여 기절 준비 완료 상태의 적들을 즉시 강력 기절시키고, 첫 번째 대상이 기절했다면 범위 내 기절 준비 완료 상태의 다른 적들에게 추가적으로 질주하여 타격합니다. 이 스킬로 적을 강력 기절시키면 플레이어에게 버프가 부여되어 짧은 시간 동안 육척봉 공격이 투사체도 발사합니다. 추가적인 적을 강력 기절시키면 이 버프의 지속시간이 추가됩니다."],[1,"회피 불가"],[1,"버프 지속시간 7.5초"],[1,"유효한 추가 대상에게 질주 및 타격"],[1,"최대 버프 지속시간 30초"],[1,"투사체 +1개 발사"],[1,"모든 대상 관통"],[1,"명중하는 대상에게 (0—40)%의 확률로 실명 유발"],[1,"투사체 +(0—2)개 발사"]]],"Lightning Rod":[["피뢰침","공격"],[[0,"투사체, 효과 범위, 지속형, 번개, 지속시간, 반복 가능"],[0,"등급: 1"],[0,"레벨: (1—20)"],[0,"소모: 마나 (4—30)"],[0,"공격 속도: 기본 수치의 120%"],[0,"공격 피해: 기본 수치의 (26—94)%"],[0,"투사체 속도: 32.6 metres per Second"],[0,"요구 사항: 레벨 (1—90), (4—157) 민첩"],[0,"요구 사항: 활"],[2,"위에서 떨어지는 화살을 발사하여 번개 폭발을 일으킵니다. 화살은 지면에 남아 모든 연쇄 번개 줄기가 화살에 연쇄되게 합니다. 화살에 연쇄되면, 화살들이 잠시 동안 충전되고 또 한 번 번개 폭발을 방출합니다. 번개 화살 스킬은 이 지연 시간을 감소시켜, 폭발이 더 빨리 일어나게 합니다."],[1,"물리 피해의 100%를 번개 피해로 전환"],[1,"격발 반경 2미터"],[1,"화살 지속시간 20초"],[1,"8번 연쇄 후 화살 사라짐"],[1,"활성화되는 화살 최대 10개"],[1,"(0—20)% 확률로 충돌 시 추가 격발 유발"],[1,"활성화되는 화살 최대 (0—2)개"]]],"Convalescence":[["요양","주문"],[[0,"버프, 유지형, 지속시간"],[0,"등급: 4"],[0,"레벨: (4—20)"],[0,"점유: 30 정신력"],[0,"요구 사항: 레벨 (10—90), (21—157) 지능"],[2,"활성화된 동안, 사용 즉시 에너지 보호막 재충전이 시작되고 일정 시간 동안 그 재충전이 중단되는 것을 막아 주는 버프를 부여하는 스킬을 사용할 수 있습니다. 이 버프는 에너지 보호막이 최대치가 되면 제거되며, 에너지 보호막이 가득 차 있는 동안에는 해당 스킬을 사용할 수 없습니다."],[1,"두 무기 세트 모두에서 활성화되어야 함"],[1,"버프 효과를 발휘하는 동안 재사용 대기시간을 채우지 않음"],[1,"재사용 대기시간 30초"],[1,"버프 지속시간 (3.15—3.95)초"],[1,"버프 지속시간 +(0—0.5)초"],[1,"재사용 대기시간 회복 속도 (0—30)% 증가"]]],"Briarpatch":[["가시밭","버프"],[[0,"주문, 유지형, 효과 범위, 지속형, 물리, 지속시간, 식물"],[0,"등급: 4"],[0,"레벨: (4—20)"],[0,"점유: 30 정신력"],[0,"시전 속도: 즉시 시전"],[0,"치명타 명중 확률: 10.00%"],[0,"요구 사항: 레벨 (10—90), (13—86) 힘, (13—86) 지능"],[2,"활성화된 동안 플레이어가 주는 물리 공격 피해의 일부가 저장됩니다. 주문을 시전하면 저장된 피해를 사용해, 움직이는 적들에게 주문 피해를 주는 가시 지대를 생성합니다."],[1,"가시 피해 속성이 이 스킬의 주문 피해에도 적용"],[1,"주는 물리 공격 피해의 1% 저장, 최대 (20—256)"],[1,"가시 지대 반경 3미터"],[1,"가시 지대 1개로 제한"],[1,"가시 지대 지속시간 6초"],[1,"가시 지대를\n8초에 1개만 생성 가능"],[1,"과성장한 가시 지대가 50% 증폭된 빈도로 피해를 주고\n50% 느리게 만료"],[1,"명중 시 (0—5)%의 확률로 적 이동 방해"],[1,"효과 범위 (0—20)% 증폭"]]],"Defensive Stance":[["방어 태세","보조"],[[0,"등급: 2 (아이템 레벨 16)"],[0,"유형: 방어 태세"],[0,"레벨: (1—20)"],[0,"이 스킬은 스킬이 장착되어 있는 젬의 레벨을 따릅니다."],[0,"소모 배율: 110%"],[0,"보조 요구사항: +5 힘"],[2,"플레이어를 준비 태세에 진입시키는 스킬에 적용되어, 준비 태세 진입 시 플레이어가 가호를 획득하게 합니다."],[1,"가호 지속시간 4초"],[1,"보조 대상 스킬로 준비 태세 돌입 시 생명력 최대치의 5% + (5—100)만큼 가호 획득"]]],"Sitting Duck":[["앉은 오리","보조"],[[0,"물리"],[0,"등급: 3 (아이템 레벨 33)"],[0,"유형: 앉은 오리"],[0,"소모 배율: 120%"],[0,"보조 요구사항: +5 민첩"],[2,"명중하는 스킬에 적용됩니다. 보조 대상 스킬으로 고정된 대상이 고정된 동안 받는 물리 피해도 증가합니다."],[1,"보조 대상 스킬로 고정된 적이 고정된 동안 받는 물리 피해 20% 증가"]]],"Repulsion":[["반발","주문"],[[0,"공격, 발동, 효과 범위, 물리, 지속시간, 저주, 반복 가능"],[0,"레벨: (1—20)"],[0,"소모: 수호 (6—32)"],[0,"시전 속도: 0.50 초"],[0,"요구 사항: 레벨 (1—90)"],[2,"룬 수호를 소모하여 적들에게 베리시움 룬으로 저주를 걸어 허약을 유발합니다. 해당 적을 명중시키면 저주가 제거되며 폭발이 발동하며, 주변 적들을 밀어내고 명중당한 대상에게 걸려 있는 허약에 따라 더 많은 기절 축적을 유발합니다."],[1,"1.5초 지연 후 저주 적용"],[1,"저주가 (20—0)레벨을 초과하는 적에게는 적용되지 않음"],[1,"저주 지속시간 (8—9)초"],[1,"저주가 허약 20 적용"],[2,"저주받은 대상 주변의 일정 범위 내에 플레이어의 무기 피해에 기반하지 않은 물리 공격 피해를 줍니다. 다른 대상들은 밀려나고, 걸려 있는 허약에 따라 받는 기절 축적이 증폭됩니다."],[1,"기본 물리 피해 (5—128)~(7—192)"],[1,"적을 밀어냄"],[1,"폭발 반경 1.5미터"],[1,"대상에게 걸린 허약 하나당\n명중시 기절 축적 10% 증폭"],[1,"기절 축적 (0—40)% 증폭"],[1,"이동 불가 상태의 적에게 주는 피해 +(0—20)% 증폭"]]]},
KD={s:['SkillGems','Skill','스킬'],p:['SpiritGems','Spirit','정신력'],u:['SupportGems','Support','보조'],k:['KalguurGems','Flux','칼구르']},PX='art/2dart/skillicons/',MK=window.MK,GL=[],KEY={};
for(const k in D)for(const l of D[k].split('\n')){const [n,ko,t,i,hi,lo,ar]=l.split('|'),key=MK[n]?n+' Gem':n,g={n,key,k,sup:k==='u'||t==='u',t:+t||0,hi,lo,ar,id:1e5+GL.length};MK[key]=[ko,i[0]==='/'?i.slice(1):PX+(g.sup?'support/':'')+'4k/'+i+'.webp',TT[n]];GL.push(g);KEY[key]=g}
/* 값 줄은 LV.i 와 같은 모양이고 [10] 그래프로 쓸 재료 번호, [11] 젬 정보가 더 붙는다. 시세가 없으면 [4]가 null 이다 */
let at,rs=[];
window.GEMS=()=>{if(!LV)return[];if(at===LV)return rs;at=LV;const U={};
 for(const x of LV.i){const m=x[2].match(/^(?:Uncut (Skill|Spirit|Support) Gem|Thaumaturgic (Flux)) \(Level (\d+)\)$/);if(m)(U[m[1]||m[2]]??=[]).push([+m[3],x])}
 return rs=GL.flatMap(g=>{if(g.k==='k'&&g.sup)return[[g.id,KD.k[0],g.key,'보조 젬',null,null,,,,[],,{g,h:' · 탐험에서 얻어'}]];
  const a=(U[KD[g.k][1]]||[]).filter(z=>z[0]>=g.t).sort((p,q)=>p[1][4]-q[1][4]),s=g.k==='u'?a[0]:a.find(z=>z[0]===20);if(!s)return[];const x=s[1],o=a.find(z=>z[0]===19);
  return[[g.id,KD[g.k][0],g.key,g.k==='u'?g.t+'등급':g.k==='k'?'20레벨로 올리기':'20레벨',x[4],x[5],x[6],x[7],x[8],x[9],x[0],{g,s,a,h:g.k==='k'?' · 탐험에서 얻어':g.k!=='u'&&o?' · 19레벨 '+cu(pd(o[1][4])):''},x[12]]]})};
/* 툴팁 자료(map.js)는 커서, 젬이 화면에 나올 때 한 번만 받는다 */
let tj;const tip=()=>tj??=(window.GM?Promise.resolve():wait(IB+'map.js')).then(()=>{for(const g of GL)MK[g.key][2]??=(window.GM[g.n.replace(/['’]/g,'')]||[])[2]}).catch(()=>{tj=null});
/* 거래소 주소. img/follow.js 의 link 와 같은 방식(압축하지 않은 gzip) */
function link(q){const b=new TextEncoder().encode(JSON.stringify(q)),l=b.length,le=x=>[x&255,x>>>8&255,x>>>16&255,x>>>24&255];let c=-1;
 for(const x of b){c^=x;for(let i=0;i<8;i++)c=c>>>1^(c&1?0xedb88320:0)}
 return`https://pathofexile2.com/trade/search/poe2/${encodeURIComponent(C.league)}/`+btoa(String.fromCharCode(31,139,8,0,0,0,0,0,0,3,1,...le(l).slice(0,2),...le(~l).slice(0,2),...b,...le(~c),...le(l))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
const shop=(g,lv)=>link({status:{option:'available'},type:g.n,stats:[{type:'and',filters:[]}],filters:{type_filters:{filters:{category:{option:g.sup?'gem.supportgem':'gem.activegem'}}},...(lv?{misc_filters:{filters:{gem_level:{min:lv}}}}:{})}}),
/* 젬이 아닌 시세 아이템. 겹쳐지는 아이템은 대량 교환 페이지, 고유는 이름과 베이스, 서판은 베이스와 희귀도, 나머지는 이름으로 찾는다.
   대량 교환의 아이템 표식은 영어 이름을 소문자와 - 로 바꾼 것이고, 다른 것만 TG 에 적었다. NT 는 대량 교환에 없는 것 */
TG=Object.fromEntries(`Orb of Alchemy=alch|Exalted Orb=exalted|Chaos Orb=chaos|Divine Orb=divine|Orb of Annulment=annul|Artificer's Orb=artificers|Orb of Augmentation=aug|Glassblower's Bauble=bauble|Orb of Chance=chance|Arcanist's Etcher=etcher|Regal Orb=regal|Armourer's Scrap=scrap|Gemcutter's Prism=gcp|Mirror of Kalandra=mirror|Orb of Transmutation=transmute|Vaal Orb=vaal|Blacksmith's Whetstone=whetstone|Scroll of Wisdom=wisdom|Zarokh's Reliquary Key: Against the Darkness=against-the-darkness|Uncut Skill Gem (Level 12)=uncut-skill-gem-12|Uncut Skill Gem (Level 14)=uncut-skill-gem-14|Uncut Skill Gem (Level 15)=uncut-skill-gem-15|Uncut Skill Gem (Level 17)=uncut-skill-gem-17|Uncut Skill Gem (Level 19)=uncut-skill-gem-19|Uncut Skill Gem (Level 5)=uncut-skill-gem-5|Uncut Skill Gem (Level 6)=uncut-skill-gem-6|Uncut Skill Gem (Level 7)=uncut-skill-gem-7|Uncut Skill Gem (Level 8)=uncut-skill-gem-8|Uncut Skill Gem (Level 9)=uncut-skill-gem-9|Uncut Spirit Gem (Level 12)=uncut-spirit-gem-12|Uncut Spirit Gem (Level 15)=uncut-spirit-gem-15|Uncut Spirit Gem (Level 18)=uncut-spirit-gem-18|Uncut Spirit Gem (Level 19)=uncut-spirit-gem-19|Uncut Spirit Gem (Level 4)=uncut-spirit-gem-4|Uncut Spirit Gem (Level 5)=uncut-spirit-gem-5|Uncut Spirit Gem (Level 6)=uncut-spirit-gem-6|Uncut Skill Gem (Level 10)=uncut-skill-gem-10|Uncut Skill Gem (Level 11)=uncut-skill-gem-11|Uncut Skill Gem (Level 13)=uncut-skill-gem-13|Uncut Skill Gem (Level 16)=uncut-skill-gem-16|Uncut Skill Gem (Level 18)=uncut-skill-gem-18|Uncut Skill Gem (Level 1)=uncut-skill-gem-1|Uncut Skill Gem (Level 20)=uncut-skill-gem-20|Uncut Skill Gem (Level 2)=uncut-skill-gem-2|Uncut Skill Gem (Level 3)=uncut-skill-gem-3|Uncut Skill Gem (Level 4)=uncut-skill-gem-4|Uncut Spirit Gem (Level 10)=uncut-spirit-gem-10|Uncut Spirit Gem (Level 11)=uncut-spirit-gem-11|Uncut Spirit Gem (Level 13)=uncut-spirit-gem-13|Uncut Spirit Gem (Level 14)=uncut-spirit-gem-14|Uncut Spirit Gem (Level 16)=uncut-spirit-gem-16|Uncut Spirit Gem (Level 17)=uncut-spirit-gem-17|Uncut Spirit Gem (Level 20)=uncut-spirit-gem-20|Uncut Spirit Gem (Level 7)=uncut-spirit-gem-7|Uncut Spirit Gem (Level 8)=uncut-spirit-gem-8|Uncut Spirit Gem (Level 9)=uncut-spirit-gem-9|Uncut Support Gem (Level 1)=uncut-support-gem-1|Uncut Support Gem (Level 2)=uncut-support-gem-2|Uncut Support Gem (Level 3)=uncut-support-gem-3|Uncut Support Gem (Level 4)=uncut-support-gem-4|Uncut Support Gem (Level 5)=uncut-support-gem-5|Rune of Liberation=rune-of-acrobatics|Thaumaturgic Flux (Level 13)=thaumaturgic-flux-13|Thaumaturgic Flux (Level 15)=thaumaturgic-flux-15|Thaumaturgic Flux (Level 16)=thaumaturgic-flux-16|Thaumaturgic Flux (Level 17)=thaumaturgic-flux-17|Thaumaturgic Flux (Level 18)=thaumaturgic-flux-18|Thaumaturgic Flux (Level 19)=thaumaturgic-flux-19|Thaumaturgic Flux (Level 20)=thaumaturgic-flux-20|Sanguar Thread=crimson-leather|Sanguar Resin=crimson-copper|Sanguar Oil=crimson-silver`.split('|').map(x=>x.split('='))),NT=new Set(`Raven's Reflection|The Triskelion Reforged|Shattered Triskelion|Amanamu's Gaze|Kurgal's Gaze|Tecrod's Gaze|Ulaman's Gaze|Bloodbound Essence|Essence of the Sanguar|Soul Core of Vizoma|Bat Idol|Stoat Idol|Hawk Idol|Panther Idol`.split('|')),
sell=x=>{if(x[5]!=null&&x[1]!=='LineageSupportGems'&&!NT.has(x[2])){const w=TG[x[2]]||x[2].toLowerCase().replace(/'/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
  return`https://www.pathofexile.com/trade2/exchange/poe2/${encodeURIComponent(C.league)}?q=`+encodeURIComponent(JSON.stringify({exchange:{status:{option:'online'},have:[x[4]>=1||w==='exalted'?'divine':'exalted'],want:[w]}}))}
 return link({status:{option:'available'},...(x[1].startsWith('Unique')?{name:x[2],type:x[3]}:{type:x[2]}),stats:[{type:'and',filters:[]}],...(x[1]==='PrecursorTablets'&&x[3]?{filters:{type_filters:{filters:{rarity:{option:x[3].toLowerCase()}}}}}:{})})},
btn=(u,t)=>`<a class="b" href="${u}" target="_blank" rel="noopener">${t}</a>`,
runes=(t,s)=>`<p class="sm mu">${t}</p><p class="cs" style="margin:4px 0 10px">${s.split(',').map(r=>`<span style="display:inline-flex;align-items:center;gap:5px"><img alt="" width="26" height="26" loading="lazy" referrerpolicy="no-referrer" src="https://cdn.poe2db.tw/image/Art/2DArt/UIImages/InGame/Expedition/Remnant/${RN[r][2]}.webp">${esc(RN[r][1])}</span>`).join('')}</p>`;
const op=pline,od=detail;
/* [12] 는 거래가 적은데 값이 최근 하루의 2배 넘게 튀었을 때만 있는 하루 가운뎃값(.github/scripts/prices.py) */
const mark=(x,h)=>x[12]==null?h:h.replace(/(<\/b>)(<small[^>]*>)/,'$1<small style="color:var(--am)">튄 값</small> $2');
pline=x=>{if(!x[11])return mark(x,op(x));tip();const g=x[11].g,h=op(x).replace(/<small>20레벨로 올리기<\/small>/,'<small>20레벨 재료 값</small>').replace(/<small>(\d+(?:레벨|등급))<\/small>/,'<small>$1 재료 값</small>');return x[4]==null?h.replace(/<b>.*<\/small><\/span><\/li>$/,'<small>시세 없음</small></span></li>'):mark(x,h)};
document.addEventListener('pointerover',e=>{const l=e.target.closest&&e.target.closest('[data-mk]');if(l&&KEY[l.dataset.mk])tip()});
let now=0;
detail=n=>{now=n;od(n);const x=lvN(n),y=x&&x[11],b=$('pd');if(!x)return;
 const jump=x[12]==null?'':`<p class="sm" style="color:var(--am);margin-bottom:10px">값이 튀었어. 최근 하루는 보통 ${pd(x[12])}이었는데 지금은 ${pd(x[4])}이야. 거래가 적어서 잠깐 튄 값일 수 있어.</p>`;
 if(!y){if(!isD(x))b.querySelector('.pr2+p').insertAdjacentHTML('afterend',jump+`<p style="margin-bottom:14px">${btn(sell(x),'거래소에서 실제 값 보기')}</p>`);return}const g=y.g,a=y.a||[],low=a[0],lv=g.sup?[]:[20,19].map(v=>a.find(z=>z[0]===v)).filter(Boolean);if(lv.length&&!lv.includes(low))lv.push(low);
 if(x[4]==null)b.querySelectorAll('.pr2,.pr2+p,.cs,.cs+p,.pv,#ch').forEach(e=>e.remove());
 const p2=b.querySelector('.pr2');
 if(p2)p2.insertAdjacentHTML('beforebegin',`<p class="sm mu" style="margin-top:12px">${g.k==='k'?'20레벨로 올리는 유동체 값':g.k==='u'?`미가공 보조 젬 ${y.s[0]}레벨 값`:`미가공 ${KD[g.k][2]} 젬 20레벨 값`} (젬 값 아님)</p>`);
 const say=(g.k==='k'?`칼구르 젬은 탐험의 룬 유적에서 룬을 맞춰 얻어. ${g.sup?'닌자에 시세가 없어.':'위 값은 이미 가진 젬을 20레벨로 올릴 때 드는 재료 값이야.'}`:'위 값은 이 젬을 직접 만들 때 드는 재료 값이야.')+' 젬을 사는 값은 거래소에서 봐야 정확해.';
 (b.querySelector('.cs')||b.querySelector('.tt')||b.querySelector('.ft')).insertAdjacentHTML('beforebegin',`<p class="sm" style="margin:10px 0">${say}</p>${jump}<p style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px">${g.sup?btn(shop(g),'거래소에서 젬 값 보기'):btn(shop(g,20),'거래소에서 20레벨 젬 값 보기')+btn(shop(g),'레벨 상관없이 보기')}</p>${lv.length>1?`<div class="cs">${lv.map(z=>`<span><span class="mu">${z===low&&z[0]<19?'제일 싼 ':''}${z[0]}레벨 ${g.k==='k'?'유동체':'미가공'}</span> <b>${cu(pd(z[1][4]))}</b></span>`).join('')}</div>`:''}${g.hi?runes('20레벨로 바로 얻는 조합 (지역 레벨 70 이상)',g.hi):''}${g.lo?runes(`${g.sup?'얻는':'낮은 레벨로 얻는'} 조합 (지역 레벨 ${g.ar.replace('-','~')})`,g.lo):''}`);
 if(!MK[g.key][2])tip().then(()=>{const t=MK[g.key][2];if(t&&now===n&&b.open&&!b.querySelector('[data-gt]'))b.querySelector('.ft').insertAdjacentHTML('beforebegin',`<div class="tt" data-gt>${tbody(t)}</div>`)})};
})();
