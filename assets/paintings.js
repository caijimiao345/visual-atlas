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
    "trait": "浓淡分出山势，留白化作云水。",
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
    "trait": "用强烈的色彩和笔触表现情绪。",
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
    "trait": "把园林实景与题诗合在一页。",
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
    "trait": "用并置的短笔触捕捉瞬息光色。",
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
    "trait": "浓淡干湿交替，山势随笔锋起伏。",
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
    "trait": "木版套色，山与天由清晰的轮廓分开。",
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
    "trait": "枯笔画疏林，大片空白拉开两岸。",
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
    "trait": "靠冷暖色面搭出稳固的山体。",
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
    "trait": "层层皴线织成密林，留出蜿蜒山径。",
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
    "trait": "让风暴、火光和雾气吞没远景。",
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
    "trait": "借古人笔法，把山石拆成转折的线。",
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
    "trait": "让面孔从暗处浮出，突出人物神情。",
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
    "trait": "几笔浓墨偏在一侧，空处也有分量。",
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
    "trait": "让斑驳光色越过人物与背景的边界。",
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
    "trait": "墨线勾出山骨，石青石绿层层敷染。",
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
    "trait": "从日常动作中截取稍纵即逝的一刻。",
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
    "trait": "用套色渐变和斜线画出雨势与远近。",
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
    "trait": "用深色轮廓圈出大片平涂的色彩。",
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
    "trait": "让花朵和人像在梦境般的色雾中浮现。",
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
    "trait": "以实地观察画出海浪冲击岩岸的力量。",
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
  },
  {
    "id": 548,
    "slug": "yun-shouping",
    "cn": "恽寿平",
    "alias": "恽寿平 南田 没骨 花卉 常州画派 写生 牡丹 工笔 中国画 国画 水墨 花鸟画 没骨花瓣的厚薄",
    "focus": "没骨花瓣的厚薄",
    "trait": "没骨花卉直接用色晕染，少勾墨线。",
    "year": 1685,
    "desc": "看白芍药的外缘。花瓣靠深浅相接显出形状，有些地方薄得能看见绢底。",
    "principle": "没骨花卉可以直接用颜色写出形体。芍药花心挨得紧，瓣根的暗色也密。向外翻起的花瓣受光面积大，颜色便摊得开。再看扇面上细长的石竹叶，几笔浓绿把散开的粉色收在一起。",
    "practice": "用同一支笔先蘸淡粉，笔尖再点胭脂。侧锋按下、提起，连续画五瓣。干后只在瓣根补色，看外缘能否保持轻薄。",
    "tags": [
      "色彩",
      "材质",
      "图形"
    ],
    "kind": "painting",
    "chapter": null,
    "decade": "清代",
    "group": "中国花鸟",
    "cover": 0,
    "prompt": "浅暖绢底，一枝白芍药从左伸入，另一枝粉芍药略低，花瓣以淡色层层接染，瓣根透红，青绿叶片背面偏灰，枝头之间留出斜向空隙。",
    "e": {
      "title": "Yun Shouping",
      "name": "Yun Shouping",
      "category": "清代",
      "body": [],
      "margin": []
    },
    "pics": [
      {
        "file": "media/548/0.webp",
        "src": "media/548/0.webp",
        "small": "media/548/0-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1967.192/1967.192_print.jpg",
        "page": "https://www.clevelandart.org/art/1967.192",
        "title": "《五色芍药图》",
        "author": "恽寿平",
        "originalTitle": "Herbaceous Peony",
        "artist": "恽寿平 · 克利夫兰艺术博物馆",
        "credit": "Yun Shouping, 1685, The Cleveland Museum of Art, Gift of the American Foundation for the Maud E. and Warren H. Corning Botanical Collection, 1967.192",
        "date": "1685年",
        "note": "恽寿平 《五色芍药图》 · 1685年　左边的白花被深色叶片托起，右边几朵小花沿枝条向下散开。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#736E38",
          "#AD9653",
          "#D0B074",
          "#E8C993",
          "#F6E9D6"
        ]
      },
      {
        "file": "media/548/1.webp",
        "src": "media/548/1.webp",
        "small": "media/548/1-small.webp",
        "image": "https://images.metmuseum.org/CRDImages/as/original/DP153891.jpg",
        "page": "https://www.metmuseum.org/art/collection/search/49164",
        "title": "《石竹与苋》",
        "author": "恽寿平",
        "originalTitle": "Carnations and amaranthus",
        "artist": "恽寿平 · 大都会艺术博物馆",
        "credit": "Yun Shouping, undated, The Metropolitan Museum of Art, Bequest of John M. Crawford Jr., 1988, 1989.363.148",
        "date": "清代，未纪年",
        "note": "恽寿平 《石竹与苋》 · 清代，未纪年　沿扇面的弧度看过去，叶尖在几个不同方向上越过花头。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#B1AB96",
          "#D6AE99",
          "#D7C9B3",
          "#E9D9C5",
          "#F4EEE5"
        ]
      }
    ]
  },
  {
    "id": 549,
    "slug": "vermeer",
    "cn": "维米尔",
    "alias": "维米尔 约翰内斯维米尔 弗美尔 费米尔 侧光 室内画 风俗画 窗光 油画 窗光落在不同材质上",
    "focus": "窗光落在不同材质上",
    "trait": "室内风俗画以自然光细写日常器物。",
    "year": 1662,
    "desc": "白头巾、金属壶和墙面接住同一扇窗的光，却各有一种亮法。",
    "principle": "白布上的亮面宽而柔，壶边只闪出一条细线，墙面则从明到暗缓慢过渡。人物的手把窗、壶和桌面连起来。再看《持鲁特琴的女子》，前景深色椅背遮掉一角，使窗边的光显得更远。",
    "practice": "把白布、金属杯和旧书放在同一扇窗前。只用四级灰画出它们，最后给金属留一条最亮的细边。",
    "tags": [
      "光影",
      "空间",
      "色彩"
    ],
    "kind": "painting",
    "chapter": null,
    "decade": "荷兰黄金时代",
    "group": "西方绘画",
    "cover": 0,
    "prompt": "十七世纪荷兰室内油画，左侧窗光照着白头巾与蓝裙，黄铜壶口一线高光，桌毯暗红，背墙挂着旧地图，近处椅背压暗画角。",
    "e": {
      "title": "Johannes Vermeer",
      "name": "Johannes Vermeer",
      "category": "荷兰黄金时代",
      "body": [],
      "margin": []
    },
    "pics": [
      {
        "file": "media/549/0.webp",
        "src": "media/549/0.webp",
        "small": "media/549/0-small.webp",
        "image": "https://images.metmuseum.org/CRDImages/ep/original/DP353257.jpg",
        "page": "https://www.metmuseum.org/art/collection/search/437881",
        "title": "《持水壶的女子》",
        "author": "维米尔",
        "originalTitle": "Young Woman with a Water Pitcher",
        "artist": "维米尔 · 大都会艺术博物馆",
        "credit": "Johannes Vermeer, ca. 1662, The Metropolitan Museum of Art, Marquand Collection, Gift of Henry G. Marquand, 1889, 89.15.21",
        "date": "约1662年",
        "note": "维米尔 《持水壶的女子》 · 约1662年　一只手搭在窗边，一只手扶着壶。比较白头巾与金属边缘的亮度。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#0F1A29",
          "#31312A",
          "#6B4E34",
          "#72736B",
          "#A89B86"
        ]
      },
      {
        "file": "media/549/1.webp",
        "src": "media/549/1.webp",
        "small": "media/549/1-small.webp",
        "image": "https://images.metmuseum.org/CRDImages/ep/original/DP354965.jpg",
        "page": "https://www.metmuseum.org/art/collection/search/437880",
        "title": "《持鲁特琴的女子》",
        "author": "维米尔",
        "originalTitle": "Young Woman with a Lute",
        "artist": "维米尔 · 大都会艺术博物馆",
        "credit": "Johannes Vermeer, ca. 1662–63, The Metropolitan Museum of Art, Bequest of Collis P. Huntington, 1900, 25.110.24",
        "date": "约1662–1663年",
        "note": "维米尔 《持鲁特琴的女子》 · 约1662–1663年　前景几乎沉入暗色，女子的脸与乐器靠一小片窗光显现。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#0F0E0B",
          "#2D271A",
          "#544936",
          "#766A56",
          "#877B65"
        ]
      }
    ]
  },
  {
    "id": 550,
    "slug": "ma-yuan",
    "cn": "马远",
    "alias": "马远 马一角 斧劈皴 院体画 江南 宋画 边角构图 中国画 国画 水墨 山水画 中国水墨山水 把山水放在一角",
    "focus": "把山水放在一角",
    "trait": "一角浓墨衬出大片烟水和远山。",
    "year": 1200,
    "desc": "松枝从右侧伸出，几笔就把视线带到远处。画里最开阔的地方，几乎没有树石。",
    "principle": "近处松针清楚，远山却只剩一段浅影，两者之间隔着大片绢色。把枝梢的方向延长，正好可以沿它越过这片空处。再看溪边的鸭子，弯下来的竹枝也起到了相似作用。",
    "practice": "把树、石、人物都画进右下角。只让一根长枝越过画心，再用淡墨在远端补一道山脊。比较添山前后的距离感。",
    "tags": [
      "空间",
      "图形",
      "光影"
    ],
    "kind": "painting",
    "chapter": null,
    "decade": "南宋",
    "group": "中国山水",
    "cover": 0,
    "prompt": "南宋小幅绢本山水，右侧老松斜伸，树下临溪石岸用侧锋劈出硬面，枝梢指向远山，烟水留白占去半幅，岩旁藏一位观鹿人。",
    "e": {
      "title": "Ma Yuan",
      "name": "Ma Yuan",
      "category": "南宋",
      "body": [],
      "margin": []
    },
    "pics": [
      {
        "file": "media/550/0.webp",
        "src": "media/550/0.webp",
        "small": "media/550/0-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1997.88/1997.88_print.jpg",
        "page": "https://www.clevelandart.org/art/1997.88",
        "title": "《松溪观鹿图》",
        "author": "马远",
        "originalTitle": "Watching the Deer by a Pine Shaded Stream",
        "artist": "马远 · 克利夫兰艺术博物馆",
        "credit": "Ma Yuan, 1127–1279, The Cleveland Museum of Art, Bequest of Mrs. A. Dean Perry, 1997.88",
        "date": "南宋",
        "note": "马远 《松溪观鹿图》 · 南宋　右侧的树枝伸向水面。先找树下人物，再找隔溪的鹿。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#594E43",
          "#79654D",
          "#8F7455",
          "#A48865",
          "#D2B699"
        ]
      },
      {
        "file": "media/550/1.webp",
        "src": "media/550/1.webp",
        "small": "media/550/1-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1997.89/1997.89_print.jpg",
        "page": "https://www.clevelandart.org/art/1997.89",
        "title": "《举杯邀月图》",
        "author": "马远",
        "originalTitle": "Drinking in the Moonlight",
        "artist": "马远 · 克利夫兰艺术博物馆",
        "credit": "Ma Yuan, late 1100s–early 1200s, The Cleveland Museum of Art, Bequest of Mrs. A. Dean Perry, 1997.89",
        "date": "约12世纪末至13世纪初",
        "note": "马远 《举杯邀月图》 · 约12世纪末至13世纪初　馆方按风格归于马远，也指出笔法接近马麟。崖壁和枝条合起来框出一片夜空。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#54493A",
          "#6B5A44",
          "#8A7251",
          "#AA9276",
          "#CDB49A"
        ]
      },
      {
        "file": "media/550/2.webp",
        "src": "media/550/2.webp",
        "small": "media/550/2-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1967.145/1967.145_print.jpg",
        "page": "https://www.clevelandart.org/art/1967.145",
        "title": "《竹溪试浴》",
        "author": "马远",
        "originalTitle": "Bamboo and Ducks by a Rushing Stream",
        "artist": "马远 · 克利夫兰艺术博物馆",
        "credit": "Ma Yuan, 1127–1279, The Cleveland Museum of Art, Purchase from the J. H. Wade Fund, 1967.145",
        "date": "南宋",
        "note": "马远 《竹溪试浴》 · 南宋　竹叶由上向下垂，水势顺石面折转，低处的水禽让溪石显得更高。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#71584C",
          "#91715B",
          "#A78365",
          "#D1A47A",
          "#EECDB0"
        ]
      }
    ]
  },
  {
    "id": 551,
    "slug": "klimt",
    "cn": "克里姆特",
    "alias": "克里姆特 古斯塔夫克里姆特 克林姆 新艺术 装饰图案 肖像 奥地利 油画 面孔与花纹",
    "focus": "面孔与花纹",
    "trait": "平面纹样把人物、衣饰与背景连成整体。",
    "year": 1912,
    "desc": "脸有细微的明暗转折，衣服和背景却布满平面的花形。两种画法在领口相遇。",
    "principle": "在梅达的肖像里，白裙上的花点向下散开，和地面的色斑连成一片。手臂撑开，轮廓很有力。再看早期的白衣肖像，衣摆几乎溶进背景，最清楚的仍然是脸。",
    "practice": "画一张着浅色衣服的肖像，只给脸和手画明暗。把同一朵花简化为三种尺寸，分别放进衣服和背景。",
    "tags": [
      "色彩",
      "图形",
      "材质"
    ],
    "kind": "painting",
    "chapter": null,
    "decade": "维也纳分离派",
    "group": "西方绘画",
    "cover": 0,
    "prompt": "维也纳分离派装饰肖像，人物正面站立，双手叉腰，白色长裙散布小花，紫粉背景与绿色地面互相渗入，脸和手保留细致的明暗。",
    "e": {
      "title": "Gustav Klimt",
      "name": "Gustav Klimt",
      "category": "维也纳分离派",
      "body": [],
      "margin": []
    },
    "pics": [
      {
        "file": "media/551/0.webp",
        "src": "media/551/0.webp",
        "small": "media/551/0-small.webp",
        "image": "https://images.metmuseum.org/CRDImages/ep/original/DP243354.jpg",
        "page": "https://www.metmuseum.org/art/collection/search/436819",
        "title": "《梅达·普里马韦西肖像》",
        "author": "克里姆特",
        "originalTitle": "Mäda Primavesi (1903–2000)",
        "artist": "克里姆特 · 大都会艺术博物馆",
        "credit": "Gustav Klimt, 1912–13, The Metropolitan Museum of Art, Gift of André and Clara Mertens, in memory of her mother, Jenny Pulitzer Steiner, 1964, 64.148",
        "date": "1912–1913年",
        "note": "克里姆特 《梅达·普里马韦西肖像》 · 1912–1913年　从肩膀看到裙摆，白色衣料中的小花和脚边的色斑越靠越近。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#68594A",
          "#967594",
          "#AE8DAD",
          "#B6B4B1",
          "#CBC8C5"
        ]
      },
      {
        "file": "media/551/1.webp",
        "src": "media/551/1.webp",
        "small": "media/551/1-small.webp",
        "image": "https://collectionapi.metmuseum.org/api/collection/v1/iiif/436820/1941922/main-image",
        "page": "https://www.metmuseum.org/art/collection/search/436820",
        "title": "《塞蕾娜·普利策·莱德勒肖像》",
        "author": "克里姆特",
        "originalTitle": "Serena Pulitzer Lederer (1867–1943)",
        "artist": "克里姆特 · 大都会艺术博物馆",
        "credit": "Gustav Klimt, 1899, The Metropolitan Museum of Art, Purchase, Wolfe Fund, and Rogers and Munsey Funds, Gift of Henry Walters, and Bequests of Catharine Lorillard Wolfe and Collis P. Huntington, by exchange, 1980, 1980.412",
        "date": "1899年",
        "note": "克里姆特 《塞蕾娜·普利策·莱德勒肖像》 · 1899年　浅色裙身几乎与墙面相融，深色发髻让面部轮廓一下清晰起来。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#020202",
          "#35302E",
          "#584F47",
          "#A69990",
          "#AFA7A4"
        ]
      }
    ]
  },
  {
    "id": 552,
    "slug": "ren-bonian",
    "cn": "任伯年",
    "alias": "任伯年 任颐 任頤 Ren Yi 海上画派 写意 花鸟 人物 扇面 中国画 国画 水墨 花鸟画 枝头的重心",
    "focus": "枝头的重心",
    "trait": "细笔点睛，明快的色块写出花鸟神态。",
    "year": 1890,
    "desc": "两只小鸟挨在枝上，一只抬头，一只转身。支撑它们的是一根很细的斜枝。",
    "principle": "任伯年画鸟时，肚腹和背部用柔和的色面概括，爪趾和喙却收得很尖。对照人物画，钟馗宽阔的红袍也靠几笔深色须发和一双眼睛定住神情。",
    "practice": "先用两个椭圆安排鸟的身体，让它们共用一根斜枝。各画三次，只改变鸟头的朝向，观察两只鸟何时显得在交流。",
    "tags": [
      "色彩",
      "动态",
      "图形"
    ],
    "kind": "painting",
    "chapter": null,
    "decade": "清代 · 海派",
    "group": "中国花鸟",
    "cover": 0,
    "prompt": "清末海派花鸟小品，蔷薇枝从右下斜伸，两只棕黄小鸟并栖，腹部淡染，喙与爪用浓墨细线，花瓣浅粉，叶片以灰绿写出向背。",
    "e": {
      "title": "Ren Bonian",
      "name": "Ren Bonian",
      "category": "清代 · 海派",
      "body": [],
      "margin": []
    },
    "pics": [
      {
        "file": "media/552/0.webp",
        "src": "media/552/0.webp",
        "small": "media/552/0-small.webp",
        "image": "https://images.metmuseum.org/CRDImages/as/original/DP161154.jpg",
        "page": "https://www.metmuseum.org/art/collection/search/49464",
        "title": "《蔷薇双鸟》",
        "author": "任伯年",
        "originalTitle": "Two Birds Perched on a Flowering Rose Bush",
        "artist": "任伯年 · 大都会艺术博物馆",
        "credit": "Ren Yi (Ren Bonian), late 19th century, The Metropolitan Museum of Art, Bequest of Louisa L. McNeary, 1985, 1985.131.2",
        "date": "19世纪晚期",
        "note": "任伯年 《蔷薇双鸟》 · 19世纪晚期　鸟身的暖褐色落在灰绿叶丛中，较深的眼和喙把注意力引到两颗小脑袋上。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#2F2F2F",
          "#908A78",
          "#C9B199",
          "#D9C4B0",
          "#E7D8C8"
        ]
      },
      {
        "file": "media/552/1.webp",
        "src": "media/552/1.webp",
        "small": "media/552/1-small.webp",
        "image": "https://images.metmuseum.org/CRDImages/as/original/DP161426.jpg",
        "page": "https://www.metmuseum.org/art/collection/search/49463",
        "title": "《牧童与牛》",
        "author": "任伯年",
        "originalTitle": "Herdboy and Buffalo",
        "artist": "任伯年 · 大都会艺术博物馆",
        "credit": "Ren Yi (Ren Bonian), dated 1890, The Metropolitan Museum of Art, Gift of Robert Hatfield Ellsworth, in memory of La Ferne Hatfield Ellsworth, 1986, 1986.267.48",
        "date": "1890年",
        "note": "任伯年 《牧童与牛》 · 1890年　扇面中央露出小小的人影，草坡上的碎笔沿着扇骨的方向散开。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#55504C",
          "#B5B1AA",
          "#D6C7B8",
          "#E9D7C5",
          "#F9F0E9"
        ]
      },
      {
        "file": "media/552/2.webp",
        "src": "media/552/2.webp",
        "small": "media/552/2-small.webp",
        "image": "https://images.metmuseum.org/CRDImages/as/original/DP-35707-002.jpg",
        "page": "https://www.metmuseum.org/art/collection/search/37393",
        "title": "《钟馗》",
        "author": "任伯年",
        "originalTitle": "Zhong Kui",
        "artist": "任伯年 · 大都会艺术博物馆",
        "credit": "Ren Yi (Ren Bonian), dated 1883, The Metropolitan Museum of Art, Gift of Cécile and Sandy Mactaggart, 2002, 2002.208.2",
        "date": "1883年",
        "note": "任伯年 《钟馗》 · 1883年　先看脸上的浓墨，再找红袍最淡的部分。几处硬边撑住了宽大的衣褶。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#0F0D0E",
          "#776F67",
          "#AF9A87",
          "#D9CAB0",
          "#EDE6D3"
        ]
      }
    ]
  },
  {
    "id": 553,
    "slug": "leonardo-da-vinci",
    "cn": "达·芬奇",
    "alias": "达·芬奇 达芬奇 莱昂纳多达芬奇 列奥纳多 设计 素描 意大利 银尖笔 解剖 动物 透视 草图 从观察到构图草稿",
    "focus": "从观察到构图草稿",
    "trait": "借解剖与透视研究形体和空间。",
    "year": 1483,
    "desc": "走动的熊靠密集短线获得体积，人物草稿则让几条轮廓反复试探同一个动作。",
    "principle": "这两张纸呈现了达·芬奇用线的两种目的。熊的肩背和前腿靠顺着体表弯曲的短线衔接。另一页把人物组合缩成几组小图，每改一次手臂和头的位置，人物之间的关系就跟着变。",
    "practice": "观察一只走动的动物，先用十笔抓住脊背、肩和四肢，再沿关节补短线。换一处落脚点，重画一张小稿。",
    "tags": [
      "图形",
      "动态",
      "空间"
    ],
    "kind": "painting",
    "chapter": null,
    "decade": "文艺复兴",
    "group": "西方绘画",
    "cover": 0,
    "prompt": "浅暖底纸上的银尖笔动物习作，一头缓步前行的熊，肩胛隆起，重心移向前掌，细密短线绕着肌肉转向，外轮廓保留几道轻微修订线。",
    "e": {
      "title": "Leonardo da Vinci",
      "name": "Leonardo da Vinci",
      "category": "文艺复兴",
      "body": [],
      "margin": []
    },
    "pics": [
      {
        "file": "media/553/0.webp",
        "src": "media/553/0.webp",
        "small": "media/553/0-small.webp",
        "image": "https://collectionapi.metmuseum.org/api/collection/v1/iiif/459184/1356089/main-image",
        "page": "https://www.metmuseum.org/art/collection/search/459184",
        "title": "《行走的熊》",
        "author": "达·芬奇",
        "originalTitle": "A Bear Walking",
        "artist": "达·芬奇 · 大都会艺术博物馆",
        "credit": "Leonardo da Vinci, ca. 1482–85, The Metropolitan Museum of Art, Robert Lehman Collection, 1975, 1975.1.369",
        "date": "约1482–1485年",
        "note": "达·芬奇 《行走的熊》 · 约1482–1485年　前爪落下时，肩部向上隆起。用手遮住外轮廓，观察排线能否单独交代体积。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#AD957A",
          "#BCA58B",
          "#C5AC92",
          "#E4CFB6",
          "#FEF9E4"
        ]
      },
      {
        "file": "media/553/1.webp",
        "src": "media/553/1.webp",
        "small": "media/553/1-small.webp",
        "image": "https://collectionapi.metmuseum.org/api/collection/v1/iiif/337494/786246/main-image",
        "page": "https://www.metmuseum.org/art/collection/search/337494",
        "title": "《圣母礼拜圣婴构图草图与透视示意》",
        "author": "达·芬奇",
        "originalTitle": "Compositional Sketches for the Virgin Adoring the Christ Child, with and without the Infant St. John the Baptist; Diagram of a Perspectival Projection (recto); Slight Doodles (verso)",
        "artist": "达·芬奇 · 大都会艺术博物馆",
        "credit": "Leonardo da Vinci, 1480–85, The Metropolitan Museum of Art, Rogers Fund, 1917, 17.142.1",
        "date": "1480–1485年",
        "note": "达·芬奇 《圣母礼拜圣婴构图草图与透视示意》 · 1480–1485年　看同一页上几个姿势怎样变化，再找右下角的几何线条。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#7A6853",
          "#AC9376",
          "#CBB195",
          "#DBC3AD",
          "#F5E7D1"
        ]
      }
    ]
  },
  {
    "id": 554,
    "slug": "chen-hongshou",
    "cn": "陈洪绶",
    "alias": "陈洪绶 陈老莲 老莲 仕女 高士 白描 工笔人物 衣纹 变形 中国画 国画 水墨 人物画 人物画 衣纹里的身姿",
    "focus": "衣纹里的身姿",
    "trait": "借古雅衣纹与夸张比例塑造人物。",
    "year": 1638,
    "desc": "人物的头微微低下，衣袖却长长垂落。沿衣纹看一遍，就能读出身体的倾斜。",
    "principle": "衣褶常以长而圆转的线围出整块衣料，到了手腕、肩颈处才突然聚拢。群像里，衣纹的走向还提示了谁面向谁。看《宣文君授经图》时，可以从一个人的视线走到下一个人。",
    "practice": "画同一个站姿，先只勾头和双手，再用三条长线把肩、袖口和衣摆连起来。试着拉长袖子，保持手的位置不动。",
    "tags": [
      "图形",
      "空间",
      "材质"
    ],
    "kind": "painting",
    "chapter": null,
    "decade": "明末清初",
    "group": "中国人物",
    "cover": 0,
    "prompt": "古装仕女小像，人物微微俯首，手藏于垂袖，细劲长线勾出层叠衣褶，桃红淡染，发髻以浓墨收紧，空白围住清瘦的身形。",
    "e": {
      "title": "Chen Hongshou",
      "name": "Chen Hongshou",
      "category": "明末清初",
      "body": [],
      "margin": []
    },
    "pics": [
      {
        "file": "media/554/0.webp",
        "src": "media/554/0.webp",
        "small": "media/554/0-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1979.27.2.16/1979.27.2.16_print.jpg",
        "page": "https://www.clevelandart.org/art/1979.27.2.16",
        "title": "《老莲摹古·仕女》",
        "author": "陈洪绶",
        "originalTitle": "Paintings after Ancient Masters: A Lady",
        "artist": "陈洪绶 · 克利夫兰艺术博物馆",
        "credit": "Chen Hongshou, 1598–1652, The Cleveland Museum of Art, John L. Severance Fund, 1979.27.2.16",
        "date": "明末清初",
        "note": "陈洪绶 《老莲摹古·仕女》 · 明末清初　发髻是一小团重墨，裙摆却用极淡的细线落下。两者之间的长弧线交代了姿势。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#535047",
          "#CB986F",
          "#D4B493",
          "#E6D5B4",
          "#F4E8D3"
        ]
      },
      {
        "file": "media/554/1.webp",
        "src": "media/554/1.webp",
        "small": "media/554/1-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1961.89/1961.89_print.jpg",
        "page": "https://www.clevelandart.org/art/1961.89",
        "title": "《宣文君授经图》",
        "author": "陈洪绶",
        "originalTitle": "Lady Xuanwen Giving Instruction on the Rites of Zhou",
        "artist": "陈洪绶 · 克利夫兰艺术博物馆",
        "credit": "Chen Hongshou, 1638, The Cleveland Museum of Art, Mr. and Mrs. William H. Marlatt Fund, 1961.89",
        "date": "1638年",
        "note": "陈洪绶 《宣文君授经图》 · 1638年　把人物的脸依次连起来，看看讲授与听讲的关系怎样被安排在庭院中。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#756E57",
          "#978669",
          "#AF9471",
          "#C5AA86",
          "#E7D9C7"
        ]
      },
      {
        "file": "media/554/2.webp",
        "src": "media/554/2.webp",
        "small": "media/554/2-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1979.27.2.12/1979.27.2.12_print.jpg",
        "page": "https://www.clevelandart.org/art/1979.27.2.12",
        "title": "《老莲摹古·五柳先生》",
        "author": "陈洪绶",
        "originalTitle": "Paintings after Ancient Masters: Mr. Five Willows (Wuliu), Tao Yuanming",
        "artist": "陈洪绶 · 克利夫兰艺术博物馆",
        "credit": "Chen Hongshou, 1598–1652, The Cleveland Museum of Art, John L. Severance Fund, 1979.27.2.12",
        "date": "明末清初",
        "note": "陈洪绶 《老莲摹古·五柳先生》 · 明末清初　柳枝垂下的线条重复了衣纹的方向，树下人影便和庭园连成一体。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#6C5847",
          "#8D745A",
          "#AD916E",
          "#D8B48A",
          "#EBD2B0"
        ]
      }
    ]
  },
  {
    "id": 555,
    "slug": "mondrian",
    "cn": "蒙德里安",
    "alias": "蒙德里安 彼埃蒙德里安 蒙德里安格子 荷兰 新造型主义 几何抽象 格网 红黄蓝 平面设计 不等分的网格",
    "focus": "不等分的网格",
    "trait": "横竖直线与三原色构成非对称平衡。",
    "year": 1927,
    "desc": "红块贴住左上，蓝条压在下沿。面积最广的白色也被切成了不同分量。",
    "principle": "先数黑线围出的几块白，再看红、黄、蓝各自占了多少边长。颜色很少，却能让几个角互相牵制。早期风景画的细树与田埂也构成横竖关系，可以用来比较他的取景变化。",
    "practice": "画一个方形，用两横两竖切成大小不等的矩形。填入三处原色，每次只移动一条线，记录最稳定的一版。",
    "tags": [
      "图形",
      "色彩",
      "空间"
    ],
    "kind": "painting",
    "chapter": null,
    "decade": "风格派",
    "group": "西方绘画",
    "cover": 0,
    "prompt": "方形几何抽象油画，黑色横竖线粗细略变，左上两块朱红，下沿窄蓝条，右侧一线黄色，中央大片偏暖白色，边缘保留轻微刷痕。",
    "e": {
      "title": "Piet Mondrian",
      "name": "Piet Mondrian",
      "category": "风格派",
      "body": [],
      "margin": []
    },
    "pics": [
      {
        "file": "media/555/0.webp",
        "src": "media/555/0.webp",
        "small": "media/555/0-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1967.215/1967.215_print.jpg",
        "page": "https://www.clevelandart.org/art/1967.215",
        "title": "《红、黄、蓝构成》",
        "author": "蒙德里安",
        "originalTitle": "Composition with Red, Yellow, and Blue",
        "artist": "蒙德里安 · 克利夫兰艺术博物馆",
        "credit": "Piet Mondrian, 1927, The Cleveland Museum of Art, Contemporary Collection of The Cleveland Museum of Art, 1967.215",
        "date": "1927年",
        "note": "蒙德里安 《红、黄、蓝构成》 · 1927年　试着遮住右边极窄的黄色，再看左上红块是否更重。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#302C2C",
          "#2A66A2",
          "#D04F45",
          "#93928D",
          "#D7D7D3"
        ]
      },
      {
        "file": "media/555/1.webp",
        "src": "media/555/1.webp",
        "small": "media/555/1-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1971.220/1971.220_print.jpg",
        "page": "https://www.clevelandart.org/art/1971.220",
        "title": "《前景有幼树的田野》",
        "author": "蒙德里安",
        "originalTitle": "Field with Young Trees in the Foreground",
        "artist": "蒙德里安 · 克利夫兰艺术博物馆",
        "credit": "Piet Mondrian, c. 1907, The Cleveland Museum of Art, Gift of Frank Stella, 1971.220",
        "date": "约1907年",
        "note": "蒙德里安 《前景有幼树的田野》 · 约1907年　先找贯穿画面的田埂，再看前方几根树干把天空分成多宽的间隔。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#353226",
          "#524936",
          "#59524A",
          "#67594B",
          "#726551"
        ]
      }
    ]
  },
  {
    "id": 556,
    "slug": "tang-yin",
    "cn": "唐寅",
    "alias": "唐寅 唐伯虎 六如居士 吴门四家 江南 文人 水墨 墨竹 渔隐 中国画 国画 水墨 山水画 中国水墨山水 近岸与远意",
    "focus": "近岸与远意",
    "trait": "以江南景物寄托诗意，细笔中见洒脱。",
    "year": 1505,
    "desc": "岸边一小丛芦苇，水上几缕淡痕。把视线从落笔最重的地方移开，才看见江面有多宽。",
    "principle": "《芦汀醉渔图》把小景压在画幅下部，题字落在上方，中间只留很轻的横笔。换成横卷，山坡、林木和人物沿水岸分段出现，眼睛可以在疏处暂歇。",
    "practice": "画一处河滩，只用纸张下方四分之一交代渔人、芦苇和船。上方加两三道极淡的水线，再试一次完全留白。",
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
    "prompt": "纸本水墨江岸，低处芦苇以干细笔写出，渔人倚在岸边，远水用极淡横笔带过，江天连成一片纸白，近处墨色略深。",
    "e": {
      "title": "Tang Yin",
      "name": "Tang Yin",
      "category": "明代 · 吴门",
      "body": [],
      "margin": []
    },
    "pics": [
      {
        "file": "media/556/0.webp",
        "src": "media/556/0.webp",
        "small": "media/556/0-small.webp",
        "image": "https://images.metmuseum.org/CRDImages/as/original/DP-35892-002.jpg",
        "page": "https://www.metmuseum.org/art/collection/search/45760",
        "title": "《芦汀醉渔图》",
        "author": "唐寅",
        "originalTitle": "Drunken fisherman by a reed bank",
        "artist": "唐寅 · 大都会艺术博物馆",
        "credit": "Tang Yin, early 16th century, The Metropolitan Museum of Art, Bequest of John M. Crawford Jr., 1988, 1989.363.55",
        "date": "16世纪初",
        "note": "唐寅 《芦汀醉渔图》 · 16世纪初　先从下方找渔人和芦苇，再往上看，水面的横线逐渐淡下去。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#060404",
          "#665A47",
          "#988A75",
          "#B6A68C",
          "#DCC699"
        ]
      },
      {
        "file": "media/556/1.webp",
        "src": "media/556/1.webp",
        "small": "media/556/1-small.webp",
        "image": "https://images.metmuseum.org/CRDImages/as/original/DP205421_CRD.jpg",
        "page": "https://www.metmuseum.org/art/collection/search/45756",
        "title": "《墨竹图》",
        "author": "唐寅",
        "originalTitle": "Ink bamboo",
        "artist": "唐寅 · 大都会艺术博物馆",
        "credit": "Tang Yin, early 16th century, The Metropolitan Museum of Art, Bequest of John M. Crawford Jr., 1988, 1989.363.54",
        "date": "16世纪初",
        "note": "唐寅 《墨竹图》 · 16世纪初　竹叶在题字两侧时聚时散。中间留出的间隔让一枝竹有了伸展的空间。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#554E4A",
          "#867B72",
          "#A79A8E",
          "#B5A89A",
          "#C4B6A6"
        ]
      },
      {
        "scroll": true,
        "file": "media/556/2.webp",
        "src": "media/556/2.webp",
        "small": "media/556/2-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1976.94/1976.94_print.jpg",
        "page": "https://www.clevelandart.org/art/1976.94",
        "title": "《秋山高士图》",
        "author": "唐寅",
        "originalTitle": "Scholar-Hermits in the Autumn Mountains",
        "artist": "唐寅 · 克利夫兰艺术博物馆",
        "credit": "Tang Yin, 1500–1510, The Cleveland Museum of Art, Andrew R. and Martha Holden Jennings Fund, 1976.94",
        "date": "1500–1510年",
        "note": "唐寅 《秋山高士图》 · 1500–1510年　长卷含题跋。沿画段横向移动，比较几组树石之间留出的水面。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#786B57",
          "#8B7B63",
          "#9A886D",
          "#AD9474",
          "#D5D2C4"
        ]
      }
    ]
  },
  {
    "id": 557,
    "slug": "mucha",
    "cn": "穆夏",
    "alias": "穆夏 阿尔丰斯穆夏 慕夏 装饰艺术 捷克 海报 招贴 插画 石版画 女性 花卉 花茎怎样长成边框",
    "focus": "花茎怎样长成边框",
    "trait": "植物曲线贯穿人物、文字和边框。",
    "year": 1897,
    "desc": "花茎在画面边缘转弯，发丝和衣褶接着它的走势，把人物嵌进装饰框。",
    "principle": "书页插图里，中央人物由较长的弧线围住，边缘的小环和枝叶则反复出现。把它和香豌豆图案并排看，就能追踪一片叶子怎样从写生形态逐步变成可重复的边饰。",
    "practice": "挑一株有卷须的植物，画出主弧线，再将枝叶简化成三种纹样。用它们围住一张侧面头像，留出安静的脸部区域。",
    "tags": [
      "图形",
      "印刷",
      "色彩"
    ],
    "kind": "painting",
    "chapter": null,
    "decade": "新艺术运动",
    "group": "西方绘画",
    "cover": 0,
    "prompt": "新艺术运动彩色石版画，竖幅人物插图，浅绿与米金色，长发和藤蔓连成拱形边框，花叶沿轮廓反复出现，面部周围留出一圈素色。",
    "e": {
      "title": "Alphonse Mucha",
      "name": "Alphonse Mucha",
      "category": "新艺术运动",
      "body": [],
      "margin": []
    },
    "pics": [
      {
        "file": "media/557/0.webp",
        "src": "media/557/0.webp",
        "small": "media/557/0-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1977.1018/1977.1018_print.jpg",
        "page": "https://www.clevelandart.org/art/1977.1018",
        "title": "《的黎波里的伊尔塞公主》",
        "author": "穆夏",
        "originalTitle": "Ilsee, Princesse de Tripoli",
        "artist": "穆夏 · 克利夫兰艺术博物馆",
        "credit": "Alphonse Mucha, 1897, The Cleveland Museum of Art, The Harold T. Clark Educational Extension Fund, 1977.1018",
        "date": "1897年",
        "note": "穆夏 《的黎波里的伊尔塞公主》 · 1897年　看拱形框线从上方绕到下方，底部交织的小环让图案停住。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#766C53",
          "#928B71",
          "#ADA993",
          "#CBC8B6",
          "#E5DDCF"
        ]
      },
      {
        "file": "media/557/1.webp",
        "src": "media/557/1.webp",
        "small": "media/557/1-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1973.1018/1973.1018_print.jpg",
        "page": "https://www.clevelandart.org/art/1973.1018",
        "title": "《洛伦扎乔》",
        "author": "穆夏",
        "originalTitle": "Lorenzaccio",
        "artist": "穆夏 · 克利夫兰艺术博物馆",
        "credit": "Alphonse Mucha, 1896–1900, The Cleveland Museum of Art, The Harold T. Clark Educational Extension Fund, 1973.1018",
        "date": "1896–1900年",
        "note": "穆夏 《洛伦扎乔》 · 1896–1900年　比较人物、标题和底栏的高度。狭长版面里，文字本身也占据一块形状。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#594739",
          "#896F3A",
          "#958A6E",
          "#D5B892",
          "#DAC8AF"
        ]
      },
      {
        "file": "media/557/2.webp",
        "src": "media/557/2.webp",
        "small": "media/557/2-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1969.238/1969.238_print.jpg",
        "page": "https://www.clevelandart.org/art/1969.238",
        "title": "《装饰图案集·香豌豆》",
        "author": "穆夏",
        "originalTitle": "Documents Decoratifs:  Sweet Peas",
        "artist": "穆夏 · 克利夫兰艺术博物馆",
        "credit": "Alphonse Mucha, 1901–2, The Cleveland Museum of Art, Mr. and Mrs. Charles G. Prasse Collection, gift in honor of the fiftieth anniversary of The Print Club of Cleveland, 1969.238",
        "date": "1901–1902年",
        "note": "穆夏 《装饰图案集·香豌豆》 · 1901–1902年　先看完整植株，再沿右侧方格寻找同一种花被简化后的轮廓。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#917231",
          "#938C70",
          "#B1AB93",
          "#D0B68B",
          "#E3CBAD"
        ]
      }
    ]
  },
  {
    "id": 558,
    "slug": "zheng-banqiao",
    "cn": "郑板桥",
    "alias": "郑板桥 郑燮 Zheng Xie 扬州八怪 兰竹 竹石 墨竹 书法 中国画 国画 水墨 花鸟画 竹叶的起落",
    "focus": "竹叶的起落",
    "trait": "以书法笔势写兰竹，题字穿插枝叶。",
    "year": 1765,
    "desc": "同样是一片竹叶，落笔有轻重，收锋有快慢。几片相邻的叶子便有了不同方向。",
    "principle": "先看《竹石图》的竹竿，节与节之间略有角度变化。黑叶压在淡叶前面，穿插处出现小三角的空隙。四条屏把同样的笔法铺开，远处的竹林就像一层雾。",
    "practice": "用一笔画一叶，起笔轻、行笔按下、末端提起。先排三个深墨叶组，等纸干后再从空处穿过一组淡叶。",
    "tags": [
      "图形",
      "动态",
      "材质"
    ],
    "kind": "painting",
    "chapter": null,
    "decade": "清代 · 扬州",
    "group": "中国花鸟",
    "cover": 0,
    "prompt": "水墨竹石立轴，细长竹竿略弯，叶片成组向左下垂，浓墨近叶与淡墨远枝交错，嶙峋石棱用枯笔勾出，枝叶之间保留细小三角空隙。",
    "e": {
      "title": "Zheng Banqiao",
      "name": "Zheng Banqiao",
      "category": "清代 · 扬州",
      "body": [],
      "margin": []
    },
    "pics": [
      {
        "file": "media/558/0.webp",
        "src": "media/558/0.webp",
        "small": "media/558/0-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1982.54/1982.54_print.jpg",
        "page": "https://www.clevelandart.org/art/1982.54",
        "title": "《竹石图》",
        "author": "郑板桥",
        "originalTitle": "Bamboo and Rock",
        "artist": "郑板桥 · 克利夫兰艺术博物馆",
        "credit": "Zheng Xie, 1765, The Cleveland Museum of Art, Mr. and Mrs. William H. Marlatt Fund, 1982.54",
        "date": "1765年",
        "note": "郑板桥 《竹石图》 · 1765年　观察竹竿穿过石旁的几处交点，叶片收尖的方向和石头的直线正好错开。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#51514E",
          "#74736B",
          "#979388",
          "#BAB5A3",
          "#D8D0B8"
        ]
      },
      {
        "file": "media/558/1.webp",
        "src": "media/558/1.webp",
        "small": "media/558/1-small.webp",
        "image": "https://images.metmuseum.org/CRDImages/as/original/DP204895_CRD.jpg",
        "page": "https://www.metmuseum.org/art/collection/search/49244",
        "title": "《兰竹图》",
        "author": "郑板桥",
        "originalTitle": "Orchids and bamboo",
        "artist": "郑板桥 · 大都会艺术博物馆",
        "credit": "Zheng Xie, dated 1742, The Metropolitan Museum of Art, Edward Elliott Family Collection, Purchase, The Dillon Fund Gift, 1981, 1981.285.7",
        "date": "1742年",
        "note": "郑板桥 《兰竹图》 · 1742年　兰叶用长弧，竹叶用短撇。比较两种叶子从浓到淡的变化。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#534E4B",
          "#766E6A",
          "#978F89",
          "#B8AEA7",
          "#DAD0C8"
        ]
      },
      {
        "file": "media/558/2.webp",
        "src": "media/558/2.webp",
        "small": "media/558/2-small.webp",
        "image": "https://images.metmuseum.org/CRDImages/as/original/DT6515.jpg",
        "page": "https://www.metmuseum.org/art/collection/search/44620",
        "title": "《远山烟竹》",
        "author": "郑板桥",
        "originalTitle": "Misty Bamboo on a Distant Mountain",
        "artist": "郑板桥 · 大都会艺术博物馆",
        "credit": "Zheng Xie, dated 1753, The Metropolitan Museum of Art, From the P. Y. and Kinmay W. Tang Family Collection, Gift of Oscar L. Tang, 1990, 1990.322a–d",
        "date": "1753年",
        "note": "郑板桥 《远山烟竹》 · 1753年　四条屏并置。隔着几层浅墨竹影，寻找每屏里最靠前的一枝。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#171704",
          "#76756E",
          "#949290",
          "#B3B0B0",
          "#CCCACC"
        ]
      }
    ]
  },
  {
    "id": 559,
    "slug": "raphael",
    "cn": "拉斐尔",
    "alias": "拉斐尔 拉斐尔桑齐奥 Raffaello Sanzio 意大利 祭坛画 圣母 文艺复兴盛期 群像 构图 群像的共同中心",
    "focus": "群像的共同中心",
    "trait": "以比例、透视和呼应的姿态安排群像。",
    "year": 1504,
    "desc": "人物站在不同高度，视线和手势却聚在同一处。中间的台阶让层次一眼可辨。",
    "principle": "在祭坛画里，台阶与宝座先搭起稳定的垂直轴，两侧人物以相近的高度互相回应。细看头部倾角和手势，左右又各有差别。对照素描纸上的婴孩习作，可以看出姿态需要怎样反复调整。",
    "practice": "画五个简化人形，让中央人物高半个头。只转动其他人的肩膀和头部，试着把注意力带回中间。",
    "tags": [
      "空间",
      "图形",
      "色彩"
    ],
    "kind": "painting",
    "chapter": null,
    "decade": "文艺复兴",
    "group": "西方绘画",
    "cover": 0,
    "prompt": "意大利文艺复兴群像，正面阶梯式构图，中央坐像，两侧人物略向内倾，蓝红衣褶交替出现，背景拱门与浅色远山，明暗过渡柔和。",
    "e": {
      "title": "Raphael",
      "name": "Raphael",
      "category": "文艺复兴",
      "body": [],
      "margin": []
    },
    "pics": [
      {
        "file": "media/559/0.webp",
        "src": "media/559/0.webp",
        "small": "media/559/0-small.webp",
        "image": "https://collectionapi.metmuseum.org/api/collection/v1/iiif/437372/2352306/main-image",
        "page": "https://www.metmuseum.org/art/collection/search/437372",
        "title": "《圣母圣婴与众圣徒登座图》",
        "author": "拉斐尔",
        "originalTitle": "Madonna and Child Enthroned with Saints",
        "artist": "拉斐尔 · 大都会艺术博物馆",
        "credit": "Raphael, ca. 1504, The Metropolitan Museum of Art, Gift of J. Pierpont Morgan, 1916, 16.30ab",
        "date": "约1504年",
        "note": "拉斐尔 《圣母圣婴与众圣徒登座图》 · 约1504年　画面上方还有半圆形画段。比较上下两组人物分别怎样围绕中轴展开。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#191512",
          "#AC0D08",
          "#6E5331",
          "#626262",
          "#AF894F"
        ]
      },
      {
        "file": "media/559/1.webp",
        "src": "media/559/1.webp",
        "small": "media/559/1-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1978.37/1978.37_print.jpg",
        "page": "https://www.clevelandart.org/art/1978.37",
        "title": "《坐姿女子、儿童头像与婴孩习作》",
        "author": "拉斐尔",
        "originalTitle": "Studies of a Seated Female, Child's Head, and Three Studies of a Baby",
        "artist": "拉斐尔 · 克利夫兰艺术博物馆",
        "credit": "Raphael, c. 1507–8, The Cleveland Museum of Art, Purchase from the J. H. Wade Fund, 1978.37",
        "date": "约1507–1508年",
        "note": "拉斐尔 《坐姿女子、儿童头像与婴孩习作》 · 约1507–1508年　同一页上有几种扭转的姿态，注意肩膀和骨盆的方向如何错开。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#8C7867",
          "#CBAD99",
          "#D6B9A9",
          "#E3C5B6",
          "#F7ECDD"
        ]
      }
    ]
  },
  {
    "id": 560,
    "slug": "zhao-mengfu",
    "cn": "赵孟頫",
    "alias": "赵孟頫 赵孟俯 赵子昂 松雪道人 书画同源 复古 鞍马 平远 元代文人画 中国画 国画 水墨 山水画 中国水墨山水 从写字到写山",
    "focus": "从写字到写山",
    "trait": "用书法的提按转折写出树石骨架。",
    "year": 1310,
    "desc": "两株松树立在一端，水岸低低地向远处伸去。每一道转折都保留着运笔的痕迹。",
    "principle": "《双松平远图》中，空阔的水面让树干的提按格外显眼。沿山坡看，有些墨线一笔绵延，有些轻轻停住再接。换到人马题材，马背的长弧也能看出这种轻重变化。",
    "practice": "先写一行有转折和长横的字，再沿用相同的提按画松干和缓坡。最后只添一条浅岸，观察两株树的远近。",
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
    "prompt": "元代文人画横卷，双松偏在一端，松干以书法式提按转折，河岸低缓向远处延伸，淡墨勾坡，细小树丛断续，江面不着色。",
    "e": {
      "title": "Zhao Mengfu",
      "name": "Zhao Mengfu",
      "category": "元代",
      "body": [],
      "margin": []
    },
    "pics": [
      {
        "scroll": true,
        "file": "media/560/0.webp",
        "src": "media/560/0.webp",
        "small": "media/560/0-small.webp",
        "image": "https://images.metmuseum.org/CRDImages/as/original/DP153682.jpg",
        "page": "https://www.metmuseum.org/art/collection/search/40508",
        "title": "《双松平远图》",
        "author": "赵孟頫",
        "originalTitle": "Twin Pines, Level Distance",
        "artist": "赵孟頫 · 大都会艺术博物馆",
        "credit": "Zhao Mengfu, ca. 1310, The Metropolitan Museum of Art, Ex coll. C. C. Wang Family, Gift of The Dillon Fund, 1973, 1973.120.5",
        "date": "约1310年",
        "note": "赵孟頫 《双松平远图》 · 约1310年　从双松粗细不同的树干开始，沿低平的岸线横向读完整个画段。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#8D7456",
          "#AA9272",
          "#CEB695",
          "#E6CEA9",
          "#F3E3C2"
        ]
      },
      {
        "file": "media/560/1.webp",
        "src": "media/560/1.webp",
        "small": "media/560/1-small.webp",
        "image": "https://images.metmuseum.org/CRDImages/as/original/DP213981_CRD.jpg",
        "page": "https://www.metmuseum.org/art/collection/search/40507",
        "title": "《人马图卷·局部》",
        "author": "赵孟頫、赵雍、赵麟",
        "originalTitle": "Grooms and horses",
        "artist": "赵孟頫、赵雍、赵麟 · 大都会艺术博物馆",
        "credit": "Zhao Mengfu, Zhao Yong and Zhao Lin, dated 1296 and 1359, The Metropolitan Museum of Art, Gift of John M. Crawford Jr., 1988, 1988.135",
        "date": "1296年、1359年",
        "note": "赵孟頫、赵雍、赵麟 《人马图卷·局部》 · 1296年、1359年　馆方列赵孟頫、赵雍、赵麟三代为合卷作者。此处对照马背的长线与人物衣纹。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#584E46",
          "#8F7B6B",
          "#B09A85",
          "#BBA790",
          "#C6B098"
        ]
      }
    ]
  },
  {
    "id": 561,
    "slug": "manet",
    "cn": "马奈",
    "alias": "马奈 爱德华马奈 马内 法国 现代主义 肖像 油画 海景 黑色 用黑色分出层次",
    "focus": "用黑色分出层次",
    "trait": "用大块明暗和鲜明轮廓描绘当代生活。",
    "year": 1872,
    "desc": "帽子和衣服都很深，仍能从一两笔暖褐和灰白里分清羽毛、毛皮与面纱。",
    "principle": "看莫里索的肖像，深色连成一片，脸旁几笔突然变亮。换到海上，马奈又把船帆收成深色小三角，用零散的白笔提示浪尖。两幅画都把最清楚的边缘集中在少数位置。",
    "practice": "找一件黑外套，限制自己只用黑、赭、白三色。把衣服概括成一个大轮廓，再加五笔反光交代材质。",
    "tags": [
      "光影",
      "图形",
      "色彩"
    ],
    "kind": "painting",
    "chapter": null,
    "decade": "法国现代绘画",
    "group": "西方绘画",
    "cover": 0,
    "prompt": "十九世纪巴黎半身肖像，深褐底色，黑色帽饰与毛皮围成大块暗面，面颊留暖光，几道灰白短笔提示羽毛和面纱，边缘简洁。",
    "e": {
      "title": "Édouard Manet",
      "name": "Édouard Manet",
      "category": "法国现代绘画",
      "body": [],
      "margin": []
    },
    "pics": [
      {
        "file": "media/561/0.webp",
        "src": "media/561/0.webp",
        "small": "media/561/0-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1958.34/1958.34_print.jpg",
        "page": "https://www.clevelandart.org/art/1958.34",
        "title": "《持暖手筒的贝尔特·莫里索》",
        "author": "马奈",
        "originalTitle": "Berthe Morisot with a Muff",
        "artist": "马奈 · 克利夫兰艺术博物馆",
        "credit": "Édouard Manet, c. 1871–72, The Cleveland Museum of Art, Bequest of Leonard C. Hanna Jr., 1958.34",
        "date": "约1871–1872年",
        "note": "马奈 《持暖手筒的贝尔特·莫里索》 · 约1871–1872年　沿帽檐、脸颊和手套看，最亮的几笔把大块暗色分开。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#171210",
          "#372717",
          "#6A5435",
          "#8A7451",
          "#AC9068"
        ]
      },
      {
        "file": "media/561/1.webp",
        "src": "media/561/1.webp",
        "small": "media/561/1-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1940.534/1940.534_print.jpg",
        "page": "https://www.clevelandart.org/art/1940.534",
        "title": "《滨海贝尔克的船只》",
        "author": "马奈",
        "originalTitle": "Boats at Berck-sur-Mer",
        "artist": "马奈 · 克利夫兰艺术博物馆",
        "credit": "Édouard Manet, 1873, The Cleveland Museum of Art, Purchase from the J. H. Wade Fund, 1940.534",
        "date": "1873年",
        "note": "马奈 《滨海贝尔克的船只》 · 1873年　近处三角帆更大，远处帆影挤成一线。水面几道白色短笔带出了风。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#32291B",
          "#38524A",
          "#506756",
          "#757973",
          "#908E88"
        ]
      }
    ]
  },
  {
    "id": 562,
    "slug": "jin-nong",
    "cn": "金农",
    "alias": "金农 冬心 扬州八怪 墨梅 梅花 古拙 金石 写意 中国画 国画 水墨 花鸟画 老干与细花",
    "focus": "老干与细花",
    "trait": "金石般的笔线把题字与梅枝连在一起。",
    "year": 1757,
    "desc": "老枝像一块裂开的干墨，花朵却由细细的圆圈围出。看粗细变化最突然的地方。",
    "principle": "《梅花册》里，粗枝从纸边伸进来，分叉处的墨常常连成块。细枝绕出大小不同的空格，花朵就散落其中。换成立轴，枝条之间的间隔变得更大，眼睛会跟着一根长枝向上走。",
    "practice": "用侧锋拖出两段枯枝，换笔尖勾七朵梅花。让三朵挤在一处，其余分开，试着让花与花之间的空隙各不相同。",
    "tags": [
      "图形",
      "材质",
      "空间"
    ],
    "kind": "painting",
    "chapter": null,
    "decade": "清代 · 扬州",
    "group": "中国花鸟",
    "cover": 0,
    "prompt": "浅米色纸本墨梅，粗老枝干从画外斜入，枯笔留出断续纹理，细枝穿插，淡墨圈出疏密不等的梅瓣，浓墨轻点花心。",
    "e": {
      "title": "Jin Nong",
      "name": "Jin Nong",
      "category": "清代 · 扬州",
      "body": [],
      "margin": []
    },
    "pics": [
      {
        "file": "media/562/0.webp",
        "src": "media/562/0.webp",
        "small": "media/562/0-small.webp",
        "image": "https://images.metmuseum.org/CRDImages/as/original/DP160540.jpg",
        "page": "https://www.metmuseum.org/art/collection/search/36432",
        "title": "《梅花册·一开》",
        "author": "金农",
        "originalTitle": "Plum blossoms",
        "artist": "金农 · 大都会艺术博物馆",
        "credit": "Jin Nong, dated 1757, The Metropolitan Museum of Art, Edward Elliott Family Collection, Gift of Douglas Dillon, 1986, 1986.495a–l",
        "date": "1757年",
        "note": "金农 《梅花册·一开》 · 1757年　老枝从左边压入画幅，梅花在枝条转弯处密集，越接近末梢越疏。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#787068",
          "#9A8F85",
          "#B4A79A",
          "#D9C7B5",
          "#EFD9C4"
        ]
      },
      {
        "file": "media/562/1.webp",
        "src": "media/562/1.webp",
        "small": "media/562/1-small.webp",
        "image": "https://images.metmuseum.org/CRDImages/as/original/DP-32591-002.jpg",
        "page": "https://www.metmuseum.org/art/collection/search/49243",
        "title": "《梅花图》",
        "author": "金农",
        "originalTitle": "Blossoming plum",
        "artist": "金农 · 大都会艺术博物馆",
        "credit": "Jin Nong, dated 1759, The Metropolitan Museum of Art, Bequest of John M. Crawford Jr., 1988, 1989.363.160",
        "date": "1759年",
        "note": "金农 《梅花图》 · 1759年　把目光从下方的粗根移到顶部的细枝，比较左右两侧留白的宽窄。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#0F0D0E",
          "#958876",
          "#C8B59A",
          "#DACBB0",
          "#F4E5CB"
        ]
      },
      {
        "file": "media/562/2.webp",
        "src": "media/562/2.webp",
        "small": "media/562/2-small.webp",
        "image": "https://images.metmuseum.org/CRDImages/as/original/DT4237.jpg",
        "page": "https://www.metmuseum.org/art/collection/search/39764",
        "title": "《墨戏册·一开》",
        "author": "金农",
        "originalTitle": "Ink Play",
        "artist": "金农 · 大都会艺术博物馆",
        "credit": "Jin Nong, dated 1754, The Metropolitan Museum of Art, Gift of Mr. and Mrs. Wan-go H. C. Weng, 1997, 1997.439a–m",
        "date": "1754年",
        "note": "金农 《墨戏册·一开》 · 1754年　换成人物题材，头顶横过的一根细枝替大片空白划出了上沿。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#706958",
          "#938A74",
          "#B7AE91",
          "#D7C9AF",
          "#F5EFE6"
        ]
      }
    ]
  },
  {
    "id": 563,
    "slug": "morisot",
    "cn": "贝尔特·莫里索",
    "alias": "贝尔特·莫里索 莫里索 莫莉索 摩里索 法国 女画家 水彩 印象主义 户外 写生 浅色里的空气",
    "focus": "浅色里的空气",
    "trait": "轻快的碎笔让室内也有流动的光。",
    "year": 1873,
    "desc": "白裙上掺着草地的绿和天空的灰，裙边有几处几乎和周围的光混在一起。",
    "principle": "把《阅读》缩小，先看白裙占多大面积。靠近后，衣褶只是几组快速落下的触笔。水彩中的窗框更轻，人物周围留出的纸白直接成了透过窗子的日光。",
    "practice": "让一块白布挨着绿植，记录白布上三种不同的冷暖变化。只把一处转折画清楚，其他边缘交给背景。",
    "tags": [
      "色彩",
      "光影",
      "动态"
    ],
    "kind": "painting",
    "chapter": null,
    "decade": "印象派",
    "group": "西方绘画",
    "cover": 0,
    "prompt": "夏日草地上的阅读者，白裙铺成开阔三角形，灰绿反光与淡粉笔触交错，远景柔和，衣摆边缘融入草色，保留迅速扫过的油画笔痕。",
    "e": {
      "title": "Berthe Morisot",
      "name": "Berthe Morisot",
      "category": "印象派",
      "body": [],
      "margin": []
    },
    "pics": [
      {
        "file": "media/563/0.webp",
        "src": "media/563/0.webp",
        "small": "media/563/0-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1950.89/1950.89_print.jpg",
        "page": "https://www.clevelandart.org/art/1950.89",
        "title": "《阅读》",
        "author": "贝尔特·莫里索",
        "originalTitle": "Reading",
        "artist": "贝尔特·莫里索 · 克利夫兰艺术博物馆",
        "credit": "Berthe Morisot, 1873, The Cleveland Museum of Art, Gift of the Hanna Fund, 1950.89",
        "date": "1873年",
        "note": "贝尔特·莫里索 《阅读》 · 1873年　从帽檐下的小片阴影看到铺开的白裙，留意裙上哪些颜色也出现在草地里。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#475B45",
          "#6A6F58",
          "#8E8B71",
          "#B5B2AE",
          "#CDCED0"
        ]
      },
      {
        "file": "media/563/1.webp",
        "src": "media/563/1.webp",
        "small": "media/563/1-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/2025.209/2025.209_print.jpg",
        "page": "https://www.clevelandart.org/art/2025.209",
        "title": "《窗边缝纫》",
        "author": "贝尔特·莫里索",
        "originalTitle": "Sewing near the Window",
        "artist": "贝尔特·莫里索 · 克利夫兰艺术博物馆",
        "credit": "Berthe Morisot, about 1885, The Cleveland Museum of Art, Sundry Art - Miscellaneous Fund, 2025.209",
        "date": "约1885年",
        "note": "贝尔特·莫里索 《窗边缝纫》 · 约1885年　水彩很薄，窗边的纸白同时照亮了人物的侧脸和手。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#504F50",
          "#919490",
          "#B6B3AD",
          "#D5CBB4",
          "#E2D7CA"
        ]
      }
    ]
  },
  {
    "id": 564,
    "slug": "ma-lin",
    "cn": "马麟",
    "alias": "马麟 宋画 册页 院体画 云气 雁群 南宋山水 诗意 中国画 国画 水墨 山水画 中国水墨山水 一笔之外的视线",
    "focus": "一笔之外的视线",
    "trait": "近景细密，远景淡入一片水天。",
    "year": 1256,
    "desc": "人只占画面很小一角，他看向哪里，哪里就有了分量。",
    "principle": "《坐看云起图》里，人物和近坡集中在圆形画面的下方，云气向上展开。《春郊回雁图》则把行人换到右下角，远山和飞雁拉开了斜向距离。空处有了明确的观看方向。",
    "practice": "在方纸和圆纸上各画一小段近岸和一个人，顺着他的视线放一只远雁。改变雁的位置，比较空白的形状。",
    "tags": [
      "空间",
      "光影",
      "图形"
    ],
    "kind": "painting",
    "chapter": null,
    "decade": "南宋",
    "group": "中国山水",
    "cover": 0,
    "prompt": "南宋绢本小景，云雾占满远处，一位持杖行人立在右下水岸，极淡远峰从雾中露出，天际两只归雁，近坡只用数笔重墨。",
    "e": {
      "title": "Ma Lin",
      "name": "Ma Lin",
      "category": "南宋",
      "body": [],
      "margin": []
    },
    "pics": [
      {
        "file": "media/564/0.webp",
        "src": "media/564/0.webp",
        "small": "media/564/0-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1961.421.1/1961.421.1_print.jpg",
        "page": "https://www.clevelandart.org/art/1961.421.1",
        "title": "《坐看云起图》",
        "author": "马麟",
        "originalTitle": "Scholar Reclining and Watching Rising Clouds, Poem by Wang Wei",
        "artist": "马麟 · 克利夫兰艺术博物馆",
        "credit": "Ma Lin, c. 1256, The Cleveland Museum of Art, John L. Severance Fund, 1961.421.1",
        "date": "约1256年",
        "note": "马麟 《坐看云起图》 · 约1256年　圆形画幅里，目光从左下方的人物越过水面，停在一抹若隐若现的云影上。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#4F463B",
          "#91795A",
          "#A78B67",
          "#CBB295",
          "#DED4C4"
        ]
      },
      {
        "file": "media/564/1.webp",
        "src": "media/564/1.webp",
        "small": "media/564/1-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1952.285/1952.285_print.jpg",
        "page": "https://www.clevelandart.org/art/1952.285",
        "title": "《春郊回雁图》",
        "author": "马麟",
        "originalTitle": "Landscape with Flying Geese",
        "artist": "马麟 · 克利夫兰艺术博物馆",
        "credit": "Ma Lin, mid-1200s, The Cleveland Museum of Art, John L. Severance Fund, 1952.285",
        "date": "13世纪中叶",
        "note": "马麟 《春郊回雁图》 · 13世纪中叶　靠右的小径有几次折转，行人的手杖和远处雁影提示了观看方向。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#574839",
          "#92744F",
          "#AC9272",
          "#B9B5B0",
          "#E3DDD1"
        ]
      }
    ]
  },
  {
    "id": 565,
    "slug": "durer",
    "cn": "丢勒",
    "alias": "丢勒 阿尔布雷希特丢勒 杜勒 德国 铜版画 版画 排线 雕刻 干刻 素描 排线织出的明暗",
    "focus": "排线织出的明暗",
    "trait": "用细密排线刻出体积、光泽与纹理。",
    "year": 1514,
    "desc": "石面、翅膀和金属球都由黑线画成，线的疏密和转向让它们有了不同的质感。",
    "principle": "《忧郁 I》里，线组随着球面弯曲，却在石块的棱上突然换向。再看干刻的圣杰罗姆，线边更绒、更软。两种刻法给阴影带来了不同的边缘。",
    "practice": "用一支细黑笔画球、方石和羽毛。笔尖粗细不变，只靠线距、交叉次数和方向区分三种表面。",
    "tags": [
      "印刷",
      "图形",
      "光影"
    ],
    "kind": "painting",
    "chapter": null,
    "decade": "北方文艺复兴",
    "group": "西方绘画",
    "cover": 0,
    "prompt": "黑白铜版画静物，石质多面体、球和木尺靠窗排列，细密弧形排线包住球面，石块转折处线组换向，亮部保留纸白，暗部多层交叉。",
    "e": {
      "title": "Albrecht Dürer",
      "name": "Albrecht Dürer",
      "category": "北方文艺复兴",
      "body": [],
      "margin": []
    },
    "pics": [
      {
        "file": "media/565/0.webp",
        "src": "media/565/0.webp",
        "small": "media/565/0-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1926.211/1926.211_print.jpg",
        "page": "https://www.clevelandart.org/art/1926.211",
        "title": "《忧郁 I》",
        "author": "丢勒",
        "originalTitle": "Melencolia I",
        "artist": "丢勒 · 克利夫兰艺术博物馆",
        "credit": "Albrecht Dürer, 1514, The Cleveland Museum of Art, Gift of Leonard C. Hanna Jr., in memory of Ralph King, 1926.211",
        "date": "1514年",
        "note": "丢勒 《忧郁 I》 · 1514年　把左下方的球和上方的多面体放大，比较阴影中线条的弧度。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#35322E",
          "#55504B",
          "#756F68",
          "#B8B0A6",
          "#E9E7E5"
        ]
      },
      {
        "file": "media/565/1.webp",
        "src": "media/565/1.webp",
        "small": "media/565/1-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1925.72/1925.72_print.jpg",
        "page": "https://www.clevelandart.org/art/1925.72",
        "title": "《截枝柳旁的圣杰罗姆》",
        "author": "丢勒",
        "originalTitle": "St. Jerome Seated near a Pollard Willow",
        "artist": "丢勒 · 克利夫兰艺术博物馆",
        "credit": "Albrecht Dürer, 1512, The Cleveland Museum of Art, Gift of Ralph King, 1925.72",
        "date": "1512年",
        "note": "丢勒 《截枝柳旁的圣杰罗姆》 · 1512年　干刻线带有柔软的毛边，注意树皮深处与远方石壁的线距。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#575047",
          "#918678",
          "#B4A898",
          "#D7CAB8",
          "#FDF8EB"
        ]
      }
    ]
  },
  {
    "id": 566,
    "slug": "gong-xian",
    "cn": "龚贤",
    "alias": "龚贤 金陵八家 积墨 黑龚 白龚 江南 山水 明暗 中国画 国画 水墨 山水画 中国水墨山水 积墨里的亮面",
    "focus": "积墨里的亮面",
    "trait": "山林层层积墨，水面越衬越亮。",
    "year": 1675,
    "desc": "看最深的树丛里还有没有层次，再看水面最亮的一道白是怎样被两岸夹出来的。",
    "principle": "龚贤画近树时，墨点和短笔一层压着一层，枝干间仍留有细孔。《水乡清夏图》的远岸只用几排淡点。换到立轴，积墨沿山体转折，石面便有了朝向。",
    "practice": "同一段坡石画三遍。每次等前一层干透，下一层只覆盖其中一半。始终不碰最亮的一角，比较三层的通透感。",
    "tags": [
      "光影",
      "空间",
      "材质"
    ],
    "kind": "painting",
    "chapter": null,
    "decade": "清代 · 金陵",
    "group": "中国山水",
    "cover": 0,
    "prompt": "江南水乡水墨册页，浓墨短点层叠成树丛，树下露出白墙，数道灰岸横向错开，远林逐层变薄，水面保留明亮纸色。",
    "e": {
      "title": "Gong Xian",
      "name": "Gong Xian",
      "category": "清代 · 金陵",
      "body": [],
      "margin": []
    },
    "pics": [
      {
        "file": "media/566/0.webp",
        "src": "media/566/0.webp",
        "small": "media/566/0-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1970.19/1970.19_print.jpg",
        "page": "https://www.clevelandart.org/art/1970.19",
        "title": "《水乡清夏图》",
        "author": "龚贤",
        "originalTitle": "Summer in the Water Country",
        "artist": "龚贤 · 克利夫兰艺术博物馆",
        "credit": "Gong Xian, 1670s, The Cleveland Museum of Art, Andrew R. and Martha Holden Jennings Fund, 1970.19",
        "date": "1670年代",
        "note": "龚贤 《水乡清夏图》 · 1670年代　从下往上数一数水岸。近树成团，远树逐渐缩成一排小点。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#574C48",
          "#88786B",
          "#B9A692",
          "#E5D2BB",
          "#F9F0E4"
        ]
      },
      {
        "file": "media/566/1.webp",
        "src": "media/566/1.webp",
        "small": "media/566/1-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1969.123/1969.123_print.jpg",
        "page": "https://www.clevelandart.org/art/1969.123",
        "title": "《仿董巨山水图》",
        "author": "龚贤",
        "originalTitle": "Landscape in the Style of Dong Yuan and Juran",
        "artist": "龚贤 · 克利夫兰艺术博物馆",
        "credit": "Gong Xian, c. 1650, The Cleveland Museum of Art, Andrew R. and Martha Holden Jennings Fund, 1969.123",
        "date": "约1650年",
        "note": "龚贤 《仿董巨山水图》 · 约1650年　狭长山体中有一条忽明忽暗的通路，沿它寻找岩面转折。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#554B3C",
          "#685844",
          "#78644A",
          "#877051",
          "#D4C6A6"
        ]
      }
    ]
  },
  {
    "id": 567,
    "slug": "sargent",
    "cn": "约翰·辛格·萨金特",
    "alias": "约翰·辛格·萨金特 萨金特 萨金特水彩 美国 肖像 风景 写生 油画 水彩 几笔交代一片强光",
    "focus": "几笔交代一片强光",
    "trait": "抓准大块明暗，寥寥几笔交代质感。",
    "year": 1911,
    "desc": "白墙、衣料和山顶都有很亮的地方。旁边那块阴影的形状，决定了它们像什么。",
    "principle": "萨金特在山村水彩中用大的冷暖块面交代屋顶朝向，亮处能看到纸底。回到油画肖像，礼服上的亮色笔触沿衣料转折。比较两种材料，看他把哪些细节交给了眼睛补足。",
    "practice": "用平刷画一座阳光下的小屋。先留白，再一次铺完屋檐下的阴影，最后只用三笔交代门窗。",
    "tags": [
      "光影",
      "材质",
      "色彩"
    ],
    "kind": "painting",
    "chapter": null,
    "decade": "写实绘画",
    "group": "西方绘画",
    "cover": 0,
    "prompt": "强烈日照下的山村水彩，绿坡旁的屋顶以赭红和冷灰大笔铺开，墙与云保留纸白，檐下蓝紫阴影形状明确，少量细线点出木梁。",
    "e": {
      "title": "John Singer Sargent",
      "name": "John Singer Sargent",
      "category": "写实绘画",
      "body": [],
      "margin": []
    },
    "pics": [
      {
        "file": "media/567/0.webp",
        "src": "media/567/0.webp",
        "small": "media/567/0-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1921.1734/1921.1734_print.jpg",
        "page": "https://www.clevelandart.org/art/1921.1734",
        "title": "《奥地利蒂罗尔山区》",
        "author": "约翰·辛格·萨金特",
        "originalTitle": "In Austrian Tyrol",
        "artist": "约翰·辛格·萨金特 · 克利夫兰艺术博物馆",
        "credit": "John Singer Sargent, 1911, The Cleveland Museum of Art, Hinman B. Hurlbut Collection, 1921.1734",
        "date": "1911年",
        "note": "约翰·辛格·萨金特 《奥地利蒂罗尔山区》 · 1911年　近处屋顶呈一组倾斜色面，远坡却连成整片绿。比较两处用笔的宽窄。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#707150",
          "#8F916D",
          "#76A5C5",
          "#AEAB90",
          "#F5F1EE"
        ]
      },
      {
        "file": "media/567/1.webp",
        "src": "media/567/1.webp",
        "small": "media/567/1-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1998.168/1998.168_print.jpg",
        "page": "https://www.clevelandart.org/art/1998.168",
        "title": "《莉萨·科尔特·柯蒂斯肖像》",
        "author": "约翰·辛格·萨金特",
        "originalTitle": "Portrait of Lisa Colt Curtis",
        "artist": "约翰·辛格·萨金特 · 克利夫兰艺术博物馆",
        "credit": "John Singer Sargent, 1898, The Cleveland Museum of Art, Leonard C. Hanna Jr. Fund, 1998.168",
        "date": "1898年",
        "note": "约翰·辛格·萨金特 《莉萨·科尔特·柯蒂斯肖像》 · 1898年　长礼服的亮面由几道长笔牵引，脸部五官的笔触则短得多。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#2E2619",
          "#473829",
          "#6A5437",
          "#8C7350",
          "#AA9171"
        ]
      },
      {
        "file": "media/567/2.webp",
        "src": "media/567/2.webp",
        "small": "media/567/2-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1946.293/1946.293_print.jpg",
        "page": "https://www.clevelandart.org/art/1946.293",
        "title": "《庭院》",
        "author": "约翰·辛格·萨金特",
        "originalTitle": "The Patio",
        "artist": "约翰·辛格·萨金特 · 克利夫兰艺术博物馆",
        "credit": "John Singer Sargent, 1908, The Cleveland Museum of Art, In memory of Ralph King, gift of Mrs. Ralph King; Ralph T. Woods, Charles G. King; and Frances King Schafer, 1946.293",
        "date": "1908年",
        "note": "约翰·辛格·萨金特 《庭院》 · 1908年　柱子与走廊投影层层后退。右侧墙上的光留出了大块干净的纸色。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#38332C",
          "#8D6F54",
          "#AC9275",
          "#CEB492",
          "#FAF5E7"
        ]
      }
    ]
  },
  {
    "id": 568,
    "slug": "qiu-ying",
    "cn": "仇英",
    "alias": "仇英 吴门四家 工笔 仕女 园林 界画 叙事 人物画 中国画 国画 水墨 人物画 人物画 器物也在讲故事",
    "focus": "器物也在讲故事",
    "trait": "以工细设色描绘园林中的文人雅事。",
    "year": 1543,
    "desc": "桌上纸砚、执笔的手、旁边等候的人，一件件看过去，故事才完整。",
    "principle": "《赵孟頫写经换茶图》把活动放在树石围成的一小片平地上。桌边的几根直线很稳，和衣袖、松枝的曲线分得清楚。细节最密的地方，恰好围住执笔人的动作。",
    "practice": "画两人在院中交换一件物品。先只排一张桌、两双手和物品，再补树与台阶，检查旁人能否一眼看懂动作。",
    "tags": [
      "空间",
      "图形",
      "色彩"
    ],
    "kind": "painting",
    "chapter": null,
    "decade": "明代 · 吴门",
    "group": "中国人物",
    "cover": 0,
    "prompt": "明代工笔人物横卷，松荫下的书案摆有纸笔砚台，执笔人与来客相对而坐，衣纹细劲，直线勾出桌角，石青与浅赭薄染庭院。",
    "e": {
      "title": "Qiu Ying",
      "name": "Qiu Ying",
      "category": "明代 · 吴门",
      "body": [],
      "margin": []
    },
    "pics": [
      {
        "scroll": true,
        "file": "media/568/0.webp",
        "src": "media/568/0.webp",
        "small": "media/568/0-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1963.102/1963.102_print.jpg",
        "page": "https://www.clevelandart.org/art/1963.102",
        "title": "《赵孟頫写经换茶图》",
        "author": "仇英",
        "originalTitle": "Zhao Mengfu Writing the Heart (Hridaya) Sutra in Exchange for Tea",
        "artist": "仇英 · 克利夫兰艺术博物馆",
        "credit": "Qiu Ying, 1542–43, The Cleveland Museum of Art, John L. Severance Fund, 1963.102",
        "date": "1542–1543年",
        "note": "仇英 《赵孟頫写经换茶图》 · 1542–1543年　从画段的桌面寻找纸、墨和笔，留意两侧树干怎样把场景合拢。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#766653",
          "#8F7B65",
          "#AB845C",
          "#AE9371",
          "#BAA48B"
        ]
      },
      {
        "file": "media/568/1.webp",
        "src": "media/568/1.webp",
        "small": "media/568/1-small.webp",
        "image": "https://collectionapi.metmuseum.org/api/collection/v1/iiif/36013/1868695/main-image",
        "page": "https://www.metmuseum.org/art/collection/search/36013",
        "title": "《竹林仕女图》",
        "author": "传仇英",
        "originalTitle": "Lady in a bamboo grove",
        "artist": "传仇英 · 大都会艺术博物馆",
        "credit": "Attributed to Qiu Ying, Ming dynasty (1368–1644), The Metropolitan Museum of Art, John Stewart Kennedy Fund, 1913, 13.220.15",
        "date": "明代",
        "note": "传仇英 《竹林仕女图》 · 明代　大都会艺术博物馆标为传仇英作。竹叶细密，人物周围特意空出一圈浅色。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#121011",
          "#433C35",
          "#926D46",
          "#A7794B",
          "#DAC9AE"
        ]
      }
    ]
  },
  {
    "id": 569,
    "slug": "munch",
    "cn": "蒙克",
    "alias": "蒙克 爱德华蒙克 蒙克 挪威 表现主义 木刻 蚀刻 情绪 孤独 让岸线带出情绪",
    "focus": "让岸线带出情绪",
    "trait": "让变形的线条与色带传达内心感受。",
    "year": 1896,
    "desc": "低头的人几乎一动不动，身后的海岸线却一圈圈向远处弯去。",
    "principle": "《忧郁 I》把脸推到近处，弯曲的海岸与人物肩线互相呼应，木纹还在色层里延续。另一张夏夜版画让树干平行直立，人物被夹在重复的竖线之间，气氛随之改变。",
    "practice": "用同一个低头侧影画两张小稿。一张在身后画长弧水岸，一张换成笔直树干。用相同明度比较两种空间感。",
    "tags": [
      "图形",
      "动态",
      "印刷"
    ],
    "kind": "painting",
    "chapter": null,
    "decade": "象征主义",
    "group": "西方绘画",
    "cover": 0,
    "prompt": "木刻风格的黄昏海湾，近景人物托腮低头，海岸沿肩线蜿蜒，深蓝与紫褐大色带被一线苍白天光隔开，保留木板纹理。",
    "e": {
      "title": "Edvard Munch",
      "name": "Edvard Munch",
      "category": "象征主义",
      "body": [],
      "margin": []
    },
    "pics": [
      {
        "file": "media/569/0.webp",
        "src": "media/569/0.webp",
        "small": "media/569/0-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1959.82/1959.82_print.jpg",
        "page": "https://www.clevelandart.org/art/1959.82",
        "title": "《夜晚，忧郁 I》",
        "author": "蒙克",
        "originalTitle": "Evening, Melancholy I",
        "artist": "蒙克 · 克利夫兰艺术博物馆",
        "credit": "Edvard Munch, 1896, The Cleveland Museum of Art, Gift of Mrs. Clive Runnels in memory of Leonard C. Hanna Jr., 1959.82",
        "date": "1896年",
        "note": "蒙克 《夜晚，忧郁 I》 · 1896年　手工着色木刻。人物下垂的头与身后起伏的岸线之间，夹着一条深色带。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#353136",
          "#514C4B",
          "#707169",
          "#B8A88F",
          "#FDF8E9"
        ]
      },
      {
        "file": "media/569/1.webp",
        "src": "media/569/1.webp",
        "small": "media/569/1-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1986.17/1986.17_print.jpg",
        "page": "https://www.clevelandart.org/art/1986.17",
        "title": "《夏夜（声音）》",
        "author": "蒙克",
        "originalTitle": "Summer Night  (The Voice)",
        "artist": "蒙克 · 克利夫兰艺术博物馆",
        "credit": "Edvard Munch, 1895, The Cleveland Museum of Art, Dudley P. Allen Fund, 1986.17",
        "date": "1895年",
        "note": "蒙克 《夏夜（声音）》 · 1895年　竖直树干一再出现，中间的人物正面站立，身后的水面只占窄窄一段。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#918878",
          "#B7AA97",
          "#C9BAA6",
          "#D7C7B1",
          "#E8D8C4"
        ]
      }
    ]
  },
  {
    "id": 570,
    "slug": "wang-mian",
    "cn": "王冕",
    "alias": "王冕 墨梅 梅花 元代文人画 竹斋 墨色 中国画 国画 水墨 花鸟画 沿树干读曲线",
    "focus": "沿树干读曲线",
    "trait": "用墨色深浅写梅花，借花寄托品格。",
    "year": 1350,
    "desc": "一段粗干向上拧转，忽然分出许多极细的枝。梅树的力量藏在这些转弯里。",
    "principle": "先忽略花点，看树干怎样在立轴里左右摆动。短枝从外弯处伸出，又在空处互相呼应。再看彭勖的墨梅，枝干从画幅上方垂下，同样的线条有了相反的重心。",
    "practice": "不用花朵，先画一根有三次转向的主干。每处转弯只出一根细枝，最后用五六个浅圈提示花的位置。",
    "tags": [
      "图形",
      "材质",
      "空间"
    ],
    "kind": "painting",
    "chapter": null,
    "decade": "元代",
    "group": "中国花鸟",
    "cover": 0,
    "prompt": "绢本墨梅立轴，老干从下方曲折上行，根部施深墨，侧枝由粗而细向空中散开，疏花以浅线勾瓣，月色朦胧。",
    "e": {
      "title": "Wang Mian",
      "name": "Wang Mian",
      "category": "元代",
      "body": [],
      "margin": []
    },
    "pics": [
      {
        "file": "media/570/0.webp",
        "src": "media/570/0.webp",
        "small": "media/570/0-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1974.26/1974.26_print.jpg",
        "page": "https://www.clevelandart.org/art/1974.26",
        "title": "《月下梅花图》",
        "author": "王冕",
        "originalTitle": "A Prunus in the Moonlight",
        "artist": "王冕 · 克利夫兰艺术博物馆",
        "credit": "Wang Mian, 1300s, The Cleveland Museum of Art, Leonard C. Hanna Jr. Fund, 1974.26",
        "date": "14世纪",
        "note": "王冕 《月下梅花图》 · 14世纪　从树根往上看，枝干越往高处越轻，周围的绢色越显宽阔。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#534B3D",
          "#7A6449",
          "#947550",
          "#B19166",
          "#D3B588"
        ]
      },
      {
        "file": "media/570/1.webp",
        "src": "media/570/1.webp",
        "small": "media/570/1-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1970.80/1970.80_print.jpg",
        "page": "https://www.clevelandart.org/art/1970.80",
        "title": "《墨梅图》",
        "author": "彭勖",
        "originalTitle": "Ink Plum",
        "artist": "彭勖 · 克利夫兰艺术博物馆",
        "credit": "Peng Xu, late 1400s–early 1500s, The Cleveland Museum of Art, John L. Severance Fund, 1970.80",
        "date": "15世纪末至16世纪初",
        "note": "彭勖 《墨梅图》 · 15世纪末至16世纪初　另选明代彭勖作对照。枝条从上方垂落，最重的墨也随之移到上沿。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#515145",
          "#937950",
          "#6F9090",
          "#AC9167",
          "#E7C892"
        ]
      }
    ]
  },
  {
    "id": 571,
    "slug": "klee",
    "cn": "保罗·克利",
    "alias": "保罗·克利 克利 包豪斯 抽象 几何 符号 水彩 色面 线条 从几何形里找人",
    "focus": "从几何形里找人",
    "trait": "把人物与动作简化成线条和几何符号。",
    "year": 1923,
    "desc": "圆点、半月和小三角先组成一片色彩，盯久一点，面孔和身体才浮出来。",
    "principle": "《雪中狂欢节》里，相邻的杂耍者可以共用一块形状。看《走钢丝的人》，支架和人物又被连成细长的线网。两幅作品都让眼睛在“一个人”和“几根线”之间来回切换。",
    "practice": "画九块相邻的透明色面，把其中两块共用的一条边想成侧脸。只添五个点和三根线，让另一张脸出现。",
    "tags": [
      "图形",
      "色彩",
      "动态"
    ],
    "kind": "painting",
    "chapter": null,
    "decade": "现代主义",
    "group": "西方绘画",
    "cover": 0,
    "prompt": "浅灰水彩底上散布半月、圆点、三角与透明小方块，两位杂耍者共用一段身体轮廓，黑色细线牵出手脚，局部酒红和群青点亮画面。",
    "e": {
      "title": "Paul Klee",
      "name": "Paul Klee",
      "category": "现代主义",
      "body": [],
      "margin": []
    },
    "pics": [
      {
        "file": "media/571/0.webp",
        "src": "media/571/0.webp",
        "small": "media/571/0-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1969.46/1969.46_print.jpg",
        "page": "https://www.clevelandart.org/art/1969.46",
        "title": "《雪中狂欢节》",
        "author": "保罗·克利",
        "originalTitle": "Carnival in the Snow",
        "artist": "保罗·克利 · 克利夫兰艺术博物馆",
        "credit": "Paul Klee, 1923, The Cleveland Museum of Art, Contemporary Collection of The Cleveland Museum of Art, 1969.46",
        "date": "1923年",
        "note": "保罗·克利 《雪中狂欢节》 · 1923年　先找两张面孔，再看它们下方的身体。哪些形状被两个人同时使用？",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#151617",
          "#73302D",
          "#716F70",
          "#AA958E",
          "#CDCAB4"
        ]
      },
      {
        "file": "media/571/1.webp",
        "src": "media/571/1.webp",
        "small": "media/571/1-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1961.154/1961.154_print.jpg",
        "page": "https://www.clevelandart.org/art/1961.154",
        "title": "《走钢丝的人》",
        "author": "保罗·克利",
        "originalTitle": "Tightrope Walker",
        "artist": "保罗·克利 · 克利夫兰艺术博物馆",
        "credit": "Paul Klee, 1923, The Cleveland Museum of Art, Gift of The Print Club of Cleveland, 1961.154",
        "date": "1923年",
        "note": "保罗·克利 《走钢丝的人》 · 1923年　细线搭出不稳定的高架，人物的平衡杆和脚下横线方向接近。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#8D7871",
          "#AF938A",
          "#D6B6A8",
          "#E5C5B7",
          "#EDE4D6"
        ]
      }
    ]
  },
  {
    "id": 572,
    "slug": "wen-zhengming",
    "cn": "文徵明",
    "alias": "文徵明 文征明 衡山 吴门四家 书画 松树 松针 文人画 中国画 国画 水墨 山水画 中国水墨山水 松针与骨架",
    "focus": "松针与骨架",
    "trait": "书法用笔细写松石，诗书画彼此呼应。",
    "year": 1538,
    "desc": "把松针想成一小把一小把展开的扇子。它们方向多变，仍然连在同一套枝干上。",
    "principle": "《画松图》中，树干横向舒展，枝条有时压向地面，有时折回上方。叶簇沿这些转折交替聚散。《古木寒泉图》改用立轴，树冠与山泉又构成上下的呼应。",
    "practice": "对一株松树先画主干，再标出五个叶簇中心。每簇只用八到十根放射短线，改变相邻两簇的方向。",
    "tags": [
      "图形",
      "空间",
      "材质"
    ],
    "kind": "painting",
    "chapter": null,
    "decade": "明代 · 吴门",
    "group": "中国山水",
    "cover": 0,
    "prompt": "明代纸本水墨松树长卷，苍劲主干横向伸展，藤蔓盘绕，松针分簇攒成小扇，近枝线密，远枝淡疏，大段素纸穿插枝间。",
    "e": {
      "title": "Wen Zhengming",
      "name": "Wen Zhengming",
      "category": "明代 · 吴门",
      "body": [],
      "margin": []
    },
    "pics": [
      {
        "scroll": true,
        "file": "media/572/0.webp",
        "src": "media/572/0.webp",
        "small": "media/572/0-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1964.43/1964.43_print.jpg",
        "page": "https://www.clevelandart.org/art/1964.43",
        "title": "《画松图》",
        "author": "文徵明",
        "originalTitle": "Old Pine Tree",
        "artist": "文徵明 · 克利夫兰艺术博物馆",
        "credit": "Wen Zhengming, late 1530s, The Cleveland Museum of Art, Andrew R. and Martha Holden Jennings Fund, 1964.43",
        "date": "1530年代末",
        "note": "文徵明 《画松图》 · 1530年代末　沿主干横向移动，观察松针在枝干折返处如何分成几团。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#564F49",
          "#95887A",
          "#B6A897",
          "#D8CBB8",
          "#F3EFE4"
        ]
      },
      {
        "file": "media/572/1.webp",
        "src": "media/572/1.webp",
        "small": "media/572/1-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1997.102/1997.102_print.jpg",
        "page": "https://www.clevelandart.org/art/1997.102",
        "title": "《古木寒泉图》",
        "author": "文徵明",
        "originalTitle": "Old Trees by a Wintry Brook",
        "artist": "文徵明 · 克利夫兰艺术博物馆",
        "credit": "Wen Zhengming, 1551, The Cleveland Museum of Art, Bequest of Mrs. A. Dean Perry, 1997.102",
        "date": "1551年",
        "note": "文徵明 《古木寒泉图》 · 1551年　重墨集中在古树上，背景的石坡和水线很轻。向上看，树枝与题字之间留有余地。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#56534C",
          "#928879",
          "#B5A897",
          "#D3C8B5",
          "#EEE4CD"
        ]
      }
    ]
  },
  {
    "id": 573,
    "slug": "henri-rousseau",
    "cn": "亨利·卢梭",
    "alias": "亨利·卢梭 卢梭 关税员卢梭 原始派 稚拙派 法国 丛林 植物 油画 一层层叠出丛林",
    "focus": "一层层叠出丛林",
    "trait": "清晰的轮廓层层相叠，空间浅而平。",
    "year": 1908,
    "desc": "每片叶子都有清楚的轮廓。前一片遮住后一片，视线就在叶缝间逐步深入。",
    "principle": "先看《虎与水牛搏斗》最靠前的长叶，它们像帘子一样挡住部分动物。再看巴黎郊外，树木与屋舍也各自保持清晰的剪影，深度主要靠遮挡和大小变化来交代。",
    "practice": "为同一盆植物设计三种叶形，各重复五次。分前中后三层排列，只在两道叶缝里露出动物的眼睛和背。",
    "tags": [
      "图形",
      "空间",
      "色彩"
    ],
    "kind": "painting",
    "chapter": null,
    "decade": "素朴艺术",
    "group": "西方绘画",
    "cover": 0,
    "prompt": "想象中的热带植物园，前景阔叶逐片勾边，蕨叶密集交叠，深绿、橄榄绿和黄绿分层，叶缝中露出虎纹，远处一小片浅蓝天空。",
    "e": {
      "title": "Henri Rousseau",
      "name": "Henri Rousseau",
      "category": "素朴艺术",
      "body": [],
      "margin": []
    },
    "pics": [
      {
        "file": "media/573/0.webp",
        "src": "media/573/0.webp",
        "small": "media/573/0-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1949.186/1949.186_print.jpg",
        "page": "https://www.clevelandart.org/art/1949.186",
        "title": "《虎与水牛搏斗》",
        "author": "亨利·卢梭",
        "originalTitle": "Fight Between a Tiger and a Buffalo",
        "artist": "亨利·卢梭 · 克利夫兰艺术博物馆",
        "credit": "Henri Rousseau, 1908, The Cleveland Museum of Art, Gift of the Hanna Fund, 1949.186",
        "date": "1908年",
        "note": "亨利·卢梭 《虎与水牛搏斗》 · 1908年　先沿长叶寻找虎纹，再找水牛的轮廓。两只动物有多少身体被植物遮住？",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#2A321C",
          "#384628",
          "#4A502F",
          "#716D4A",
          "#798C87"
        ]
      },
      {
        "file": "media/573/1.webp",
        "src": "media/573/1.webp",
        "small": "media/573/1-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1929.951/1929.951_print.jpg",
        "page": "https://www.clevelandart.org/art/1929.951",
        "title": "《巴黎郊外》",
        "author": "亨利·卢梭",
        "originalTitle": "Outskirts of Paris",
        "artist": "亨利·卢梭 · 克利夫兰艺术博物馆",
        "credit": "Henri Rousseau, c. 1897–1905, The Cleveland Museum of Art, Purchase from the J. H. Wade Fund, 1929.951",
        "date": "约1897–1905年",
        "note": "亨利·卢梭 《巴黎郊外》 · 约1897–1905年　大树、矮墙和屋顶各自形成完整的色块，小小的行人给它们定下尺度。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#2C3427",
          "#4C4C36",
          "#726A52",
          "#8B988E",
          "#ADB3A8"
        ]
      }
    ]
  },
  {
    "id": 574,
    "slug": "hua-yan",
    "cn": "华喦",
    "alias": "华喦 华岩 新罗山人 扬州画派 山水 高士 人物 肖像 文人画 中国画 国画 水墨 人物画 人物画 山林里的小人物",
    "focus": "山林里的小人物",
    "trait": "简笔写人，几处淡彩点活山林逸趣。",
    "year": 1732,
    "desc": "先找到山里的屋子，再找屋里交谈的两个人。人物很小，整幅画的视线却向他们靠拢。",
    "principle": "《讲秋图》里的远山很淡，近树和屋顶较重。沿轮廓走到屋内，树石间的白隙刚好容得下人物。早年的合绘肖像则把人物移到近处，山峰和瀑布从身后升起。",
    "practice": "在山景中画一间只能容下两个人的小屋。试着只加深屋前的一根树干和一段屋檐，让人能从远处认出屋子的位置。",
    "tags": [
      "空间",
      "图形",
      "光影"
    ],
    "kind": "painting",
    "chapter": null,
    "decade": "清代 · 扬州",
    "group": "中国人物",
    "cover": 0,
    "prompt": "清代浅绛人物山水立轴，远峰隐约，近处疏林掩着茅屋，二人对坐，树下几笔浓墨引向屋内，山壁留出长条亮色瀑布。",
    "e": {
      "title": "Hua Yan",
      "name": "Hua Yan",
      "category": "清代 · 扬州",
      "body": [],
      "margin": []
    },
    "pics": [
      {
        "file": "media/574/0.webp",
        "src": "media/574/0.webp",
        "small": "media/574/0-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1954.263/1954.263_print.jpg",
        "page": "https://www.clevelandart.org/art/1954.263",
        "title": "《讲秋图》",
        "author": "华喦",
        "originalTitle": "Conversation in Autumn",
        "artist": "华喦 · 克利夫兰艺术博物馆",
        "credit": "Hua Yan, 1732, The Cleveland Museum of Art, John L. Severance Fund, 1954.263",
        "date": "1732年",
        "note": "华喦 《讲秋图》 · 1732年　题字和淡峰分居上方两侧，视线顺着山势下降，落到林间的茅屋。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#54514B",
          "#777368",
          "#999285",
          "#C6BBA9",
          "#E5DBC7"
        ]
      },
      {
        "file": "media/574/1.webp",
        "src": "media/574/1.webp",
        "small": "media/574/1-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/2001.120/2001.120_print.jpg",
        "page": "https://www.clevelandart.org/art/2001.120",
        "title": "《层岗飞瀑图》",
        "author": "华喦、魏士杰",
        "originalTitle": "Layered Peaks and Splashing Waterfall: Portrait of Hua Yan as a Young Man",
        "artist": "华喦、魏士杰 · 克利夫兰艺术博物馆",
        "credit": "Hua Yan and Wei Shijie, 1705, The Cleveland Museum of Art, Gift of various donors by exchange, 2001.120",
        "date": "1705年",
        "note": "华喦、魏士杰 《层岗飞瀑图》 · 1705年　华喦与魏士杰合绘，华喦绘背景山水。人物背后的瀑布衬出了高耸的山势。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#967548",
          "#AB8453",
          "#B2946E",
          "#BBA684",
          "#F3F2D1"
        ]
      }
    ]
  },
  {
    "id": 575,
    "slug": "caravaggio",
    "cn": "卡拉瓦乔",
    "alias": "卡拉瓦乔 米开朗基罗梅里西 意大利 明暗对照法 暗绘主义 戏剧光 群像 油画 让光线串起动作",
    "focus": "让光线串起动作",
    "trait": "强烈明暗与斜向动势强化戏剧冲突。",
    "year": 1597,
    "desc": "亮光从一个肩头跳到另一双手，暗处把挤在一起的人物分开。",
    "principle": "《音乐家》把人物推到画面前沿，乐器的斜线在几个人之间传递视线。后期的圣安德烈题材里，背景更暗，几段强光把主要动作连成一条更长的线。",
    "practice": "用台灯从侧上方照三件物品，调整位置直到各自只露出一块亮面。只画亮面，检查能否读出互相遮挡的关系。",
    "tags": [
      "光影",
      "空间",
      "动态"
    ],
    "kind": "painting",
    "chapter": null,
    "decade": "巴洛克",
    "group": "西方绘画",
    "cover": 0,
    "prompt": "昏暗房间内的室内乐排练，乐手围坐在画幅近处，侧上方暖光照亮脸、手和琴身，深暗背景，白衬衣与红布相邻，琴颈斜穿人群。",
    "e": {
      "title": "Caravaggio",
      "name": "Caravaggio",
      "category": "巴洛克",
      "body": [],
      "margin": []
    },
    "pics": [
      {
        "file": "media/575/0.webp",
        "src": "media/575/0.webp",
        "small": "media/575/0-small.webp",
        "image": "https://collectionapi.metmuseum.org/api/collection/v1/iiif/435844/1581937/main-image",
        "page": "https://www.metmuseum.org/art/collection/search/435844",
        "title": "《音乐家》",
        "author": "卡拉瓦乔",
        "originalTitle": "The Musicians",
        "artist": "卡拉瓦乔 · 大都会艺术博物馆",
        "credit": "Caravaggio, 1597, The Metropolitan Museum of Art, Rogers Fund, 1952, 52.81",
        "date": "1597年",
        "note": "卡拉瓦乔 《音乐家》 · 1597年　顺着鲁特琴琴颈向上看，几张面孔在狭窄的空间里前后交叠。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#2C1508",
          "#4D3017",
          "#6C4D32",
          "#8C7055",
          "#A78D70"
        ]
      },
      {
        "file": "media/575/1.webp",
        "src": "media/575/1.webp",
        "small": "media/575/1-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1976.2/1976.2_print.jpg",
        "page": "https://www.clevelandart.org/art/1976.2",
        "title": "《圣安德烈殉难》",
        "author": "卡拉瓦乔",
        "originalTitle": "The Crucifixion of Saint Andrew",
        "artist": "卡拉瓦乔 · 克利夫兰艺术博物馆",
        "credit": "Caravaggio, 1606–7, The Cleveland Museum of Art, Leonard C. Hanna Jr. Fund, 1976.2",
        "date": "1606–1607年",
        "note": "卡拉瓦乔 《圣安德烈殉难》 · 1606–1607年　最亮的身体和左侧手臂形成斜向连接，右下角人物的头部在暗处逐渐显出。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#160D07",
          "#27190E",
          "#4D2E17",
          "#714D2B",
          "#A9734E"
        ]
      }
    ]
  },
  {
    "id": 576,
    "slug": "church",
    "cn": "弗雷德里克·丘奇",
    "alias": "弗雷德里克·丘奇 丘奇 弗雷德里克埃德温丘奇 美国 浪漫主义 风景 日落 晚霞 油画 地平线上的窄光带",
    "focus": "地平线上的窄光带",
    "trait": "用辽阔的天光衬出群山的尺度。",
    "year": 1860,
    "desc": "画面里最亮的光只有细细一条，却把大片云层与山谷隔开。",
    "principle": "《荒野暮色》的深红和冷灰分布在厚云里，靠近地平线突然变成明黄。水中那一点倒影把光带引到近处。再看山中暴风雨，断树和雾气从两侧夹住亮区，天气的重量就变了。",
    "practice": "用三种灰画近林、山脊和云层，先在它们之间留一道亮缝。只在这道缝附近加入黄与红，看远山能否后退。",
    "tags": [
      "光影",
      "色彩",
      "空间"
    ],
    "kind": "painting",
    "chapter": null,
    "decade": "哈德逊河画派",
    "group": "西方绘画",
    "cover": 0,
    "prompt": "横幅山谷日暮油画，山脊上方一线金黄色天光，厚重冷灰云底映出深红，近处针叶林压暗两角，蜿蜒河面留一点橙色倒影。",
    "e": {
      "title": "Frederic Edwin Church",
      "name": "Frederic Edwin Church",
      "category": "哈德逊河画派",
      "body": [],
      "margin": []
    },
    "pics": [
      {
        "file": "media/576/0.webp",
        "src": "media/576/0.webp",
        "small": "media/576/0-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1965.233/1965.233_print.jpg",
        "page": "https://www.clevelandart.org/art/1965.233",
        "title": "《荒野暮色》",
        "author": "弗雷德里克·丘奇",
        "originalTitle": "Twilight in the Wilderness",
        "artist": "弗雷德里克·丘奇 · 克利夫兰艺术博物馆",
        "credit": "Frederic Edwin Church, 1860, The Cleveland Museum of Art, Mr. and Mrs. William H. Marlatt Fund, 1965.233",
        "date": "1860年",
        "note": "弗雷德里克·丘奇 《荒野暮色》 · 1860年　顺着地平线上方的亮线找水中的倒影，比较两处暖色的面积。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#141008",
          "#34241A",
          "#4D3228",
          "#8F4A30",
          "#C5B659"
        ]
      },
      {
        "file": "media/576/1.webp",
        "src": "media/576/1.webp",
        "small": "media/576/1-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1969.52/1969.52_print.jpg",
        "page": "https://www.clevelandart.org/art/1969.52",
        "title": "《山中风暴》",
        "author": "弗雷德里克·丘奇",
        "originalTitle": "Storm in the Mountains",
        "artist": "弗雷德里克·丘奇 · 克利夫兰艺术博物馆",
        "credit": "Frederic Edwin Church, 1847, The Cleveland Museum of Art, Gift of various donors by exchange and Purchase from the J. H. Wade Fund, 1969.52",
        "date": "1847年",
        "note": "弗雷德里克·丘奇 《山中风暴》 · 1847年　近处折断的树干形成尖角，后方云雾的边缘很软，两者相接处最醒目。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#31261D",
          "#463A30",
          "#544B47",
          "#675952",
          "#88776C"
        ]
      }
    ]
  },
  {
    "id": 577,
    "slug": "botticelli",
    "cn": "波提切利",
    "alias": "波提切利 桑德罗波提切利 佛罗伦萨 意大利 蛋彩画 圣母 圆形画 线描 轮廓怎样顺着画框走",
    "focus": "轮廓怎样顺着画框走",
    "trait": "以流畅轮廓和透视秩序安排人物。",
    "year": 1490,
    "desc": "圆形画里，头部轻轻倾斜，衣褶也绕着身体弯下去，几个姿态顺着同一条弧线展开。",
    "principle": "沿圣母蓝色披风的外缘走一遍，再看孩子手臂的方向。大弧线里面还有更短的弧线。换到方形的《天使报喜》，直立的廊柱将空间切开，人物的俯身和伸手就更突出。",
    "practice": "在圆框中画三个低头的人，先排头部，再让衣摆跟着圆周走。改用方框，观察哪些弧线需要重新安排。",
    "tags": [
      "图形",
      "动态",
      "空间"
    ],
    "kind": "painting",
    "chapter": null,
    "decade": "早期文艺复兴",
    "group": "西方绘画",
    "cover": 0,
    "prompt": "圆形木板画构图，三个人物沿圆周相互俯身，细长手指与弧形衣褶呼应，群青披风、柔和赭黄与暗红相间，背后是低缓远山。",
    "e": {
      "title": "Sandro Botticelli",
      "name": "Sandro Botticelli",
      "category": "早期文艺复兴",
      "body": [],
      "margin": []
    },
    "pics": [
      {
        "file": "media/577/0.webp",
        "src": "media/577/0.webp",
        "small": "media/577/0-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1970.160/1970.160_print.jpg",
        "page": "https://www.clevelandart.org/art/1970.160",
        "title": "《圣母子与幼年施洗者约翰》",
        "author": "波提切利",
        "originalTitle": "Virgin and Child with the Young Saint John the Baptist",
        "artist": "波提切利 · 克利夫兰艺术博物馆",
        "credit": "Sandro Botticelli, c. 1490, The Cleveland Museum of Art, Leonard C. Hanna Jr. Fund, 1970.160",
        "date": "约1490年",
        "note": "波提切利 《圣母子与幼年施洗者约翰》 · 约1490年　沿蓝披风的边缘向下看，再回到几个人相接的手，外圈和内圈的弧线互相呼应。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#6E4D34",
          "#4D6976",
          "#AF926F",
          "#AFB3AC",
          "#D9D5D0"
        ]
      },
      {
        "file": "media/577/1.webp",
        "src": "media/577/1.webp",
        "small": "media/577/1-small.webp",
        "image": "https://collectionapi.metmuseum.org/api/collection/v1/iiif/459016/917581/main-image",
        "page": "https://www.metmuseum.org/art/collection/search/459016",
        "title": "《天使报喜》",
        "author": "波提切利",
        "originalTitle": "The Annunciation",
        "artist": "波提切利 · 大都会艺术博物馆",
        "credit": "Sandro Botticelli, ca. 1490, The Metropolitan Museum of Art, Robert Lehman Collection, 1975, 1975.1.74",
        "date": "约1490年",
        "note": "波提切利 《天使报喜》 · 约1490年　竖直廊柱将房间分成两侧，人物隔着柱子彼此倾身。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#30302E",
          "#713726",
          "#4E4B48",
          "#746966",
          "#C4B29B"
        ]
      }
    ]
  },
  {
    "id": 578,
    "slug": "signac",
    "cn": "保罗·西涅克",
    "alias": "保罗·西涅克 西涅克 点彩 分色主义 港口 水彩 法国 石版画 让相邻的颜色发光",
    "focus": "让相邻的颜色发光",
    "trait": "并置纯色小点，远看产生混色。",
    "year": 1898,
    "desc": "水面由许多分开的短笔组成。靠近看有粉、蓝、绿，退远后它们连成港口的倒影。",
    "principle": "《圣特罗佩港》里的黄色墙面和偏紫的阴影相邻，倒影又把这种关系拆成了细行。换到水彩，看铅色线条怎样先立住桅杆，再由分散的彩笔交代水波。",
    "practice": "用蓝绿和橙黄各画一排短笔，第一遍让它们相隔一点，第二遍让它们重叠。退到两米外，比较哪一排更亮。",
    "tags": [
      "色彩",
      "光影",
      "印刷"
    ],
    "kind": "painting",
    "chapter": null,
    "decade": "新印象派",
    "group": "西方绘画",
    "cover": 0,
    "prompt": "地中海小港，浅黄钟楼与淡紫帆影，水面用相互分离的蓝绿和橘黄短笔排列，桅杆由少量深线勾出，色点之间透出明亮纸白。",
    "e": {
      "title": "Paul Signac",
      "name": "Paul Signac",
      "category": "新印象派",
      "body": [],
      "margin": []
    },
    "pics": [
      {
        "file": "media/578/0.webp",
        "src": "media/578/0.webp",
        "small": "media/578/0-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1953.346/1953.346_print.jpg",
        "page": "https://www.clevelandart.org/art/1953.346",
        "title": "《圣特罗佩港》",
        "author": "保罗·西涅克",
        "originalTitle": "Saint-Tropez:  The Port",
        "artist": "保罗·西涅克 · 克利夫兰艺术博物馆",
        "credit": "Paul Signac, 1897–98, The Cleveland Museum of Art, Gift of The Print Club of Cleveland in memory of William J. Eastman, 1953.346",
        "date": "1897–1898年",
        "note": "保罗·西涅克 《圣特罗佩港》 · 1897–1898年　钟楼在岸上是一块暖黄，到了水里便拆成许多横向笔痕。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#B0B9B1",
          "#EBD493",
          "#CED0C9",
          "#E8D8AF",
          "#EAE2D0"
        ]
      },
      {
        "file": "media/578/1.webp",
        "src": "media/578/1.webp",
        "small": "media/578/1-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1955.658/1955.658_print.jpg",
        "page": "https://www.clevelandart.org/art/1955.658",
        "title": "《特里厄河附近的船只》",
        "author": "保罗·西涅克",
        "originalTitle": "Ships near the Trieux River",
        "artist": "保罗·西涅克 · 克利夫兰艺术博物馆",
        "credit": "Paul Signac, 1925, The Cleveland Museum of Art, Mr. and Mrs. Lewis B. Williams Collection, 1955.658",
        "date": "1925年",
        "note": "保罗·西涅克 《特里厄河附近的船只》 · 1925年　沿桅杆和缆绳的黑线看，再寻找下方松散的水彩短笔。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#928C74",
          "#B4AC92",
          "#CFBBA5",
          "#E6D0B7",
          "#F1E5D4"
        ]
      },
      {
        "file": "media/578/2.webp",
        "src": "media/578/2.webp",
        "small": "media/578/2-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1983.229/1983.229_print.jpg",
        "page": "https://www.clevelandart.org/art/1983.229",
        "title": "《傍晚，弗利辛恩的栈桥》",
        "author": "保罗·西涅克",
        "originalTitle": "Evening, The Jetty at Vlissingen",
        "artist": "保罗·西涅克 · 克利夫兰艺术博物馆",
        "credit": "Paul Signac, 1898, The Cleveland Museum of Art, Gift of Mr. and Mrs. Joseph T. Meals, 1983.229",
        "date": "1898年",
        "note": "保罗·西涅克 《傍晚，弗利辛恩的栈桥》 · 1898年　远帆与天空明度接近，前方的深色帆影让两者拉开了距离。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#749497",
          "#92AAAC",
          "#ADB6B2",
          "#D3D4CD",
          "#EFE6D4"
        ]
      }
    ]
  },
  {
    "id": 579,
    "slug": "goya",
    "cn": "戈雅",
    "alias": "戈雅 弗朗西斯科戈雅 戈耶 浪漫主义 肖像 蚀刻 飞尘腐蚀 讽刺 奇想集 暗场里的叙事线索",
    "focus": "暗场里的叙事线索",
    "trait": "用明暗反差刻画人物，也借怪诞形象讽世。",
    "year": 1819,
    "desc": "先看脸，再看手边的图纸。背景里几乎没有交代的事情，人物手里的一件物品就说明了。",
    "principle": "建筑师肖像把金色袖口、双手和图纸放在相近的位置。版画《天亮我们就走》换用大片暗调托住一群人物，脸和抬起的手显得特别亮。两张画都在引导你寻找动作里的线索。",
    "practice": "为一位熟悉的人画一张暗背景肖像。只允许放一件能说明职业的物品，用三处亮色把脸、手和它连接起来。",
    "tags": [
      "光影",
      "图形",
      "印刷"
    ],
    "kind": "painting",
    "chapter": null,
    "decade": "西班牙绘画",
    "group": "西方绘画",
    "cover": 0,
    "prompt": "西班牙古典油画肖像，深灰背景，一位建筑师侧身坐在桌边，黑色外套融入阴影，暖光落在脸、金线袖口与摊开的建筑图纸上。",
    "e": {
      "title": "Francisco de Goya",
      "name": "Francisco de Goya",
      "category": "西班牙绘画",
      "body": [],
      "margin": []
    },
    "pics": [
      {
        "file": "media/579/0.webp",
        "src": "media/579/0.webp",
        "small": "media/579/0-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1943.90/1943.90_print.jpg",
        "page": "https://www.clevelandart.org/art/1943.90",
        "title": "《胡安·安东尼奥·奎尔沃肖像》",
        "author": "戈雅",
        "originalTitle": "Portrait of Don Juan Antonio Cuervo",
        "artist": "戈雅 · 克利夫兰艺术博物馆",
        "credit": "Francisco de Goya, 1819, The Cleveland Museum of Art, Mr. and Mrs. William H. Marlatt Fund, 1943.90",
        "date": "1819年",
        "note": "戈雅 《胡安·安东尼奥·奎尔沃肖像》 · 1819年　深色衣服旁的金色袖口连接两只手，图纸上还留着可以辨认的线条。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#0D0E0A",
          "#252422",
          "#4B340A",
          "#504F4A",
          "#AD8E74"
        ]
      },
      {
        "file": "media/579/1.webp",
        "src": "media/579/1.webp",
        "small": "media/579/1-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1956.274/1956.274_print.jpg",
        "page": "https://www.clevelandart.org/art/1956.274",
        "title": "《奇想集第七十一版·天亮我们就走》",
        "author": "戈雅",
        "originalTitle": "When Day Breaks We Will Be Off, Plate 71",
        "artist": "戈雅 · 克利夫兰艺术博物馆",
        "credit": "Francisco de Goya, 1799, The Cleveland Museum of Art, Gift of The Print Club of Cleveland, 1956.274",
        "date": "1799年",
        "note": "戈雅 《奇想集第七十一版·天亮我们就走》 · 1799年　从大块黑夜里找抬起的手臂，再看下方交叠的身影。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#2F2D28",
          "#555048",
          "#777268",
          "#AAA59A",
          "#D3CFC8"
        ]
      }
    ]
  },
  {
    "id": 580,
    "slug": "courbet",
    "cn": "库尔贝",
    "alias": "库尔贝 古斯塔夫库尔贝 法国 写实派 风景 岩石 炭笔 粉笔 山岳 油画 山体的分量",
    "focus": "山体的分量",
    "trait": "直面寻常实景，用厚重颜料画出岩土。",
    "year": 1877,
    "desc": "近处的草地有一片片厚实色痕，远山却像一堵整体的暗墙，只有山尖留着亮色。",
    "principle": "看阿尔卑斯山全景时，先把天空遮住，山脊的高低就更鲜明。再看黑粉笔风景，树冠和暗坡被揉成大片阴影，树干处又留下清楚的硬线。两种材料都靠大块明暗撑住景物。",
    "practice": "用纸巾把铅笔灰揉出一整片深山，再用橡皮擦出山顶亮边。最后只在最近的一段坡上加粗糙纹理。",
    "tags": [
      "材质",
      "光影",
      "空间"
    ],
    "kind": "painting",
    "chapter": null,
    "decade": "写实主义",
    "group": "西方绘画",
    "cover": 0,
    "prompt": "阿尔卑斯山谷风景油画，厚重蓝黑山脊横贯画面，断续白雪勾出峰顶，低处草坡用粗短赭绿笔痕堆叠，远处云层保留冷灰亮面。",
    "e": {
      "title": "Gustave Courbet",
      "name": "Gustave Courbet",
      "category": "写实主义",
      "body": [],
      "margin": []
    },
    "pics": [
      {
        "file": "media/580/0.webp",
        "src": "media/580/0.webp",
        "small": "media/580/0-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1964.420/1964.420_print.jpg",
        "page": "https://www.clevelandart.org/art/1964.420",
        "title": "《阿尔卑斯山全景·米迪峰群》",
        "author": "库尔贝",
        "originalTitle": "Panoramic View of the Alps, Les Dents du Midi",
        "artist": "库尔贝 · 克利夫兰艺术博物馆",
        "credit": "Gustave Courbet, 1877, The Cleveland Museum of Art, John L. Severance Fund and various donors by exchange, 1964.420",
        "date": "1877年",
        "note": "库尔贝 《阿尔卑斯山全景·米迪峰群》 · 1877年　前方草坡的碎笔和后方深色山体形成反差，视线最后停在峰顶的雪上。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#2F3532",
          "#4B564C",
          "#6A7254",
          "#91B2B6",
          "#CDD6CD"
        ]
      },
      {
        "file": "media/580/1.webp",
        "src": "media/580/1.webp",
        "small": "media/580/1-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1976.18/1976.18_print.jpg",
        "page": "https://www.clevelandart.org/art/1976.18",
        "title": "《大树风景》",
        "author": "库尔贝",
        "originalTitle": "Landscape with Large Trees",
        "artist": "库尔贝 · 克利夫兰艺术博物馆",
        "credit": "Gustave Courbet, c. 1870, The Cleveland Museum of Art, Dudley P. Allen Fund, 1976.18",
        "date": "约1870年",
        "note": "库尔贝 《大树风景》 · 约1870年　黑粉笔在褐纸上揉出整块树荫，穿过暗处的枝干仍保留锋利的线。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#393132",
          "#53433D",
          "#6C5549",
          "#8D6D58",
          "#AC856A"
        ]
      }
    ]
  },
  {
    "id": 581,
    "slug": "el-greco",
    "cn": "埃尔·格列柯",
    "alias": "埃尔·格列柯 格列柯 格雷考 西班牙 文艺复兴晚期 矫饰主义 宗教画 油画 向上伸展的身形",
    "focus": "向上伸展的身形",
    "trait": "拉长人体、扭转姿态，让空间显得紧张。",
    "year": 1593,
    "desc": "肩颈与手指被拉长，布褶沿斜线向上翻起。人物挤在一起，画面却有向上升的动势。",
    "principle": "圣家族一画中，几张脸围住中心，衣服上的蓝绿与红色相互挤压。亮笔贴着褶线骤然转向。换到单人构图，拉高的身形和翻滚的云层把同一种方向感延续到天空。",
    "practice": "画一组互相靠拢的半身像，略微拉长颈部和手指。用冷白沿两条衣褶画高光，比较它们怎样引导视线。",
    "tags": [
      "色彩",
      "动态",
      "光影"
    ],
    "kind": "painting",
    "chapter": null,
    "decade": "样式主义",
    "group": "西方绘画",
    "cover": 0,
    "prompt": "竖幅样式主义油画，几位修长人物围拢，肩颈微倾，深蓝与绯红衣料交叠，冷白高光沿褶线急转，暗色天空中升起银灰云团。",
    "e": {
      "title": "El Greco",
      "name": "El Greco",
      "category": "样式主义",
      "body": [],
      "margin": []
    },
    "pics": [
      {
        "file": "media/581/0.webp",
        "src": "media/581/0.webp",
        "small": "media/581/0-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1926.247/1926.247_print.jpg",
        "page": "https://www.clevelandart.org/art/1926.247",
        "title": "《圣家族与抹大拉的玛利亚》",
        "author": "埃尔·格列柯",
        "originalTitle": "The Holy Family with Mary Magdalen",
        "artist": "埃尔·格列柯 · 克利夫兰艺术博物馆",
        "credit": "El Greco, c. 1590–95, The Cleveland Museum of Art, Gift of the Friends of The Cleveland Museum of Art in memory of J. H. Wade, 1926.247",
        "date": "约1590–1595年",
        "note": "埃尔·格列柯 《圣家族与抹大拉的玛利亚》 · 约1590–1595年　从中央向四周看，几张脸朝不同方向倾斜，衣褶却把目光带回中央。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#2D312D",
          "#4E534E",
          "#6C766D",
          "#B0AA94",
          "#EBCFB0"
        ]
      },
      {
        "file": "media/581/1.webp",
        "src": "media/581/1.webp",
        "small": "media/581/1-small.webp",
        "image": "https://openaccess-cdn.clevelandart.org/1952.222/1952.222_print.jpg",
        "page": "https://www.clevelandart.org/art/1952.222",
        "title": "《十字架上的基督》",
        "author": "埃尔·格列柯",
        "originalTitle": "Christ on the Cross",
        "artist": "埃尔·格列柯 · 克利夫兰艺术博物馆",
        "credit": "El Greco, c. 1600–1610, The Cleveland Museum of Art, Gift of the Hanna Fund, 1952.222",
        "date": "约1600–1610年",
        "note": "埃尔·格列柯 《十字架上的基督》 · 约1600–1610年　向上延伸的人物与下方低矮的远景形成对比，亮云顺着两侧身体轮廓上升。",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "ai": false,
        "palette": [
          "#1A1913",
          "#2D2F28",
          "#4D5446",
          "#6C6C55",
          "#D0B38B"
        ]
      }
    ]
  }
];
// Each card pairs a personal observation with a shared movement, period or genre.
const movements={
  "宋至明": {
    "type": "画种特点",
    "name": "中国水墨山水",
    "en": "Ink landscape painting",
    "text": "墨线勾出山石的轮廓，皴笔写出石面的纹理，水墨晕染出云气。看相邻两座山之间的空白，顺着坡脚延伸像江面，横过山腰又像云雾。",
    "source": "大都会艺术博物馆",
    "url": "https://www.metmuseum.org/essays/landscape-painting-in-chinese-art"
  },
  "明代 · 吴门": {
    "type": "流派特点",
    "name": "吴门画派",
    "en": "Wu School",
    "text": "明代苏州一带的画家爱画家乡园林、游赏和雅集，常把题诗、书法与画面一同经营。沈周、文徵明多从笔墨中见意趣，唐寅兼擅多种画法，仇英则以工细设色著称。",
    "source": "故宫博物院",
    "url": "https://www.dpm.org.cn/lemmas/239345.html"
  },
  "清代": {
    "type": "时代与画风",
    "name": "清初绘画",
    "en": "Early Qing painting",
    "text": "清初画坛既有人潜心临习古画，也有人把个人感受写进笔墨。石涛以干湿多变的山水见长，八大山人的鱼鸟常伴着大块留白，恽寿平的没骨花卉则直接以色彩晕出花瓣。",
    "source": "大都会艺术博物馆",
    "url": "https://www.metmuseum.org/exhibitions/listings/2002/qing-dynasty-painting"
  },
  "江户时代": {
    "type": "画种特点",
    "name": "江户浮世绘风景版画",
    "en": "Ukiyo-e landscape prints",
    "text": "浮世绘题材从都市生活延伸到各地名胜。画师设计画面，刻师分版，印师逐色套印。清晰的轮廓和大片平色让远景一目了然，天际与水边的渐变则靠印刷时控制色料浓淡。",
    "source": "大都会艺术博物馆",
    "url": "https://www.metmuseum.org/essays/art-of-the-pleasure-quarters-and-the-ukiyo-e-style"
  },
  "元代": {
    "type": "时代与画风",
    "name": "元代文人画",
    "en": "Yuan literati painting",
    "text": "许多元代文人把书法用笔带进绘画，以树石、梅竹寄托心境。同样讲究笔性，倪瓒把景物减到疏疏几笔，王蒙却让反复交织的皴线布满山林。看笔锋怎样起落，便能读出两种气质。",
    "source": "大都会艺术博物馆",
    "url": "https://www.metmuseum.org/essays/yuan-dynasty-1271-1368"
  },
  "明代": {
    "type": "时代与画风",
    "name": "晚明文人山水",
    "en": "Late Ming literati landscape",
    "text": "晚明文人画家常从古画里选取山形、皴法和章法，重新拼合成自己的山水。看董其昌画山时，沿一条山脊追下去，笔锋的提按转折像在写一行字。",
    "source": "大都会艺术博物馆",
    "url": "https://www.metmuseum.org/art/collection/search/41480"
  },
  "元至清": {
    "type": "画种特点",
    "name": "青绿山水",
    "en": "Blue-and-green landscape",
    "text": "青绿山水以石青、石绿等矿物色为主。大青绿重勾勒、设色浓厚，小青绿则常在水墨皴染之上薄施青绿。看色层下还透出多少墨线，就能比较两者的轻重。",
    "source": "故宫博物院",
    "url": "https://www.dpm.org.cn/lemmas/240598.html"
  },
  "南宋": {
    "type": "时代与画风",
    "name": "南宋院体山水",
    "en": "Southern Song court landscape",
    "text": "南宋画院的山水小品常截取一段近岸或几株树，把实景收向画面一侧。另一侧只留淡远的云山与水气。小人物望向哪里，往往决定了观者怎样读这片空白。",
    "source": "大都会艺术博物馆",
    "url": "https://www.metmuseum.org/art/collection/search/40086"
  },
  "清代 · 海派": {
    "type": "流派特点",
    "name": "海上画派",
    "en": "Shanghai School",
    "text": "晚清上海的画家面对城市观众，喜用花鸟、人物和民间故事入画。任伯年常把工笔的精细留给眼睛、爪喙等传神之处，再用明快色块和简练笔势概括身体。",
    "source": "大都会艺术博物馆",
    "url": "https://www.metmuseum.org/art/collection/search/44566"
  },
  "明末清初": {
    "type": "时代与画风",
    "name": "明清之际的复古人物画",
    "en": "Late Ming and early Qing figure painting",
    "text": "明清之际，陈洪绶等画家从古代人物画和版画中吸收线描趣味。人物的头身比例有意夸张，宽大的衣袍以古拙而有节奏的线条勾出，让日常姿态也显得庄重奇特。",
    "source": "故宫博物院",
    "url": "https://www.dpm.org.cn/explode/others/259154.html"
  },
  "清代 · 扬州": {
    "type": "流派特点",
    "name": "扬州画派",
    "en": "Yangzhou School",
    "text": "清代扬州画家中，以“扬州八怪”为代表的一群人强调个人笔性。兰竹、梅花等寻常题材各有奇趣，题字有时斜穿枝叶，有时密布一角，直接改变画面的疏密与重心。",
    "source": "故宫名画记",
    "url": "https://minghuaji.dpm.org.cn/paintType/detail?id=84"
  },
  "清代 · 金陵": {
    "type": "流派特点",
    "name": "金陵画派",
    "en": "Jinling School",
    "text": "明末清初活跃在南京一带的画家常从当地山川取景，笔墨面貌各异。龚贤尤其擅长积墨，待前一层稍干再叠下一层，让山林越积越黑，水面和屋墙却被衬得发亮。",
    "source": "故宫博物院",
    "url": "https://www.dpm.org.cn/lemmas/245247.html"
  },
  "荷兰黄金时代": {
    "type": "时代与画种",
    "name": "荷兰黄金时代的风俗画",
    "en": "Dutch Golden Age · Genre painting",
    "text": "17 世纪荷兰绘画中，肖像、风景、静物和风俗画各有发展。室内风俗画常把读信、奏乐、取水这样的日常片刻画得细致入微。维米尔借一侧窗光，让观者从反光的强弱看出布、金属和玻璃的区别。",
    "source": "美国国家美术馆",
    "url": "https://www.nga.gov/stories/videos/vermeer-light-delft"
  },
  "维也纳分离派": {
    "type": "流派特点",
    "name": "维也纳分离派",
    "en": "Vienna Secession",
    "text": "1897 年成立的维也纳分离派主张艺术家自由探索，也让绘画、建筑和工艺在同一空间里相互呼应。克里姆特把这种装饰意识带进肖像，脸部保留细腻的体积感，衣饰和背景则铺开反复出现的平面纹样。",
    "source": "维也纳分离派官网",
    "url": "https://secession.at/en/association_of_visual_artists_vienna_secession"
  },
  "风格派": {
    "type": "流派特点",
    "name": "风格派",
    "en": "De Stijl",
    "text": "荷兰风格派把形象简化为直线、矩形和有限的色彩，并将这种构成带入家具与建筑。蒙德里安常用水平线和垂直线分割白底，让红、黄、蓝三原色以不同面积分布在各处，左右不对称也能取得平衡。",
    "source": "纽约现代艺术博物馆",
    "url": "https://www.moma.org/collection/terms/de-stijl"
  },
  "后印象派": {
    "type": "流派特点",
    "name": "后印象派",
    "en": "Post-Impressionism",
    "text": "后印象派是对多种探索的统称。画家们沿用印象派明亮的色彩，却各有侧重。梵高让笔触带着情绪起伏，塞尚用色面搭出体积，高更则用平涂和轮廓把景物化成富有寓意的图案。",
    "source": "大都会艺术博物馆",
    "url": "https://www.metmuseum.org/essays/post-impressionism"
  },
  "印象派": {
    "type": "流派特点",
    "name": "印象派",
    "en": "Impressionism",
    "text": "印象派常描绘城市、郊游和家庭生活，关注光线或动作稍纵即逝的一刻。近看能辨出松动的笔触和并排的颜色，退远一些，笔触又汇成空气、反光和移动的人影。",
    "source": "大都会艺术博物馆",
    "url": "https://www.metmuseum.org/essays/impressionism-art-and-modernity"
  },
  "新印象派": {
    "type": "流派特点",
    "name": "新印象派",
    "en": "Neo-Impressionism · Divisionism",
    "text": "新印象派有计划地把色彩分解成相邻的小点或短笔触，让颜色在观看时产生光学混合。放大看一片水面，再缩回整幅画，比较相邻的蓝与橙怎样让水光显得闪动。",
    "source": "大都会艺术博物馆",
    "url": "https://www.metmuseum.org/essays/georges-seurat-1859-1891-and-neo-impressionism"
  },
  "浪漫主义": {
    "type": "流派特点",
    "name": "浪漫主义",
    "en": "Romanticism",
    "text": "浪漫主义重视个人感受与想象。风景画家常借风暴、烈火或辽阔海面表现自然令人敬畏的一面。透纳让明暗和色彩在雾气中交融，建筑轮廓越难辨，光和风的力量就越突出。",
    "source": "大都会艺术博物馆",
    "url": "https://www.metmuseum.org/essays/romanticism"
  },
  "巴洛克": {
    "type": "风格特点",
    "name": "巴洛克绘画",
    "en": "Baroque",
    "text": "巴洛克绘画常抓住动作或情绪最强烈的一刻。倾斜的构图、强烈的明暗对照和逼近画面前沿的人物都能加强临场感。卡拉瓦乔借光推动叙事，伦勃朗也用暗部衬托细微的表情。",
    "source": "英国国家美术馆",
    "url": "https://www.nationalgallery.org.uk/paintings/glossary/baroque"
  },
  "象征主义": {
    "type": "流派特点",
    "name": "象征主义",
    "en": "Symbolism",
    "text": "象征主义画家常以梦境、神话和日常景物暗示难以言说的感受。留意偏离自然的颜色、反复出现的形状或异常的空间，它们能让花朵像幻象，也能让一段海岸带上忧郁。",
    "source": "大都会艺术博物馆",
    "url": "https://www.metmuseum.org/essays/symbolism"
  },
  "美国写实绘画": {
    "type": "绘画传统",
    "name": "美国写实绘画",
    "en": "American realism",
    "text": "19 世纪美国写实绘画的一条线索是对日常劳动与自然环境的直接观察。霍默画海时抓住浪峰、泡沫和湿岩受光的差别，让人从几处明暗变化感到浪头落下的重量。",
    "source": "大都会艺术博物馆",
    "url": "https://www.metmuseum.org/essays/winslow-homer-1836-1910"
  },
  "文艺复兴": {
    "type": "时代与画风",
    "name": "意大利文艺复兴",
    "en": "Italian Renaissance",
    "text": "意大利文艺复兴画家研究古典艺术，也借写生、人体比例和线性透视组织画面。沿地面和建筑的边线找出空间的深度，再看人物的视线、手势怎样把各自的动作连成一场叙事。",
    "source": "英国国家美术馆",
    "url": "https://www.nationalgallery.org.uk/paintings/glossary/renaissance"
  },
  "新艺术运动": {
    "type": "流派特点",
    "name": "新艺术运动",
    "en": "Art Nouveau",
    "text": "新艺术运动将自然形态带进海报、建筑与日用器物。藤蔓、花茎和发丝常化成连续的曲线，既勾勒人物，也延伸为边框与文字装饰，让整张画面有一致的节奏。",
    "source": "大都会艺术博物馆",
    "url": "https://www.metmuseum.org/essays/art-nouveau"
  },
  "法国现代绘画": {
    "type": "时代与画风",
    "name": "19 世纪法国现代绘画",
    "en": "French modern painting",
    "text": "19 世纪的巴黎画家把目光投向当代人物、城市娱乐和新兴休闲生活。马奈让清晰的轮廓、大块黑色和明亮色面直接相接，观者既看到人物，也能看清颜料铺在画布上的痕迹。",
    "source": "大都会艺术博物馆",
    "url": "https://www.metmuseum.org/essays/edouard-manet-1832-1883"
  },
  "北方文艺复兴": {
    "type": "时代与画风",
    "name": "北方文艺复兴",
    "en": "Northern Renaissance",
    "text": "欧洲北部的文艺复兴绘画常细察皮肤、织物、金属与植物的表面。丢勒把这种观察带进版画，单靠线条的疏密、方向和交叉，就能分清物体的曲面与材质。",
    "source": "大都会艺术博物馆",
    "url": "https://www.metmuseum.org/essays/albrecht-durer-1471-1528"
  },
  "写实绘画": {
    "type": "表现手法",
    "name": "写实绘画",
    "en": "Representational painting",
    "text": "写实绘画通过观察比例、明暗和边缘变化，让形体在画面上显得可信。萨金特常把细节归入几个大的明暗面，只在最能说明材质或动作的地方留下一两道亮笔。",
    "source": "大都会艺术博物馆",
    "url": "https://www.metmuseum.org/essays/john-singer-sargent-1856-1925"
  },
  "现代主义": {
    "type": "艺术思潮",
    "name": "现代主义",
    "en": "Modernism",
    "text": "现代主义包含多种艺术探索。许多画家让线条、色彩和几何形本身承担表意作用。克利画人时，几条相交的线就能暗示关节、重心和动作，形象在具象与抽象之间游移。",
    "source": "纽约现代艺术博物馆",
    "url": "https://www.moma.org/collection/terms/modern-art/what-is-modern-art"
  },
  "素朴艺术": {
    "type": "风格特点",
    "name": "素朴艺术",
    "en": "Naïve art",
    "text": "素朴艺术常见清楚的轮廓、平整的色块和凭直觉安排的空间。卢梭把远近植物的叶片都画得分明，靠一层遮住一层形成纵深，带来舞台布景般的奇异感。",
    "source": "纽约现代艺术博物馆",
    "url": "https://www.moma.org/artists/5056-henri-rousseau"
  },
  "哈德逊河画派": {
    "type": "流派特点",
    "name": "哈德逊河画派",
    "en": "Hudson River School",
    "text": "19 世纪美国的哈德逊河画派以风景画著称，常把旅行写生中观察到的草木、岩层和云气组织成开阔的全景。近景细节提供尺度，远处的天光把视线引向群山深处。",
    "source": "大都会艺术博物馆",
    "url": "https://www.metmuseum.org/essays/the-hudson-river-school"
  },
  "早期文艺复兴": {
    "type": "时代与画风",
    "name": "意大利早期文艺复兴",
    "en": "Early Renaissance",
    "text": "15 世纪意大利画家用透视和人物比例推敲空间，同时保留了富有装饰性的线条。看波提切利的画，可以先沿建筑边线向深处看，再顺着人物轮廓和衣褶回到画面表面。",
    "source": "英国国家美术馆",
    "url": "https://www.nationalgallery.org.uk/paintings/glossary/linear-perspective"
  },
  "西班牙绘画": {
    "type": "时代与画风",
    "name": "戈雅时代的西班牙绘画",
    "en": "Spanish painting · Goya",
    "text": "18 世纪末至 19 世纪初，戈雅既为宫廷和社会名流画肖像，也在版画中讽刺偏见与迷信。肖像里的明暗突出人物的神情，讽刺画里的浓黑阴影则让荒诞的形象显得迫近。",
    "source": "大都会艺术博物馆",
    "url": "https://www.metmuseum.org/essays/francisco-de-goya-1746-1828-and-the-spanish-enlightenment"
  },
  "写实主义": {
    "type": "流派特点",
    "name": "法国写实主义",
    "en": "Realism",
    "text": "19 世纪法国写实主义画家把普通人的劳动和身边的乡野当作重要题材，保留生活中粗粝、不加修饰的一面。库尔贝常让颜料本身的厚度和刮擦痕迹成为岩石与泥土的纹理。",
    "source": "大都会艺术博物馆",
    "url": "https://www.metmuseum.org/essays/nineteenth-century-french-realism"
  },
  "样式主义": {
    "type": "风格特点",
    "name": "样式主义",
    "en": "Mannerism",
    "text": "样式主义常有意拉长人体比例，让四肢扭转、空间压缩，或让冷暖色彩产生突兀的对照。在格列柯的宗教画中，这些变化把视线引向上方，加强了人物的精神张力。",
    "source": "英国国家美术馆",
    "url": "https://www.nationalgallery.org.uk/paintings/glossary/mannerist"
  }
};
for(const r of paintings)r.movement=movements[r.decade];
const works=paintings.reduce((sum,r)=>sum+r.pics.length,0);
atlas.rows.push(...paintings);
atlas.paintingPins=[[576,0,'云层与山脊之间，一线金光照亮整座山谷。'],[548,0,'从花瓣边缘的深浅，读出芍药的层次。'],[529,0,'沿着笔触，看树枝、天空和道路如何转向。'],[530,0,'跟着沈周登上虎丘，看楼阁隐入云烟。']];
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
