/* ---------- application: renderer, sky & light, camera, labels, UI ---------- */
const $ = s => document.querySelector(s);
/* photo: key of a still from the school TV station's drone footage (PHOTOS is injected by build.py).
   sub: a minor spot: small label shown only from close by. BAR picks the main places for the bottom bar; the 地点 page
   of the panel lists every spot (PLACE_GROUPS). */
const POIS = [
  { id: 'gate', name: '南门 · 连廊', pos: [-2, 13.5, 51.2], view: { t: [-1, 6, 48.0], d: 135, az: 0.0, el: 0.28 }, photo: 'gate', pdate: '2023.12', desc: '学校的正门，在校园南侧。一道贴着陶土板的悬空连廊横跨入口，覆浅金色直立锁边金属坡屋顶，西端顺着日丽东路斜切落地，东端接入教学楼 1。连廊下由一粗一细两处支撑托起：东侧宽墩嵌着圆形校徽与竖排「宁波市鄞州中学」中英文校名，西侧是一根细圆柱；偏左侧是一座横跨校门内外、向南北凸出连廊的红砖保安室，底下通长设银色竖栏电动伸缩门，东侧有蓝色值班篷、人行通道雨棚及紧挨教学楼 1 凸出西南楼梯间的平顶门房。穿过连廊正对中央草坪与图书馆。' },
  { id: 'tower', name: '钟楼', pos: [-33.5, 49.2, -8], view: { t: [-33, 33, -8], d: 88, az: 0.85, el: 0.16 }, photo: 'tower', pcap: '实拍 · 校刊《鄞年・思叙》创刊号候选', desc: '校园的制高点，方形红砖塔身上布满小方窗，南面与行政楼之间隔着绿树。东西两面是浅米石材方钟盘，默认同步宁波当地实时时间（UTC+8）并按太阳高度角驱动全校光影，直接拖拽钟面上的时针或分针即可调节场景时间；南北两面是浅粉石材方板上同色的浮雕校徽：细圆环里是上方仰碗、框中方块、一道横梁与两重拱形组成的篆刻风格图案，下方刻着「1952」。夜里钟盘本身不亮，只有指针和十二道刻度条发光。塔顶是开敞的平台，四面连续红砖女儿墙正中各留一道细竖缝；塔脚朝草坪开一扇拱门，西侧一道两层砖廊连通图书馆与行政楼。' },
  { id: 'lawn', name: '中央草坪', pos: [0.7, 2, 0], view: { t: [0, 0, 0], d: 170, az: 0.0, el: 0.62 }, photo: 'lawn', pdate: '2024.08', desc: '南北约八十米的长草坪，两侧各有成排的行道树，是南门、钟楼与图书馆之间的中轴。' },
  { id: 'admin', name: '行政楼', pos: [-60, 16, 9.8], view: { t: [-52, 5, 15.8], d: 120, az: 0.25, el: 0.42 }, photo: 'admin', pdate: '2024.09', desc: '钟楼与南门之间、草坪西侧的三层红砖楼，东山墙高处竖写着「行政楼」。正门在南面东半段：底层是砖墩之间的玻璃门厅，门前是一片高出地面几级台阶的浅色石材铺地。北面有一道两层砖廊，贴着钟楼西侧通到图书馆。' },
  { id: 'lib', name: '图书馆', pos: [-6, 33, -73.5], view: { t: [-6, 12, -69.5], d: 150, az: 0.3, el: 0.42 }, photo: 'lib', pdate: '2023.12', desc: '中轴北端的主体建筑。南北两面底层都是内凹的两层通高玻璃柱廊，均设有玻璃大门与宽阔的石材大台阶，分别面向中央草坪与湖面（西南砖墙配小方窗与无障碍石坡道）；西侧设西南通高竖缝侧入口、中段二层凸出实砖体与北侧花岗岩台阶入口、西北玻璃楼梯间；西北角一座整栋高的实砖楼梯塔向北凸出，与北立面隔着一道种着树的窄缝、由窄连廊相接，北面（后门）的抬高平台和台阶沿整个北立面通长；东侧设东北凹进门厅及面向喷泉鱼池的深凹三层通高玻璃幕墙侧门，紧挨两层覆绿屋面附楼，并通过略向北退进的连廊与教学楼 4 相连。后部阅览大厅五级白色锯齿采光顶向东倾斜，西侧为整面绿色斜玻璃幕墙。' },
  { id: 'fountain', name: '喷泉鱼池', sub: true, pos: [47, 2.8, -71.3], view: { t: [46, 2, -72], d: 58, az: 1.62, el: 0.55 }, photo: 'fountain', pdate: '2026.11', desc: '嵌在图书馆东墙、两层附楼与教学楼 4 北墙之间的深色鱼池，养着锦鲤，池里有几处喷头。西侧贴着图书馆是一块人造草皮台地；东侧是一条贴着池边的石阶步道：北头从湖边小路走上一座白色压顶的小砖拱桥，沿池走过玻璃栏杆的一段，再上几级台阶到教学楼 4 北面的入口。步道外是一条水生植物带，再外面才是湖。附楼是灰色平屋面，朝池一面开着两层通高的竖条窗。' },
  { id: 'teach', name: '教学楼 1–4', pos: [78, 24, 3.2], view: { t: [78, 8, 1.2], d: 190, az: 0.5, el: 0.6 }, photo: 'teach', pdate: '2024.08', desc: '四排东西向的教学楼，从南门往里依次是 1、2、3、4 号，均采用「单侧退进敞廊 + 另一侧教室外墙配外凸红砖空调盒」的不对称构造：1–3 号楼四层，南侧为整面退进 2.6 米的 1–4 层敞开单侧走廊（底层抬高设砖墩柱廊与大台阶，二至四层由密排红砖柱与拦河墙围合出进深通道和退进教室窗门），北侧为教室大窗与成列外凸红砖空调托盒；4 号楼五层且朝向反转，连底层也和上面几层一样：北侧临河是敞开走廊（底层走廊在三道宽阔红砖平缓拱洞后面，一至五层上下对齐），南侧是教室，楼上外墙挂外凸空调盒，底层朝庭院一面是同样三道大拱的拱墙。北面西端拱下是入口门厅（白墙上一排黄色电话），一条白墙走廊沿楼西端向南，从南侧砖墩里的出口下几级台阶，正好落到 3、4 号楼之间西连桥底下的有顶走道上；东端另有一条同样的白墙走廊南北穿过，与底层走廊和双层桥下层在这里相交成十字路口。东连廊朝中庭一侧同样退进成 1–4 层敞廊，底层在 3、4 号楼之间整段架空，朝体育馆的东立面是成排窗带，在与各楼梯端相接处开着通高的玻璃竖缝；西侧连廊二至四层通透贯通并开出宽约十米的大台阶入口，4 号楼楼号写在图书馆东侧退进连廊东端的实砖角墩上。东端另有双层桥通往食堂。' },
  { id: 'lab', name: '实验楼', pos: [-104, 22, -75.8], view: { t: [-104, 8, -75.8], d: 180, az: -0.45, el: 0.62 }, photo: 'lab', pdate: '2023.12', desc: '科教中心南半边的回字形四层红砖楼，东南角高出屋面的楼梯塔上竖写着「科教中心」。全楼四翼内外立面截然不同：西翼两层矮楼底层架空、二层临西侧校道开竖肋窗，南北两翼外立面为教室竖肋窗配成列外凸红砖空调托盒（南翼底层为实砖外墙，窗带从二层开始），东翼外侧带二层实砖凸出体与侧门；而朝向中庭一侧则整圈退进为真实的 1–4 层敞开走廊（底层对称圆砖柱白石大台阶柱廊配绿篱花池，二至四层红砖柱廊内嵌退进教室窗门）。四面出入口贯通：南面有西南退进入口、中段红砖低墙与东南大跨架空门洞，北面有中偏西贯通林荫路的架空通道与东北外挑砖砌门厅大台阶。北排继续向西伸出一段双层架空翼楼，校道从高砖柱间穿过。' },
  { id: 'keyi', name: '科艺楼 · 天文台', pos: [-104, 22, -150.8], view: { t: [-100, 10, -142.8], d: 200, az: -0.5, el: 0.56 }, photo: 'keyi', pdate: '2023.12', desc: '科教中心北半边的回字形四层红砖楼，内外立面同样严格区分：西翼临西侧校道为一层带白栏杆绿顶裙房配二至四层纯实面红砖外墙，南北外立面为竖肋窗配外凸红砖空调托盒（北立面即背面底层是实砖墙，窗带从二层开始）；而朝向中庭四侧全部打开为立体退进走廊——西翼为四层通透玻璃栏板敞廊与西北玻璃幕墙楼梯间，北翼三层为浅灰混凝土挑板敞廊、四层为红砖柱廊，南翼与东翼则为 1–4 层红砖柱廊与圆砖柱底层柱廊。南翼西半与东翼四层更退进成开敞的绿草木栈道空中露台廊（隔着红砖外柱廊与顶梁直接透出草坪与花架梁），金色网壳球天文台立在南翼东南端，下方东山墙横写着「科艺中心」；东南角跨林荫路斑马线与实验楼正对外挑斜天窗砖砌门厅，东侧伸出半圆形演播厅面向湖面。' },
  { id: 'studio', name: '演播厅', pos: [-52, 11.5, -151.5], view: { t: [-56, 5, -151.5], d: 95, az: 2.15, el: 0.36 }, photo: 'studio', pdate: '2026 春', desc: '科艺楼东侧伸出的半圆形厅，一整面镂空砖墙朝着湖，墙顶写着「演播厅」。墙下是一弯深色石阶，再外面是红褐色的木栈道，水边立着系绳的短柱和两盏灯。' },
  { id: 'bakery', name: '课间物语 · 回廊', pos: [-144.8, 10.4, -111.5], view: { t: [-147, 3.2, -111.5], d: 72, az: -2.2, el: 0.44 }, photo: 'bakery', pdate: '2024.09', desc: '科教中心两个回字形之间那段两层矮楼的底层：北半是贯通林荫路的过街回廊，洞口外挑锈红色雨棚；南半是面包店「课间物语」，整个白框玻璃门面与招牌整体内缩进二层挑檐与回廊通道的荫蔽之下。南侧与架空楼相夹的转角是弧形露台，摆着桌椅和阳伞，南头深色墙写着「HELLO」，露台边立着「I ♥ YZZX」立体字。沿林荫路向东经石阶直达图书馆北面与湖南岸。' },
  { id: 'farm', name: '菜地', sub: true, pos: [-172, 5, -114.8], view: { t: [-170, 1, -115.8], d: 95, az: -2.0, el: 0.6 }, photo: 'garden', pdate: '2026 春', desc: '课间物语对面、路西的一片地。靠路是油菜花田，春天开成一片黄；往西是围着矮篱笆的菜地，四周是砖铺小路。花田北头和菜地西南各有一座木花架，再往西北是一片竹林。旁边架空楼西头的墙脚下卧着一只白色圆筒舱体。' },
  { id: 'history', name: '校史馆', pos: [-113, 10, -23], view: { t: [-113, 3, -25], d: 95, az: 0.2, el: 0.5 }, photo: 'oldhouse', pdate: '2023.12', desc: '钟楼西边花园里的一座工字形灰砖灰瓦平房：东西向南主厅、南北中脊与北端横向坡顶小翼相交，配红色窗框、深灰基座与坡面通风槽，南面门廊的山花上有一颗红星与红色雨棚。东侧草坪上立着一对石墙浮雕。' },
  { id: 'pond', name: '湖 · 水系', pos: [20, 2, -150], view: { t: [24, 0, -140], d: 190, az: 0.25, el: 0.5 }, photo: 'pond', pdate: '2023.12', desc: '校园中部的湖，湖里有三座方形石砌小岛，各种着四棵树。南岸是图书馆北面的条纹广场与亲水石阶，西岸是演播厅的木栈道；湖水向东过带白色石拱边的砖桥（东岸北侧临水立着一座穹顶小亭）连着莲池花园广场与亲水栈道，红砖铺地间嵌着浅色石材分格带，中央立着一块镶金色圆心的白色大理石圆盘雕塑，旁边草坪上卧着一块天然石板，再顺着教学楼与体育馆之间的河道向南、沿校园东南边缘流进金达南路下的涵洞。' },
  { id: 'dorm', name: '公寓楼 1–6', pos: [162, 21, -171.6], view: { t: [170, 8, -181.6], d: 230, az: 0.45, el: 0.55 }, photo: 'dorm', pdate: '2023.12', desc: '三排对称布置的五层学生公寓（及最北侧三栋六层宿舍），南北立面截然分明：底层整层架空（砖柱、走着管线的浅色吊顶，可以直接穿行到后面庭院），外端楼梯间从庭院一侧经带雨棚的砖门斗进出；南立面从二层起整排向内凹进 1.65 米构成真实的三维生活阳台（每户由通高红砖分户墙分隔，配挑出楼板、红砖压顶栏板与金属栏杆、内凹玻璃推拉门窗、空调外机与晾晒衣物，夜晚室内灯光从凹进阳台透出）；北立面为密排窄高走廊窗并成列外挑红砖设备盒。内侧端头均设高出屋面的实砖楼梯间，西排三栋西山墙上竖写着「公寓楼 2」「公寓楼 4」「公寓楼 6」，东排三栋东山墙上竖写着「公寓楼 1」「公寓楼 3」「公寓楼 5」；1–2 排之间以一层平顶裙房相连，各排之间是铺着石板小路的草坪庭院。公寓楼 1–6 屋顶为白色保温热水管与银白色储水罐、热泵机组（北侧三栋六层宿舍楼顶则敷设亮蓝色热水管与三联蓝色储水罐）。南端与食堂之间是砖砌过街门洞，小卖部（启真教育超市）就在门洞西侧平房里；女寝入口在公寓楼 2 东端，男寝入口在公寓楼 1 西端、门洞北头。' },
  { id: 'shop', name: '小卖部', pos: [160.4, 6.4, -137.6], view: { t: [158, 2.5, -133], d: 44, az: -0.15, el: 0.28 }, photo: 'shop', pdate: '2026.11', desc: '公寓楼门口的「启真教育超市」。最南一排公寓楼之间的连接体为一层平房，前檐是一道冲孔陶土饰面的宽平弧形拱楣，拱下内凹的红砖墙上开满三组深凹方孔、挂着蓝黄小牌，三级浅灰花岗岩台阶通长；两端各有一扇一样的玻璃双开门，挂着防尘透明门帘，左门上方是深蓝底金字「启真教育超市」招牌，右门上方是一块小蓝牌。紧挨着它西侧是女寝入口；东边是跨在校内道路上的砖砌过街门洞，北半是通往男生宿舍的过道，过道东侧是一间玻璃墙的水果店（侧门开向过道，朝路一面是大块菱形砖花格）；南半的窄洞里，两台自动售货机背靠另一块朝路的菱形砖花格并排立着。门洞下是密排金属条吊顶，路上摆着花岗岩圆球路障。路南从门洞沿食堂北附楼西墙往南是一段有顶回廊，再往南接食堂西侧的底层柱廊直到双层桥。门洞东面路边是一间粉色的垃圾房。' },
  { id: 'dormf', name: '女寝入口', sub: true, pos: [148.2, 4.2, -134.8], view: { t: [150, 2, -131], d: 46, az: 0.25, el: 0.42 }, photo: 'dormf', pdate: '2024.09', desc: '女生寝室入口，位于公寓楼 2 东端实砖楼梯间底层（上方整面红砖墙排布着四行小方窗），宽阔的深色玻璃门厅整体内缩在二层砖墙荫蔽之下、门前围着低矮绿篱，紧挨着启真教育超市拱门西侧。' },
  { id: 'dormm', name: '男寝入口', sub: true, pos: [172.0, 6.8, -134.0], view: { t: [170, 2, -131.6], d: 48, az: -0.4, el: 0.42 }, photo: 'dormm', pdate: '2026.11', desc: '男生寝室入口，位于公寓楼 1 西端实砖楼梯间底层：从路上走进过街门洞北半的过道，尽头就是门头写着「男生宿舍」的深色玻璃门厅，过道东侧是玻璃墙的水果店。与女寝入口对称同型，上方砖墙排布着小方窗。' },
  { id: 'fruit', name: '水果店', sub: true, pos: [173.6, 3.6, -131.2], view: { t: [174.5, 1.6, -132.6], d: 18, az: 1.47, el: 0.2 }, photo: 'fruit', pcap: '实拍 · 2026.11', desc: '过街门洞北半、通往男生宿舍那条过道东侧的一间小水果店：四面是玻璃墙（朝东一面是磨砂玻璃），侧门开向过道，店里摆着一排排水果筐；朝路的一面是砖墩上嵌着的一大块菱形砖花格，与路南窄洞里自动售货机背后的花格相对。' },
  { id: 'vending', name: '自动售货机', sub: true, pos: [173.3, 3.2, -119.3], view: { t: [172.0, 1.3, -118.3], d: 16, az: -1.53, el: 0.09, fov: 24 }, photo: 'vending', pcap: '实拍 · 2026.11', desc: '过街门洞南半那道窄洞里，两台蓝白色饮料自动售货机并排立着，背靠一块朝路的菱形砖花格（与路北水果店的花格相对），正面朝着窄洞；窄洞东头是一道矮砖墙，墙上敞开，看得到食堂北附楼前的草坪和白色燃气调压柜。窄洞西头就是沿食堂北附楼西墙往南的有顶回廊的入口，回廊往南接食堂西侧的底层柱廊，一直通到双层桥。' },
  { id: 'canteen', name: '食堂', pos: [192, 17, -82.4], view: { t: [192, 6, -80.4], d: 140, az: 0.5, el: 0.55 }, photo: 'canteen', pdate: '2024.09', desc: '公寓楼与体育馆之间的三层建筑，西墙高处写着「餐厅」。西南角的入口在二层，与双层桥的上层桥面齐平；入口上方吊着一片灰色雨棚，再上面是带砖花格栏杆的敞廊；桥的下层通到一层。西立面底层整段退进成圆砖柱半架空柱廊，北接沿北附楼西墙的有顶回廊通到公寓楼门洞（门洞南半的窄洞里立着两台自动售货机），南接双层桥的下层；柱廊西沿直接贴接花岗岩台阶与南端一道窄坡道，下到开阔的红白条纹滨河步道。南半边屋顶架着光伏板，南沿是一长排白色空调外机；北半边三层是敞开的屋顶天台，有门从三楼餐厅走出天台，西北角与东侧均设有楼梯间门可再走进去下楼。' },
  { id: 'bridge2', name: '双层桥', sub: true, pos: [141, 8.4, -59.6], view: { t: [141, 3, -58.5], d: 96, az: 0.55, el: 0.5 }, photo: 'bridge2', cover: true, pcap: '实拍 · 校刊《鄞年・思叙》创刊号封面', desc: '教学楼 4 与食堂之间的人行桥，也是校刊《鄞年・思叙》创刊号的封面取景地。桥分上下两层：上层桥面铺灰色方砖，两侧是玻璃栏板，与食堂二层入口齐平，桥面上有两处楼梯口；下层在岸边高度，通食堂一层，西头接进教学楼 4 东端，与楼里南北走向的走廊和沿北侧的底层走廊交成十字路口；两侧砖墙开着三跨宽阔的平缓砖拱与醒目白边。它南边约九米是三孔车行桥。' },
  { id: 'gym', name: '体育馆', pos: [232, 22, -15.2], view: { t: [242, 6, -13.2], d: 195, az: 0.55, el: 0.42 }, photo: 'gym', pdate: '2026 春', desc: '东西两座底部斜切挑出的大跨度场馆，外墙是平整的橙褐色陶土板，四角为大片实面挑角，中段排布密排竖肋；北面沿路的银杏下立着一排香槟色不锈钢人像雕塑，两馆之间北端是一座蓝色玻璃楼梯塔和玻璃栏板的二层连桥，东西两端外墙高处均写着「体育中心」；屋顶是灰蓝色锯齿形金属屋脊（西馆贴光伏板，东馆为光面金属配东侧深灰平屋面）。建筑四周由架空石材二层平台与丰富的室外楼梯组织出入口：东馆东端上部整体悬挑约九米，底面斜切，下面退进一层通高玻璃幕墙，极其宽阔的东大台阶就一直爬进这片悬挑下的平台，台阶中内嵌三道红砖护墙的下沉楼梯口；南侧临河平台两端分出东西两道长坡道大台阶；两馆之间是带两处深色下沉水池庭院、斜向二层连桥与玻璃幕墙大厅的开敞中庭。' },
  { id: 'field', name: '田径场', pos: [332, 3, -140], view: { t: [332, 0, -140], d: 250, az: 0.9, el: 0.6 }, photo: 'field', pdate: '2023', desc: '标准 400 米蓝色跑道，中央是整片带球门和标准白线的天然足球草坪，南北两端半圆弯道内为绿色塑胶（北弯道东侧设白色框架投掷笼，南弯道内有两片草坪铅球投掷区）。西侧主席台与南北看台连为一体：三段各三跨白色膜顶棚由两片斜向膜棚与过街砖桥相连；看台以西是八片篮球场、西网球场和北单杠健身区。跑道南侧沿路是一道底下种着红叶石楠的高围网，西南角是围在铁网笼里的绿色钢看台和南单杠健身区；高围网到东门门卫室旁为止，从那里岔出一条小路往东北走：右手是砖墩黑铁栏杆的校园围墙（中间有一道车辆进出的推拉门），左手隔着一道红叶石楠绿篱和种着树的草地就是跑道，一直通到风雨跑道。校园围墙沿金达南路往北，再顺着北边的小河绕到田径场北头。东侧依次是带南北两处立体沙坑的跳远助跑道、一整条白色膜筒拱的风雨跑道（棚前有主席台与三根旗杆，棚与东侧球场之间那段小路靠球场一侧有围网），以及棚后的小足球场、两片排球场和东网球场。北弯道外立着一块大屏。' },
  { id: 'fengyu', name: '风雨跑道', sub: true, pos: [392.0, 8.8, -140], view: { t: [392, 2, -140], d: 145, az: -1.2, el: 0.45 }, photo: 'fengyu', pdate: '2023', desc: '田径场东侧、靠球场的一长条风雨跑道：一整条连续的白色膜筒拱，由一榀榀腿上开着圆孔的白色拱形钢架托起，下面是一段蓝色直跑道，下雨、暴晒时也能跑步。棚前南北两端各有一座跳远沙坑。' },
  { id: 'bball', name: '篮球场', sub: true, maxD: 350, pos: [252.5, 4.0, -114.0], view: { t: [252.5, 2, -114], d: 130, az: -0.75, el: 0.55 }, photo: 'bball', pdate: '2023.12', desc: '西看台以西的八片室外标准篮球场，四排两列并排布置，绿色场地配蓝色三秒区和中圈，共十六座篮球架，四周由深绿色铁丝围网和夜间照明灯柱围合。' },
  { id: 'tennisw', name: '西网球场', sub: true, maxD: 350, pos: [252.5, 4.0, -196.2], view: { t: [252.5, 2, -196], d: 78, az: -0.45, el: 0.55 }, photo: 'tennisw', pdate: '2026.09', desc: '篮球场北侧的两片室外硬地网球场，蓝色场芯配绿色缓冲区，中间立着三根高杆灯柱。校内另一处网球场在风雨跑道东边（东网球场）。' },
  { id: 'bars', name: '北单杠', sub: true, maxD: 350, pos: [276.0, 4.0, -196.8], view: { t: [276.0, 2, -196.5], d: 44, az: 0.75, el: 0.48 }, photo: 'bars', pdate: '2023', desc: '西看台北侧、西网球场东边的室外健身区：三排蓝柱黄杠单杠、四副双杠、两架蓝白肋木架和一架黄顶攀爬云梯架。校内另一处单杠在田径场西南角（南单杠）。' },
  { id: 'bars2', name: '南单杠', sub: true, maxD: 350, pos: [279.8, 4.0, -58.8], view: { t: [279.8, 1.2, -58.8], d: 24, az: 2.35, el: 0.52 }, photo: 'bars2', pcap: '实拍 · 2026.11', desc: '田径场西南角、绿色钢看台西边的室外健身区：深绿色橡胶地垫上立着四副蓝柱黄杠的南北向单杠（东西两列、每列高低两副），正中间是背靠背的双面白色智能健身终端，南面紧挨跑道外沿铁丝网，北、东、西三面均向跑道和篮球场敞开。校内另一处单杠在西看台北侧（北单杠）。' },
  { id: 'futsal', name: '小足球场', sub: true, maxD: 350, pos: [406.5, 4.0, -173.4], view: { t: [406.5, 2, -173.4], d: 64, az: 0.95, el: 0.52 }, photo: 'futsal', pdate: '2023', desc: '风雨跑道东北侧的室外人造草皮小足球场，四周高围网环绕，南北两端设小型球门。' },
  { id: 'volley', name: '排球场', sub: true, maxD: 350, pos: [406.5, 4.0, -133.4], view: { t: [406.5, 2, -133.4], d: 76, az: 1.05, el: 0.52 }, photo: 'volley', pdate: '2023', desc: '风雨跑道以东、小足球场南侧的两片室外硬地排球场，蓝色球场区配绿色边区与立柱球网。' },
  { id: 'tennise', name: '东网球场', sub: true, maxD: 350, pos: [422.1, 4.0, -147.5], view: { t: [422.1, 2, -147.5], d: 78, az: 1.15, el: 0.52 }, photo: 'tennis', pdate: '2023', desc: '排球场东侧的两片室外硬地网球场，东面隔着一条茂密的绿化树带便是金达南路。校内另一处网球场在篮球场北侧（西网球场）。' },
  { id: 'egate', name: '东门', pos: [355, 8.5, -35], view: { t: [352, 2, -36], d: 96, az: 0.9, el: 0.45 }, photo: 'egate', pdate: '2026.11', desc: '体育馆东侧、金达南路上的校门。体育馆北面那条东西向的路，从教学区过车行桥一路向东，在这里折向东南出校；门口无跨街顶棚：西北侧是一座高起的红砖门卫室，底层朝门一面为玻璃值班亭，门前立着一排高低错落的灰色钢板标识（其中一块嵌着校徽）；两侧砖砌门墩之间是深灰色竖杆推拉门与车辆道闸。' },
  { id: 'parking', name: '停车场', pos: [135, 4, 132], view: { t: [150, 0, 135], d: 230, az: 0.3, el: 0.72 }, photo: 'parking', pdate: '2026.09', desc: '南门东南侧的地面停车场。靠校园的一边开着东南门，车辆出入口在金达南路一侧；东北面隔着一片长草的空地就是小河，校园与空地之间有一道围墙。' },
  { id: 'segate', name: '东南门', sub: true, pos: [103.5, 5.4, 91], view: { t: [104, 1, 91], d: 72, az: 0.9, el: 0.55 }, photo: 'segate', pdate: '2026.09', desc: '停车场通校园的小门，在停车场西北边，有一间门房。' },
  { id: 'pgate', name: '停车场出入口', sub: true, pos: [245.5, 5, 124.5], view: { t: [242, 1, 126], d: 84, az: 0.9, el: 0.6 }, photo: 'pgate', pdate: '2026.09', desc: '停车场通金达南路的车辆出入口，有一间岗亭。' },
  { id: 'lqschool', name: '蓝青学校', pos: [28, 24, -223.5], view: { t: [40, 8, -253.5], d: 260, az: 0.2, el: 0.6 }, photo: 'lqschool', pdate: '2026.09', desc: '湖北岸相邻的蓝青学校，与鄞州中学同期建成，同样是红砖建筑；两校之间在公寓楼东西两侧校道及西北跨河红砖拱桥上设有三道黑色竖杆分隔门。', minor: true }
];
/* the 地点 page of the panel in the top right corner: areas in tour order, places in each roughly as they lie on the
   ground. A spot left out here still shows, under 其他. */
const PLACE_GROUPS = [
  ['校门', ['gate', 'egate', 'segate']],
  ['中轴', ['lawn', 'tower', 'admin', 'history', 'lib', 'fountain', 'pond']],
  ['教学', ['teach', 'lab', 'keyi', 'studio', 'farm']],
  ['生活', ['dorm', 'dormf', 'dormm', 'shop', 'fruit', 'vending', 'canteen', 'bridge2', 'bakery']],
  ['运动', ['gym', 'field', 'fengyu', 'bball', 'volley', 'futsal', 'tennisw', 'tennise', 'bars', 'bars2']],
  ['周边', ['parking', 'pgate', 'lqschool']]
];
const BAR = ['gate', 'tower', 'lib', 'teach', 'lab', 'keyi', 'dorm', 'canteen', 'gym', 'field'];   // the bottom bar: the main places only
const HOME = { t: [-1, 4, 22], d: 162, az: 0, el: 0.42, fov: 44 };                       // centred on the middle of 南门, zoomed in clear of south towers
const WIDE = { t: [120, 0, -130], d: 900, az: 0.5, el: 0.7 };
const CLOCK_VIEW = { t: [-29.5, 38.5, -8], d: 46, az: 1.15, el: 0.18 };               // close-up of the clock tower east face for hand dragging

function startApp(saved) {
  const app = $('#app'), canvas = $('#scene');
  const mobile = /Android|iPhone|iPad|iPod|Mobile|HarmonyOS/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && Math.min(screen.width, screen.height) < 900);
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); }
  catch (e) { $('#loading').classList.add('fail'); $('#loadText').textContent = '这台设备的浏览器没有开启 WebGL，无法显示三维场景。'; return; }
  const maxTex = renderer.capabilities.maxTextureSize;
  const quality = {
    groundPx: Math.min(maxTex, mobile ? 3072 : 4096), midPx: Math.min(maxTex, mobile ? 1024 : 2048), shadow: Math.min(maxTex, mobile ? 2048 : 4096),
    treeDetail: 1, farShadows: !mobile, dpr: Math.min(window.devicePixelRatio || 1, mobile ? 2 : 2)
  };
  MAX_ANISO = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  renderer.setPixelRatio(quality.dpr);
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.NoToneMapping;                 // keeps the brick and foliage colours as painted
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; renderer.shadowMap.autoUpdate = false;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, 2, 16000);
  const dyn = { letters: [] };
  // Solar model at Yinzhou High School (29.802897°N, 121.580785°E; equinox declination δ = 0°):
  // converts device UTC clock to Ningbo wall-clock time (UTC+8, Asia/Shanghai) and applies Ningbo's longitude offset (+6.32 min vs 120°E).
  const LAT = 29.802897 * Math.PI / 180, SIN_LAT = Math.sin(LAT), COS_LAT = Math.cos(LAT);
  const LON = 121.580785, TZ_OFFSET_MIN = 8 * 60, LON_OFFSET_MIN = (LON - 120) * 4;
  const MOON_DIR = new THREE.Vector3(Math.sin(0.9) * Math.cos(0.75), Math.sin(0.75), Math.cos(0.9) * Math.cos(0.75));
  const dateToMinutes = d => {
    const now = d || new Date();
    const utcMin = now.getUTCHours() * 60 + now.getUTCMinutes() + now.getUTCSeconds() / 60;
    return ((utcMin + TZ_OFFSET_MIN) % 1440 + 1440) % 1440;
  };
  const TIME_PRESETS = { dawn: 390, morning: 540, noon: 720, day: 840, dusk: 1035, sunset: 1080, night: 1320 };
  function parseTimeInput(v, isMinutes) {
    if (v instanceof Date) return dateToMinutes(v);
    if (typeof v === 'number' && isFinite(v)) return isMinutes ? v : v * 60;
    if (typeof v === 'string') {
      const s = v.trim().toLowerCase();
      if (TIME_PRESETS[s] !== undefined) return TIME_PRESETS[s];
      const m = /^(\d{1,2}):(\d{2})(?::(\d{2}))?$/.exec(s);
      if (m) return Number(m[1]) * 60 + Number(m[2]) + (m[3] ? Number(m[3]) / 60 : 0);
      const n = Number(s); if (isFinite(n)) return n * 60;
    }
    return dateToMinutes(new Date());
  }
  function solarAt(minutes) {
    const m = ((minutes % 1440) + 1440) % 1440;
    const H = ((m + LON_OFFSET_MIN) / 60 - 12) * (Math.PI / 12);
    const sx = -Math.sin(H), sy = COS_LAT * Math.cos(H), sz = SIN_LAT * Math.cos(H);
    const el = Math.asin(clamp(sy, -1, 1)), az = Math.atan2(sx, sz);
    return { m, sx, sy, sz, el, elDeg: el * 180 / Math.PI, az, azDeg: az * 180 / Math.PI };
  }
  function fmtTime(mins) {
    const tot = ((Math.round(mins) % 1440) + 1440) % 1440;
    const hh = Math.floor(tot / 60), mm = tot % 60;
    return (hh < 10 ? '0' : '') + hh + ':' + (mm < 10 ? '0' : '') + mm;
  }
  function solarPhase(m, elDeg) {
    if (elDeg >= 12) return m < 660 ? '上午' : m < 840 ? '正午' : '下午';
    if (elDeg >= 0) return m < 720 ? '日出' : '黄昏';
    if (elDeg > -12) return m < 720 ? '晨光' : '暮光';
    return '夜晚';
  }
  let manualTime = saved.minutes !== undefined || Boolean(saved.time);
  const initMinutes = saved.minutes !== undefined ? saved.minutes : (saved.time ? parseTimeInput(saved.time) : dateToMinutes(new Date()));
  const state = { time: 'day', minutes: initMinutes, sunElDeg: 0, sunAzDeg: 0, manualTime, labels: saved.labels !== false, orbit: false, poi: null, night: 0, built: false };

  /* ---- sky dome ---- */
  const skyU = { top: { value: new THREE.Color() }, hor: { value: new THREE.Color() }, sunDir: { value: new THREE.Vector3(0, 1, 0) }, sunCol: { value: new THREE.Color() }, moonDir: { value: MOON_DIR.clone() }, night: { value: 0 }, cloud: { value: 0.5 }, t: { value: 0 } };
  const sky = new THREE.Mesh(new THREE.SphereGeometry(9000, 32, 16), new THREE.ShaderMaterial({
    uniforms: skyU, side: THREE.BackSide, depthWrite: false, fog: false,
    vertexShader: 'varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: [
      'varying vec3 vDir; uniform vec3 top; uniform vec3 hor; uniform vec3 sunDir; uniform vec3 sunCol; uniform vec3 moonDir; uniform float night; uniform float cloud; uniform float t;',
      'float h21(vec2 p){ p = fract(p*vec2(123.34,456.21)); p += dot(p,p+45.32); return fract(p.x*p.y); }',
      'float vn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x), mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x), f.y); }',
      'float fbm(vec2 p){ float a=0.5, s=0.0; for(int i=0;i<5;i++){ s+=a*vn(p); p=p*2.03+vec2(7.1,3.7); a*=0.5; } return s; }',
      'void main(){ vec3 d = normalize(vDir); float y = max(d.y, 0.0);',
      '  vec3 c = mix(hor, top, pow(y, 0.42));',
      '  vec3 sDir = normalize(sunDir); float sd = max(dot(d, sDir), 0.0);',
      '  float sunGlow = smoothstep(-0.22, 0.06, sDir.y); float sunDisc = smoothstep(-0.015, 0.02, sDir.y);',
      '  c += sunCol * (pow(sd, 5.0)*0.24 + pow(sd, 36.0)*0.22) * sunGlow;',
      '  c += sunCol * (pow(sd, 96.0)*0.48 + smoothstep(0.9993, 0.9997, sd)*3.0) * sunDisc;',
      '  float md = max(dot(d, normalize(moonDir)), 0.0);',
      '  c += vec3(0.62, 0.72, 0.96) * (pow(md, 42.0)*0.14 + smoothstep(0.9994, 0.99975, md)*1.5) * smoothstep(0.35, 0.92, night);',
      '  vec2 q = d.xz / (y + 0.16) * 1.25 + vec2(t*0.004, 0.0);',
      '  float cl = smoothstep(1.0 - cloud*0.62, 1.12, fbm(q) + 0.42*fbm(q*2.7+3.1)) * smoothstep(0.02, 0.22, y);',
      '  vec3 cc = mix(vec3(1.0), hor*1.05 + sunCol*0.25*sunGlow, 0.35) * (1.0 - night*0.86);',
      '  c = mix(c, cc, cl*0.85);',
      '  float st = step(0.9982, h21(floor(d.xz/(y+0.3)*240.0))) * smoothstep(0.45, 0.95, night) * smoothstep(0.05,0.3,y) * (1.0-cl);',
      '  c += vec3(st);',
      '  if (d.y < 0.0) c = mix(hor, hor*0.8, clamp(-d.y*4.0, 0.0, 1.0));',
      '  gl_FragColor = vec4(c, 1.0);',
      '  #include <encodings_fragment>',
      '}'
    ].join('\n')
  }));
  sky.frustumCulled = false; scene.add(sky);
  const envScene = new THREE.Scene(), envSky = new THREE.Mesh(sky.geometry, sky.material);
  envSky.frustumCulled = false; envScene.add(envSky);
  scene.fog = new THREE.Fog(0xc8d8e4, 900, 5200);
  const sun = new THREE.DirectionalLight(0xffffff, 1), hemi = new THREE.HemisphereLight(0xffffff, 0x666666, 0.5);
  sun.castShadow = true; sun.shadow.mapSize.set(quality.shadow, quality.shadow);
  const sc = sun.shadow.camera; sc.left = -470; sc.right = 470; sc.top = 470; sc.bottom = -470; sc.near = 50; sc.far = 2600; sc.updateProjectionMatrix();
  sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.5;
  scene.add(sun); scene.add(sun.target); scene.add(hemi);
  sun.target.position.set(130, 0, -150);
  const pmrem = new THREE.PMREMGenerator(renderer);
  let envRT = null, lastEnvAt = 0, lastEnvEl = 999;
  const SOLAR_STOPS = [
    { el: -14, sun: [150, 176, 236], si: 0.00, top: [5, 9, 24],     hor: [24, 34, 62],    fog: [16, 23, 42],    hs: [60, 78, 130],   hg: [16, 16, 24],  hi: 0.22, night: 1.00, cloud: 0.30, env: 0.22 },
    { el:  -6, sun: [246, 126, 86],  si: 0.00, top: [20, 32, 74],   hor: [122, 92, 114],  fog: [88, 76, 98],    hs: [104, 110, 158], hg: [44, 40, 48],  hi: 0.26, night: 0.80, cloud: 0.48, env: 0.26 },
    { el:  -2, sun: [252, 126, 76],  si: 0.00, top: [36, 56, 112],  hor: [216, 136, 100], fog: [182, 126, 110], hs: [140, 136, 182], hg: [68, 58, 60],  hi: 0.27, night: 0.64, cloud: 0.56, env: 0.29 },
    { el:   0, sun: [255, 130, 72],  si: 0.34, top: [44, 68, 132],  hor: [244, 152, 102], fog: [210, 146, 118], hs: [156, 148, 192], hg: [80, 68, 66],  hi: 0.28, night: 0.54, cloud: 0.58, env: 0.30 },
    { el:  10, sun: [255, 170, 104], si: 1.18, top: [58, 84, 148],  hor: [246, 186, 134], fog: [222, 176, 146], hs: [170, 164, 206], hg: [96, 80, 76],  hi: 0.30, night: 0.34, cloud: 0.58, env: 0.32 },
    { el:  24, sun: [255, 224, 186], si: 1.18, top: [54, 106, 188], hor: [212, 214, 218], fog: [202, 210, 220], hs: [176, 200, 242], hg: [114, 106, 92], hi: 0.30, night: 0.00, cloud: 0.46, env: 0.30 },
    { el:  49, sun: [255, 244, 224], si: 1.20, top: [52, 112, 200], hor: [188, 214, 236], fog: [188, 212, 232], hs: [176, 206, 255], hg: [120, 112, 96], hi: 0.30, night: 0.00, cloud: 0.42, env: 0.30 },
    { el:  61, sun: [255, 250, 240], si: 1.28, top: [44, 108, 206], hor: [182, 216, 242], fog: [184, 214, 238], hs: [184, 214, 255], hg: [126, 118, 102], hi: 0.32, night: 0.00, cloud: 0.38, env: 0.32 }
  ];
  function sampleSolar(elDeg) {
    if (elDeg <= SOLAR_STOPS[0].el) return SOLAR_STOPS[0];
    const last = SOLAR_STOPS[SOLAR_STOPS.length - 1];
    if (elDeg >= last.el) return last;
    for (let i = 0; i < SOLAR_STOPS.length - 1; i++) {
      const a = SOLAR_STOPS[i], b = SOLAR_STOPS[i + 1];
      if (elDeg >= a.el && elDeg <= b.el) {
        const t = smooth((elDeg - a.el) / (b.el - a.el));
        return {
          sun: mix(a.sun, b.sun, t), si: lerp(a.si, b.si, t), top: mix(a.top, b.top, t), hor: mix(a.hor, b.hor, t),
          fog: mix(a.fog, b.fog, t), hs: mix(a.hs, b.hs, t), hg: mix(a.hg, b.hg, t), hi: lerp(a.hi, b.hi, t),
          night: lerp(a.night, b.night, t), cloud: lerp(a.cloud, b.cloud, t), env: lerp(a.env, b.env, t)
        };
      }
    }
    return last;
  }
  function updateEnv(force) {
    const now = performance.now();
    if (!force && (now - lastEnvAt < 220 || Math.abs(state.sunElDeg - lastEnvEl) < 2.2)) return;
    lastEnvAt = now; lastEnvEl = state.sunElDeg;
    const rt = pmrem.fromScene(envScene, 0.02, 10, 12000);
    if (envRT) envRT.dispose(); envRT = rt; scene.environment = rt.texture;
  }

  const mats = {};
  let lamps = null, shadowFrames = 0, shadowUntil = 0;
  let lastLightEl = 999, lastLightAz = 999, lastLightNight = -1;
  let clockDrag = null, clockHover = null, hudTimer = null;
  const sunDirV = new THREE.Vector3(), lightDirV = new THREE.Vector3();
  const HAND_BASE = C([222, 228, 206]), HAND_HOVER = C([255, 222, 150]), HAND_DRAG = C([255, 232, 166]);
  const FRAME_BASE = C([244, 244, 240]), FRAME_HI = C([255, 238, 210]);
  const HAND_EMIT_BASE = C([246, 240, 210]), HAND_EMIT_HI = C([255, 152, 58]);
  function showClockHud(txt, active, autoHideMs) {
    const el = $('#clockHud'); if (!el) return;
    clearTimeout(hudTimer); hudTimer = null;
    if (!txt) { el.hidden = true; el.classList.remove('active'); return; }
    el.textContent = txt; el.classList.toggle('active', Boolean(active)); el.hidden = false; placeHud(el);
    if (autoHideMs) hudTimer = setTimeout(() => { hudTimer = null; if (!clockDrag && !clockHover) { el.hidden = true; el.classList.remove('active'); } }, autoHideMs);
  }
  /* centred in the gap between the brand and the toolbar; where the two leave too little room, just under them */
  function placeHud(el) {
    el.style.top = '';
    const h = el.getBoundingClientRect(), t = $('.tools').getBoundingClientRect(), b = $('.brand').getBoundingClientRect();
    if (h.top < t.bottom && (h.right + 8 > t.left || h.left - 8 < b.right)) el.style.top = Math.round(Math.max(t.bottom, b.bottom) - app.getBoundingClientRect().top + 8) + 'px';
  }
  function updateClockHands(minutes) {
    if (!dyn.clockHands) return;
    const angH = ((minutes / 720) % 1) * TAU, angM = ((minutes / 60) % 1) * TAU;
    for (const f of dyn.clockHands.faces) {
      f.hour.rotation.x = -f.side * angH;
      f.min.rotation.x = -f.side * angM;
    }
  }
  function updateClockHighlight() {
    canvas.classList.toggle('clock-hover', Boolean(!clockDrag && clockHover));
    canvas.classList.toggle('clock-drag', Boolean(clockDrag));
    if (dyn.clockHands) {
      const baseEmit = 0.16 + state.night * 0.62, fBaseEmit = 0.08 + state.night * 0.34;
      for (const [key, mat, fMat] of [['hour', dyn.clockHands.hourMat, dyn.clockHands.hourFrameMat], ['min', dyn.clockHands.minMat, dyn.clockHands.minFrameMat]]) {
        const isDrag = clockDrag && clockDrag.hand === key;
        const isHov = !clockDrag && clockHover && clockHover.hand === key;
        mat.color.copy(isDrag ? HAND_DRAG : isHov ? HAND_HOVER : HAND_BASE);
        mat.emissive.copy((isDrag || isHov) ? HAND_EMIT_HI : HAND_EMIT_BASE);
        mat.emissiveIntensity = isDrag ? 0.95 : isHov ? 0.65 : baseEmit;
        if (fMat) {
          fMat.color.copy((isDrag || isHov) ? FRAME_HI : FRAME_BASE);
          fMat.emissive.copy((isDrag || isHov) ? HAND_EMIT_HI : HAND_EMIT_BASE);
          fMat.emissiveIntensity = isDrag ? 0.45 : isHov ? 0.28 : fBaseEmit;
        }
      }
      dyn.clockHands.capMat.emissiveIntensity = 0.1 + state.night * 0.35;
    }
    if (clockDrag) {
      const elStr = state.sunElDeg >= 0 ? ('太阳高度 ' + state.sunElDeg.toFixed(1) + '°') : ('地平线下 ' + Math.abs(state.sunElDeg).toFixed(1) + '°');
      showClockHud(fmtTime(state.minutes) + ' · ' + solarPhase(state.minutes, state.sunElDeg) + ' · ' + elStr, true, 0);
    } else if (clockHover) {
      const hName = clockHover.hand === 'min' ? '分针微调' : '时针调节';
      const elStr = state.sunElDeg >= 0 ? ('太阳高度 ' + state.sunElDeg.toFixed(1) + '°') : solarPhase(state.minutes, state.sunElDeg);
      showClockHud('拖拽' + hName + '时间 · ' + fmtTime(state.minutes) + ' · ' + elStr, false, 0);
    } else if (!hudTimer) {
      showClockHud('', false, 0);
    }
    needRender = Math.max(needRender, 2);
  }
  function applyTime(input, opts) {
    opts = opts || {};
    const fast = Boolean(opts.fast);
    if (!opts.keepAuto) { manualTime = true; state.manualTime = true; }
    const mins = parseTimeInput(input, Boolean(opts.minutes));
    const S = solarAt(mins), T = sampleSolar(S.elDeg);
    const key = S.elDeg >= 12 ? 'day' : S.elDeg > -6 ? 'dusk' : 'night';
    state.minutes = S.m; state.sunElDeg = S.elDeg; state.sunAzDeg = S.azDeg; state.time = key; state.night = T.night;
    sunDirV.set(S.sx, S.sy, S.sz);
    // seamless sun ↔ moon directional light handover at -2° solar altitude (where sun intensity = 0)
    if (S.elDeg > -2) {
      const lEl = Math.max(S.el, 4.5 * Math.PI / 180), hLen = Math.hypot(S.sx, S.sz) || 1;
      lightDirV.set(S.sx / hLen * Math.cos(lEl), Math.sin(lEl), S.sz / hLen * Math.cos(lEl));
      sun.position.copy(sun.target.position).addScaledVector(lightDirV, 1300);
      sun.color.copy(C(T.sun)); sun.intensity = T.si;
    } else {
      const moonK = smooth(clamp((-2 - S.elDeg) / 10, 0, 1));
      sun.position.copy(sun.target.position).addScaledVector(MOON_DIR, 1300);
      sun.color.copy(C([150, 176, 236])); sun.intensity = 0.22 * moonK;
    }
    hemi.color.copy(C(T.hs)); hemi.groundColor.copy(C(T.hg)); hemi.intensity = T.hi;
    skyU.top.value.copy(C(T.top)); skyU.hor.value.copy(C(T.hor)); skyU.sunDir.value.copy(sunDirV); skyU.sunCol.value.copy(C(T.sun)); skyU.night.value = T.night; skyU.cloud.value = T.cloud;
    if (dyn.waterUniforms) {
      const wu = dyn.waterUniforms;
      wu.uSkyTop.value.copy(skyU.top.value); wu.uSkyHor.value.copy(skyU.hor.value);
      wu.uSunDir.value.copy(sunDirV); wu.uSunCol.value.copy(skyU.sunCol.value);
      wu.uMoonDir.value.copy(skyU.moonDir.value); wu.uNight.value = T.night;
    }
    scene.fog.color.copy(C(T.fog)); renderer.toneMappingExposure = 1;
    for (const k in mats) { const m = mats[k]; if (m.emissiveMap) m.emissiveIntensity = T.night >= 0.98 ? 1.0 : T.night * 0.9; if (m.envMapIntensity !== undefined && !m.userData.keepEnv) m.envMapIntensity = T.env; }
    if (dyn.clockMat) dyn.clockMat.emissiveIntensity = T.night * 0.85;
    updateClockHands(S.m);
    if (!clockDrag && !clockHover && dyn.clockHands) {
      const baseEmit = 0.16 + T.night * 0.62, fBaseEmit = 0.08 + T.night * 0.34;
      dyn.clockHands.hourMat.emissiveIntensity = baseEmit; dyn.clockHands.minMat.emissiveIntensity = baseEmit;
      if (dyn.clockHands.hourFrameMat) dyn.clockHands.hourFrameMat.emissiveIntensity = fBaseEmit;
      if (dyn.clockHands.minFrameMat) dyn.clockHands.minFrameMat.emissiveIntensity = fBaseEmit;
      dyn.clockHands.capMat.emissiveIntensity = 0.1 + T.night * 0.35;
    }
    if (lamps) { lamps.material.opacity = T.night; lamps.visible = T.night > 0.02; }
    sky.visible = true;
    const sunMoved = !opts.tick || Math.abs(S.elDeg - lastLightEl) >= 0.25 || Math.abs(S.azDeg - lastLightAz) >= 0.35 || Math.abs(T.night - lastLightNight) >= 0.015;
    if (sunMoved) {
      lastLightEl = S.elDeg; lastLightAz = S.azDeg; lastLightNight = T.night;
      updateEnv(!fast && !opts.tick);
      shadowFrames = (fast || opts.tick) ? 1 : 4; shadowUntil = performance.now() + ((fast || opts.tick) ? 120 : 1500);
    }
    app.dataset.time = key;
    const tv = $('#timeVal'), sv = $('#sunVal'), sb = $('#btnSyncTime');
    if (tv) tv.textContent = fmtTime(S.m);
    if (sv) sv.textContent = S.elDeg >= 0 ? ('太阳 ' + Math.round(S.elDeg) + '°') : solarPhase(S.m, S.elDeg);
    if (sb) sb.hidden = !manualTime;
    needRender = Math.max(needRender, opts.tick ? 1 : fast ? 2 : 3);
  }
  function syncLiveTime(silent) {
    manualTime = false; state.manualTime = false; clockHover = null;
    if (state.built) applyTime(new Date(), { keepAuto: true, fast: false });
    updateClockHighlight();
    if (!silent) showClockHud('已恢复宁波实时时间 · ' + fmtTime(state.minutes), false, 2000);
  }

  /* ---- camera rig ---- */
  const FOV = 40, cam = { t: new THREE.Vector3(), d: 500, az: 0, el: 0.6, fov: FOV }, goal = { t: new THREE.Vector3(), d: 500, az: 0, el: 0.6, fov: FOV };
  let tween = null, needRender = 3, lastInput = 0;
  const setView = (v, into) => { into.t.set(v.t[0], v.t[1], v.t[2]); into.d = v.d; into.az = v.az; into.el = v.el; into.fov = v.fov || FOV; };
  /* portrait screens: step back a little and look down more steeply, so the towers south of the road stay out of the way */
  function fitView(v) { const a = camera.aspect; if (a >= 1) return { d: v.d, el: v.el }; const k = clamp(1 - a, 0, 0.6); return { d: v.d * (1 + k * 0.5), el: Math.min(1.25, v.el + k * 0.34) }; }
  function flyTo(v, dur) {
    if (clockHover) { clockHover = null; updateClockHighlight(); }
    const fv = fitView(v), to = { t: new THREE.Vector3(v.t[0], v.t[1], v.t[2]), d: fv.d, az: v.az, el: fv.el, fov: v.fov || FOV };
    let daz = (to.az - cam.az) % TAU; if (daz > Math.PI) daz -= TAU; if (daz < -Math.PI) daz += TAU; to.az = cam.az + daz;
    tween = { from: { t: cam.t.clone(), d: cam.d, az: cam.az, el: cam.el, fov: cam.fov }, to, t0: performance.now(), dur: (dur || 1.7) * 1000 };
    needRender = 3;
  }
  function clampGoal() {
    goal.el = clamp(goal.el, 0.05, 1.5); goal.d = clamp(goal.d, 16, 3000);
    goal.t.x = clamp(goal.t.x, -1300, 1500); goal.t.z = clamp(goal.t.z, -1500, 1200); goal.t.y = clamp(goal.t.y, 0, 60);
  }
  function placeCamera() {
    const ce = Math.cos(cam.el);
    camera.position.set(cam.t.x + cam.d * Math.sin(cam.az) * ce, cam.t.y + cam.d * Math.sin(cam.el), cam.t.z + cam.d * Math.cos(cam.az) * ce);
    if (camera.position.y < 1.6) camera.position.y = 1.6;
    camera.lookAt(cam.t);
    const f = camera.aspect < 1 ? Math.min(75, cam.fov * 1.18) : cam.fov;
    if (Math.abs(f - camera.fov) > 0.01) { camera.fov = f; camera.updateProjectionMatrix(); }
    fitDepth();
  }
  /* ---- depth range ----
     A 24-bit depth buffer resolves about z² / (near · 2²⁴) at distance z, so with a fixed 2 m near plane two faces 2 cm
     apart start to fight about 500 m out (全景 looks from 900 m, the zoom limit is 3 km) — the flicker that kept coming
     back however many faces were nudged apart. So the near plane is pushed out as far as the scene allows: a height
     field of everything drawn (tallest point in each 10 m cell, with an 80 m summary level) gives a lower bound for the
     distance from the camera to any geometry, and the near plane sits at 90 % of that bound scaled by the cosine of the
     frustum's corner angle, so nothing on screen can ever be clipped. From the air that is tens to hundreds of metres
     (10–200 × the precision); down among the buildings it falls back to the old 2 m. */
  const CLR = { x0: -5000, z0: -5000, cell: 10, n: 1000, ck: 8, cn: 125, floor: 0.3, h: null, hc: null, key: '', dist: 0 };
  function buildClearance() {
    const n = CLR.n, H = new Float32Array(n * n), cs = CLR.cell;
    const cellOf = (v, o) => clamp(Math.floor((v - o) / cs), 0, n - 1);
    const mark = (xa, xb, za, zb, y) => {
      if (!(y > CLR.floor)) return;
      const i0 = cellOf(xa, CLR.x0), i1 = cellOf(xb, CLR.x0), j0 = cellOf(za, CLR.z0), j1 = cellOf(zb, CLR.z0);
      for (let j = j0; j <= j1; j++) for (let i = i0, k = j * n + i0; i <= i1; i++, k++) if (H[k] < y) H[k] = y;
    };
    const segHitsCell = (ax, az, bx, bz, x0, x1, z0, z1) => {
      let t0 = 0, t1 = 1;
      const clip = (p, q) => {
        if (Math.abs(p) < 1e-9) return q >= 0;
        const r = q / p;
        if (p < 0) { if (r > t1) return false; if (r > t0) t0 = r; }
        else { if (r < t0) return false; if (r < t1) t1 = r; }
        return true;
      };
      const dx = bx - ax, dz = bz - az;
      return clip(-dx, ax - x0) && clip(dx, x1 - ax) && clip(-dz, az - z0) && clip(dz, z1 - az);
    };
    /* exact 2D triangle-to-cell rasterizer so tall rotated walls don't bloat their AABB into empty air in front of the camera */
    const markTri = (ax, az, bx, bz, cx, cz, y) => {
      if (!(y > CLR.floor)) return;
      const i0 = cellOf(Math.min(ax, bx, cx), CLR.x0), i1 = cellOf(Math.max(ax, bx, cx), CLR.x0);
      const j0 = cellOf(Math.min(az, bz, cz), CLR.z0), j1 = cellOf(Math.max(az, bz, cz), CLR.z0);
      if (i1 - i0 <= 1 && j1 - j0 <= 1) {
        for (let j = j0; j <= j1; j++) for (let i = i0, k = j * n + i0; i <= i1; i++, k++) if (H[k] < y) H[k] = y;
        return;
      }
      const area2 = (bx - ax) * (cz - az) - (bz - az) * (cx - ax);
      if (Math.abs(area2) < 1e-3) {
        // vertical wall (degenerate 2D segment): find the two furthest endpoints
        const dAB = (bx - ax) * (bx - ax) + (bz - az) * (bz - az), dBC = (cx - bx) * (cx - bx) + (cz - bz) * (cz - bz), dCA = (ax - cx) * (ax - cx) + (az - cz) * (az - cz);
        let px = ax, pz = az, qx = bx, qz = bz;
        if (dBC >= dAB && dBC >= dCA) { px = bx; pz = bz; qx = cx; qz = cz; }
        else if (dCA >= dAB && dCA >= dBC) { px = cx; pz = cz; qx = ax; qz = az; }
        for (let j = j0; j <= j1; j++) {
          const z0 = CLR.z0 + j * cs, z1 = z0 + cs;
          for (let i = i0, k = j * n + i0; i <= i1; i++, k++) {
            if (H[k] >= y) continue;
            const x0 = CLR.x0 + i * cs;
            if (segHitsCell(px, pz, qx, qz, x0, x0 + cs, z0, z1)) H[k] = y;
          }
        }
        return;
      }
      let x1 = ax, z1 = az, x2 = bx, z2 = bz, x3 = cx, z3 = cz;
      if (area2 < 0) { x2 = cx; z2 = cz; x3 = bx; z3 = bz; }
      const e1x = x2 - x1, e1z = z2 - z1, e2x = x3 - x2, e2z = z3 - z2, e3x = x1 - x3, e3z = z1 - z3;
      const hitEdge = (ux, uz, ex, ez, cx0, cx1, cz0, cz1) => ((ex >= 0 ? cz1 : cz0) - uz) * ex - ((ez >= 0 ? cx0 : cx1) - ux) * ez >= -1e-6;
      for (let j = j0; j <= j1; j++) {
        const cz0 = CLR.z0 + j * cs, cz1 = cz0 + cs;
        for (let i = i0, k = j * n + i0; i <= i1; i++, k++) {
          if (H[k] >= y) continue;
          const cx0 = CLR.x0 + i * cs, cx1 = cx0 + cs;
          if (hitEdge(x1, z1, e1x, e1z, cx0, cx1, cz0, cz1) && hitEdge(x2, z2, e2x, e2z, cx0, cx1, cz0, cz1) && hitEdge(x3, z3, e3x, e3z, cx0, cx1, cz0, cz1)) H[k] = y;
        }
      }
    };
    const M = new THREE.Matrix4(), bb = new THREE.Box3();
    scene.updateMatrixWorld(true);
    scene.traverse(o => {
      if (o === sky || !(o.isMesh || o.isPoints) || !o.geometry || !o.geometry.attributes.position) return;
      const g = o.geometry, pos = g.attributes.position;
      if (o.isInstancedMesh) {
        if (!g.boundingBox) g.computeBoundingBox();
        for (let k = 0; k < o.count; k++) { o.getMatrixAt(k, M); M.premultiply(o.matrixWorld); bb.copy(g.boundingBox).applyMatrix4(M); mark(bb.min.x, bb.max.x, bb.min.z, bb.max.z, bb.max.y); }
        return;
      }
      const e = o.matrixWorld.elements, nv = pos.count, W = new Float32Array(nv * 3);
      for (let i = 0; i < nv; i++) {
        const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
        W[i * 3] = e[0] * x + e[4] * y + e[8] * z + e[12]; W[i * 3 + 1] = e[1] * x + e[5] * y + e[9] * z + e[13]; W[i * 3 + 2] = e[2] * x + e[6] * y + e[10] * z + e[14];
      }
      if (o.isPoints) { for (let i = 0; i < nv; i++) mark(W[i * 3] - 1, W[i * 3] + 1, W[i * 3 + 2] - 1, W[i * 3 + 2] + 1, W[i * 3 + 1] + 1); return; }
      const idx = g.index ? g.index.array : null, nt = idx ? idx.length : nv;
      for (let t = 0; t < nt; t += 3) {
        const a = (idx ? idx[t] : t) * 3, b = (idx ? idx[t + 1] : t + 1) * 3, c = (idx ? idx[t + 2] : t + 2) * 3;
        markTri(W[a], W[a + 2], W[b], W[b + 2], W[c], W[c + 2], Math.max(W[a + 1], W[b + 1], W[c + 1]));
      }
    });
    const cn = CLR.cn, ck = CLR.ck, Hc = new Float32Array(cn * cn);
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const k = ((j / ck) | 0) * cn + ((i / ck) | 0); if (Hc[k] < H[j * n + i]) Hc[k] = H[j * n + i]; }
    CLR.h = H; CLR.hc = Hc; CLR.key = '';
  }
  /* lower bound for the distance from p to anything drawn that could lie inside the cone of half-angle thC around the
     view direction a (the cone holds the whole frustum); the ground counts as a plane at the floor height */
  function clearance(p, a, thC) {
    const n = CLR.n, cn = CLR.cn, ck = CLR.ck, cs = CLR.cell, ccs = cs * ck, H = CLR.h, Hc = CLR.hc, fl = CLR.floor;
    const below = Math.acos(clamp(-a.y, -1, 1)) - thC;                                      // the cone's steepest ray, from straight down
    let best = below <= 0 ? p.y - fl : below < Math.PI / 2 - 1e-3 ? (p.y - fl) / Math.cos(below) : Infinity;
    /* distance from p to the box [x0, x0 + s] × [y0, y1] × [z0, z0 + s], and whether the box can reach into the cone
       (tested on its bounding sphere, so tall columns are cut into short pieces first) */
    const dist = (x0, z0, s, y0, y1) => {
      const dx = Math.max(0, x0 - p.x, p.x - x0 - s), dz = Math.max(0, z0 - p.z, p.z - z0 - s), dy = Math.max(0, y0 - p.y, p.y - y1);
      return Math.sqrt(dx * dx + dy * dy + dz * dz);
    };
    const inCone = (x0, z0, s, y0, y1) => {
      // reject any box whose furthest corner still lies behind the camera plane (so towers behind the camera never collapse near to 2 m)
      const maxDot = (a.x >= 0 ? x0 + s : x0) * a.x + (a.y >= 0 ? y1 : y0) * a.y + (a.z >= 0 ? z0 + s : z0) * a.z - (p.x * a.x + p.y * a.y + p.z * a.z);
      if (maxDot <= 0) return false;
      const vx = x0 + s / 2 - p.x, vy = (y0 + y1) / 2 - p.y, vz = z0 + s / 2 - p.z, L = Math.sqrt(vx * vx + vy * vy + vz * vz);
      const R = Math.sqrt(s * s / 2 + (y1 - y0) * (y1 - y0) / 4);
      return L <= R || Math.acos(clamp((vx * a.x + vy * a.y + vz * a.z) / L, -1, 1)) - Math.asin(R / L) <= thC;
    };
    const column = (x, z, s, h) => {                       // nearest piece of the column [fl, h] that can be on screen
      for (let y0 = fl; y0 < h; y0 += s) {
        const y1 = Math.min(h, y0 + s), d = dist(x, z, s, y0, y1);
        if (d < best && inCone(x, z, s, y0, y1)) best = d;
      }
    };
    const ci = Math.floor((p.x - CLR.x0) / ccs), cj = Math.floor((p.z - CLR.z0) / ccs);
    for (let r = 0; (r - 1) * ccs < best && r <= cn + Math.max(Math.abs(ci), Math.abs(cj)); r++) {
      for (let j = cj - r; j <= cj + r; j++) {
        if (j < 0 || j >= cn) continue;
        const rim = j === cj - r || j === cj + r;
        for (let i = ci - r; i <= ci + r; i += rim ? 1 : 2 * r) {
          if (i < 0 || i >= cn) continue;
          const hc = Hc[j * cn + i], X = CLR.x0 + i * ccs, Z = CLR.z0 + j * ccs;
          if (hc <= fl || dist(X, Z, ccs, fl, hc) >= best || !inCone(X, Z, ccs, fl, hc)) continue;
          for (let jj = j * ck; jj < j * ck + ck; jj++) for (let ii = i * ck, k = jj * n + ii; ii < i * ck + ck; ii++, k++) {
            if (H[k] <= fl) continue;
            const x = CLR.x0 + ii * cs, z = CLR.z0 + jj * cs;
            if (dist(x, z, cs, fl, H[k]) < best) column(x, z, cs, H[k]);
          }
        }
      }
    }
    return best;
  }
  const viewDir = new THREE.Vector3();
  function fitDepth() {
    if (!CLR.h) return;
    const p = camera.position, tv = Math.tan(camera.fov * Math.PI / 360), cosC = 1 / Math.sqrt(1 + tv * tv * (1 + camera.aspect * camera.aspect));
    camera.getWorldDirection(viewDir);
    const key = [p.x, p.y, p.z, viewDir.x, viewDir.y, viewDir.z, cosC].join();
    if (key !== CLR.key) { CLR.key = key; CLR.dist = clearance(p, viewDir, Math.acos(cosC)); }
    const near = clamp(0.9 * cosC * CLR.dist, 2, 2000);
    if (Math.abs(near - camera.near) > 0.01 * near) { camera.near = near; camera.updateProjectionMatrix(); }
  }
  /* ---- input ----
     Direct manipulation throughout: what is under a finger stays under it, and nothing moves against the hand.
       touch, "map" mode (default)  one finger drags the ground · two fingers pinch to zoom about the point between them,
                                    twist to turn the scene with the fingers, and drag · two fingers sliding up or down
                                    together change the viewing angle (up = lower, more side-on, as in map apps)
       touch, "orbit" mode          one finger turns and tilts the view · two fingers pinch, twist and drag
       mouse                        left-drag turns and tilts · right / middle / shift-drag drags the ground · wheel zooms
                                    toward the cursor
     A tap on a label opens that place; a double tap or double click zooms in on the spot. Gestures may start on a
     label: labels never swallow a drag. */
  const labelBox = $('#labels');
  const ptr = new Map(); let pinch = null, lastTap = null;
  const vel = { x: 0, z: 0, az: 0 }, TAP_PX = 10, TAP_MS = 450;
  let touchMode = saved.touchMode === 'orbit' ? 'orbit' : 'map';
  if (!saved.touchMode) { try { const m = localStorage.getItem('yz3d-touch'); if (m === 'orbit' || m === 'map') touchMode = m; } catch (e) { } }
  const userTouched = () => { lastInput = performance.now(); tween = null; if (state.orbit) setOrbit(false); needRender = 3; hideHint(); };
  function pan(dx, dy) {
    const k = goal.d * Math.tan(camera.fov * Math.PI / 360) * 2 / canvas.clientHeight;
    const sx = Math.cos(goal.az), sz = -Math.sin(goal.az);                      // screen-right on the ground
    const fx = -Math.sin(goal.az), fz = -Math.cos(goal.az);                     // forward on the ground
    const kv = k / Math.max(0.35, Math.sin(goal.el));
    goal.t.x += -dx * k * sx + dy * kv * fx; goal.t.z += -dx * k * sz + dy * kv * fz;
  }
  const rc = new THREE.Raycaster(), ndc = new THREE.Vector2(), groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), GA = new THREE.Vector3(), GB = new THREE.Vector3(), CP = new THREE.Vector3();
  /* analytical ray-plane hit test for both east and west clock faces on the clock tower */
  function setRay(cx, cy) {
    const r = canvas.getBoundingClientRect();
    ndc.set((cx - r.left) / r.width * 2 - 1, -((cy - r.top) / r.height) * 2 + 1);
    camera.updateMatrixWorld(); rc.setFromCamera(ndc, camera);
    return r;
  }
  function hitClock(cx, cy, isTouch) {
    if (!dyn.clockHands || !state.built) return null;
    const rect = setRay(cx, cy), ro = rc.ray.origin, rd = rc.ray.direction;
    let best = null;
    for (const f of dyn.clockHands.faces) {
      if (f.side * (ro.x - f.x) <= 0.1 || f.side * rd.x >= -0.05) continue;      // only front-facing clock dial
      const t = (f.x - ro.x) / rd.x;
      if (t <= 0.5 || t > 900) continue;
      const pxPerM = rect.height / (2 * t * Math.tan(camera.fov * Math.PI / 360));
      if (f.r * pxPerM < (isTouch ? 12 : 6.5)) continue;                        // too small on screen to grab intentionally
      const py = ro.y + rd.y * t, pz = ro.z + rd.z * t;
      const u = -f.side * (pz - f.zc), v = py - f.yc, r = Math.hypot(u, v);
      const rMax = isTouch ? Math.max(f.r * 1.22, 24 / pxPerM) : f.r * 1.14;
      if (r > rMax) continue;
      const angH = ((state.minutes / 720) % 1) * TAU, angM = ((state.minutes / 60) % 1) * TAU;
      const dSeg = (ang, len, tail) => {
        const dx = Math.sin(ang), dy = Math.cos(ang), proj = clamp(u * dx + v * dy, -tail, len);
        return Math.hypot(u - dx * proj, v - dy * proj);
      };
      const dH = dSeg(angH, dyn.clockHands.lenH, 0.48), dM = dSeg(angM, dyn.clockHands.lenM, 0.54);
      const minTol = Math.max(0.46, 12 / pxPerM);
      const hand = (dM < minTol && dM < dH - 0.04) ? 'min' : 'hour';
      if (!best || t < best.t) best = { face: f, hand, u, v, r, ang: Math.atan2(u, v), t };
    }
    return best;
  }
  function clockAngleAt(face, cx, cy) {
    const rect = setRay(cx, cy), ro = rc.ray.origin, rd = rc.ray.direction;
    if (Math.abs(rd.x) > 0.12) {
      const t = (face.x - ro.x) / rd.x;
      if (t > 0.2) {
        const u = -face.side * ((ro.z + rd.z * t) - face.zc), v = (ro.y + rd.y * t) - face.yc;
        return { ang: Math.atan2(u, v), r: Math.hypot(u, v) };
      }
    }
    // fallback if looking nearly edge-on: measure screen angle around projected dial center
    CP.set(face.x, face.yc, face.zc).project(camera);
    const sx = (CP.x * 0.5 + 0.5) * rect.width + rect.left, sy = (-CP.y * 0.5 + 0.5) * rect.height + rect.top;
    const dx = cx - sx, dy = -(cy - sy);
    return { ang: Math.atan2(dx, dy), r: Math.hypot(dx, dy) / 20 };
  }
  /* the point where the ray through a screen position meets the ground, for the camera as drawn */
  function groundAt(cx, cy, out) {
    setRay(cx, cy);
    const hit = rc.ray.intersectPlane(groundPlane, out);
    return hit && hit.distanceTo(camera.position) < Math.max(2500, cam.d * 6) ? hit : null;
  }
  /* stop any easing where it is, so a new gesture starts from what is on screen */
  function halt() { goal.t.copy(cam.t); goal.d = cam.d; goal.az = cam.az; goal.el = cam.el; goal.fov = cam.fov; }
  /* direct manipulation: goal and the drawn camera change together, so the scene tracks the fingers without lag */
  function syncCam() { clampGoal(); cam.t.copy(goal.t); cam.d = goal.d; cam.az = goal.az; cam.el = goal.el; cam.fov = goal.fov; placeCamera(); needRender = 3; }
  function moveTarget(dx, dz) {
    const lim = Math.max(30, cam.d * 0.6), l = Math.hypot(dx, dz);
    if (l > lim) { dx *= lim / l; dz *= lim / l; }
    goal.t.x += dx; goal.t.z += dz; syncCam();
  }
  /* apply `change`, then shift the view so the ground point that was under (ax, ay) ends up under (bx, by) */
  function anchored(ax, ay, bx, by, change) {
    syncCam();
    const a = groundAt(ax, ay, GA);
    if (change) { change(); syncCam(); }
    if (!a) return false;
    const b = groundAt(bx, by, GB);
    if (!b) return false;
    moveTarget(a.x - b.x, a.z - b.z);
    return true;
  }
  /* short animated zoom that keeps the ground point under (cx, cy) in place */
  function zoomAt(cx, cy, f) {
    halt();
    const from = { t: cam.t.clone(), d: cam.d, az: cam.az, el: cam.el, fov: cam.fov };
    anchored(cx, cy, cx, cy, () => { goal.d *= f; });
    const to = { t: goal.t.clone(), d: goal.d, az: goal.az, el: goal.el, fov: goal.fov };
    cam.t.copy(from.t); cam.d = from.d; placeCamera();
    tween = { from, to, t0: performance.now(), dur: 320 }; needRender = 3;
  }
  function down(e, tagId) {
    if (e.pointerType === 'mouse' && e.button > 2) return;
    if (clockDrag) return;                                                        // ignore extra fingers while turning a clock hand
    if (!tagId && ptr.size === 0 && (e.pointerType !== 'mouse' || e.button === 0)) {
      const hit = hitClock(e.clientX, e.clientY, e.pointerType !== 'mouse');
      if (hit) {
        try { canvas.setPointerCapture(e.pointerId); } catch (err) { }
        clockDrag = { id: e.pointerId, face: hit.face, hand: hit.hand, lastAng: hit.ang, moved: false };
        clockHover = null;
        if (e.pointerType === 'touch' && showModeBar) showModeBar();
        vel.x = vel.z = vel.az = 0; halt(); userTouched(); updateClockHighlight();
        return;
      }
    }
    try { canvas.setPointerCapture(e.pointerId); } catch (err) { }
    ptr.set(e.pointerId, { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, t0: performance.now(), tm: 0, moved: false, b: e.button, shift: e.shiftKey, touch: e.pointerType !== 'mouse', tag: tagId || null });
    if (ptr.size > 1) for (const q of ptr.values()) q.moved = true;              // a second finger makes it a gesture, never a tap
    if (e.pointerType === 'touch' && showModeBar) showModeBar();
    pinch = null; vel.x = vel.z = vel.az = 0; halt(); userTouched();
  }
  function move(e) {
    if (clockDrag && e.pointerId === clockDrag.id) {
      const a = clockAngleAt(clockDrag.face, e.clientX, e.clientY);
      if (a && a.r > 0.14) {
        let da = a.ang - clockDrag.lastAng;
        if (da > Math.PI) da -= TAU;
        if (da < -Math.PI) da += TAU;
        clockDrag.lastAng = a.ang;
        if (Math.abs(da) > 0.0005) {
          const dMin = (da / TAU) * (clockDrag.hand === 'hour' ? 720 : 60);
          clockDrag.moved = true; manualTime = true; state.manualTime = true;
          applyTime(state.minutes + dMin, { minutes: true, fast: true, keepAuto: true });
          updateClockHighlight();
        }
      }
      lastInput = performance.now();
      return;
    }
    const p = ptr.get(e.pointerId);
    if (!p) {
      if (!clockDrag && ptr.size === 0 && e.pointerType === 'mouse' && state.built) {
        const hit = (e.target === canvas) ? hitClock(e.clientX, e.clientY, false) : null;
        const prevKey = clockHover ? (clockHover.face.id + clockHover.hand) : '';
        const nextKey = hit ? (hit.face.id + hit.hand) : '';
        if (nextKey !== prevKey) { clockHover = hit; updateClockHighlight(); }
      }
      return;
    }
    let px = p.x, py = p.y;
    if (e.clientX === px && e.clientY === py) return;
    p.x = e.clientX; p.y = e.clientY;
    if (!p.moved) {                                                               // inside the tap slop nothing moves; on leaving it the
      if (Math.hypot(p.x - p.x0, p.y - p.y0) < TAP_PX) return;                    // gesture starts from where the finger first touched
      p.moved = true; px = p.x0; py = p.y0;
    }
    const now = performance.now(), dtm = clamp(now - (p.tm || now - 16), 4, 80), bx = goal.t.x, bz = goal.t.z, ba = goal.az;
    p.tm = now;
    if (ptr.size === 1) {
      const dragGround = p.touch ? touchMode === 'map' : (p.b === 2 || p.b === 1 || p.shift);
      if (dragGround) { if (!anchored(px, py, p.x, p.y)) { pan(p.x - px, p.y - py); syncCam(); } }
      else if (p.touch) {
        // turn about the vertical axis and tilt: a swipe across the screen is half a turn, the near side follows the finger
        goal.az -= (p.x - px) * Math.PI / Math.max(320, Math.min(canvas.clientWidth, 900));
        goal.el += (p.y - py) * (Math.PI / 2) / Math.max(320, Math.min(canvas.clientHeight, 900)); syncCam();
      } else { goal.az -= (p.x - px) * 0.0052; goal.el += (p.y - py) * 0.0042; clampGoal(); }
    } else if (ptr.size === 2) {
      const [a, b] = [...ptr.values()], dist = Math.max(24, Math.hypot(a.x - b.x, a.y - b.y)), ang = Math.atan2(b.y - a.y, b.x - a.x), mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
      if (!pinch) pinch = { mode: null, s: [a.x, a.y, b.x, b.y], dist, ang, mx, my };
      else {
        if (!pinch.mode) {
          // decide once per gesture from each finger's travel since it started (finger moves arrive one at a time):
          // in map mode, both fingers side by side sliding the same way up or down = tilt; anything else = pinch / twist / drag.
          // Until then the reference stays at the start of the gesture, so nothing of the movement is lost.
          const f0x = a.x - pinch.s[0], f0y = a.y - pinch.s[1], f1x = b.x - pinch.s[2], f1y = b.y - pinch.s[3];
          const t0 = Math.hypot(f0x, f0y), t1 = Math.hypot(f1x, f1y);
          if (Math.min(t0, t1) >= 5 || t0 + t1 > 30) {                               // both fingers have clearly moved, or one a long way
            const vert = (fx, fy) => Math.abs(fy) >= 4 && Math.abs(fy) > 1.6 * Math.abs(fx);
            const together = vert(f0x, f0y) && vert(f1x, f1y) && Math.sign(f0y) === Math.sign(f1y) && Math.abs(dist / pinch.dist - 1) < 0.2;
            pinch.mode = touchMode === 'map' && Math.abs(Math.cos(ang)) > 0.55 && together ? 'tilt' : 'map';
          }
        }
        if (pinch.mode) {
          let da = ang - pinch.ang; if (da > Math.PI) da -= TAU; if (da < -Math.PI) da += TAU;
          const sc = pinch.dist / dist;
          if (pinch.mode === 'tilt') { goal.el += (my - pinch.my) * 0.004; syncCam(); }         // slide up = lower, more side-on view
          else anchored(pinch.mx, pinch.my, mx, my, () => { goal.d *= sc; goal.az += da; });
          pinch.dist = dist; pinch.ang = ang; pinch.mx = mx; pinch.my = my;
        }
      }
    }
    // remember how fast the view is travelling, for a short glide after release
    vel.x = lerp(vel.x, (goal.t.x - bx) / dtm, 0.5); vel.z = lerp(vel.z, (goal.t.z - bz) / dtm, 0.5); vel.az = lerp(vel.az, (goal.az - ba) / dtm, 0.5);
    needRender = 3; lastInput = now;
  }
  function up(e) {
    if (clockDrag && e.pointerId === clockDrag.id) {
      try { canvas.releasePointerCapture(e.pointerId); } catch (err) { }
      const moved = clockDrag.moved;
      clockDrag = null;
      if (moved) applyTime(state.minutes, { minutes: true, fast: false, keepAuto: true });
      clockHover = (e.pointerType === 'mouse' && e.target === canvas) ? hitClock(e.clientX, e.clientY, false) : null;
      updateClockHighlight();
      if (moved && !clockHover) {
        const elStr = state.sunElDeg >= 0 ? ('太阳高度 ' + state.sunElDeg.toFixed(1) + '°') : ('地平线下 ' + Math.abs(state.sunElDeg).toFixed(1) + '°');
        showClockHud(fmtTime(state.minutes) + ' · ' + solarPhase(state.minutes, state.sunElDeg) + ' · ' + elStr, false, 1600);
      }
      return;
    }
    const p = ptr.get(e.pointerId); if (!p) return;
    ptr.delete(e.pointerId); pinch = null;
    try { canvas.releasePointerCapture(e.pointerId); } catch (err) { }
    const now = performance.now();
    if (e.type === 'pointerup' && !p.moved && now - p.t0 < TAP_MS && (p.touch || p.b === 0)) {
      if (p.tag) { lastTap = null; selectPoi(p.tag); return; }
      if (lastTap && now - lastTap.t < 330 && Math.hypot(p.x - lastTap.x, p.y - lastTap.y) < 30) { lastTap = null; zoomAt(p.x, p.y, 0.5); }
      else lastTap = { t: now, x: p.x, y: p.y };
      return;
    }
    if (ptr.size > 0) vel.x = vel.z = vel.az = 0;
    else if (p.touch && p.moved && e.type === 'pointerup' && now - p.tm < 90) {
      // glide: the easing in the frame loop brings the drawn camera to rest a little further on
      const lim = cam.d * 0.5; let gx = vel.x * 150, gz = vel.z * 150; const l = Math.hypot(gx, gz);
      if (l > lim) { gx *= lim / l; gz *= lim / l; }
      goal.t.x += gx; goal.t.z += gz; goal.az += clamp(vel.az * 130, -0.5, 0.5); clampGoal(); needRender = 3;
    }
    for (const q of ptr.values()) q.moved = true;                                // the finger left on the glass carries on dragging
  }
  canvas.addEventListener('pointerdown', e => down(e));
  canvas.addEventListener('pointerleave', () => { if (!clockDrag && clockHover) { clockHover = null; updateClockHighlight(); } });
  window.addEventListener('pointermove', move);
  window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
  canvas.addEventListener('contextmenu', e => e.preventDefault());
  // keep the browser's own gestures (page zoom, scrolling, pull-to-refresh, iOS pinch) away from the scene
  const eat = e => { if (e.cancelable) e.preventDefault(); };
  for (const el of [canvas, labelBox]) { el.addEventListener('touchstart', eat, { passive: false }); el.addEventListener('touchmove', eat, { passive: false }); }
  for (const ev of ['gesturestart', 'gesturechange', 'gestureend']) app.addEventListener(ev, eat, { passive: false });
  const onWheel = e => {
    e.preventDefault(); userTouched(); halt();
    const f = Math.exp(clamp(e.deltaY, -240, 240) * (e.ctrlKey ? 0.008 : 0.0014));
    anchored(e.clientX, e.clientY, e.clientX, e.clientY, () => { goal.d *= f; });   // zoom toward the spot under the cursor
  };
  // also when the cursor happens to rest on a place label
  canvas.addEventListener('wheel', onWheel, { passive: false }); labelBox.addEventListener('wheel', onWheel, { passive: false });
  canvas.addEventListener('keydown', e => {
    const k = e.key; let used = true;
    if (k === 'ArrowLeft') goal.az += 0.12; else if (k === 'ArrowRight') goal.az -= 0.12; else if (k === 'ArrowUp') goal.el += 0.08; else if (k === 'ArrowDown') goal.el -= 0.08;
    else if (k === '+' || k === '=') goal.d *= 0.85; else if (k === '-' || k === '_') goal.d *= 1.18;
    else if (k === 'w' || k === 'W') pan(0, 60); else if (k === 's' || k === 'S') pan(0, -60); else if (k === 'a' || k === 'A') pan(60, 0); else if (k === 'd' || k === 'D') pan(-60, 0);
    else used = false;
    if (used) { e.preventDefault(); userTouched(); clampGoal(); }
  });

  /* ---- labels ---- */
  const labelEls = [];
  POIS.forEach(p => {
    const b = document.createElement('button'); b.className = 'tag' + (p.minor ? ' minor' : '') + (p.sub ? ' sub' : ''); b.type = 'button'; b.id = 'tag-' + p.id;
    b.innerHTML = '<span class="pin"></span><span class="txt"></span>'; b.lastChild.textContent = p.name;
    b.addEventListener('pointerdown', e => { e.preventDefault(); down(e, p.id); });       // a drag may start on a label; a tap opens it
    b.addEventListener('click', e => { if (e.detail === 0) selectPoi(p.id); });          // keyboard activation
    labelBox.appendChild(b);
    labelEls.push({ p, el: b, v: new THREE.Vector3(p.pos[0], p.pos[1], p.pos[2]), shown: false });
  });
  const tmp = new THREE.Vector3();
  function updateLabels() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    for (const L of labelEls) {
      tmp.copy(L.v).project(camera);
      const dist = camera.position.distanceTo(L.v);
      const vis = state.labels && state.built && tmp.z < 1 && tmp.z > -1 && Math.abs(tmp.x) < 1.05 && Math.abs(tmp.y) < 1.05 && dist < (L.p.sub ? (L.p.maxD || 250) : L.p.minor ? 900 : 1900) && dist > 30;
      if (vis) { L.el.style.transform = 'translate(' + ((tmp.x * 0.5 + 0.5) * w).toFixed(1) + 'px,' + ((-tmp.y * 0.5 + 0.5) * h).toFixed(1) + 'px)'; }
      if (vis !== L.shown) { L.el.classList.toggle('on', vis); L.shown = vis; }
    }
    const n = $('#needle'); if (n) n.setAttribute('transform', 'rotate(' + (cam.az * 180 / Math.PI).toFixed(1) + ')');
    const nl = $('#northLbl'); if (nl) { nl.setAttribute('x', (12.6 * Math.sin(cam.az)).toFixed(2)); nl.setAttribute('y', (-12.6 * Math.cos(cam.az)).toFixed(2)); }
  }
  function selectPoi(id) {
    const p = POIS.find(q => q.id === id); state.poi = id; hideHint();
    document.querySelectorAll('.spots [data-poi], #pagePlaces [data-poi]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.poi === id)));
    if (!roomy()) setPanel(false);                                    // on a smaller screen the panel gives way to the place and its card
    labelEls.forEach(L => L.el.classList.toggle('sel', L.p.id === id));
    const card = $('#card');
    if (!p) { card.hidden = true; return; }
    $('#cardTitle').textContent = p.name; $('#cardText').textContent = p.desc;
    const fig = $('#cardFig'), src = p.photo && typeof PHOTOS !== 'undefined' && PHOTOS[p.photo];
    if (src) {
      $('#cardImg').src = src; $('#cardImg').alt = p.name + (p.cover ? '封面' : '实拍');
      $('#cardCap').textContent = p.pcap || ('实拍 · 鄞中电视台 ' + p.pdate);
      fig.classList.toggle('cover', Boolean(p.cover)); fig.hidden = false;
    } else { fig.classList.remove('cover'); fig.hidden = true; }
    card.hidden = false; card.scrollTop = 0;
    if (state.orbit) setOrbit(false);
    flyTo(p.view);
  }
  function setOrbit(on) { state.orbit = on; $('#btnOrbit').setAttribute('aria-pressed', String(on)); if (on) { tween = null; goal.az = cam.az; } needRender = 3; }
  function setLabels(on) { state.labels = on; $('#btnLabels').setAttribute('aria-pressed', String(on)); needRender = 3; }
  let hintGone = false; function hideHint() { if (!hintGone) { hintGone = true; $('#hint').classList.add('gone'); } }
  const coarse = !!(window.matchMedia && matchMedia('(pointer: coarse)').matches);
  function setTouchMode(m, fromUser) {
    touchMode = m === 'orbit' ? 'orbit' : 'map';
    $('#quickMap').setAttribute('aria-pressed', String(touchMode === 'map'));
    $('#quickOrbit').setAttribute('aria-pressed', String(touchMode === 'orbit'));
    $('#hint').textContent = !coarse ? '左键拖动旋转 · 右键拖动平移 · 滚轮缩放 · 双击放大'
      : touchMode === 'map' ? '单指拖动 · 双指捏合缩放、拧转旋转 · 双指上下滑调俯仰' : '单指旋转 · 双指捏合缩放、拖动平移';
    if (fromUser) { try { localStorage.setItem('yz3d-touch', touchMode); } catch (e) { } hintGone = false; $('#hint').classList.remove('gone'); }
  }
  setTouchMode(touchMode, false);
  /* the one-finger switch sits above the place chips on touch screens (and appears on the first touch elsewhere) */
  let modeBarOn = false;
  function showModeBar() { if (modeBarOn) return; modeBarOn = true; $('#modeBar').hidden = false; app.classList.add('has-mode'); }
  if (coarse) showModeBar();

  /* ---- UI wiring ---- */
  const spots = $('.spots');
  // desktop mouse drag-to-scroll and wheel horizontal scrolling for the bottom spot chips bar
  (function () {
    let down = false, dragged = false, sx = 0, sl = 0, pid = null;
    spots.addEventListener('pointerdown', e => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      down = true; dragged = false; sx = e.clientX; sl = spots.scrollLeft; pid = e.pointerId;
    });
    window.addEventListener('pointermove', e => {
      if (!down || e.pointerId !== pid) return;
      const dx = e.clientX - sx;
      if (!dragged && Math.abs(dx) > 4) { dragged = true; spots.classList.add('dragging'); try { spots.setPointerCapture(pid); } catch (err) { } }
      if (dragged) spots.scrollLeft = sl - dx;
    });
    const endDrag = e => {
      if (!down || (e && e.pointerId !== pid)) return;
      down = false; spots.classList.remove('dragging');
      try { spots.releasePointerCapture(pid); } catch (err) { }
      if (dragged) setTimeout(() => { dragged = false; }, 0);
    };
    window.addEventListener('pointerup', endDrag); window.addEventListener('pointercancel', endDrag);
    spots.addEventListener('click', e => { if (dragged) { e.preventDefault(); e.stopPropagation(); } }, true);
    spots.addEventListener('wheel', e => {
      if (spots.scrollWidth <= spots.clientWidth) return;
      if (Math.abs(e.deltaY) >= Math.abs(e.deltaX)) { e.preventDefault(); spots.scrollLeft += e.deltaY; }
    }, { passive: false });
  })();
  const chip = (p, cls) => { const b = document.createElement('button'); b.type = 'button'; if (cls) b.className = cls; b.textContent = p.name.replace(' · ', '·'); b.dataset.poi = p.id; b.setAttribute('aria-pressed', 'false'); b.addEventListener('click', () => selectPoi(p.id)); return b; };
  const byId = new Map(POIS.map(p => [p.id, p]));
  BAR.forEach(id => { if (byId.has(id)) spots.appendChild(chip(byId.get(id))); });

  /* the panel in the top right corner, two pages opened from the two buttons side by side in the toolbar: 地点 lists
     every place grouped by area, 说明 holds the notes. A wide screen keeps it open beside the place card, so one click
     hops to the next place; on anything smaller it folds away once a place is picked or the scene is touched. */
  const panel = $('#panel'), btnPlaces = $('#btnPlaces'), btnAbout = $('#btnAbout');
  let page = 'places';
  function roomy() { return app.clientWidth >= 1080; }
  function setPanel(open, which, focus) {
    if (which) page = which;
    panel.hidden = !open;
    btnPlaces.setAttribute('aria-expanded', String(open && page === 'places')); btnAbout.setAttribute('aria-expanded', String(open && page === 'about'));
    $('#tabPlaces').setAttribute('aria-selected', String(page === 'places')); $('#tabAbout').setAttribute('aria-selected', String(page === 'about'));
    $('#pagePlaces').hidden = page !== 'places'; $('#pageAbout').hidden = page !== 'about'; $('#btnWide').hidden = page !== 'places';
    if (!open) return;
    hideHint(); fitTools();
    const sel = page === 'places' && $('#pagePlaces [aria-pressed="true"]');
    panel.scrollTop = sel ? Math.max(0, sel.offsetTop - panel.clientHeight / 2) : 0;
    if (focus) (sel || $(page === 'places' ? '#pagePlaces button' : '#tabAbout')).focus({ preventScroll: true });
  }
  (function () {
    const listed = new Set(), list = $('#pagePlaces');
    PLACE_GROUPS.forEach(g => g[1].forEach(id => listed.add(id)));
    const groups = PLACE_GROUPS.concat([['其他', POIS.filter(p => !listed.has(p.id)).map(p => p.id)]]);
    for (const [area, ids] of groups) {
      const here = ids.filter(id => byId.has(id)); if (!here.length) continue;
      const row = document.createElement('div'); row.className = 'pl-row'; row.setAttribute('role', 'group'); row.setAttribute('aria-label', area);
      const h = document.createElement('h3'); h.textContent = area; h.setAttribute('aria-hidden', 'true');
      const chips = document.createElement('div'); chips.className = 'pl-chips';
      here.forEach(id => chips.appendChild(chip(byId.get(id), 'pl-chip')));
      row.appendChild(h); row.appendChild(chips); list.appendChild(row);
    }
  })();
  const openPage = which => e => setPanel(panel.hidden || page !== which, which, e.detail === 0);
  btnPlaces.addEventListener('click', openPage('places')); btnAbout.addEventListener('click', openPage('about'));
  $('#tabPlaces').addEventListener('click', () => setPanel(true, 'places')); $('#tabAbout').addEventListener('click', () => setPanel(true, 'about'));
  $('#panelClose').addEventListener('click', e => { setPanel(false); if (e.detail === 0) (page === 'places' ? btnPlaces : btnAbout).focus(); });
  $('#btnWide').addEventListener('click', () => { selectPoi(null); flyTo(WIDE); });
  for (const el of [canvas, labelBox]) el.addEventListener('pointerdown', () => { if (!panel.hidden && !roomy()) setPanel(false); });
  /* the toolbar takes one row on a computer and two on a phone: the panel, and on a phone the place card and the clock
     hint, keep clear of its bottom edge */
  function fitTools() { app.style.setProperty('--tools-b', Math.round($('.tools').getBoundingClientRect().bottom - app.getBoundingClientRect().top) + 'px'); }
  if (window.ResizeObserver) new ResizeObserver(fitTools).observe($('.tools')); else window.addEventListener('resize', fitTools);
  fitTools();
  $('#btnClock').addEventListener('click', () => { selectPoi(null); flyTo(CLOCK_VIEW, 1.35); showClockHud('拖拽钟楼上的时针或分针调节场景时间', false, 3600); });
  $('#btnSyncTime').addEventListener('click', () => syncLiveTime(false));
  $('#quickMap').addEventListener('click', () => setTouchMode('map', true));
  $('#quickOrbit').addEventListener('click', () => setTouchMode('orbit', true));
  $('#btnLabels').addEventListener('click', () => setLabels(!state.labels));
  $('#btnOrbit').addEventListener('click', () => setOrbit(!state.orbit));
  $('#btnHome').addEventListener('click', () => { selectPoi(null); flyTo(HOME); });
  $('#btnCompass').addEventListener('click', () => { flyTo({ t: [cam.t.x, cam.t.y, cam.t.z], d: cam.d, az: 0, el: cam.el, fov: cam.fov }, 0.7); });
  $('#cardClose').addEventListener('click', () => selectPoi(null));
  window.addEventListener('keydown', e => {
    if (e.key !== 'Escape' || panel.hidden) return;
    const back = panel.contains(document.activeElement); setPanel(false); if (back) (page === 'places' ? btnPlaces : btnAbout).focus();
  });

  let prScale = 1, slowFrames = 0;
  let sizeKey = '';
  function resize() {
    const w = app.clientWidth, h = app.clientHeight; if (!w || !h) return;
    const pr = Math.max(0.6, Math.min(quality.dpr, Math.sqrt(4.2e6 / (w * h))) * prScale), key = w + 'x' + h + '@' + pr;
    if (key === sizeKey) return;                                       // nothing changed: leave the canvas (and its picture) alone
    sizeKey = key;
    renderer.setPixelRatio(pr);
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); needRender = 3;
    /* resizing the canvas wipes it, and the resize observer runs after this frame's draw: paint again now, or the page
       shows one empty frame (a flash of the background) on every step of a window drag or a phone rotation */
    if (state.built) { placeCamera(); sky.position.copy(camera.position); renderer.render(scene, camera); }
  }
  if (window.ResizeObserver) new ResizeObserver(resize).observe(app); else window.addEventListener('resize', resize);
  resize();

  /* ---- build the world in steps so the page stays responsive ---- */
  const step = (txt, frac) => new Promise(r => { $('#loadText').textContent = txt; $('#loadBar').style.transform = 'scaleX(' + frac + ')'; requestAnimationFrame(() => setTimeout(r, 0)); });
  (async function build() {
    try {
      const rng = mulberry32(20141008);
      await step('烧制红砖与玻璃…', 0.08);
      const G = { misc: new Geo(true), decal: new Geo(true), decal2: new Geo(true), canopy: new Geo(true), roofDark: new Geo(), roofLight: new Geo(), roofMid: new Geo(), pv: new Geo(), skylight: new Geo(), fence: new Geo(), bars: new Geo(), netDark: new Geo(), netWhite: new Geo() };
      for (const k in STYLES) G[k] = new Geo();
      G.punchD = new Geo(); G.bplainD = new Geo();                                       // textured panels laid just in front of another wall
      G.hid = new Geo(true);                                                             // closing faces buried inside a pier or under a parapet
      const std = (set, o) => new THREE.MeshStandardMaterial(Object.assign({ map: set.map, normalMap: set.normalMap, emissiveMap: set.emissiveMap, emissive: 0xffffff, emissiveIntensity: 0, roughness: 0.84, metalness: 0 }, o || {}));
      const plainBrick = texBrickPlain(31);
      mats.fin = std(texFin(1, 0.78)); mats.corr = std(texCorrIn(25, 0.76)); mats.dorm = std(texDorm(2, 0.62)); mats.slit = std(texSlit(3, 0.55)); mats.brick = std(texBrick(4)); mats.bplain = std(plainBrick);
      mats.tower = std(texTower(5)); mats.gym = std(texGym(7));
      mats.glass = std(texGlass(8), { roughness: 0.3 }); mats.apt = std(texApartment(9, [202, 178, 158], [232, 226, 216])); mats.apt2 = std(texApartment(10, [150, 152, 158], [206, 208, 212]));
      mats.block = std(texBlock(11, [206, 200, 190])); mats.block2 = std(texBlock(12, [168, 166, 164]));
      mats.cw = std(texCurtain(13), { roughness: 0.18, metalness: 0.25 }); mats.old = std(texOldHouse(15)); mats.euro = std(texEuro(16)); mats.perf = std(texPerf(17)); mats.punch = std(texPunch(18)); mats.terra = std(texTerra(20));
      mats.lattice = new THREE.MeshStandardMaterial({ map: texLattice(19), alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.88 });
      mats.misc = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.82 });
      /* panes, doors, plates, grilles and frames laid on or just in front of a wall: same material as misc, drawn with a
         slope-scaled depth bias so they win against the wall at every distance and viewing angle (a fixed gap of a few
         centimetres fails far away, and on GPUs that snap vertices to 1/16 px it fails at grazing angles even close up).
         Half a pixel of slope is 8× that snapping error. Only for upright faces: a floor, deck or cap seen at a grazing
         angle has so steep a depth slope that the bias would lift it over the foot of the walls standing on it. */
      mats.decal = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.82, polygonOffset: true, polygonOffsetFactor: -0.5, polygonOffsetUnits: -4 });
      mats.decal2 = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.82, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -8 });   // frames, sills and plates on top of those
      for (const k of ['punch', 'bplain']) { const m = mats[k + 'D'] = mats[k].clone(); m.polygonOffset = true; m.polygonOffsetFactor = -0.5; m.polygonOffsetUnits = -4; }
      /* the deck and soffit of a slab where a pier, party wall or parapet stands on or passes through it: never seen, but kept
         to close the slab (and fill any crack along its edges with the slab's own colour). Its edge lies in the pier's face,
         at exactly the depth of that face, so as plain misc it showed through along the edge as a line of specks; pushed
         back by the same bias the decals pull forward, it always loses there. */
      mats.hid = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.82, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 4 });
      mats.canopy = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.7, side: THREE.DoubleSide });
      mats.roofDark = new THREE.MeshStandardMaterial({ map: texRoof(21, PAL.roof), roughness: 0.92 });
      mats.roofLight = new THREE.MeshStandardMaterial({ map: texRoof(22, PAL.roofLight), roughness: 0.92 });
      mats.roofMid = new THREE.MeshStandardMaterial({ map: texRoof(24, [96, 90, 86]), roughness: 0.92 });
      mats.pv = new THREE.MeshStandardMaterial({ map: texPV(23), roughness: 0.24, metalness: 0.22 });
      mats.skylight = new THREE.MeshStandardMaterial({ color: C([120, 176, 186]), roughness: 0.12, metalness: 0.3 });
      mats.fence = new THREE.MeshStandardMaterial({ map: texFence(), transparent: true, alphaTest: 0.25, side: THREE.DoubleSide, roughness: 0.85 });
      mats.bars = new THREE.MeshStandardMaterial({ map: texBars(), transparent: true, alphaTest: 0.3, side: THREE.DoubleSide, roughness: 0.6, metalness: 0.2 });
      mats.netDark = new THREE.MeshStandardMaterial({ map: texNet('rgba(36,40,46,0.92)'), transparent: true, alphaTest: 0.2, side: THREE.DoubleSide, roughness: 0.9 });
      mats.netWhite = new THREE.MeshStandardMaterial({ map: texNet('rgba(244,244,240,0.92)'), transparent: true, alphaTest: 0.2, side: THREE.DoubleSide, roughness: 0.85 });
      await step('砌教学楼、图书馆和钟楼…', 0.24);
      defineCampus(); defineNeighbours();
      await step('铺草坪、跑道和道路…', 0.38);
      buildGround(scene, quality, dyn);
      await step('封顶，摆好屋顶上的设备…', 0.56);
      emitBoxes(G, rng); buildSpecials(G, scene, dyn); buildRoofs(G, rng); buildContext(G, scene, rng, quality);
      for (const k in G) { if (!G[k].count) continue; const m = G[k].mesh(mats[k], { cast: k !== 'pv' && k !== 'skylight' && k !== 'fence' && k !== 'bars' && k !== 'netDark' && k !== 'netWhite' }); scene.add(m); }
      buildLettering(scene, dyn);
      await step('种树…', 0.74);
      const nTrees = buildTrees(scene, rng, quality);
      // night-time lamps along paths and roads
      const lp = [], addLamps = (pts, gap, y) => { for (let i = 0; i < pts.length - 1; i++) { const a = pts[i], b = pts[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L / gap)); for (let k = 0; k < n; k++) lp.push(lerp(a[0], b[0], k / n), y, lerp(a[1], b[1], k / n)); } };
      for (const b of BOULEVARDS) { if (b.sep > 0) { addLamps(offsetLine(b.c, -b.sep / 2 - b.hw - 1), 34, 9); addLamps(offsetLine(b.c, b.sep / 2 + b.hw + 1), 34, 9); } else addLamps(b.c, 38, 8); }
      addLamps([[-30, -40], [-30, 40]], 13, 4.5); addLamps([[37, -40], [37, 40]], 13, 4.5); addLamps([[-45, -44], [36, -44]], 13, 4.5); addLamps([[-25, 57], [-25, 110]], 12, 4.5); addLamps([[27, 57], [27, 110]], 12, 4.5);
      addLamps([[121, 66], [121, -44], [312, -44]], 18, 5); addLamps([[228, -46], [228, -232]], 18, 5); addLamps([[-48, -120.5], [96, -120.5], [96, -238]], 16, 4.5); addLamps([[100, -190.6], [224, -190.6]], 20, 5); addLamps([[100, -159.6], [224, -159.6]], 20, 5);
      addLamps([[284, -230], [284, -52], [381, -52], [381, -230], [284, -230]], 22, 14);
      const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute(lp, 3));
      const dot = makeCanvas(64, 64), dx = dot.getContext('2d'), gr = dx.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,236,190,1)'); gr.addColorStop(0.25, 'rgba(255,206,130,0.55)'); gr.addColorStop(1, 'rgba(255,190,110,0)'); dx.fillStyle = gr; dx.fillRect(0, 0, 64, 64);
      lamps = new THREE.Points(lg, new THREE.PointsMaterial({ map: toTex(dot, { repeat: false }), size: 11, sizeAttenuation: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0, fog: false }));
      lamps.visible = false; lamps.frustumCulled = false; scene.add(lamps);
      buildClearance();
      await step('调好阳光…', 0.9);
      setView(saved.cam || HOME, goal); if (!saved.cam) { const fv = fitView(HOME); goal.d = fv.d; goal.el = fv.el; }
      cam.t.copy(goal.t); cam.d = goal.d * 1.5; cam.az = goal.az - 0.35; cam.el = Math.min(1.2, goal.el + 0.25);
      applyTime(state.minutes, { minutes: true, keepAuto: !manualTime, fast: false });
      placeCamera(); renderer.compile(scene, camera);
      state.built = true; setLabels(state.labels);
      await step('', 1);
      $('#loading').classList.add('done'); app.classList.add('ready');
      { const gd = goal.d, ge = goal.el; flyTo({ t: [goal.t.x, goal.t.y, goal.t.z], d: gd, az: goal.az, el: ge, fov: goal.fov }, 2.6); tween.to.d = gd; tween.to.el = ge; }
      // refresh lettering and emblem once embedded sans-serif and display serif fonts have loaded
      if (document.fonts && document.fonts.load) {
        document.fonts.load('700 64px "Sarasa UI SC"', '教学楼公寓启真教育超市课间物语行政').then(() => {
          buildLettering(scene, dyn); needRender = 3;
        }).catch(() => { });
        Promise.race([document.fonts.load('900 64px "Noto Serif SC"', '鄞宁波市州中学图书馆'), new Promise(r => setTimeout(r, 6000))]).then(() => {
          drawEmblem(dyn.emblem.canvas); dyn.emblem.tex.needsUpdate = true; buildLettering(scene, dyn); needRender = 3;
        }).catch(() => { });
      }
      setInterval(() => {
        if (!manualTime && !clockDrag) applyTime(new Date(), { keepAuto: true, tick: true });
      }, 15000);
      window.__campus = { scene, camera, renderer, cam, goal, flyTo, applyTime, syncLiveTime, solarAt, state, dyn, nTrees, info: () => renderer.info, jump: v => { tween = null; if (clockHover) { clockHover = null; updateClockHighlight(); } setView(v, goal); setView(v, cam); needRender = 4; } };
    } catch (err) {
      console.error(err); $('#loading').classList.add('fail'); $('#loadText').textContent = '搭建场景时出错：' + (err && err.message ? err.message : err);
    }
  })();

  /* ---- frame loop: full rate while moving, a slow tick while idle ---- */
  let last = performance.now(), idleAt = 0;
  function frame(now) {
    requestAnimationFrame(frame);
    const dt = Math.min(0.1, (now - last) / 1000); last = now;
    if (!state.built) return;
    let moving = false;
    if (tween) {
      const k = clamp((now - tween.t0) / tween.dur, 0, 1), e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
      cam.t.lerpVectors(tween.from.t, tween.to.t, e); cam.d = Math.exp(lerp(Math.log(tween.from.d), Math.log(tween.to.d), e)); cam.az = lerp(tween.from.az, tween.to.az, e); cam.el = lerp(tween.from.el, tween.to.el, e); cam.fov = lerp(tween.from.fov, tween.to.fov, e);
      goal.t.copy(cam.t); goal.d = cam.d; goal.az = cam.az; goal.el = cam.el; goal.fov = cam.fov; moving = true;
      if (k >= 1) tween = null;
    } else {
      if (state.orbit) { goal.az += dt * 0.07; moving = true; }
      const a = 1 - Math.exp(-dt * 9);
      const dd = Math.abs(goal.d - cam.d) / cam.d + Math.abs(goal.az - cam.az) + Math.abs(goal.el - cam.el) + goal.t.distanceTo(cam.t) / cam.d + Math.abs(goal.fov - cam.fov) * 0.01;
      if (dd > 0.0004) { cam.t.lerp(goal.t, a); cam.d = lerp(cam.d, goal.d, a); cam.az = lerp(cam.az, goal.az, a); cam.el = lerp(cam.el, goal.el, a); cam.fov = lerp(cam.fov, goal.fov, a); moving = true; }
    }
    if (moving) {
      if (dt > 0.045) slowFrames++; else slowFrames = Math.max(0, slowFrames - 2);
      if (slowFrames > 45 && prScale > 0.55) { prScale *= 0.8; slowFrames = 0; resize(); }
    }
    if (!moving && needRender <= 0) { if (now - idleAt < 140) return; idleAt = now; } else idleAt = now;
    if (needRender > 0) needRender--;
    skyU.t.value = now / 1000;
    if (dyn.waterUniforms) dyn.waterUniforms.uTime.value = now / 1000;
    placeCamera();
    if (shadowFrames > 0 || now < shadowUntil) { shadowFrames--; renderer.shadowMap.needsUpdate = true; needRender = Math.max(needRender, 1); }
    sky.position.copy(camera.position);
    scene.fog.near = 260 + cam.d * 0.7; scene.fog.far = 2700 + cam.d * 1.7;
    renderer.render(scene, camera);
    updateLabels();
  }
  requestAnimationFrame(frame);
  return { getState: () => ({ cam: { t: [goal.t.x, goal.t.y, goal.t.z], d: goal.d, az: goal.az, el: goal.el, fov: goal.fov }, time: state.time, minutes: state.minutes, labels: state.labels, touchMode }) };
}

(function boot() {
  // display serif for the title and wall lettering; falls back to system fonts when unreachable
  try { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@600;900&display=swap'; document.head.appendChild(l); } catch (e) { }
  if (!window.THREE) { const L = document.querySelector('#loading'); L.classList.add('fail'); document.querySelector('#loadText').textContent = '三维引擎没有加载成功，请检查网络后刷新页面。'; return; }
  startApp({});
})();
