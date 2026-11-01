// Routes are stored as small, reusable SEGMENTS (not full point-to-point trips).
// A segment's first and last points are always at a "junction" (a major stop like Gate, SUB, Market, Hall) so segments can be chained together to build any full trip.
// Each point:
//   { lat, lng, isStop, stopName? }
// - isStop: true  -> bus may pause here (20-60s) to pick up/drop off
// - isStop: false -> shape point only, used to trace the curve of the road

// Gate to SUB Route
const gateToSUB = [
  {
    lat: 7.497872892912012,
    lng: 4.5228914522677925,
    isStop: true,
    stopName: "Campus Gate",
  }, // Campus Gate Bus Stop
  { lat: 7.4979380451520505, lng: 4.522777458384369, isStop: false }, // Campus gate bus stop entrance
  { lat: 7.498010510387475, lng: 4.522780140593382, isStop: false }, // Golden Jubilee garden and park
  { lat: 7.498963343611837, lng: 4.52314896087987, isStop: false }, // Obafemi Awolowo park
  { lat: 7.499343618867065, lng: 4.5233595142877006, isStop: false },
  { lat: 7.503520513627868, lng: 4.526112489651909, isStop: false },
  { lat: 7.5038391643227405, lng: 4.526316608777198, isStop: false },
  { lat: 7.5040191739110185, lng: 4.526418104474856, isStop: false },
  { lat: 7.504184586669274, lng: 4.526503882374813, isStop: false },
  { lat: 7.504262855651394, lng: 4.526539766522704, isStop: false },
  { lat: 7.5043956757038455, lng: 4.52659957343609, isStop: false },
  { lat: 7.504798775662487, lng: 4.526739694542854, isStop: false },
  { lat: 7.5053710697622815, lng: 4.526855502171941, isStop: false },
  { lat: 7.505535441728177, lng: 4.526878965267726, isStop: false },
  { lat: 7.505535441730709, lng: 4.526877370416725, isStop: false },
  { lat: 7.505670633173637, lng: 4.526878965267742, isStop: false },
  { lat: 7.505899114523208, lng: 4.526858232204412, isStop: false },
  { lat: 7.506251718725617, lng: 4.5268119815247285, isStop: false },
  { lat: 7.506440670188886, lng: 4.526775299951178, isStop: false },
  { lat: 7.50687391423639, lng: 4.526622991678304, isStop: false },
  { lat: 7.5077582546334325, lng: 4.5261832892726, isStop: false },
  { lat: 7.508018763039561, lng: 4.526017512966842, isStop: false },
  {
    lat: 7.50841757551178,
    lng: 4.525739927713578,
    isStop: true,
    stopName: "Local Government and Development Studies",
  }, // Local Government
  {
    lat: 7.511009448414572,
    lng: 4.524086007544964,
    isStop: true,
    stopName: "Central Technological and Laboratory Workshops(CTLW)",
  }, // CTLW entrance
  {
    lat: 7.512739953357304,
    lng: 4.523036920952573,
    isStop: true,
    stopName: "Religious Ground",
  }, // Religious Ground
  { lat: 7.513024982501561, lng: 4.5228229083766065, isStop: false },
  { lat: 7.513457254013902, lng: 4.5226018750984744, isStop: false },
  { lat: 7.513822036761604, lng: 4.522476698958326, isStop: false },
  { lat: 7.514183991193154, lng: 4.522414294733565, isStop: false },
  { lat: 7.514414585536073, lng: 4.5223960981276825, isStop: false },
  {
    lat: 7.514786703161224,
    lng: 4.5224192552211795,
    isStop: true,
    stopName: "Banking Area",
  }, // Banking Area
  { lat: 7.51493295829156, lng: 4.522438030251322, isStop: false },
  { lat: 7.5166384921616185, lng: 4.522722274812961, isStop: false },
  {
    lat: 7.5169157290839115,
    lng: 4.522906826958506,
    isStop: true,
    stopName: "SUB Bus Stop 1",
  }, // SUB Bus Stop 1
  { lat: 7.517343852493619, lng: 4.52323853224735, isStop: false }, // Round About
  { lat: 7.517511815394944, lng: 4.523275480511483, isStop: false }, // Round About
  { lat: 7.517667880819723, lng: 4.523341861797974, isStop: false }, // Round About
  { lat: 7.5177618961110575, lng: 4.523321947412043, isStop: false }, // Round About
  { lat: 7.517841809090278, lng: 4.523253669517371, isStop: false }, // Round About
  { lat: 7.517910440226956, lng: 4.523126596769027, isStop: false }, // Round About
  { lat: 7.518013856985494, lng: 4.522830725892482, isStop: false },
  {
    lat: 7.518376755608263,
    lng: 4.520713162855399,
    isStop: true,
    stopName: "SUB Bus Stop 2",
  }, // SUB Bus Stop 2
];

// SUB to Hall Route
const subToHall = [
  {
    lat: 7.518376755608263,
    lng: 4.520713162855399,
    isStop: true,
    stopName: "SUB Bus Stop 2",
  }, // SUB Bus Stop 2
  {
    lat: 7.518726491813525,
    lng: 4.51856809900006,
    isStop: true,
    stopName: "Fajuyi Hall",
  }, // Faj Hall Bus stop
  { lat: 7.518854352290578, lng: 4.517767730345881, isStop: false }, // Market-Halls-SUB junction
  { lat: 7.5189634097253, lng: 4.51767858976117, isStop: false }, // Market-Halls-SUB junction
  { lat: 7.519143918530629, lng: 4.517716521924734, isStop: false }, // Market-Halls-SUB junction
  {
    lat: 7.52035294949975,
    lng: 4.517904286134819,
    isStop: true,
    stopName: "Moremi Hall",
  }, // Moremi Hall Bus stop
  { lat: 7.520661317665134, lng: 4.517953597947604, isStop: false }, // Moremi  Hall to Alumni turn
  { lat: 7.520877551309254, lng: 4.51790238952664, isStop: false }, // Moremi  Hall to Alumni turn
  {
    lat: 7.5210806228131375,
    lng: 4.517054605668687,
    isStop: true,
    stopName: "Alumni Hall",
  }, // Alumni Hall stop
  {
    lat: 7.521170876782617,
    lng: 4.516337687775766,
    isStop: true,
    stopName: "Awo Hall",
  }, // Awo  Hall Bus stop
  { lat: 7.521279933635272, lng: 4.516220098068274, isStop: false }, // Awo - PG - Health Center Junction
  { lat: 7.521503688130159, lng: 4.516258030231957, isStop: false }, // Awo - PG - Health Center Junction
  {
    lat: 7.521714280492162,
    lng: 4.51618785572912,
    isStop: true,
    stopName: "PG Hall",
  }, // PG Hall stop
  { lat: 7.521770689141843, lng: 4.516013367776068, isStop: false }, // PG to Moz turn
  {
    lat: 7.522103500036156,
    lng: 4.513932788599397,
    isStop: true,
    stopName: "Mozambique Hall",
  }, // Mozambique Hall stop
  {
    lat: 7.522225718660678,
    lng: 4.51332208076473,
    isStop: true,
    stopName: "Angola Hall",
  }, // Angola Hall stop
];

// Hall to SUB Route
const hallToSub = [
  {
    lat: 7.5221692086037315,
    lng: 4.51335293321022,
    isStop: true,
    stopName: "Angola Hall",
  }, // Angola Hall stop
  { lat: 7.521695165726644, lng: 4.516091061585776, isStop: false }, // AngloMoz to Awo Hall turn
  { lat: 7.521612431776433, lng: 4.5161925572834525, isStop: false }, // AngloMoz to Awo Hall turn
  { lat: 7.52154758623685, lng: 4.516199323663297, isStop: false }, // AngloMoz to Awo Hall turn
  { lat: 7.52124124683267, lng: 4.516167747224021, isStop: false }, // Awo - PG - Health Center Junction
  { lat: 7.52124124683267, lng: 4.516167747224021, isStop: false }, // Awo - PG - Health Center Junction
  {
    lat: 7.521124971962455,
    lng: 4.516361716779433,
    isStop: true,
    stopName: "Awo Hall",
  }, // Awo Hall Bus Stop
  { lat: 7.520918068591747, lng: 4.517761338393732, isStop: false }, // Moremi  Hall to Alumni turn
  { lat: 7.520869539386188, lng: 4.5178599095751, isStop: false }, // Moremi  Hall to Alumni turn
  { lat: 7.5207957483948755, lng: 4.517908859889682, isStop: false }, // Moremi  Hall to Alumni turn
  { lat: 7.520667445107655, lng: 4.517900142710343, isStop: false }, // Moremi  Hall to Alumni turn
  { lat: 7.518967250120947, lng: 4.517648143444955, isStop: false }, // Market-Halls-SUB junction
  { lat: 7.518864872978232, lng: 4.517689717684737, isStop: false }, // Market-Halls-SUB junction
  { lat: 7.518797064727549, lng: 4.517763478432739, isStop: false }, // Market-Halls-SUB junction
  {
    lat: 7.518672118042082,
    lng: 4.518558892910882,
    isStop: true,
    stopName: "Fajuyi Hall",
  }, // Faj Hall Bus stop
  { lat: 7.5183254257525185, lng: 4.520709418076093, isStop: false }, // opposite SUB Bus Stop 2
  { lat: 7.518242992089047, lng: 4.521176122445266, isStop: false },
  {
    lat: 7.518203104827224,
    lng: 4.521303527373317,
    isStop: true,
    stopName: "Opposite SUB",
  },
];

// SUB to Gate Route
const subToGate = [
  {
    lat: 7.518203104827224,
    lng: 4.521303527373317,
    isStop: true,
    stopName: "Opposite SUB",
  }, // SUB Area
  { lat: 7.5181884794963665, lng: 4.521410815733788, isStop: false }, // SUB Area
  { lat: 7.518055521924835, lng: 4.521947257537209, isStop: false }, // SUB Area turn
  { lat: 7.5179903726991215, lng: 4.52203442933023, isStop: false }, // SUB Area turn
  { lat: 7.51779093622906, lng: 4.522177927512319, isStop: false }, // SUB Area turn
  { lat: 7.517692547540045, lng: 4.522277169245993, isStop: false },
  { lat: 7.517332232009328, lng: 4.522417985219188, isStop: false },
  { lat: 7.517115510716341, lng: 4.522482358235557, isStop: false },
  { lat: 7.516892141417274, lng: 4.522540025729393, isStop: false },
  { lat: 7.51661957753487, lng: 4.522542707938398, isStop: false },
  { lat: 7.516308455620855, lng: 4.522497110385152, isStop: false },
  { lat: 7.515844431505327, lng: 4.522399209756051, isStop: false },
  { lat: 7.514848572911407, lng: 4.522250347155731, isStop: false },
  { lat: 7.514625202441589, lng: 4.522212796229495, isStop: false },
  { lat: 7.51428083942089, lng: 4.522212796229471, isStop: false },
  { lat: 7.514025558547044, lng: 4.522227548379041, isStop: false },
  { lat: 7.513701138881306, lng: 4.5222999680223115, isStop: false },
  { lat: 7.513342149627757, lng: 4.522439442891098, isStop: false },
  { lat: 7.513032354959376, lng: 4.5225856232823665, isStop: false },
  {
    lat: 7.512709264145056,
    lng: 4.522727780359938,
    isStop: true,
    stopName: "Religious Ground",
  }, // Religious Ground
  { lat: 7.512524450774082, lng: 4.522890054005359, isStop: false },
  {
    lat: 7.508283028807221,
    lng: 4.525588356274614,
    isStop: true,
    stopName: "Local Government and Development Studies",
  }, // Local Government
  { lat: 7.507740549274897, lng: 4.525963865536394, isStop: false },
  { lat: 7.507126270177154, lng: 4.526307188290517, isStop: false },
  { lat: 7.50647476109314, lng: 4.526580773610144, isStop: false },
  { lat: 7.505868457877436, lng: 4.526682697552565, isStop: false },
  { lat: 7.5056530604796245, lng: 4.526690744179606, isStop: false },
  { lat: 7.50513451075684, lng: 4.526621006745109, isStop: false },
  { lat: 7.504695737425693, lng: 4.5265110361755445, isStop: false },
  { lat: 7.504331422265037, lng: 4.526376925724761, isStop: false },
  { lat: 7.504211756622282, lng: 4.526307188290907, isStop: false },
  { lat: 7.499107419199877, lng: 4.523037086209682, isStop: false },
  { lat: 7.497855099006121, lng: 4.522466129543801, isStop: false },
  { lat: 7.497803152216506, lng: 4.522503875728602, isStop: false },
  { lat: 7.497760995371026, lng: 4.522548036888583, isStop: false },
  { lat: 7.497806867879145, lng: 4.52268885286204, isStop: false },
  { lat: 7.497908128307369, lng: 4.522766058996518, isStop: false },
  {
    lat: 7.497872892912012,
    lng: 4.5228914522677925,
    isStop: true,
    stopName: "Campus Gate",
  },
];

// SUB to Market Route
const subToMarket = [
  {
    lat: 7.518376755608263,
    lng: 4.520713162855399,
    isStop: true,
    stopName: "SUB Bus Stop 2",
  }, // SUB Bus Stop 2
  {
    lat: 7.518726491813525,
    lng: 4.51856809900006,
    isStop: true,
    stopName: "Fajuyi Hall",
  }, // Faj Hall Bus stop
  { lat: 7.518854352290578, lng: 4.517767730345881, isStop: false }, // Market-Halls-SUB junction
  { lat: 7.51887136066432, lng: 4.517677311414956, isStop: false }, // Market-Halls-SUB junction
  { lat: 7.518892073738448, lng: 4.5174706642454785, isStop: false }, // Market-Halls-SUB junction
  { lat: 7.518911158321101, lng: 4.51725268114073, isStop: false }, // Towards ETF
  { lat: 7.518918470974043, lng: 4.517116559033227, isStop: false }, // Towards ETF
  { lat: 7.518909163961019, lng: 4.517041457180717, isStop: false }, // Towards ETF
  { lat: 7.51889852737413, lng: 4.5170045768069835, isStop: false }, // Towards ETF
  { lat: 7.5188081163761105, lng: 4.516763177995635, isStop: false }, // Towards ETF
  { lat: 7.5187635756578, lng: 4.516690087799888, isStop: false }, // Towards ETF
  { lat: 7.518712387065438, lng: 4.51661833870865, isStop: false }, // Towards ETF
  { lat: 7.518642650017354, lng: 4.516533176527654, isStop: false }, // Towards ETF
  { lat: 7.518553554936571, lng: 4.51640105755773, isStop: false }, // Towards ETF
  { lat: 7.5184944036923005, lng: 4.516319272406903, isStop: false }, // Towards ETF
  { lat: 7.518412634844588, lng: 4.516204607971732, isStop: false }, // Towards ETF
  { lat: 7.517917898907738, lng: 4.515537579593236, isStop: false }, // Towards ETF
  { lat: 7.517740131150947, lng: 4.515274818509248, isStop: false }, // Towards ETF
  {
    lat: 7.517706052619901,
    lng: 4.515191206161476,
    isStop: true,
    stopName: "ETF Hall",
  }, // ETF BUs stop
  { lat: 7.517571140343188, lng: 4.515038243875139, isStop: false }, // Towards Market
  { lat: 7.517492167467511, lng: 4.514892205044869, isStop: false }, // Towards Market
  { lat: 7.517492167467511, lng: 4.514892205044869, isStop: false }, // Towards Market
  { lat: 7.5174489204104535, lng: 4.514812547501084, isStop: false }, // Towards Market
  { lat: 7.517426356726806, lng: 4.5147594424718935, isStop: false }, // Towards Market
  { lat: 7.51743763856688, lng: 4.51465133580586, isStop: false }, // Towards Market
  { lat: 7.5174658431705215, lng: 4.514355464928946, isStop: false }, // Towards Market
  { lat: 7.517471484091126, lng: 4.514218909139616, isStop: false }, // Towards Market
  { lat: 7.517460202249472, lng: 4.514129768555391, isStop: false }, // Towards Market
  { lat: 7.517441399180324, lng: 4.514021661888827, isStop: false }, // Towards Market
  { lat: 7.517368067202909, lng: 4.513856656976701, isStop: false }, // Towards Market
  { lat: 7.517330461052143, lng: 4.513790275690619, isStop: false }, // Towards Market
  { lat: 7.517121746876698, lng: 4.513439403176329, isStop: false }, // Towards Market
  { lat: 7.517127387797391, lng: 4.513357849025412, isStop: false }, // Towards Market
  { lat: 7.51711943515209, lng: 4.5132907680604095, isStop: false }, // Towards Market
  {
    lat: 7.517095484120565,
    lng: 4.513238424307357,
    isStop: true,
    stopName: "Market",
  }, // Market Bus stop
];

// Market to SUB Route
const marketToSUB = [
  {
    lat: 7.517095484120565,
    lng: 4.513238424307357,
    isStop: true,
    stopName: "Market",
  }, // Market Bus stop
  { lat: 7.517109134429727, lng: 4.513362891717953, isStop: false }, // Towards SUB
  { lat: 7.5171057841010205, lng: 4.513433858522089, isStop: false }, // Towards SUB
  { lat: 7.517117510251404, lng: 4.5134981617703565, isStop: false }, // Towards SUB
  { lat: 7.517323555414198, lng: 4.513851306105133, isStop: false }, // Towards SUB
  { lat: 7.517350358030914, lng: 4.513904531208027, isStop: false }, // Towards SUB
  { lat: 7.51738568514507, lng: 4.51398441380001, isStop: false }, // Towards SUB
  { lat: 7.517402304873007, lng: 4.514031352457491, isStop: false }, // Towards SUB
  { lat: 7.517414271074101, lng: 4.514077620563055, isStop: false }, // Towards SUB
  { lat: 7.517422248541329, lng: 4.5141252297731285, isStop: false }, // Towards SUB
  { lat: 7.51743022600839, lng: 4.5141989905211295, isStop: false }, // Towards SUB
  { lat: 7.517426902063796, lng: 4.514278786239422, isStop: false }, // Towards SUB
  { lat: 7.517408952762453, lng: 4.514428319391721, isStop: false }, // Towards SUB
  { lat: 7.517391003460449, lng: 4.5146006513211425, isStop: false }, // Towards SUB
  { lat: 7.517375713313728, lng: 4.514631496724852, isStop: false }, // Towards SUB
  { lat: 7.517356434432313, lng: 4.514650942740234, isStop: false }, // New Buker roundabout
  { lat: 7.517320535823255, lng: 4.514684470352961, isStop: false }, // New Buker roundabout
  { lat: 7.517291949891679, lng: 4.514726715144999, isStop: false }, // New Buker roundabout
  { lat: 7.517270676637574, lng: 4.514756219443912, isStop: false }, // New Buker roundabout
  { lat: 7.517265358324257, lng: 4.514824615773877, isStop: false }, // New Buker roundabout
  { lat: 7.517284637209718, lng: 4.5148628372523865, isStop: false }, // New Buker roundabout
  { lat: 7.517394992194889, lng: 4.514949338493038, isStop: false }, // New Buker roundabout
  { lat: 7.517394992194889, lng: 4.514949338493038, isStop: false }, // New Buker roundabout
  { lat: 7.517518642925743, lng: 4.515070037898857, isStop: false }, // New Buker roundabout
  { lat: 7.517680186573897, lng: 4.515301378426261, isStop: false }, //Towards SUB
  { lat: 7.518709723244419, lng: 4.516748821597582, isStop: false }, //Towards SUB
  { lat: 7.518780190656138, lng: 4.516829287868128, isStop: false }, //Towards SUB
  { lat: 7.518780190656138, lng: 4.516829287868128, isStop: false }, //Towards SUB
  { lat: 7.518822737012394, lng: 4.516909754138675, isStop: false }, //Towards SUB
  { lat: 7.518846143583477, lng: 4.516984450595631, isStop: false }, //Towards SUB
  { lat: 7.5188707406924475, lng: 4.517095091717633, isStop: false }, //Towards SUB
  { lat: 7.5188727350525815, lng: 4.517170864122397, isStop: false }, //Towards SUB
  { lat: 7.5188720702658784, lng: 4.517238589900108, isStop: false }, //Towards SUB
  { lat: 7.518864757612122, lng: 4.517317715065753, isStop: false }, //Towards SUB
  { lat: 7.518854785811224, lng: 4.517379405873172, isStop: false }, //Towards SUB
  { lat: 7.518797064727549, lng: 4.517763478432739, isStop: false }, // Market-Halls-SUB junction
  {
    lat: 7.518672118042082,
    lng: 4.518558892910882,
    isStop: true,
    stopName: "Fajuyi Hall",
  }, // Faj Hall Bus stop
  { lat: 7.5183254257525185, lng: 4.520709418076093, isStop: false }, // opposite SUB Bus Stop 2
  { lat: 7.518242992089047, lng: 4.521176122445266, isStop: false },
  {
    lat: 7.518203104827224,
    lng: 4.521303527373317,
    isStop: true,
    stopName: "Opposite SUB",
  }, // SUB Bus stop
];

// Hall to SUB Route
const hallToMarket = [
  {
    lat: 7.5221692086037315,
    lng: 4.51335293321022,
    isStop: true,
    stopName: "Angola Hall",
  }, // Angola Hall stop
  { lat: 7.521695165726644, lng: 4.516091061585776, isStop: false }, // AngloMoz to Awo Hall turn
  { lat: 7.521612431776433, lng: 4.5161925572834525, isStop: false }, // AngloMoz to Awo Hall turn
  { lat: 7.52154758623685, lng: 4.516199323663297, isStop: false }, // AngloMoz to Awo Hall turn
  { lat: 7.52124124683267, lng: 4.516167747224021, isStop: false }, // Awo - PG - Health Center Junction
  { lat: 7.52124124683267, lng: 4.516167747224021, isStop: false }, // Awo - PG - Health Center Junction
  {
    lat: 7.521124971962455,
    lng: 4.516361716779433,
    isStop: true,
    stopName: "Awo Hall",
  }, // Awo Hall Bus Stop
  { lat: 7.520918068591747, lng: 4.517761338393732, isStop: false }, // Moremi  Hall to Alumni turn
  { lat: 7.520869539386188, lng: 4.5178599095751, isStop: false }, // Moremi  Hall to Alumni turn
  { lat: 7.5207957483948755, lng: 4.517908859889682, isStop: false }, // Moremi  Hall to Alumni turn
  { lat: 7.520667445107655, lng: 4.517900142710343, isStop: false }, // Moremi  Hall to Alumni turn
  { lat: 7.518967250120947, lng: 4.517648143444955, isStop: false }, // Market-Halls-SUB junction
  { lat: 7.51888797146313, lng: 4.5176391962013085, isStop: false }, // Market-Halls-SUB junction
  { lat: 7.51890395441163, lng: 4.5175453223961615, isStop: false }, // Market-Halls-SUB junction
  { lat: 7.518911158321101, lng: 4.51725268114073, isStop: false }, // Towards ETF
  { lat: 7.518918470974043, lng: 4.517116559033227, isStop: false }, // Towards ETF
  { lat: 7.518909163961019, lng: 4.517041457180717, isStop: false }, // Towards ETF
  { lat: 7.51889852737413, lng: 4.5170045768069835, isStop: false }, // Towards ETF
  { lat: 7.5188081163761105, lng: 4.516763177995635, isStop: false }, // Towards ETF
  { lat: 7.5187635756578, lng: 4.516690087799888, isStop: false }, // Towards ETF
  { lat: 7.518712387065438, lng: 4.51661833870865, isStop: false }, // Towards ETF
  { lat: 7.518642650017354, lng: 4.516533176527654, isStop: false }, // Towards ETF
  { lat: 7.518553554936571, lng: 4.51640105755773, isStop: false }, // Towards ETF
  { lat: 7.5184944036923005, lng: 4.516319272406903, isStop: false }, // Towards ETF
  { lat: 7.518412634844588, lng: 4.516204607971732, isStop: false }, // Towards ETF
  { lat: 7.517917898907738, lng: 4.515537579593236, isStop: false }, // Towards ETF
  { lat: 7.517740131150947, lng: 4.515274818509248, isStop: false }, // Towards ETF
  {
    lat: 7.517706052619901,
    lng: 4.515191206161476,
    isStop: true,
    stopName: "ETF Hall",
  }, // ETF BUs stop
  { lat: 7.517571140343188, lng: 4.515038243875139, isStop: false }, // Towards Market
  { lat: 7.517492167467511, lng: 4.514892205044869, isStop: false }, // Towards Market
  { lat: 7.517492167467511, lng: 4.514892205044869, isStop: false }, // Towards Market
  { lat: 7.5174489204104535, lng: 4.514812547501084, isStop: false }, // Towards Market
  { lat: 7.517426356726806, lng: 4.5147594424718935, isStop: false }, // Towards Market
  { lat: 7.51743763856688, lng: 4.51465133580586, isStop: false }, // Towards Market
  { lat: 7.5174658431705215, lng: 4.514355464928946, isStop: false }, // Towards Market
  { lat: 7.517471484091126, lng: 4.514218909139616, isStop: false }, // Towards Market
  { lat: 7.517460202249472, lng: 4.514129768555391, isStop: false }, // Towards Market
  { lat: 7.517441399180324, lng: 4.514021661888827, isStop: false }, // Towards Market
  { lat: 7.517368067202909, lng: 4.513856656976701, isStop: false }, // Towards Market
  { lat: 7.517330461052143, lng: 4.513790275690619, isStop: false }, // Towards Market
  { lat: 7.517121746876698, lng: 4.513439403176329, isStop: false }, // Towards Market
  { lat: 7.517127387797391, lng: 4.513357849025412, isStop: false }, // Towards Market
  { lat: 7.51711943515209, lng: 4.5132907680604095, isStop: false }, // Towards Market
  {
    lat: 7.517095484120565,
    lng: 4.513238424307357,
    isStop: true,
    stopName: "Market",
  }, // Market Bus stop
];

// Registry of all known segments, keyed by name.
export const segments = {
  gateToSUB,
  subToHall,
  subToGate,
  hallToSub,
  subToMarket,
  marketToSUB,
  hallToMarket,
};

// Builds a full trip route by chaining segment names together.
// Drops the duplicate junction point at the start of every segment except the first, so no zero-length gap breaks the distance math.

const TRIP_END_PLACE = "Campus Gate";
export function buildRoute(segmentNames) {
  let fullRoute = [];

  segmentNames.forEach((name, index) => {
    const segment = segments[name];
    if (!segment) {
      throw new Error(`Unknown segment: ${name}`);
    }
    fullRoute = fullRoute.concat(index === 0 ? segment : segment.slice(1));
  });

  return fullRoute;
}

export function segmentsStartingAt(stopName) {
  return Object.entries(segments)
    .filter(([, points]) => points[0].stopName === stopName)
    .map(([name]) => name);
}

export function randomTrip(startPlace) {
  const count = 1 + Math.floor(Math.random() * 3);
  const trip = [];
  let place = startPlace;

  for (let i = 0; i < count; i++) {
    const options = segmentsStartingAt(place);
    if (options.length === 0) break;
    const next = options[Math.floor(Math.random() * options.length)];
    trip.push(next);
    const points = segments[next];
    place = points[points.length - 1].stopName;
    if (place === TRIP_END_PLACE) break;
  }
  return trip;
}

// Last place a trip ends at
export function tripEnd(trip) {
  const points = segments[trip[trip.length - 1]];
  return points[points.length - 1].stopName;
}

// Shortest chain of segments from start to end, or null if none exists
export function findTrip(start, end, maxSegments = 5) {
  let queue = segmentsStartingAt(start).map((name) => [name]);

  while (queue.length > 0) {
    const trip = queue.shift();
    const place = tripEnd(trip);
    if (place === end) return trip;
    if (place === TRIP_END_PLACE) continue;
    if (trip.length < maxSegments) {
      for (const next of segmentsStartingAt(place)) {
        queue.push([...trip, next]);
      }
    }
  }
  return null;
}

// Places to show in the dashboard's start/end boxes
export function getPlaces() {
  const names = new Set();
  for (const points of Object.values(segments)) {
    names.add(points[0].stopName);
    names.add(points[points.length - 1].stopName);
  }
  return [...names];
}
