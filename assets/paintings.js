'use strict';
// Independent painting guides. Keep entry IDs stable for exported bookmarks.
(()=>{
const atlas=window.ATLAS;
if(!atlas)return;
const paintings=[
  {
    "id": 528,
    "slug": "ink-landscape",
    "cn": "中国水墨山水",
    "alias": "中国水墨山水 米友仁 米氏云山 山水画 国画 传统水墨 水墨画 皴法 云雾 留白 江南 米点皴 唐寅 徐贲 宋代 绢本 中国山水 中国水墨山水 中国画 山水画 留白与远近",
    "focus": "留白与远近",
    "year": 1130,
    "desc": "墨最淡的地方也在塑造山。看云带从哪里切入山腰，哪里又让一段坡脚露出来。",
    "principle": "《云山图》以湿润的墨点积出山形，亮处连成云气。换到《华山》，山石轮廓清晰，谷间的空隙把视线向上引。横卷适合沿水岸移动目光，立轴则可以从山脚仰望主峰。",
    "practice": "画三层重叠的山。最远处只用淡墨点出峰头，中间留一道忽宽忽窄的白，最后用浓墨添两株近树。遮住白带再看山有多远。",
    "tags": [
      "空间",
      "材质",
      "光影"
    ],
    "kind": "painting",
    "chapter": null,
    "decade": "宋至明",
    "group": "中国山水",
    "cover": 0,
    "prompt": "雨后的江南横卷，绢本水墨浅设色，远峰用湿笔横点积成，云带穿过山腰，岸边深墨树丛与两间小屋，大片水面露出底色。",
    "e": {
      "title": "Chinese Ink Landscape",
      "name": "Chinese Ink Landscape",
      "category": "宋至明",
      "body": [],
      "margin": []
    },
    "pics": [
      {
        "scroll": true,
        "file": "media/528/0.webp",
        "src": "media/528/0.webp",
        "small": "media/528/0-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1933.220/1933.220_print.jpg",
        "page": "https://www.clevelandart.org/art/1933.220",
        "title": "《云山图》",
        "author": "米友仁",
        "originalTitle": "Cloudy Mountains",
        "artist": "米友仁 · 克利夫兰艺术博物馆",
        "credit": "Mi Youren, 1130. The Cleveland Museum of Art, Purchase from the J. H. Wade Fund, 1933.220",
        "date": "1130年",
        "note": "米友仁 《云山图》 · 1130年　墨点在山腰忽密忽疏。沿着未落墨的亮带横向看，云气把一列山峰分成了远近两层。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#5A5549",
          "#85765B",
          "#B6AB92",
          "#D4C9AF",
          "#F3E7C9"
        ]
      },
      {
        "scroll": true,
        "file": "media/528/1.webp",
        "src": "media/528/1.webp",
        "small": "media/528/1-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1953.126/1953.126_print.jpg",
        "page": "https://www.clevelandart.org/art/1953.126",
        "title": "《溪山无尽》",
        "author": "佚名",
        "originalTitle": "Streams and Mountains without End",
        "artist": "佚名 · 克利夫兰艺术博物馆",
        "credit": "Unidentified artist, 1100–1150. The Cleveland Museum of Art, Gift of the Hanna Fund, 1953.126",
        "date": "1100–1150年",
        "note": "佚名 《溪山无尽》 · 1100–1150年　顺着长卷从右往左找道路与屋舍，看每次山脚隐入水面后，下一段山势从何处接起。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#51493C",
          "#675A47",
          "#776750",
          "#877358",
          "#DAC1A3"
        ]
      },
      {
        "file": "media/528/2.webp",
        "src": "media/528/2.webp",
        "small": "media/528/2-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1997.96/1997.96_print.jpg",
        "page": "https://www.clevelandart.org/art/1997.96",
        "title": "《溪山》",
        "author": "徐贲",
        "originalTitle": "Streams and Mountains",
        "artist": "徐贲 · 克利夫兰艺术博物馆",
        "credit": "Xu Ben, 1372. The Cleveland Museum of Art, Bequest of Mrs. A. Dean Perry, 1997.96",
        "date": "1372年",
        "note": "徐贲 《溪山》 · 1372年　抬头看山顶，再回到山脚的细树。石壁上的线一层压一层，给主峰添了分量。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#595048",
          "#74675A",
          "#887869",
          "#C7AF89",
          "#EAE2D0"
        ]
      },
      {
        "file": "media/528/3.webp",
        "src": "media/528/3.webp",
        "small": "media/528/3-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1969.116/1969.116_print.jpg",
        "page": "https://www.clevelandart.org/art/1969.116",
        "title": "《华山》",
        "author": "唐寅",
        "originalTitle": "Mount Hua",
        "artist": "唐寅 · 克利夫兰艺术博物馆",
        "credit": "Tang Yin, 1506. The Cleveland Museum of Art, John L. Severance Fund, 1969.116",
        "date": "1506年",
        "note": "唐寅 《华山》 · 1506年　窄长的立轴把山峰抬得很高。两侧的淡墨与空白让山谷向画外延伸。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#565449",
          "#928876",
          "#B1A797",
          "#D0C8B8",
          "#EEE7D7"
        ]
      }
    ]
  },
  {
    "id": 529,
    "slug": "van-gogh",
    "cn": "梵高",
    "alias": "梵高 文森特·威廉·梵高 文森特梵高 凡高 梵谷 Van Gogh 荷兰 油画 后印象主义 厚涂 笔触 互补色  顺着形体下笔",
    "focus": "顺着形体下笔",
    "year": 1889,
    "desc": "天空、树干和道路各有自己的笔触方向。相邻的冷色与暖色让画面看起来在动。",
    "principle": "看《大悬铃木》里树皮的蓝灰线怎样被黄褐色包围，再换到《两棵白杨》看天空。树的笔痕向上，云的笔痕横向回旋。方向一换，两个相邻的形体就分开了。早年的水彩则把颜色铺得很薄。",
    "practice": "画一条有树的街。先标出路、树、云各自的走向，再用钴蓝、赭黄和白顺势排笔。保留两处厚涂亮点，退后三步检查视线走向。",
    "tags": [
      "色彩",
      "动态",
      "材质"
    ],
    "kind": "painting",
    "chapter": null,
    "decade": "后印象派",
    "group": "西方绘画",
    "cover": 0,
    "prompt": "秋日街道上的高树与修路人，厚涂油画，枝干用扭转的长笔触，路面用短而渐窄的斜笔，钴蓝阴影贴着金黄树叶，远处保留一小片平静的天空。",
    "e": {
      "title": "Vincent van Gogh",
      "name": "Vincent van Gogh",
      "category": "后印象派",
      "body": [],
      "margin": []
    },
    "pics": [
      {
        "file": "media/529/0.webp",
        "src": "media/529/0.webp",
        "small": "media/529/0-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1947.209/1947.209_print.jpg",
        "page": "https://www.clevelandart.org/art/1947.209",
        "title": "《大悬铃木（圣雷米的修路工）》",
        "author": "梵高",
        "originalTitle": "The Large Plane Trees (Road Menders at Saint-Rémy)",
        "artist": "梵高 · 克利夫兰艺术博物馆",
        "credit": "Vincent van Gogh, 1889. The Cleveland Museum of Art, Gift of the Hanna Fund, 1947.209",
        "date": "1889年",
        "note": "梵高 《大悬铃木（圣雷米的修路工）》 · 1889年　沿着树干向上看，粗长的蓝灰笔痕在枝杈处转弯。地上的短笔触顺着道路向后退。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#4B392C",
          "#726A53",
          "#918C70",
          "#AEA88F",
          "#CFC6B1"
        ]
      },
      {
        "file": "media/529/1.webp",
        "src": "media/529/1.webp",
        "small": "media/529/1-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1958.32/1958.32_print.jpg",
        "page": "https://www.clevelandart.org/art/1958.32",
        "title": "《圣雷米附近阿尔皮耶山的两棵白杨》",
        "author": "梵高",
        "originalTitle": "Two Poplars in the Alpilles near Saint-Rémy",
        "artist": "梵高 · 克利夫兰艺术博物馆",
        "credit": "Vincent van Gogh, 1889. The Cleveland Museum of Art, Bequest of Leonard C. Hanna Jr., 1958.32",
        "date": "1889年",
        "note": "梵高 《圣雷米附近阿尔皮耶山的两棵白杨》 · 1889年　两株黄绿白杨向上抽起，天空的蓝色横向起伏。把两处笔触的方向画成箭头比较。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#31514E",
          "#8C720B",
          "#708D71",
          "#4F8DB3",
          "#ADB591"
        ]
      },
      {
        "file": "media/529/2.webp",
        "src": "media/529/2.webp",
        "small": "media/529/2-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1958.31/1958.31_print.jpg",
        "page": "https://www.clevelandart.org/art/1958.31",
        "title": "《阿德琳·拉乌肖像》",
        "author": "梵高",
        "originalTitle": "Adeline Ravoux",
        "artist": "梵高 · 克利夫兰艺术博物馆",
        "credit": "Vincent van Gogh, 1890. The Cleveland Museum of Art, Bequest of Leonard C. Hanna Jr., 1958.31",
        "date": "1890年",
        "note": "梵高 《阿德琳·拉乌肖像》 · 1890年　浅绿衣裙衬在深色背景上。顺着肩线看过去，几笔深蓝就勾出了袖口和手臂。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#110E10",
          "#0F2D30",
          "#505336",
          "#8D9051",
          "#8AB08E"
        ]
      },
      {
        "file": "media/529/3.webp",
        "src": "media/529/3.webp",
        "small": "media/529/3-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1958.30/1958.30_print.jpg",
        "page": "https://www.clevelandart.org/art/1958.30",
        "title": "《有独轮车的风景》",
        "author": "梵高",
        "originalTitle": "Landscape with Wheelbarrow",
        "artist": "梵高 · 克利夫兰艺术博物馆",
        "credit": "Vincent van Gogh, 1883. The Cleveland Museum of Art, Bequest of Leonard C. Hanna Jr., 1958.30",
        "date": "1883年",
        "note": "梵高 《有独轮车的风景》 · 1883年　早期水彩以灰绿和薄薄的天光铺开。和前两幅油画比较，哪里还能看见纸面透出来？",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#39483B",
          "#54674E",
          "#6E756E",
          "#8F938A",
          "#D7D3C9"
        ]
      }
    ]
  },
  {
    "id": 530,
    "slug": "shen-zhou",
    "cn": "沈周",
    "alias": "沈周 吴门画派 沈石田 苏州 水墨山水 国画 中国水墨山水 园林 山水画 册页 园林建筑 虎丘 中国山水 中国水墨山水 中国画 山水画 园林与游线",
    "focus": "园林与游线",
    "year": 1490,
    "desc": "同一座虎丘，从船边、山脚和亭中看去，各有一套取景办法。",
    "principle": "沈周将游程拆成一页一景。远望时，塔和水岸交代方向。进入山中，近树和石壁收紧视野。登高以后，屋檐下又出现开阔的空白。比较各页中建筑占画面的比例。",
    "practice": "选一处熟悉的公园，分别在入口、曲径和高处画三张小景。每张只保留一个辨认方向的地标。",
    "tags": [
      "空间",
      "材质",
      "图形"
    ],
    "kind": "painting",
    "chapter": null,
    "decade": "明代 · 吴门",
    "group": "中国山水",
    "cover": 0,
    "prompt": "江南园林水墨册页，竹林围住白墙灰瓦，短皴叠出坡石，一角飞檐探向空阔山谷，近处松针用浓墨，远山淡到接近纸色。",
    "e": {
      "title": "Shen Zhou",
      "name": "Shen Zhou",
      "category": "明代 · 吴门",
      "body": [],
      "margin": []
    },
    "pics": [
      {
        "file": "media/530/0.webp",
        "src": "media/530/0.webp",
        "small": "media/530/0-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1964.371.9/1964.371.9_print.jpg",
        "page": "https://www.clevelandart.org/art/1964.371.9",
        "title": "《虎丘十二景图·千顷云》",
        "author": "沈周",
        "originalTitle": "The Thousand Acres of Clouds, from Twelve Views of Tiger Hill, Suzhou",
        "artist": "沈周 · 克利夫兰艺术博物馆",
        "credit": "Shen Zhou, after 1490. The Cleveland Museum of Art, Leonard C. Hanna Jr. Fund, 1964.371.9",
        "date": "1490年后",
        "note": "沈周 《虎丘十二景图·千顷云》 · 1490年后　楼阁和竹叶挤在右侧，左边山谷很淡。看屋檐如何把视线递向雾里的远山。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#75716A",
          "#979188",
          "#BAB2A6",
          "#CFC5B8",
          "#F1E5D6"
        ]
      },
      {
        "file": "media/530/1.webp",
        "src": "media/530/1.webp",
        "small": "media/530/1-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1964.371.1/1964.371.1_print.jpg",
        "page": "https://www.clevelandart.org/art/1964.371.1",
        "title": "《虎丘十二景图·泊舟望虎丘》",
        "author": "沈周",
        "originalTitle": "Distant View of Tiger Hill from the Canal Mooring, from Twelve Views of Tiger Hill, Suzhou",
        "artist": "沈周 · 克利夫兰艺术博物馆",
        "credit": "Shen Zhou, after 1490. The Cleveland Museum of Art, Leonard C. Hanna Jr. Fund, 1964.371.1",
        "date": "1490年后",
        "note": "沈周 《虎丘十二景图·泊舟望虎丘》 · 1490年后　河道在近处展开，远处塔身从树后探出。找找两岸的船和屋顶，估一估山的尺度。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#54514C",
          "#8A847B",
          "#AEA69A",
          "#C4BAAD",
          "#F5EDE4"
        ]
      },
      {
        "file": "media/530/2.webp",
        "src": "media/530/2.webp",
        "small": "media/530/2-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1964.371.6/1964.371.6_print.jpg",
        "page": "https://www.clevelandart.org/art/1964.371.6",
        "title": "《虎丘十二景图·剑池》",
        "author": "沈周",
        "originalTitle": "The Sword Spring, Tiger Hill, from Twelve Views of Tiger Hill, Suzhou",
        "artist": "沈周 · 克利夫兰艺术博物馆",
        "credit": "Shen Zhou, after 1490. The Cleveland Museum of Art, Leonard C. Hanna Jr. Fund, 1964.371.6",
        "date": "1490年后",
        "note": "沈周 《虎丘十二景图·剑池》 · 1490年后　近处叠石像两扇门，夹出狭窄的白地。小小的人物让石壁显得格外高。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#554E4B",
          "#857B72",
          "#B4A798",
          "#D4C7B5",
          "#FEF7E6"
        ]
      },
      {
        "file": "media/530/3.webp",
        "src": "media/530/3.webp",
        "small": "media/530/3-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1964.371.12/1964.371.12_print.jpg",
        "page": "https://www.clevelandart.org/art/1964.371.12",
        "title": "《虎丘十二景图·云中高阁（Cloud-Climbing Pavilion）》",
        "author": "沈周",
        "originalTitle": "Cloud-Climbing Pavilion, from Twelve Views of Tiger Hill, Suzhou",
        "artist": "沈周 · 克利夫兰艺术博物馆",
        "credit": "Shen Zhou, after 1490. The Cleveland Museum of Art, Leonard C. Hanna Jr. Fund, 1964.371.12",
        "date": "1490年后",
        "note": "沈周 《虎丘十二景图·云中高阁（Cloud-Climbing Pavilion）》 · 1490年后　亭阁退到左上角，前景几株松树斜伸向右，空出来的天光勾出了树冠。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#54514C",
          "#76716A",
          "#89847B",
          "#B8AFA3",
          "#EEE3D9"
        ]
      },
      {
        "file": "media/530/4.webp",
        "src": "media/530/4.webp",
        "small": "media/530/4-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1964.371.7/1964.371.7_print.jpg",
        "page": "https://www.clevelandart.org/art/1964.371.7",
        "title": "《虎丘十二景图·千佛殿与云岩寺塔》",
        "author": "沈周",
        "originalTitle": "The Thousand Buddha Hall and the Pagoda of the \"Cloudy Cliff\" Monastery, from Twelve Views of Tiger Hill, Suzhou",
        "artist": "沈周 · 克利夫兰艺术博物馆",
        "credit": "Shen Zhou, after 1490. The Cleveland Museum of Art, Leonard C. Hanna Jr. Fund, 1964.371.7",
        "date": "1490年后",
        "note": "沈周 《虎丘十二景图·千佛殿与云岩寺塔》 · 1490年后　塔身压在左边，一段水面把密集的屋顶与淡墨远山隔开。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#3A3937",
          "#777369",
          "#8F8679",
          "#A69B8D",
          "#D4C6B3"
        ]
      },
      {
        "file": "media/530/5.webp",
        "src": "media/530/5.webp",
        "small": "media/530/5-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1964.371.11/1964.371.11_print.jpg",
        "page": "https://www.clevelandart.org/art/1964.371.11",
        "title": "《虎丘十二景图·竹亭》",
        "author": "沈周",
        "originalTitle": "Bamboo Pavilion, Tiger Hill, from Twelve Views of Tiger Hill, Suzhou",
        "artist": "沈周 · 克利夫兰艺术博物馆",
        "credit": "Shen Zhou, after 1490. The Cleveland Museum of Art, Leonard C. Hanna Jr. Fund, 1964.371.11",
        "date": "1490年后",
        "note": "沈周 《虎丘十二景图·竹亭》 · 1490年后　竹叶以密集的折线铺开，屋面只留几道长直线。疏密相间，亭子就显了出来。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#55524C",
          "#777269",
          "#999285",
          "#B3A897",
          "#EAD4B8"
        ]
      }
    ]
  },
  {
    "id": 531,
    "slug": "monet",
    "cn": "莫奈",
    "alias": "莫奈 克劳德莫奈 印象主义 法国 油画 外光 睡莲 水面 倒影 花园  水面与光色",
    "focus": "水面与光色",
    "year": 1915,
    "desc": "水面同时映着天空、托着睡莲。长短不同的笔痕让这两层空间交错。",
    "principle": "看《睡莲》中央，花朵是几簇短促的亮色，周围的蓝紫色铺得很开。换到海岸，倒影沿水平方向断开。远近两种看法可以互相验证，靠近看色点，退远看光。",
    "practice": "同一池水在晴天和阴天各画一遍，每遍只选五种颜色。保留相同的花叶位置，改变水面和暗部的冷暖。",
    "tags": [
      "色彩",
      "光影",
      "空间"
    ],
    "kind": "painting",
    "chapter": null,
    "decade": "印象派",
    "group": "西方绘画",
    "cover": 0,
    "prompt": "池塘近景，横向油画，蓝紫与灰绿交错的倒影铺满画面，淡粉睡莲用短笔浮在水面，天空只在水中出现，边缘随微风轻轻散开。",
    "e": {
      "title": "Claude Monet",
      "name": "Claude Monet",
      "category": "印象派",
      "body": [],
      "margin": []
    },
    "pics": [
      {
        "file": "media/531/0.webp",
        "src": "media/531/0.webp",
        "small": "media/531/0-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1960.81/1960.81_print.jpg",
        "page": "https://www.clevelandart.org/art/1960.81",
        "title": "《睡莲（百子莲）》",
        "author": "莫奈",
        "originalTitle": "Water Lilies (Agapanthus)",
        "artist": "莫奈 · 克利夫兰艺术博物馆",
        "credit": "Claude Monet, c. 1915–26. The Cleveland Museum of Art, John L. Severance Fund and an anonymous gift, 1960.81",
        "date": "约1915–1926年",
        "note": "莫奈 《睡莲（百子莲）》 · 约1915–1926年　池岸消失了，几簇明亮的睡莲散在蓝紫色水面上。看哪些笔痕浮在水上，哪些像在水下。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#31392A",
          "#51554B",
          "#6D6C6F",
          "#908B93",
          "#AEAEAA"
        ]
      },
      {
        "file": "media/531/1.webp",
        "src": "media/531/1.webp",
        "small": "media/531/1-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1947.196/1947.196_print.jpg",
        "page": "https://www.clevelandart.org/art/1947.196",
        "title": "《迪耶普附近普尔维尔的退潮》",
        "author": "莫奈",
        "originalTitle": "Low Tide at Pourville, near Dieppe, 1882",
        "artist": "莫奈 · 克利夫兰艺术博物馆",
        "credit": "Claude Monet, 1882. The Cleveland Museum of Art, Gift of Mrs. Henry White Cannon, 1947.196",
        "date": "1882年",
        "note": "莫奈 《迪耶普附近普尔维尔的退潮》 · 1882年　崖壁的暖黄在水中被拆成断续的横笔，左右两片蓝色的明度也略有差别。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#537989",
          "#6C7774",
          "#588599",
          "#8E8B76",
          "#AB9576"
        ]
      },
      {
        "file": "media/531/2.webp",
        "src": "media/531/2.webp",
        "small": "media/531/2-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1916.1044/1916.1044_print.jpg",
        "page": "https://www.clevelandart.org/art/1916.1044",
        "title": "《昂蒂布的园丁小屋》",
        "author": "莫奈",
        "originalTitle": "Gardener's House at Antibes",
        "artist": "莫奈 · 克利夫兰艺术博物馆",
        "credit": "Claude Monet, 1888. The Cleveland Museum of Art, Gift of Mr. and Mrs. J. H. Wade, 1916.1044",
        "date": "1888年",
        "note": "莫奈 《昂蒂布的园丁小屋》 · 1888年　树枝与屋瓦之间散落着近似的粉色和浅蓝，远处的光穿过了前景。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#4F6F52",
          "#8F9072",
          "#90918F",
          "#AE968F",
          "#92A7B6"
        ]
      }
    ]
  },
  {
    "id": 532,
    "slug": "shitao",
    "cn": "石涛",
    "alias": "石涛 石涛 朱若极 原济 苦瓜和尚 清初四僧 山水画 水墨山水 中国水墨山水 国画 写意 点苔 云雾 秦淮 中国山水 中国水墨山水 中国画 山水画 干湿与虚实",
    "focus": "干湿与虚实",
    "year": 1697,
    "desc": "浓墨在屋旁凝住，湿笔把山脚化进雾里。小小一块清晰的屋顶就能让目光停住。",
    "principle": "石涛在册页里不断更换山、树和屋的关系。先看近处墨点是聚成团还是散成线，再找纸面最亮的一段。亮处有时隔开两重山，有时把雾和水连成一片。",
    "practice": "在半湿纸上画两道淡山，纸将干时点出近树。只给一座屋顶勾硬边，把它挪到另一处再画一次。",
    "tags": [
      "空间",
      "材质",
      "动态"
    ],
    "kind": "painting",
    "chapter": null,
    "decade": "清代",
    "group": "中国山水",
    "cover": 0,
    "prompt": "清晨江岸，写意水墨册页，近树用渴笔和浓墨点苔，低矮赭色屋顶藏在林中，远山湿笔晕染，山脚消失在水雾里。",
    "e": {
      "title": "Shitao",
      "name": "Shitao",
      "category": "清代",
      "body": [],
      "margin": []
    },
    "pics": [
      {
        "file": "media/532/0.webp",
        "src": "media/532/0.webp",
        "small": "media/532/0-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1966.31.3/1966.31.3_print.jpg",
        "page": "https://www.clevelandart.org/art/1966.31.3",
        "title": "《秦淮忆旧图册·第三开》",
        "author": "石涛",
        "originalTitle": "Reminiscences of Qinhuai River",
        "artist": "石涛 · 克利夫兰艺术博物馆",
        "credit": "Shitao, 1642–1707. The Cleveland Museum of Art, John L. Severance Fund, 1966.31.3",
        "date": "清代",
        "note": "石涛 《秦淮忆旧图册·第三开》 · 清代　山头的墨向下变淡，在屋顶上方散开。数一数屋后还能看清边缘的山脊。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#55534C",
          "#8F8876",
          "#B4A993",
          "#D7CBB2",
          "#E7D9C8"
        ]
      },
      {
        "file": "media/532/1.webp",
        "src": "media/532/1.webp",
        "small": "media/532/1-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1954.126/1954.126_print.jpg",
        "page": "https://www.clevelandart.org/art/1954.126",
        "title": "《江南春霭图》",
        "author": "石涛",
        "originalTitle": "Spring Mist over Jiangnan",
        "artist": "石涛 · 克利夫兰艺术博物馆",
        "credit": "Shitao, 1697. The Cleveland Museum of Art, John L. Severance Fund, 1954.126",
        "date": "1697年",
        "note": "石涛 《江南春霭图》 · 1697年　松树在近处压住画面，大片淡墨把远处坡岸推入雾中。留意上下题跋和中间景物的间距。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#52483A",
          "#99876E",
          "#CBB294",
          "#D9C7B1",
          "#EBDCC7"
        ]
      },
      {
        "file": "media/532/2.webp",
        "src": "media/532/2.webp",
        "small": "media/532/2-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1966.31.1/1966.31.1_print.jpg",
        "page": "https://www.clevelandart.org/art/1966.31.1",
        "title": "《秦淮忆旧图册·第一开》",
        "author": "石涛",
        "originalTitle": "Reminiscences of Qinhuai River",
        "artist": "石涛 · 克利夫兰艺术博物馆",
        "credit": "Shitao, 1642–1707. The Cleveland Museum of Art, John L. Severance Fund, 1966.31.1",
        "date": "清代",
        "note": "石涛 《秦淮忆旧图册·第一开》 · 清代　三层坡岸沿对角线错开。近景的几笔树干接住了远山的斜势。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#58544B",
          "#948876",
          "#B6A792",
          "#DACCB7",
          "#E4D9CF"
        ]
      },
      {
        "file": "media/532/3.webp",
        "src": "media/532/3.webp",
        "small": "media/532/3-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1966.31.2/1966.31.2_print.jpg",
        "page": "https://www.clevelandart.org/art/1966.31.2",
        "title": "《秦淮忆旧图册·第二开》",
        "author": "石涛",
        "originalTitle": "Reminiscences of Qinhuai River",
        "artist": "石涛 · 克利夫兰艺术博物馆",
        "credit": "Shitao, 1642–1707. The Cleveland Museum of Art, John L. Severance Fund, 1966.31.2",
        "date": "清代",
        "note": "石涛 《秦淮忆旧图册·第二开》 · 清代　一株斜松跨过山石，暖色屋顶从树干旁露出来。最小的一块颜色恰好是落眼处。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#55524A",
          "#928976",
          "#B4A993",
          "#D4C9B3",
          "#E5DBCF"
        ]
      },
      {
        "file": "media/532/4.webp",
        "src": "media/532/4.webp",
        "small": "media/532/4-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1966.31.5/1966.31.5_print.jpg",
        "page": "https://www.clevelandart.org/art/1966.31.5",
        "title": "《秦淮忆旧图册·第五开》",
        "author": "石涛",
        "originalTitle": "Reminiscences of Qinhuai River",
        "artist": "石涛 · 克利夫兰艺术博物馆",
        "credit": "Shitao, 1642–1707. The Cleveland Museum of Art, John L. Severance Fund, 1966.31.5",
        "date": "清代",
        "note": "石涛 《秦淮忆旧图册·第五开》 · 清代　细树沿山头并排生长，一点橘红让平缓的坡面有了重心。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#6E6859",
          "#918976",
          "#B2A894",
          "#D9CCB7",
          "#EEE4D7"
        ]
      },
      {
        "file": "media/532/5.webp",
        "src": "media/532/5.webp",
        "small": "media/532/5-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1966.31.8/1966.31.8_print.jpg",
        "page": "https://www.clevelandart.org/art/1966.31.8",
        "title": "《秦淮忆旧图册·第八开》",
        "author": "石涛",
        "originalTitle": "Reminiscences of Qinhuai River",
        "artist": "石涛 · 克利夫兰艺术博物馆",
        "credit": "Shitao, 1642–1707. The Cleveland Museum of Art, John L. Severance Fund, 1966.31.8",
        "date": "清代",
        "note": "石涛 《秦淮忆旧图册·第八开》 · 清代　山体从左下斜冲至右上，题字贴着轮廓停住。留意长线中间的停顿与转折。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#6C6859",
          "#918A76",
          "#B5AB93",
          "#D2C5AC",
          "#E6D8C4"
        ]
      }
    ]
  },
  {
    "id": 533,
    "slug": "hokusai",
    "cn": "葛饰北斋",
    "alias": "葛饰北斋 葛飾北斎 北斋 富士山 日本 浮世绘 富岳三十六景 版画 木版画  轮廓与套色",
    "focus": "轮廓与套色",
    "year": 1831,
    "desc": "一条长斜线定下富士山的形状，云、残雪和闪电用更小的形状回应它。",
    "principle": "两幅富士山的外形相似，天气却差别很大。《凯风快晴》的细云把天空拉宽，《山下白雨》的深暗山脚则让闪电跳出来。渐变集中在少数色面之内。",
    "practice": "只用三块剪纸形状画一座山，复制成两份。先改天空和山脚的色阶，再分别加一条云带与一道闪电。",
    "tags": [
      "图形",
      "色彩",
      "印刷"
    ],
    "kind": "painting",
    "chapter": null,
    "decade": "江户时代",
    "group": "浮世绘",
    "cover": 0,
    "prompt": "横幅木版画，山峰偏右，赭红山体以清晰长斜线划开天空，靛蓝渐层，白色碎云横向排列，山脚一层细小松林，纸纹清晰。",
    "e": {
      "title": "Katsushika Hokusai",
      "name": "Katsushika Hokusai",
      "category": "江户时代",
      "body": [],
      "margin": []
    },
    "pics": [
      {
        "file": "media/533/0.webp",
        "src": "media/533/0.webp",
        "small": "media/533/0-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1930.189/1930.189_print.jpg",
        "page": "https://www.clevelandart.org/art/1930.189",
        "title": "《富岳三十六景·凯风快晴》",
        "author": "葛饰北斋",
        "originalTitle": "South Wind, Clear Sky, from Thirty-Six Views of Mount Fuji",
        "artist": "葛饰北斋 · 克利夫兰艺术博物馆",
        "credit": "Katsushika Hokusai, early 1830s. The Cleveland Museum of Art, Bequest of Edward L. Whittemore, 1930.189",
        "date": "1830年代初",
        "note": "葛饰北斋 《富岳三十六景·凯风快晴》 · 1830年代初　山坡由赭红过渡到靛蓝，云带横向排列，衬出山顶那几道细小的残雪。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#2D3855",
          "#758C96",
          "#C49A85",
          "#B1B5AF",
          "#EDE5DA"
        ]
      },
      {
        "file": "media/533/1.webp",
        "src": "media/533/1.webp",
        "small": "media/533/1-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1940.1002/1940.1002_print.jpg",
        "page": "https://www.clevelandart.org/art/1940.1002",
        "title": "《富岳三十六景·山下白雨》",
        "author": "葛饰北斋",
        "originalTitle": "Rain Below the Mountain (from the series Thirty-six Views of Mt. Fuji)",
        "artist": "葛饰北斋 · 克利夫兰艺术博物馆",
        "credit": "Katsushika Hokusai, early 1830s. The Cleveland Museum of Art, Bequest of James Parmelee, 1940.1002",
        "date": "1830年代初",
        "note": "葛饰北斋 《富岳三十六景·山下白雨》 · 1830年代初　山脚沉入深色，折线形的闪电把低处的雷雨同明亮的山巅分开。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#302F2F",
          "#315369",
          "#8F554A",
          "#D0B799",
          "#F7EDD7"
        ]
      },
      {
        "file": "media/533/2.webp",
        "src": "media/533/2.webp",
        "small": "media/533/2-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1985.325/1985.325_print.jpg",
        "page": "https://www.clevelandart.org/art/1985.325",
        "title": "《富岳三十六景·甲州三坂水面》",
        "author": "葛饰北斋",
        "originalTitle": "Thirty-Six Views of Mt. Fuji:  The Surface of Lake Misaka in Kai Province",
        "artist": "葛饰北斋 · 克利夫兰艺术博物馆",
        "credit": "Katsushika Hokusai, early 1830s. The Cleveland Museum of Art, The Kelvin Smith Collection, given by Mrs. Kelvin Smith, 1985.325",
        "date": "1830年代初",
        "note": "葛饰北斋 《富岳三十六景·甲州三坂水面》 · 1830年代初　把远山和湖面倒影对齐看看。山尖的位置与积雪的形状都发生了变化。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#4A3A38",
          "#727B74",
          "#93A88E",
          "#CAC8B8",
          "#FCF1D6"
        ]
      }
    ]
  },
  {
    "id": 534,
    "slug": "ni-zan",
    "cn": "倪瓒",
    "alias": "倪瓒 云林 倪云林 元四家 倪瓚 山水画 折带皴 一河两岸 中国水墨山水 国画 枯笔 留白 文人画 中国山水 中国水墨山水 中国画 山水画 疏笔与空岸",
    "focus": "疏笔与空岸",
    "year": 1350,
    "desc": "树干断续，石面少染。留意枝与枝之间那些形状不同的空隙。",
    "principle": "先从倪瓒本人的《筠石乔柯》辨认干淡用笔，再看查士标和王原祁怎样借用疏林与两岸的布局。比较三幅图里的空白，它分别容纳了空气、水面和远近之间的距离。",
    "practice": "用略干的笔画三棵高矮不同的树，在另一岸只添一段低坡。先把中间的纸留白，再试加几道水纹，比较两者的静感。",
    "tags": [
      "空间",
      "图形",
      "材质"
    ],
    "kind": "painting",
    "chapter": null,
    "decade": "元代",
    "group": "中国山水",
    "cover": 0,
    "prompt": "浅墨纸本山水，前景平坡三株疏树，干笔折转勾出石棱，远岸低矮，中段大片素纸作湖面，细枝间留出不规则的天光。",
    "e": {
      "title": "Ni Zan",
      "name": "Ni Zan",
      "category": "元代",
      "body": [],
      "margin": []
    },
    "pics": [
      {
        "file": "media/534/0.webp",
        "src": "media/534/0.webp",
        "small": "media/534/0-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1978.65/1978.65_print.jpg",
        "page": "https://www.clevelandart.org/art/1978.65",
        "title": "《筠石乔柯》",
        "author": "倪瓒",
        "originalTitle": "Bamboo, Rock, and Tall Tree",
        "artist": "倪瓒 · 克利夫兰艺术博物馆",
        "credit": "Ni Zan, c. 1300s. The Cleveland Museum of Art, Leonard C. Hanna Jr. Fund, 1978.65",
        "date": "约14世纪",
        "note": "倪瓒 《筠石乔柯》 · 约14世纪　看树干轮廓怎样断续，石头的转折又怎样被几笔淡墨托住。题字下方还有大片空处。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#766B5A",
          "#897A66",
          "#988771",
          "#A7947B",
          "#D0C2A9"
        ]
      },
      {
        "file": "media/534/1.webp",
        "src": "media/534/1.webp",
        "small": "media/534/1-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1955.37.1/1955.37.1_print.jpg",
        "page": "https://www.clevelandart.org/art/1955.37.1",
        "title": "《四季山水图册·仿倪瓒山水》",
        "author": "查士标",
        "originalTitle": "Landscape Album in Various Styles: Landscape after Ni Zan",
        "artist": "查士标 · 克利夫兰艺术博物馆",
        "credit": "Zha Shibiao, 1684. The Cleveland Museum of Art, Gift of Mr. and Mrs. Severance A. Millikin, 1955.37.1",
        "date": "1684年",
        "note": "查士标 《四季山水图册·仿倪瓒山水》 · 1684年　后人仿作。隔着空阔的水面看对岸，近树和小屋旁的空隙让视线穿了过去。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#57554E",
          "#8F8879",
          "#B4AA96",
          "#D6C9B3",
          "#DBD7C9"
        ]
      },
      {
        "file": "media/534/2.webp",
        "src": "media/534/2.webp",
        "small": "media/534/2-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1954.583/1954.583_print.jpg",
        "page": "https://www.clevelandart.org/art/1954.583",
        "title": "《仿倪瓒设色山水图》",
        "author": "王原祁",
        "originalTitle": "Landscape after Ni Zan",
        "artist": "王原祁 · 克利夫兰艺术博物馆",
        "credit": "Wang Yuanqi, 1707. The Cleveland Museum of Art, John L. Severance Fund, 1954.583",
        "date": "1707年",
        "note": "王原祁 《仿倪瓒设色山水图》 · 1707年　后人仿作。在疏树与远山之间加入淡淡的青绿和赭色，水面仍保留大块纸色。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#716A5B",
          "#968872",
          "#AE9C83",
          "#CDB392",
          "#E4CDAD"
        ]
      }
    ]
  },
  {
    "id": 535,
    "slug": "cezanne",
    "cn": "塞尚",
    "alias": "塞尚 保罗塞尚 塞沙纳 圣维克多山 圣维克图瓦山 法国 油画 后印象主义 色块 结构  用色面造山",
    "focus": "用色面造山",
    "year": 1904,
    "desc": "山坡像由许多倾斜的色面拼起。蓝色可以落在近景，暖色也可以出现在远峰。",
    "principle": "塞尚把冷暖相邻的笔触接成转折面。山脊处几段蓝色轮廓时断时续，让天空与山体局部相接。换到《贝尔维的鸽舍》，同一种转折在方塔上更容易看清。",
    "practice": "把一张山景照片概括成十二个色块。先不勾边，只靠相邻色块的冷暖和倾斜方向交代山坡的转折。",
    "tags": [
      "空间",
      "色彩",
      "图形"
    ],
    "kind": "painting",
    "chapter": null,
    "decade": "后印象派",
    "group": "西方绘画",
    "cover": 0,
    "prompt": "晴日山谷油画，远峰由蓝灰、浅赭、灰绿斜向色面拼合，前景树屋交错，部分轮廓断开，平行短笔在每个转面改变方向。",
    "e": {
      "title": "Paul Cézanne",
      "name": "Paul Cézanne",
      "category": "后印象派",
      "body": [],
      "margin": []
    },
    "pics": [
      {
        "file": "media/535/0.webp",
        "src": "media/535/0.webp",
        "small": "media/535/0-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1958.21/1958.21_print.jpg",
        "page": "https://www.clevelandart.org/art/1958.21",
        "title": "《圣维克多山》",
        "author": "塞尚",
        "originalTitle": "Mount Sainte-Victoire",
        "artist": "塞尚 · 克利夫兰艺术博物馆",
        "credit": "Paul Cezanne, c. 1904. The Cleveland Museum of Art, Bequest of Leonard C. Hanna Jr., 1958.21",
        "date": "约1904年",
        "note": "塞尚 《圣维克多山》 · 约1904年　蓝色的斜线在山脊上断开，暖色小平面从画面下方逐层升起。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#34514F",
          "#6C7571",
          "#6C97AF",
          "#CE946E",
          "#AEAEAA"
        ]
      },
      {
        "file": "media/535/1.webp",
        "src": "media/535/1.webp",
        "small": "media/535/1-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1936.19/1936.19_print.jpg",
        "page": "https://www.clevelandart.org/art/1936.19",
        "title": "《贝尔维的鸽舍》",
        "author": "塞尚",
        "originalTitle": "The Pigeon Tower at Bellevue",
        "artist": "塞尚 · 克利夫兰艺术博物馆",
        "credit": "Paul Cezanne, 1890. The Cleveland Museum of Art, The James W. Corrigan Memorial, 1936.19",
        "date": "1890年",
        "note": "塞尚 《贝尔维的鸽舍》 · 1890年　方塔的暖墙与树丛冷绿相邻，每一次色温转换都像建筑的一个折面。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#32534C",
          "#517369",
          "#8F8E71",
          "#6B97A5",
          "#C69359"
        ]
      },
      {
        "file": "media/535/2.webp",
        "src": "media/535/2.webp",
        "small": "media/535/2-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1958.20/1958.20_print.jpg",
        "page": "https://www.clevelandart.org/art/1958.20",
        "title": "《溪流》",
        "author": "塞尚",
        "originalTitle": "The Brook",
        "artist": "塞尚 · 克利夫兰艺术博物馆",
        "credit": "Paul Cezanne, c. 1895–1900. The Cleveland Museum of Art, Bequest of Leonard C. Hanna Jr., 1958.20",
        "date": "约1895–1900年",
        "note": "塞尚 《溪流》 · 约1895–1900年　树枝把画面搭成一个拱门，下方的横向色块隔出溪岸和倒影。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#2E342E",
          "#32524D",
          "#526E6B",
          "#6D7054",
          "#8D8D6F"
        ]
      }
    ]
  },
  {
    "id": 536,
    "slug": "wang-meng",
    "cn": "王蒙",
    "alias": "王蒙 黄鹤山樵 元四家 中国水墨山水 国画 文人画 山水画 山林 繁密 皴法 牛毛皴 中国山水 中国水墨山水 中国画 山水画 密林中的空隙",
    "focus": "密林中的空隙",
    "year": 1360,
    "desc": "坡石、松枝和屋舍挤在一起，一小片亮地却能把人引进山中。",
    "principle": "《松下著书图》的山体由密集细线累积而成。放大看树干之间的空隙，再缩小看整片林子。王翚的仿作换成立轴，近竹与远山拉开后，画面有了另一种节奏。",
    "practice": "在小方框中央先留一间屋，其余地方分三次添山石、松枝和苔点。每次加笔都保留一条能通往小屋的亮路。",
    "tags": [
      "空间",
      "材质",
      "图形"
    ],
    "kind": "painting",
    "chapter": null,
    "decade": "元代",
    "group": "中国山水",
    "cover": 0,
    "prompt": "幽居山林，绵密曲线层层皴出山石，松树高过茅屋，细小墨点落在山脊，淡赭与墨绿浅染，浓密树林之间露出曲折的亮色小径。",
    "e": {
      "title": "Wang Meng",
      "name": "Wang Meng",
      "category": "元代",
      "body": [],
      "margin": []
    },
    "pics": [
      {
        "file": "media/536/0.webp",
        "src": "media/536/0.webp",
        "small": "media/536/0-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1997.94/1997.94_print.jpg",
        "page": "https://www.clevelandart.org/art/1997.94",
        "title": "《松下著书图》",
        "author": "王蒙",
        "originalTitle": "Writing Books under the Pine Trees",
        "artist": "王蒙 · 克利夫兰艺术博物馆",
        "credit": "Wang Meng, c. 1308–85. The Cleveland Museum of Art, Bequest of Mrs. A. Dean Perry, 1997.94",
        "date": "元代至明初",
        "note": "王蒙 《松下著书图》 · 元代至明初　从松干之间找屋舍，再沿山坡向上走。细线密集处和山脚空处轮流出现。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#3A3935",
          "#555148",
          "#6E6759",
          "#978874",
          "#DBD7CB"
        ]
      },
      {
        "file": "media/536/1.webp",
        "src": "media/536/1.webp",
        "small": "media/536/1-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1953.629/1953.629_print.jpg",
        "page": "https://www.clevelandart.org/art/1953.629",
        "title": "《仿王蒙修竹远山图》",
        "author": "王翚",
        "originalTitle": "Tall Bamboo and Distant Mountains, after Wang Meng",
        "artist": "王翚 · 克利夫兰艺术博物馆",
        "credit": "Wang Hui, 1694. The Cleveland Museum of Art, John L. Severance Fund, 1953.629",
        "date": "1694年",
        "note": "王翚 《仿王蒙修竹远山图》 · 1694年　后人仿作。前景立起成簇竹枝，远山压低了墨色，竹梢和山脚之间留着一层亮光。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#8C7757",
          "#AC9571",
          "#CBB48D",
          "#E5D1AB",
          "#F0E7D1"
        ]
      }
    ]
  },
  {
    "id": 537,
    "slug": "turner",
    "cn": "透纳",
    "alias": "透纳 特纳 威廉透纳 William Turner 英国 水彩 油画 火光 雾 光晕  雾中的亮心",
    "focus": "雾中的亮心",
    "year": 1835,
    "desc": "最亮的光把周围的建筑和云烟化在一起，近处一只小船又把距离拉开。",
    "principle": "先找最亮处周围哪些边缘已经消失，再找仍然清楚的剪影。透纳把橘黄与深灰放在同一片烟雾中，让远处的火光与水面反射连成一条竖轴。",
    "practice": "用一团暖色湿画天空，趁湿接入冷灰。等纸干后只画三处清晰剪影，检查亮区是否还像在发光。",
    "tags": [
      "光影",
      "色彩",
      "动态"
    ],
    "kind": "painting",
    "chapter": null,
    "decade": "浪漫主义",
    "group": "西方绘画",
    "cover": 0,
    "prompt": "黄昏河面，远岸火光穿过大团蓝灰烟雾，暖色倒影拖成长带，湿水彩在亮处自然过渡，近岸两条小船以干笔收出深色剪影。",
    "e": {
      "title": "J. M. W. Turner",
      "name": "J. M. W. Turner",
      "category": "浪漫主义",
      "body": [],
      "margin": []
    },
    "pics": [
      {
        "file": "media/537/0.webp",
        "src": "media/537/0.webp",
        "small": "media/537/0-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1942.647/1942.647_print.jpg",
        "page": "https://www.clevelandart.org/art/1942.647",
        "title": "《1834年10月16日英国议会大厦失火》",
        "author": "透纳",
        "originalTitle": "The Burning of the Houses of Lords and Commons, 16 October 1834",
        "artist": "透纳 · 克利夫兰艺术博物馆",
        "credit": "Joseph Mallord William Turner, 1835. The Cleveland Museum of Art, Bequest of John L. Severance, 1942.647",
        "date": "1835年",
        "note": "透纳 《1834年10月16日英国议会大厦失火》 · 1835年　最亮的火光落在远岸，倒影向下拖长。仔细看，低处的小船还有锋利的剪影。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#362B18",
          "#716A53",
          "#AA6F35",
          "#92886C",
          "#D0AB6B"
        ]
      },
      {
        "file": "media/537/1.webp",
        "src": "media/537/1.webp",
        "small": "media/537/1-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1954.129/1954.129_print.jpg",
        "page": "https://www.clevelandart.org/art/1954.129",
        "title": "《从卢塞恩湖望弗吕伦》",
        "author": "透纳",
        "originalTitle": "Flüelen, from the Lake of Lucerne",
        "artist": "透纳 · 克利夫兰艺术博物馆",
        "credit": "Joseph Mallord William Turner, 1845. The Cleveland Museum of Art, Mr. and Mrs. William H. Marlatt Fund, 1954.129",
        "date": "1845年",
        "note": "透纳 《从卢塞恩湖望弗吕伦》 · 1845年　薄薄的水彩从边缘向中央亮处退开，几道暗痕就提示了远处的岸。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#907251",
          "#AE936D",
          "#CFB590",
          "#EBD6AD",
          "#FDFBF5"
        ]
      }
    ]
  },
  {
    "id": 538,
    "slug": "dong-qichang",
    "cn": "董其昌",
    "alias": "董其昌 董玄宰 香光 山水画 中国水墨山水 国画 文人画 笔墨 积墨 山峦 书法 中国山水 中国水墨山水 中国画 山水画 山形的折转",
    "focus": "山形的折转",
    "year": 1617,
    "desc": "一组山石向上挤，下一组又向侧面让开。眼睛沿着这些转折走完整幅立轴。",
    "principle": "《青弁图》的山体可以拆成几组重复的块面。墨线在块面交界处加重，又在空处松开。把树木和题字暂时遮住，山势的折返仍然清晰。",
    "practice": "用五块大小不同的折线形排一座山。相邻两块改变倾角，只在彼此相接处加深一层墨。",
    "tags": [
      "图形",
      "空间",
      "材质"
    ],
    "kind": "painting",
    "chapter": null,
    "decade": "明代",
    "group": "中国山水",
    "cover": 0,
    "prompt": "纸本水墨立轴，坡石分成五组交错叠起，干笔横皴和淡墨层层相接，山径在暗面间折返，峰顶向画外留出一段素纸。",
    "e": {
      "title": "Dong Qichang",
      "name": "Dong Qichang",
      "category": "明代",
      "body": [],
      "margin": []
    },
    "pics": [
      {
        "file": "media/538/0.webp",
        "src": "media/538/0.webp",
        "small": "media/538/0-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1980.10/1980.10_print.jpg",
        "page": "https://www.clevelandart.org/art/1980.10",
        "title": "《青弁图》",
        "author": "董其昌",
        "originalTitle": "Mt. Qingbian",
        "artist": "董其昌 · 克利夫兰艺术博物馆",
        "credit": "Dong Qichang, 1617. The Cleveland Museum of Art, Leonard C. Hanna Jr. Fund, 1980.10",
        "date": "1617年",
        "note": "董其昌 《青弁图》 · 1617年　从底部起，沿山体明暗交界向上追踪。几组形状相近的山石交错排列，疏密反复变化。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#776B6B",
          "#A9988F",
          "#CAB7A8",
          "#E7CFB4",
          "#EAD8C5"
        ]
      },
      {
        "scroll": true,
        "file": "media/538/1.webp",
        "src": "media/538/1.webp",
        "small": "media/538/1-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1959.46/1959.46_print.jpg",
        "page": "https://www.clevelandart.org/art/1959.46",
        "title": "《江山秋霁图》",
        "author": "董其昌",
        "originalTitle": "River and Mountains on a Clear Autumn Day",
        "artist": "董其昌 · 克利夫兰艺术博物馆",
        "credit": "Dong Qichang, c. 1624–27. The Cleveland Museum of Art, Purchase from the J. H. Wade Fund, 1959.46",
        "date": "约1624–1627年",
        "note": "董其昌 《江山秋霁图》 · 约1624–1627年　画段在卷右，题跋向左延展。把横卷里的山脊起伏和立轴里的折返路线作比较。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#AA9375",
          "#CCB492",
          "#EDD3AD",
          "#E5D9C7",
          "#F3E7D5"
        ]
      }
    ]
  },
  {
    "id": 539,
    "slug": "rembrandt",
    "cn": "伦勃朗",
    "alias": "伦勃朗 伦布朗 林布兰 荷兰 油画 肖像 明暗法 暗调 侧光  暗部里的侧光",
    "focus": "暗部里的侧光",
    "year": 1630,
    "desc": "半张脸从暗背景中显出来。最小的高光，往往落在眼角或首饰上。",
    "principle": "先眯眼把肖像分成受光和背光两块。背光一侧的肩线几乎并入背景，正面的脸却保留了明暗过渡。额头上的亮面很宽，金属上的亮点很小。",
    "practice": "在单侧窗光下画一张半身像，只分五级明度。把眼睛与项链的高光留到最后两笔。",
    "tags": [
      "光影",
      "材质"
    ],
    "kind": "painting",
    "chapter": null,
    "decade": "巴洛克",
    "group": "西方绘画",
    "cover": 0,
    "prompt": "深棕背景的半身油画肖像，左上方一扇小窗照亮额头和一侧脸颊，背光肩线沉入暗处，粗布吸光，细金链上只有两三点高光。",
    "e": {
      "title": "Rembrandt van Rijn",
      "name": "Rembrandt van Rijn",
      "category": "巴洛克",
      "body": [],
      "margin": []
    },
    "pics": [
      {
        "file": "media/539/0.webp",
        "src": "media/539/0.webp",
        "small": "media/539/0-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1942.644/1942.644_print.jpg",
        "page": "https://www.clevelandart.org/art/1942.644",
        "title": "《戴项链的青年》",
        "author": "伦勃朗",
        "originalTitle": "A Young Man with a Chain",
        "artist": "伦勃朗 · 克利夫兰艺术博物馆",
        "credit": "Rembrandt van Rijn, c. 1629 or 1632. The Cleveland Museum of Art, Bequest of John L. Severance, 1942.644",
        "date": "约1629年或1632年",
        "note": "伦勃朗 《戴项链的青年》 · 约1629年或1632年　脸的一侧从阴影里浮现。顺着金链微弱的反光，能看到胸前衣料的走势。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#0C0B08",
          "#2A2318",
          "#695039",
          "#8C6F56",
          "#AF8C71"
        ]
      },
      {
        "file": "media/539/1.webp",
        "src": "media/539/1.webp",
        "small": "media/539/1-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1944.90/1944.90_print.jpg",
        "page": "https://www.clevelandart.org/art/1944.90",
        "title": "《女子肖像》",
        "author": "伦勃朗",
        "originalTitle": "Portrait of a Woman",
        "artist": "伦勃朗 · 克利夫兰艺术博物馆",
        "credit": "Rembrandt van Rijn, 1635 or earlier. The Cleveland Museum of Art, The Elisabeth Severance Prentiss Collection, 1944.90",
        "date": "1635年或更早",
        "note": "伦勃朗 《女子肖像》 · 1635年或更早　白领口是画中最大的一片亮色，细小的亮点却集中在眼睛、发饰和衣扣上。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#121104",
          "#2F2313",
          "#515151",
          "#978777",
          "#C5B9A8"
        ]
      }
    ]
  },
  {
    "id": 540,
    "slug": "bada-shanren",
    "cn": "八大山人",
    "alias": "八大山人 朱耷 清初四僧 国画 山水画 中国水墨山水 大写意 留白 花鸟 书法 中国山水 中国水墨山水 中国画 山水画 断笔与偏置",
    "focus": "断笔与偏置",
    "year": 1690,
    "desc": "山石偏到一边，几笔树枝悬在空处。看断开的墨线怎样隔着纸面互相接应。",
    "principle": "在山水与鱼石两幅作品中，都可以看到形体集中在少数位置。笔锋突然停住，留下的空处要靠相邻形体的姿态来解释。鱼头的朝向甚至能让静止的空白有了方向。",
    "practice": "在纸的一角画一块斜石，隔开半张纸再添一尾小鱼。只改变鱼头朝向，比较两次画面的重心。",
    "tags": [
      "图形",
      "空间",
      "材质"
    ],
    "kind": "painting",
    "chapter": null,
    "decade": "清代",
    "group": "中国山水",
    "cover": 0,
    "prompt": "疏简水墨，奇石斜出纸边，干湿相间的宽笔停在空处，一尾小鱼与石角遥相对望，水面保留整片纸白，构图重心偏下。",
    "e": {
      "title": "Bada Shanren",
      "name": "Bada Shanren",
      "category": "清代",
      "body": [],
      "margin": []
    },
    "pics": [
      {
        "file": "media/540/0.webp",
        "src": "media/540/0.webp",
        "small": "media/540/0-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1955.36/1955.36_print.jpg",
        "page": "https://www.clevelandart.org/art/1955.36",
        "title": "《仿郭忠恕山水》",
        "author": "八大山人",
        "originalTitle": "Landscape after Guo Zhongshu",
        "artist": "八大山人 · 克利夫兰艺术博物馆",
        "credit": "Bada Shanren, c. 1680–1705. The Cleveland Museum of Art, John L. Severance Fund, 1955.36",
        "date": "约1680–1705年",
        "note": "八大山人 《仿郭忠恕山水》 · 约1680–1705年　几段墨迹从不同方向斜入纸面，在中间停住。试着找一条能接通它们的虚线。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#58524A",
          "#89796A",
          "#B19A83",
          "#D2B596",
          "#E2CBB4"
        ]
      },
      {
        "scroll": true,
        "file": "media/540/1.webp",
        "src": "media/540/1.webp",
        "small": "media/540/1-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1953.247/1953.247_print.jpg",
        "page": "https://www.clevelandart.org/art/1953.247",
        "title": "《鱼石图》",
        "author": "八大山人",
        "originalTitle": "Fish and Rocks",
        "artist": "八大山人 · 克利夫兰艺术博物馆",
        "credit": "Bada Shanren, mid- to late 1600s. The Cleveland Museum of Art, John L. Severance Fund, 1953.247",
        "date": "17世纪中后期",
        "note": "八大山人 《鱼石图》 · 17世纪中后期　对照题材。鱼和石隔着空白呼应，没有画满水纹，仍能读出水的方向。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#57544F",
          "#938878",
          "#CAB499",
          "#D7C3A7",
          "#F1E6D8"
        ]
      }
    ]
  },
  {
    "id": 541,
    "slug": "renoir",
    "cn": "雷诺阿",
    "alias": "雷诺阿 雷诺瓦 皮埃尔奥古斯特雷诺阿 法国 油画 人物 花卉 静物 暖色  柔边与暖色",
    "focus": "柔边与暖色",
    "year": 1890,
    "desc": "暖红落在衣裙、脸颊和花瓣上，阴影里仍看得到蓝与绿。",
    "principle": "将《卖苹果的女子》和《瓶中玫瑰》来回切换。人物轮廓和花瓣边缘都有一部分与背景混在一起，几处短而清晰的亮笔又把形体聚拢。",
    "practice": "在绿布上摆三朵暖色花，先把暗部画成相连的色块。每朵只挑两片花瓣刻画边缘，其余保持松动。",
    "tags": [
      "色彩",
      "光影",
      "材质"
    ],
    "kind": "painting",
    "chapter": null,
    "decade": "印象派",
    "group": "西方绘画",
    "cover": 0,
    "prompt": "树荫下卖水果的人，暖粉衣裙和橘红苹果，叶隙光斑散在肩头，阴影混入蓝绿反光，圆转的油彩短笔让轮廓自然交融。",
    "e": {
      "title": "Pierre-Auguste Renoir",
      "name": "Pierre-Auguste Renoir",
      "category": "印象派",
      "body": [],
      "margin": []
    },
    "pics": [
      {
        "file": "media/541/0.webp",
        "src": "media/541/0.webp",
        "small": "media/541/0-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1958.47/1958.47_print.jpg",
        "page": "https://www.clevelandart.org/art/1958.47",
        "title": "《卖苹果的女子》",
        "author": "雷诺阿",
        "originalTitle": "The Apple Seller",
        "artist": "雷诺阿 · 克利夫兰艺术博物馆",
        "credit": "Pierre-Auguste Renoir, c. 1890. The Cleveland Museum of Art, Bequest of Leonard C. Hanna Jr., 1958.47",
        "date": "约1890年",
        "note": "雷诺阿 《卖苹果的女子》 · 约1890年　裙上的橙红在周围蓝绿阴影里跳出来。人物之间的边缘有时很清楚，有时融入树影。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#302F31",
          "#4F4E51",
          "#4F728C",
          "#8D746F",
          "#AEA8B5"
        ]
      },
      {
        "file": "media/541/1.webp",
        "src": "media/541/1.webp",
        "small": "media/541/1-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1941.14/1941.14_print.jpg",
        "page": "https://www.clevelandart.org/art/1941.14",
        "title": "《瓶中玫瑰》",
        "author": "雷诺阿",
        "originalTitle": "Roses in a Vase",
        "artist": "雷诺阿 · 克利夫兰艺术博物馆",
        "credit": "Pierre-Auguste Renoir, c. 1890. The Cleveland Museum of Art, Gift of Mrs. Henry White Cannon, 1941.14",
        "date": "约1890年",
        "note": "雷诺阿 《瓶中玫瑰》 · 约1890年　花心藏着深红，花瓣外缘用乳白轻点。绿色瓶子也接住了桌面上的暖光。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#2E3224",
          "#4D2E1D",
          "#534A2B",
          "#6A502F",
          "#8C734B"
        ]
      }
    ]
  },
  {
    "id": 542,
    "slug": "blue-green",
    "cn": "青绿山水",
    "alias": "青绿山水 赵孟頫 趙孟頫 王翚 国画 中国山水画 设色 青绿 传统绘画 团扇 中国山水 中国画 山水画 墨线与青绿",
    "focus": "墨线与青绿",
    "year": 1302,
    "desc": "先看山的轮廓，再看青绿色铺到了哪里。颜色停下的地方常常也是水岸的起点。",
    "principle": "赵孟頫用轻薄的青绿把远山从偏暖的背景中分出来。对照王翚的设色山水，留意同一种暗色在树冠、背坡和山脚分别占多大面积。",
    "practice": "先用墨线画两岸和一条船，干后只给山和树敷薄色。再以赭石点染沙洲，让远近两个岸各有一种温度。",
    "tags": [
      "色彩",
      "空间",
      "图形"
    ],
    "kind": "painting",
    "chapter": null,
    "decade": "元至清",
    "group": "中国山水",
    "cover": 0,
    "prompt": "绢本团扇山水，细墨勾出层层低丘，远山罩浅青绿，暖赭沙岸与几叶渔舟隔水相望，树冠浓淡相间，圆形边缘截取近景。",
    "e": {
      "title": "Blue-Green Landscape",
      "name": "Blue-Green Landscape",
      "category": "元至清",
      "body": [],
      "margin": []
    },
    "pics": [
      {
        "file": "media/542/0.webp",
        "src": "media/542/0.webp",
        "small": "media/542/0-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1978.66/1978.66_print.jpg",
        "page": "https://www.clevelandart.org/art/1978.66",
        "title": "《江村渔乐图》",
        "author": "赵孟頫",
        "originalTitle": "River Village:  Fisherman's Joy",
        "artist": "赵孟頫 · 克利夫兰艺术博物馆",
        "credit": "Zhao Mengfu, c. 1302–3. The Cleveland Museum of Art, Leonard C. Hanna Jr. Fund, 1978.66",
        "date": "约1302–1303年",
        "note": "赵孟頫 《江村渔乐图》 · 约1302–1303年　远山有薄薄的青绿，渔船和屋舍落在偏暖的水岸。扇面边缘截住了绵延的山坡。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#58554A",
          "#77664F",
          "#8D7455",
          "#CCB28C",
          "#FDFEE9"
        ]
      },
      {
        "file": "media/542/1.webp",
        "src": "media/542/1.webp",
        "small": "media/542/1-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1915.105/1915.105_print.jpg",
        "page": "https://www.clevelandart.org/art/1915.105",
        "title": "《山水图》",
        "author": "王翚",
        "originalTitle": "Landscape",
        "artist": "王翚 · 克利夫兰艺术博物馆",
        "credit": "Wang Hui, 1632–1717. The Cleveland Museum of Art, Gift of Charles L. Freer, 1915.105",
        "date": "清代",
        "note": "王翚 《山水图》 · 清代　设色对照。看山石上较深的色层如何聚在树木和背光处，再比较远山露出的绢色。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#6C553C",
          "#7C6244",
          "#8B6D49",
          "#B59A76",
          "#E9D3B6"
        ]
      }
    ]
  },
  {
    "id": 543,
    "slug": "degas",
    "cn": "德加",
    "alias": "德加 埃德加德加 法国 油画 粉彩 芭蕾 舞者 赛马 运动 构图  取景与动作",
    "focus": "取景与动作",
    "year": 1895,
    "desc": "一排舞者都在弯腰，手臂的角度却各不相同。画框截住的动作还在继续。",
    "principle": "德加将相近姿势排进一条横幅，裙摆托住重复的弧线，手臂和小腿穿插其间。马场一幅则把部分人物留在画边，目光很自然地跟着队伍移动。",
    "practice": "画同一位弯腰系鞋的舞者四次，保留四个不同阶段。用横长取景框截去最边上一小段，比较动作的连贯性。",
    "tags": [
      "动态",
      "图形",
      "空间"
    ],
    "kind": "painting",
    "chapter": null,
    "decade": "印象派",
    "group": "西方绘画",
    "cover": 0,
    "prompt": "排练间隙的舞者横幅，略高的侧面视点，四个弯腰整理鞋带的姿态连续展开，薄纱裙摆互相遮挡，木地板横贯画面，边缘裁去一部分身影。",
    "e": {
      "title": "Edgar Degas",
      "name": "Edgar Degas",
      "category": "印象派",
      "body": [],
      "margin": []
    },
    "pics": [
      {
        "file": "media/543/0.webp",
        "src": "media/543/0.webp",
        "small": "media/543/0-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1946.83/1946.83_print.jpg",
        "page": "https://www.clevelandart.org/art/1946.83",
        "title": "《舞者横列》",
        "author": "德加",
        "originalTitle": "Frieze of Dancers",
        "artist": "德加 · 克利夫兰艺术博物馆",
        "credit": "Edgar Degas, c. 1895. The Cleveland Museum of Art, Gift of the Hanna Fund, 1946.83",
        "date": "约1895年",
        "note": "德加 《舞者横列》 · 约1895年　弯腰的舞者沿长边排开，手臂与裙摆一再交叠。相近的姿态像同一动作的几个瞬间。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#35342B",
          "#524835",
          "#685233",
          "#695B49",
          "#727267"
        ]
      },
      {
        "file": "media/543/1.webp",
        "src": "media/543/1.webp",
        "small": "media/543/1-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1958.27/1958.27_print.jpg",
        "page": "https://www.clevelandart.org/art/1958.27",
        "title": "《赛马前》",
        "author": "德加",
        "originalTitle": "Before the Race",
        "artist": "德加 · 克利夫兰艺术博物馆",
        "credit": "Edgar Degas, c. 1887–89. The Cleveland Museum of Art, Bequest of Leonard C. Hanna Jr., 1958.27",
        "date": "约1887–1889年",
        "note": "德加 《赛马前》 · 约1887–1889年　马腿与骑手的上身各有不同倾角，最左一组被画边截断，队列仿佛还在延伸。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#514B2B",
          "#AD700E",
          "#70884B",
          "#97ABB7",
          "#CFD1C6"
        ]
      }
    ]
  },
  {
    "id": 544,
    "slug": "hiroshige",
    "cn": "歌川广重",
    "alias": "歌川广重 安藤广重 歌川廣重 日本 江户 雨景 浮世绘 木版画 风景  斜雨与近景",
    "focus": "斜雨与近景",
    "year": 1857,
    "desc": "一座桥从眼前斜穿过去，远处的城只剩剪影。细密雨线把前后两层连在一起。",
    "principle": "桥面、雨丝与岸线朝不同方向延伸，画面有了速度。看《庄野白雨》里树梢和行人的倾角，风向可以从这些形体上读出来。",
    "practice": "先画远岸一条灰带和近处一座斜桥，再叠两组稍有角度差的细雨。最后添两个压低伞面的人。",
    "tags": [
      "动态",
      "空间",
      "印刷"
    ],
    "kind": "painting",
    "chapter": null,
    "decade": "江户时代",
    "group": "浮世绘",
    "cover": 0,
    "prompt": "江户木版风景，骤雨中的木桥从近处斜切入画，行人压低斗笠，靛青河面一叶木筏，远岸是渐淡的灰带，两层斜雨贯穿天空与水面。",
    "e": {
      "title": "Utagawa Hiroshige",
      "name": "Utagawa Hiroshige",
      "category": "江户时代",
      "body": [],
      "margin": []
    },
    "pics": [
      {
        "file": "media/544/0.webp",
        "src": "media/544/0.webp",
        "small": "media/544/0-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1921.318/1921.318_print.jpg",
        "page": "https://www.clevelandart.org/art/1921.318",
        "title": "《名所江户百景·大桥安宅骤雨》",
        "author": "歌川广重",
        "originalTitle": "Sudden Shower over Shin-Ōhashi Bridge and Atake, from One Hundred Famous Views of Edo",
        "artist": "歌川广重 · 克利夫兰艺术博物馆",
        "credit": "Utagawa Hiroshige, 1857. The Cleveland Museum of Art, Gift from J. H. Wade, 1921.318",
        "date": "1857年",
        "note": "歌川广重 《名所江户百景·大桥安宅骤雨》 · 1857年　斜雨穿过整幅画，桥面从下方斜切进来。透过雨线还能看见河上一条细长的木筏。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#2F2E33",
          "#58534F",
          "#727572",
          "#8C938E",
          "#EBE3D9"
        ]
      },
      {
        "file": "media/544/1.webp",
        "src": "media/544/1.webp",
        "small": "media/544/1-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1948.306/1948.306_print.jpg",
        "page": "https://www.clevelandart.org/art/1948.306",
        "title": "《东海道五十三次·庄野白雨》",
        "author": "歌川广重",
        "originalTitle": "Driving Rain at Shōno, from Fifty-Three Stations of the Tokaidō",
        "artist": "歌川广重 · 克利夫兰艺术博物馆",
        "credit": "Utagawa Hiroshige, 1833. The Cleveland Museum of Art, Gift of Mrs. T. Wingate Todd from the Collection of Dr. T. Wingate Todd, 1948.306",
        "date": "1833年",
        "note": "歌川广重 《东海道五十三次·庄野白雨》 · 1833年　竹林随风压低，赶路人的背也弯了下去。近处雨线和远处灰色树影交叠。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#53514D",
          "#857A6C",
          "#B7A890",
          "#DAC7A8",
          "#F9F0E2"
        ]
      }
    ]
  },
  {
    "id": 545,
    "slug": "gauguin",
    "cn": "高更",
    "alias": "高更 保罗高更 高庚 法国 油画 塔希提 平涂 装饰色 综合主义  平涂与色带",
    "focus": "平涂与色带",
    "year": 1891,
    "desc": "树荫、地面和屋顶像几块互相扣住的彩纸。人物的姿态由轮廓交代。",
    "principle": "将画面缩小到明信片大小。《大树》里深色树冠连成一整片，地面的暖色则向两侧展开。人物跨过两块颜色的边界，连接了近景和远景。",
    "practice": "把一张有树和人物的照片简化成六块颜色。取消细碎亮斑，只移动一块深色，观察人物是否更加清晰。",
    "tags": [
      "色彩",
      "图形",
      "空间"
    ],
    "kind": "painting",
    "chapter": null,
    "decade": "后印象派",
    "group": "西方绘画",
    "cover": 0,
    "prompt": "热带庭院的油画，大树深绿树冠占据上缘，红褐地面与蓝绿色远景平铺，树下人物以清楚的侧影穿过色带，色面内保留轻微刷痕。",
    "e": {
      "title": "Paul Gauguin",
      "name": "Paul Gauguin",
      "category": "后印象派",
      "body": [],
      "margin": []
    },
    "pics": [
      {
        "file": "media/545/0.webp",
        "src": "media/545/0.webp",
        "small": "media/545/0-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1975.263/1975.263_print.jpg",
        "page": "https://www.clevelandart.org/art/1975.263",
        "title": "《大树》",
        "author": "高更",
        "originalTitle": "The Large Tree",
        "artist": "高更 · 克利夫兰艺术博物馆",
        "credit": "Paul Gauguin, 1891. The Cleveland Museum of Art, Gift of Barbara Ginn Griesinger, 1975.263",
        "date": "1891年",
        "note": "高更 《大树》 · 1891年　深绿树冠撑住画面上部，平展的红褐地面把树下的人物连在一起。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#303429",
          "#4E4C30",
          "#715649",
          "#717165",
          "#AD8F6E"
        ]
      },
      {
        "file": "media/545/1.webp",
        "src": "media/545/1.webp",
        "small": "media/545/1-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1943.392/1943.392_print.jpg",
        "page": "https://www.clevelandart.org/art/1943.392",
        "title": "《召唤》",
        "author": "高更",
        "originalTitle": "The Call",
        "artist": "高更 · 克利夫兰艺术博物馆",
        "credit": "Paul Gauguin, 1902. The Cleveland Museum of Art, Gift of the Hanna Fund, 1943.392",
        "date": "1902年",
        "note": "高更 《召唤》 · 1902年　粉红与蓝绿色横向分区，直立的人物跨过色带。试着只看两人轮廓之间的空隙。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#2D2F31",
          "#6E3632",
          "#4D5150",
          "#8E504C",
          "#6E746E"
        ]
      }
    ]
  },
  {
    "id": 546,
    "slug": "redon",
    "cn": "雷东",
    "alias": "雷东 奥迪隆雷东 法国 粉彩 花卉 肖像 梦境 象征派  粉彩与花影",
    "focus": "粉彩与花影",
    "year": 1910,
    "desc": "安静的侧脸旁，鲜艳花朵像从底纸中慢慢浮现。虚实差别比花朵的大小更醒目。",
    "principle": "粉彩颗粒有时盖住底色，有时让纸纹透出来。雷东把最密的花团放在脸的外围，中间留下一段低饱和的空处，人物和花因此各有自己的距离。",
    "practice": "在灰纸上画一个浅色侧影，围着它点出三簇花。擦淡其中两簇，只让一簇保留完整的花心。",
    "tags": [
      "色彩",
      "材质",
      "光影"
    ],
    "kind": "painting",
    "chapter": null,
    "decade": "象征主义",
    "group": "西方绘画",
    "cover": 0,
    "prompt": "灰纸粉彩侧面肖像，浅薄荷色衣裙，面前一片安静灰色，群青和柠檬黄花影沿边缘漂浮，局部粉末颗粒浓密，部分花瓣轻擦成雾。",
    "e": {
      "title": "Odilon Redon",
      "name": "Odilon Redon",
      "category": "象征主义",
      "body": [],
      "margin": []
    },
    "pics": [
      {
        "file": "media/546/0.webp",
        "src": "media/546/0.webp",
        "small": "media/546/0-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1926.1976/1926.1976_print.jpg",
        "page": "https://www.clevelandart.org/art/1926.1976",
        "title": "《维奥莱特·海曼》",
        "author": "雷东",
        "originalTitle": "Violette Heymann",
        "artist": "雷东 · 克利夫兰艺术博物馆",
        "credit": "Odilon Redon, 1910. The Cleveland Museum of Art, Hinman B. Hurlbut Collection, 1926.1976",
        "date": "1910年",
        "note": "雷东 《维奥莱特·海曼》 · 1910年　侧脸前留着一块灰色，鲜亮的花朵沿画边绕行。最浓的色彩停在视线之外。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#38261C",
          "#0E4BAE",
          "#726856",
          "#AC9070",
          "#ADCAB4"
        ]
      },
      {
        "file": "media/546/1.webp",
        "src": "media/546/1.webp",
        "small": "media/546/1-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1958.46/1958.46_print.jpg",
        "page": "https://www.clevelandart.org/art/1958.46",
        "title": "《花瓶》",
        "author": "雷东",
        "originalTitle": "Vase of Flowers",
        "artist": "雷东 · 克利夫兰艺术博物馆",
        "credit": "Odilon Redon, 1916. The Cleveland Museum of Art, Bequest of Leonard C. Hanna Jr., 1958.46",
        "date": "1916年",
        "note": "雷东 《花瓶》 · 1916年　黄橙底色之间浮着几朵近乎黑色的花，细茎时隐时现，像从光里伸出来。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#251A16",
          "#944C2D",
          "#AF6E4B",
          "#D3994F",
          "#D9A592"
        ]
      }
    ]
  },
  {
    "id": 547,
    "slug": "homer",
    "cn": "温斯洛·霍默",
    "alias": "温斯洛·霍默 霍默 荷马 美国 风景 海景 水彩 油画 海浪 写实主义  水的重量",
    "focus": "水的重量",
    "year": 1900,
    "desc": "近处海浪有硬边和暗面，远处海天只由窄窄的亮带分开。",
    "principle": "海浪里的深色像一道向前翻卷的墙，白沫则沿岩石的边缘四散。对照湖景，水面几乎被压成一条横带，只有小舟说明了眼前的尺度。",
    "practice": "只用灰蓝、褐色和纸白画两张海景。第一张让浪头挡住地平线，第二张把水面压低，比较两种天气的分量。",
    "tags": [
      "光影",
      "动态",
      "空间"
    ],
    "kind": "painting",
    "chapter": null,
    "decade": "美国写实绘画",
    "group": "西方绘画",
    "cover": 0,
    "prompt": "风暴初歇的礁岸，低云下露出一道银白天光，深青浪头从侧面卷起，白沫断续拍上黑色岩石，天空和远海用冷灰薄层平铺。",
    "e": {
      "title": "Winslow Homer",
      "name": "Winslow Homer",
      "category": "美国写实绘画",
      "body": [],
      "margin": []
    },
    "pics": [
      {
        "file": "media/547/0.webp",
        "src": "media/547/0.webp",
        "small": "media/547/0-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1924.195/1924.195_print.jpg",
        "page": "https://www.clevelandart.org/art/1924.195",
        "title": "《海上风暴后的清晨》",
        "author": "温斯洛·霍默",
        "originalTitle": "Early Morning After a Storm at Sea",
        "artist": "温斯洛·霍默 · 克利夫兰艺术博物馆",
        "credit": "Winslow Homer, 1900–1903. The Cleveland Museum of Art, Gift of J. H. Wade, 1924.195",
        "date": "1900–1903年",
        "note": "温斯洛·霍默 《海上风暴后的清晨》 · 1900–1903年　远海只有窄窄一带亮光，近浪却露出厚重的青黑色。沿着白沫看水撞向岩石的方向。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#131313",
          "#4E5553",
          "#717371",
          "#8D8B89",
          "#B2B0AD"
        ]
      },
      {
        "file": "media/547/1.webp",
        "src": "media/547/1.webp",
        "small": "media/547/1-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1954.833/1954.833_print.jpg",
        "page": "https://www.clevelandart.org/art/1954.833",
        "title": "《阿迪朗达克山的明克湖》",
        "author": "温斯洛·霍默",
        "originalTitle": "Mink Lake, Adirondacks",
        "artist": "温斯洛·霍默 · 克利夫兰艺术博物馆",
        "credit": "Winslow Homer, 1892. The Cleveland Museum of Art, Anonymous Gift, 1954.833",
        "date": "1892年",
        "note": "温斯洛·霍默 《阿迪朗达克山的明克湖》 · 1892年　山和云层只靠几级灰色分开，底部一叶小舟给整片天空定了尺度。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#505552",
          "#727169",
          "#918978",
          "#A89B85",
          "#CBB496"
        ]
      }
    ]
  }
];
const works=paintings.reduce((sum,r)=>sum+r.pics.length,0);
atlas.rows.push(...paintings);
atlas.pins.unshift([529,0,'沿着笔触，看树枝、天空和道路如何转向。'],[530,0,'跟着沈周登上虎丘，看楼阁隐入云烟。']);
const stats=atlas.stats;
stats.unique+=works;
if('hosted' in stats)stats.hosted+=works;
if('entries' in stats){
 stats.entries+=paintings.length;
 stats.samples+=works-paintings.length;
 stats.practices+=paintings.length;
 stats.palettes+=works;
}
})();
