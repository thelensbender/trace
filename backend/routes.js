// Routes are stored as small, reusable SEGMENTS (not full point-to-point trips).
// A segment's first and last points are always at a "junction" (a major stop like Gate, SUB, Market, Hall) so segments can be chained together to build any full trip.
// Each point:
//   { lat, lng, isStop, stopName? }
// - isStop: true  -> bus may pause here (20-60s) to pick up/drop off
// - isStop: false -> shape point only, used to trace the curve of the road

const gateToSUB = [
  {lat: 7.4972755433844265, lng: 4.522777292694571, isStop:true, stopName:"Campus gate"}, // Campus gate bus stop
  {lat: 7.497424271407656, lng: 4.522573503122784, isStop:false}, // Campus gate bus stop entrance
  {lat: 7.499357750681761, lng: 4.523423939474408, isStop:false},
  {lat: 7.5084303380949, lng: 4.525782028808737, isStop:true, stopName:"National Centre for Technology Management"}, // National center for technology management bus stop opposite
  {lat: 7.511053142522024, lng: 4.524145478591336, isStop:true, stopName:"CTLW"}, // CTLW entrance
  {lat: 7.512775650440465, lng: 4.523020188662745, isStop:true, stopName:"Religious ground"}, // Religious ground bus stop opposite
  {lat: 7.513933354290315, lng: 4.522487703566677, isStop:true, stopName:"Banking Area"}, // Banking Area Bus stop
  {lat: 7.517186768435721, lng: 4.523100951873697, isStop:true, stopName:"SUB 1"}, // SUB Bus stop 1
  {lat: 7.517694667175802, lng: 4.523336986268365, isStop:false}, // SUB Bus stop 1 to 2 - i (Round about)
  {lat: 7.5178861262248695, lng: 4.523210922444507, isStop:false}, // SUB Bus stop 1 to 2 - ii (Round about)
  {lat: 7.51804567536792, lng: 4.522741535866317, isStop:false}, // SUB Bus stop 1 to 2 - iii (Round about)
  {lat: 7.518388705828876, lng: 4.520745972357266, isStop:true, stopName:"SUB"}, // Around SUB stop 2, opposite yellow house
]

const subToHall = [
  {lat: 7.518388705828876, lng: 4.520745972357266, isStop:true, stopName:"SUB"}, // Around SUB stop 2, opposite yellow house
  {lat: 7.518737054324811, lng: 4.518568018637308, isStop:true, stopName:"Fajuyi Hall"}, // Faj Hall Bus stop
  {lat: 7.5189019214521435, lng: 4.517690936288617, isStop:false}, // Market-Halls-SUB junction
  {lat: 7.5203125964894335, lng: 4.517901489696509, isStop:true, stopName:"Moremi Hall"}, // Moremi Hall Bus stop
  {lat: 7.520785922805616, lng: 4.517953122220186, isStop:false}, // Moremi  Hall to Alumni turn
  {lat: 7.520952118722283, lng: 4.517768720350364, isStop:false}, // Moremi  Hall to Alumni turn
  {lat: 7.521079757144764, lng: 4.517027760109919, isStop:true, stopName:"Alumni  Hall"}, // Alumni  Hall stop
  {lat: 7.521191522618776, lng: 4.5163333926780105, isStop:true, stopName:"Awo Hall"}, // Awo  Hall Bus stop
  {lat: 7.521345087501109, lng: 4.516220069347, isStop:false}, // Awo  Hall to PG  Hall turn
  {lat: 7.521696092751785, lng: 4.516212693272413, isStop:true, stopName:"PG Hall"}, // PG Hall stop
  {lat: 7.522128741484209, lng: 4.514049579274785, isStop:true, stopName:"Mozambique Hall"}, // Mozambique Hall stop
  {lat: 7.5222503965230025, lng: 4.513240222703963, isStop:true, stopName:"Angola Hall"} // Angola Hall stop
]

const subToGate = [...gateToSUB].reverse();
const hallToSub = [...subToHall].reverse();

// Registry of all known segments, keyed by name.
const segments = {
  gateToSUB,
  subToHall,
  subToGate,
  hallToSub
};

// Builds a full trip route by chaining segment names together.
// Drops the duplicate junction point at the start of every segment except the first, so no zero-length gap breaks the distance math.
function buildRoute(segmentNames) {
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

module.exports = { segments, buildRoute };