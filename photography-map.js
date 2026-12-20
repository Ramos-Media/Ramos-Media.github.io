/*
  PHOTOGRAPHY LOCATION DATA
  -------------------------
  Add, remove, or edit locations only in this array.

  Required fields for every location:
  - title: Name shown on the map and drawer
  - latitude / longitude: Decimal map coordinates
  - description: Short story or context for the location
  - coverImage: Image used in the marker preview and drawer header
  - galleryImages: Array of image file paths or full image URLs

  Root-relative paths such as "/map_photos/Location/photo.jpg" work from any page
  on ramosmedia.co. Coordinates are approximate and regional pins represent
  broader collections, not exact photo locations.
*/
const photographyLocations = [
  {
    "title": "Death Valley",
    "latitude": 36.46,
    "longitude": -116.87,
    "description": "Desert landscapes and outdoor moments from Death Valley and the surrounding area.",
    "coverImage": "/map_photos/Death_Valley/death_valley01.jpg",
    "galleryImages": [
      "/map_photos/Death_Valley/death_valley01.jpg",
      "/map_photos/Death_Valley/death_valley02.jpg",
      "/map_photos/Death_Valley/death_valley03.jpg",
      "/map_photos/Death_Valley/death_valley04.jpg",
      "/map_photos/Death_Valley/death_valley05.jpg",
      "/map_photos/Death_Valley/death_valley06.jpg",
      "/map_photos/Death_Valley/death_valley07.jpg",
      "/map_photos/Death_Valley/death_valley08.jpg",
      "/map_photos/Death_Valley/death_valley09.jpg",
      "/map_photos/Death_Valley/death_valley10.jpg",
      "/map_photos/Death_Valley/death_valley11.jpg",
      "/map_photos/Death_Valley/death_valley12.jpg",
      "/map_photos/Death_Valley/death_valley13.jpg",
      "/map_photos/Death_Valley/death_valley14.jpg",
      "/map_photos/Death_Valley/death_valley15.jpg",
      "/map_photos/Death_Valley/death_valley16.jpg",
      "/map_photos/Death_Valley/death_valley17.jpg",
      "/map_photos/Death_Valley/death_valley18.jpg",
      "/map_photos/Death_Valley/death_valley19.jpg",
      "/map_photos/Death_Valley/death_valley20.jpg",
      "/map_photos/Death_Valley/death_valley21.jpg"
    ]
  },
  {
    "title": "Lake Tahoe",
    "latitude": 39.1,
    "longitude": -120.02,
    "description": "Mountain scenery, forest trails, and outdoor adventures around Lake Tahoe.",
    "coverImage": "/map_photos/Lake_Tahoe/lake_tahoe01.jpg",
    "galleryImages": [
      "/map_photos/Lake_Tahoe/lake_tahoe01.jpg",
      "/map_photos/Lake_Tahoe/lake_tahoe02.jpg",
      "/map_photos/Lake_Tahoe/lake_tahoe03.jpg",
      "/map_photos/Lake_Tahoe/lake_tahoe04.jpg",
      "/map_photos/Lake_Tahoe/lake_tahoe05.jpg",
      "/map_photos/Lake_Tahoe/lake_tahoe06.jpg",
      "/map_photos/Lake_Tahoe/lake_tahoe07.jpg",
      "/map_photos/Lake_Tahoe/lake_tahoe08.jpg",
      "/map_photos/Lake_Tahoe/lake_tahoe09.jpg",
      "/map_photos/Lake_Tahoe/lake_tahoe10.jpg",
      "/map_photos/Lake_Tahoe/lake_tahoe11.jpg",
      "/map_photos/Lake_Tahoe/lake_tahoe12.jpg",
      "/map_photos/Lake_Tahoe/lake_tahoe13.jpg",
      "/map_photos/Lake_Tahoe/lake_tahoe14.jpg",
      "/map_photos/Lake_Tahoe/lake_tahoe15.jpg",
      "/map_photos/Lake_Tahoe/lake_tahoe16.jpg",
      "/map_photos/Lake_Tahoe/lake_tahoe17.jpg",
      "/map_photos/Lake_Tahoe/lake_tahoe18.jpg",
      "/map_photos/Lake_Tahoe/lake_tahoe19.jpg",
      "/map_photos/Lake_Tahoe/lake_tahoe20.jpg",
      "/map_photos/Lake_Tahoe/lake_tahoe21.jpg",
      "/map_photos/Lake_Tahoe/lake_tahoe22.jpg",
      "/map_photos/Lake_Tahoe/lake_tahoe23.jpg",
      "/map_photos/Lake_Tahoe/lake_tahoe24.jpg",
      "/map_photos/Lake_Tahoe/lake_tahoe25.jpg",
      "/map_photos/Lake_Tahoe/lake_tahoe26.jpg",
      "/map_photos/Lake_Tahoe/lake_tahoe27.jpg",
      "/map_photos/Lake_Tahoe/lake_tahoe28.jpg",
      "/map_photos/Lake_Tahoe/lake_tahoe29.jpg",
      "/map_photos/Lake_Tahoe/lake_tahoe30.jpg",
      "/map_photos/Lake_Tahoe/lake_tahoe31.jpg",
      "/map_photos/Lake_Tahoe/lake_tahoe32.jpg",
      "/map_photos/Lake_Tahoe/lake_tahoe33.jpg",
      "/map_photos/Lake_Tahoe/lake_tahoe34.jpg",
      "/map_photos/Lake_Tahoe/lake_tahoe35.jpg",
      "/map_photos/Lake_Tahoe/lake_tahoe36.jpg",
      "/map_photos/Lake_Tahoe/lake_tahoe37.jpg",
      "/map_photos/Lake_Tahoe/lake_tahoe38.jpg",
      "/map_photos/Lake_Tahoe/lake_tahoe39.jpg"
    ]
  },
  {
    "title": "Mammoth Lakes",
    "latitude": 37.63,
    "longitude": -118.99,
    "description": "Lakes, mountains, and outdoor scenes from the Mammoth Lakes area.",
    "coverImage": "/map_photos/Mammoth/mammoth01.jpg",
    "galleryImages": [
      "/map_photos/Mammoth/mammoth01.jpg",
      "/map_photos/Mammoth/mammoth02.jpg",
      "/map_photos/Mammoth/mammoth03.jpg",
      "/map_photos/Mammoth/mammoth04.jpg",
      "/map_photos/Mammoth/mammoth05.jpg",
      "/map_photos/Mammoth/mammoth06.jpg",
      "/map_photos/Mammoth/mammoth07.jpg",
      "/map_photos/Mammoth/mammoth08.jpg",
      "/map_photos/Mammoth/mammoth09.jpg",
      "/map_photos/Mammoth/mammoth10.jpg",
      "/map_photos/Mammoth/mammoth11.jpg",
      "/map_photos/Mammoth/mammoth12.jpg",
      "/map_photos/Mammoth/mammoth13.jpg",
      "/map_photos/Mammoth/mammoth14.jpg",
      "/map_photos/Mammoth/mammoth15.jpg",
      "/map_photos/Mammoth/mammoth16.jpg",
      "/map_photos/Mammoth/mammoth17.jpg",
      "/map_photos/Mammoth/mammoth18.jpg",
      "/map_photos/Mammoth/mammoth19.jpg",
      "/map_photos/Mammoth/mammoth20.jpg",
      "/map_photos/Mammoth/mammoth21.jpg",
      "/map_photos/Mammoth/mammoth22.jpg",
      "/map_photos/Mammoth/mammoth23.jpg",
      "/map_photos/Mammoth/mammoth24.jpg",
      "/map_photos/Mammoth/mammoth25.jpg",
      "/map_photos/Mammoth/mammoth26.jpg"
    ]
  },
  {
    "title": "Menan Buttes",
    "latitude": 43.79,
    "longitude": -111.97,
    "description": "Airsoft photography near R Mountain and the Menan Buttes, west of Rexburg.",
    "coverImage": "/map_photos/Menan_Butte_Airsoft/menan_airsoft19.jpg",
    "galleryImages": [
      "/map_photos/Menan_Butte_Airsoft/menan_airsoft01.jpg",
      "/map_photos/Menan_Butte_Airsoft/menan_airsoft02.jpg",
      "/map_photos/Menan_Butte_Airsoft/menan_airsoft03.jpg",
      "/map_photos/Menan_Butte_Airsoft/menan_airsoft04.jpg",
      "/map_photos/Menan_Butte_Airsoft/menan_airsoft05.jpg",
      "/map_photos/Menan_Butte_Airsoft/menan_airsoft06.jpg",
      "/map_photos/Menan_Butte_Airsoft/menan_airsoft07.jpg",
      "/map_photos/Menan_Butte_Airsoft/menan_airsoft08.jpg",
      "/map_photos/Menan_Butte_Airsoft/menan_airsoft09.jpg",
      "/map_photos/Menan_Butte_Airsoft/menan_airsoft10.jpg",
      "/map_photos/Menan_Butte_Airsoft/menan_airsoft11.jpg",
      "/map_photos/Menan_Butte_Airsoft/menan_airsoft12.jpg",
      "/map_photos/Menan_Butte_Airsoft/menan_airsoft13.jpg",
      "/map_photos/Menan_Butte_Airsoft/menan_airsoft14.jpg",
      "/map_photos/Menan_Butte_Airsoft/menan_airsoft15.jpg",
      "/map_photos/Menan_Butte_Airsoft/menan_airsoft16.jpg",
      "/map_photos/Menan_Butte_Airsoft/menan_airsoft17.jpg",
      "/map_photos/Menan_Butte_Airsoft/menan_airsoft18.jpg",
      "/map_photos/Menan_Butte_Airsoft/menan_airsoft19.jpg"
    ]
  },
  {
    "title": "Palisades Lakes",
    "latitude": 43.43,
    "longitude": -111.14,
    "description": "Trail and lakeside photography from the Palisades Lakes area in eastern Idaho.",
    "coverImage": "/map_photos/Palisade_Lakes/palisade_lakes01.jpg",
    "galleryImages": [
      "/map_photos/Palisade_Lakes/palisade_lakes01.jpg",
      "/map_photos/Palisade_Lakes/palisade_lakes02.jpg",
      "/map_photos/Palisade_Lakes/palisade_lakes03.jpg",
      "/map_photos/Palisade_Lakes/palisade_lakes04.jpg",
      "/map_photos/Palisade_Lakes/palisade_lakes05.jpg",
      "/map_photos/Palisade_Lakes/palisade_lakes06.jpg",
      "/map_photos/Palisade_Lakes/palisade_lakes07.jpg",
      "/map_photos/Palisade_Lakes/palisade_lakes08.jpg",
      "/map_photos/Palisade_Lakes/palisade_lakes09.jpg"
    ]
  },
  {
    "title": "Pacific Northwest",
    "latitude": 45.65,
    "longitude": -122.1,
    "description": "A collection from across the Pacific Northwest, from forest and coast to mountain landscapes. The pin represents the wider region.",
    "coverImage": "/map_photos/PNW/pnw03.jpg",
    "galleryImages": [
      "/map_photos/PNW/pnw01.jpg",
      "/map_photos/PNW/pnw02.jpg",
      "/map_photos/PNW/pnw03.jpg",
      "/map_photos/PNW/pnw04.jpg",
      "/map_photos/PNW/pnw05.jpg",
      "/map_photos/PNW/pnw06.jpg",
      "/map_photos/PNW/pnw07.jpg",
      "/map_photos/PNW/pnw08.jpg",
      "/map_photos/PNW/pnw09.jpg",
      "/map_photos/PNW/pnw10.jpg",
      "/map_photos/PNW/pnw11.jpg",
      "/map_photos/PNW/pnw12.jpg",
      "/map_photos/PNW/pnw13.jpg",
      "/map_photos/PNW/pnw14.jpg",
      "/map_photos/PNW/pnw15.jpg",
      "/map_photos/PNW/pnw16.jpg",
      "/map_photos/PNW/pnw17.jpg",
      "/map_photos/PNW/pnw18.jpg",
      "/map_photos/PNW/pnw19.jpg",
      "/map_photos/PNW/pnw20.jpg",
      "/map_photos/PNW/pnw21.jpg",
      "/map_photos/PNW/pnw22.jpg",
      "/map_photos/PNW/pnw23.jpg",
      "/map_photos/PNW/pnw24.jpg"
    ]
  },
  {
    "title": "Point Reyes",
    "latitude": 38.07,
    "longitude": -122.88,
    "description": "Coastal landscapes and outdoor scenes from Point Reyes and the surrounding area.",
    "coverImage": "/map_photos/Point_Reyes/point_reyes01.jpg",
    "galleryImages": [
      "/map_photos/Point_Reyes/point_reyes01.jpg",
      "/map_photos/Point_Reyes/point_reyes02.jpg",
      "/map_photos/Point_Reyes/point_reyes03.jpg",
      "/map_photos/Point_Reyes/point_reyes04.jpg",
      "/map_photos/Point_Reyes/point_reyes05.jpg",
      "/map_photos/Point_Reyes/point_reyes06.jpg",
      "/map_photos/Point_Reyes/point_reyes07.jpg",
      "/map_photos/Point_Reyes/point_reyes08.jpg",
      "/map_photos/Point_Reyes/point_reyes09.jpg"
    ]
  },
  {
    "title": "Southern Utah & Grand Canyon",
    "latitude": 37.05,
    "longitude": -112.85,
    "description": "Canyons, desert landscapes, and travel photography from southern Utah and the Grand Canyon. The pin represents the wider region.",
    "coverImage": "/map_photos/Southern_Utah_Grand_Caynon/southern_utah_grand_caynon01.jpg",
    "galleryImages": [
      "/map_photos/Southern_Utah_Grand_Caynon/southern_utah_grand_caynon01.jpg",
      "/map_photos/Southern_Utah_Grand_Caynon/southern_utah_grand_caynon02.jpg",
      "/map_photos/Southern_Utah_Grand_Caynon/southern_utah_grand_caynon03.jpg",
      "/map_photos/Southern_Utah_Grand_Caynon/southern_utah_grand_caynon04.jpg",
      "/map_photos/Southern_Utah_Grand_Caynon/southern_utah_grand_caynon05.jpg",
      "/map_photos/Southern_Utah_Grand_Caynon/southern_utah_grand_caynon06.jpg",
      "/map_photos/Southern_Utah_Grand_Caynon/southern_utah_grand_caynon07.jpg",
      "/map_photos/Southern_Utah_Grand_Caynon/southern_utah_grand_caynon08.jpg",
      "/map_photos/Southern_Utah_Grand_Caynon/southern_utah_grand_caynon09.jpg",
      "/map_photos/Southern_Utah_Grand_Caynon/southern_utah_grand_caynon10.jpg",
      "/map_photos/Southern_Utah_Grand_Caynon/southern_utah_grand_caynon11.jpg",
      "/map_photos/Southern_Utah_Grand_Caynon/southern_utah_grand_caynon12.jpg",
      "/map_photos/Southern_Utah_Grand_Caynon/southern_utah_grand_caynon13.jpg",
      "/map_photos/Southern_Utah_Grand_Caynon/southern_utah_grand_caynon14.jpg",
      "/map_photos/Southern_Utah_Grand_Caynon/southern_utah_grand_caynon15.jpg",
      "/map_photos/Southern_Utah_Grand_Caynon/southern_utah_grand_caynon16.jpg",
      "/map_photos/Southern_Utah_Grand_Caynon/southern_utah_grand_caynon17.jpg",
      "/map_photos/Southern_Utah_Grand_Caynon/southern_utah_grand_caynon18.jpg",
      "/map_photos/Southern_Utah_Grand_Caynon/southern_utah_grand_caynon19.jpg",
      "/map_photos/Southern_Utah_Grand_Caynon/southern_utah_grand_caynon20.jpg",
      "/map_photos/Southern_Utah_Grand_Caynon/southern_utah_grand_caynon21.jpg",
      "/map_photos/Southern_Utah_Grand_Caynon/southern_utah_grand_caynon22.jpg",
      "/map_photos/Southern_Utah_Grand_Caynon/southern_utah_grand_caynon23.jpg",
      "/map_photos/Southern_Utah_Grand_Caynon/southern_utah_grand_caynon24.jpg",
      "/map_photos/Southern_Utah_Grand_Caynon/southern_utah_grand_caynon25.jpg",
      "/map_photos/Southern_Utah_Grand_Caynon/southern_utah_grand_caynon26.jpg",
      "/map_photos/Southern_Utah_Grand_Caynon/southern_utah_grand_caynon27.jpg",
      "/map_photos/Southern_Utah_Grand_Caynon/southern_utah_grand_caynon28.jpg",
      "/map_photos/Southern_Utah_Grand_Caynon/southern_utah_grand_caynon29.jpg",
      "/map_photos/Southern_Utah_Grand_Caynon/southern_utah_grand_caynon30.jpg",
      "/map_photos/Southern_Utah_Grand_Caynon/southern_utah_grand_caynon31.jpg",
      "/map_photos/Southern_Utah_Grand_Caynon/southern_utah_grand_caynon32.jpg",
      "/map_photos/Southern_Utah_Grand_Caynon/southern_utah_grand_caynon33.jpg",
      "/map_photos/Southern_Utah_Grand_Caynon/southern_utah_grand_caynon34.jpg",
      "/map_photos/Southern_Utah_Grand_Caynon/southern_utah_grand_caynon35.jpg"
    ]
  },
  {
    "title": "Grand Teton National Park",
    "latitude": 43.79,
    "longitude": -110.68,
    "description": "Mountain landscapes and wildlife from Grand Teton National Park.",
    "coverImage": "/map_photos/Teton_National_Park/teton_national_park01.jpg",
    "galleryImages": [
      "/map_photos/Teton_National_Park/teton_national_park01.jpg",
      "/map_photos/Teton_National_Park/teton_national_park02.jpg",
      "/map_photos/Teton_National_Park/teton_national_park03.jpg",
      "/map_photos/Teton_National_Park/teton_national_park04.jpg",
      "/map_photos/Teton_National_Park/teton_national_park05.jpg",
      "/map_photos/Teton_National_Park/teton_national_park06.jpg",
      "/map_photos/Teton_National_Park/teton_national_park07.jpg",
      "/map_photos/Teton_National_Park/teton_national_park08.jpg",
      "/map_photos/Teton_National_Park/teton_national_park09.jpg",
      "/map_photos/Teton_National_Park/teton_national_park10.jpg",
      "/map_photos/Teton_National_Park/teton_national_park11.jpg",
      "/map_photos/Teton_National_Park/teton_national_park12.jpg",
      "/map_photos/Teton_National_Park/teton_national_park13.jpg",
      "/map_photos/Teton_National_Park/teton_national_park14.jpg"
    ]
  },
  {
    "title": "Trinity Alps",
    "latitude": 41.02,
    "longitude": -123.11,
    "description": "Mountain lakes, trails, and outdoor adventures in the Trinity Alps.",
    "coverImage": "/map_photos/Trinity_Alps/trinity_alps01.jpg",
    "galleryImages": [
      "/map_photos/Trinity_Alps/trinity_alps01.jpg",
      "/map_photos/Trinity_Alps/trinity_alps02.jpg",
      "/map_photos/Trinity_Alps/trinity_alps03.jpg",
      "/map_photos/Trinity_Alps/trinity_alps04.jpg",
      "/map_photos/Trinity_Alps/trinity_alps05.jpg",
      "/map_photos/Trinity_Alps/trinity_alps06.jpg",
      "/map_photos/Trinity_Alps/trinity_alps07.jpg",
      "/map_photos/Trinity_Alps/trinity_alps08.jpg",
      "/map_photos/Trinity_Alps/trinity_alps09.jpg",
      "/map_photos/Trinity_Alps/trinity_alps10.jpg",
      "/map_photos/Trinity_Alps/trinity_alps11.jpg",
      "/map_photos/Trinity_Alps/trinity_alps12.jpg",
      "/map_photos/Trinity_Alps/trinity_alps13.jpg",
      "/map_photos/Trinity_Alps/trinity_alps14.jpg",
      "/map_photos/Trinity_Alps/trinity_alps15.jpg",
      "/map_photos/Trinity_Alps/trinity_alps16.jpg",
      "/map_photos/Trinity_Alps/trinity_alps17.jpg",
      "/map_photos/Trinity_Alps/trinity_alps18.jpg",
      "/map_photos/Trinity_Alps/trinity_alps19.jpg",
      "/map_photos/Trinity_Alps/trinity_alps20.jpg",
      "/map_photos/Trinity_Alps/trinity_alps21.jpg",
      "/map_photos/Trinity_Alps/trinity_alps22.jpg"
    ]
  },
  {
    "title": "Yellowstone National Park",
    "latitude": 44.6,
    "longitude": -110.5,
    "description": "Wildlife and varied landscapes from Yellowstone National Park.",
    "coverImage": "/map_photos/Yellowstone/yellowstone01.jpg",
    "galleryImages": [
      "/map_photos/Yellowstone/yellowstone01.jpg",
      "/map_photos/Yellowstone/yellowstone02.jpg",
      "/map_photos/Yellowstone/yellowstone03.jpg",
      "/map_photos/Yellowstone/yellowstone04.jpg",
      "/map_photos/Yellowstone/yellowstone05.jpg",
      "/map_photos/Yellowstone/yellowstone06.jpg",
      "/map_photos/Yellowstone/yellowstone07.jpg",
      "/map_photos/Yellowstone/yellowstone08.jpg",
      "/map_photos/Yellowstone/yellowstone09.jpg",
      "/map_photos/Yellowstone/yellowstone10.jpg",
      "/map_photos/Yellowstone/yellowstone11.jpg",
      "/map_photos/Yellowstone/yellowstone12.jpg",
      "/map_photos/Yellowstone/yellowstone13.jpg",
      "/map_photos/Yellowstone/yellowstone14.jpg",
      "/map_photos/Yellowstone/yellowstone15.jpg",
      "/map_photos/Yellowstone/yellowstone16.jpg",
      "/map_photos/Yellowstone/yellowstone17.jpg",
      "/map_photos/Yellowstone/yellowstone18.jpg",
      "/map_photos/Yellowstone/yellowstone19.jpg",
      "/map_photos/Yellowstone/yellowstone20.jpg",
      "/map_photos/Yellowstone/yellowstone21.jpg"
    ]
  }
];

// Descriptions are keyed by the same image paths used by the galleries.
const mapPhotoDescriptions = {
  "/map_photos/Menan_Butte_Airsoft/menan_airsoft01.jpg": "Airsoft players walking along a dirt trail through sagebrush",
  "/map_photos/Menan_Butte_Airsoft/menan_airsoft02.jpg": "Camouflaged airsoft players walking through sagebrush",
  "/map_photos/Menan_Butte_Airsoft/menan_airsoft03.jpg": "Airsoft player standing on rocky ground holding an airsoft replica",
  "/map_photos/Menan_Butte_Airsoft/menan_airsoft04.jpg": "Airsoft player in camouflage and face protection against a blue sky",
  "/map_photos/Menan_Butte_Airsoft/menan_airsoft05.jpg": "Camouflaged airsoft player partly hidden in sagebrush",
  "/map_photos/Menan_Butte_Airsoft/menan_airsoft06.jpg": "Airsoft player standing on a ridge with a replica raised",
  "/map_photos/Menan_Butte_Airsoft/menan_airsoft07.jpg": "Airsoft player moving through tall sagebrush",
  "/map_photos/Menan_Butte_Airsoft/menan_airsoft08.jpg": "Airsoft players moving through brush with replicas raised",
  "/map_photos/Menan_Butte_Airsoft/menan_airsoft09.jpg": "Airsoft player lying low among sagebrush and rocks",
  "/map_photos/Menan_Butte_Airsoft/menan_airsoft10.jpg": "Two airsoft players crouching in tall grass and sagebrush",
  "/map_photos/Menan_Butte_Airsoft/menan_airsoft11.jpg": "Camouflaged airsoft player kneeling in brush with a replica raised",
  "/map_photos/Menan_Butte_Airsoft/menan_airsoft12.jpg": "Airsoft player aiming a replica across a field of sagebrush",
  "/map_photos/Menan_Butte_Airsoft/menan_airsoft13.jpg": "Airsoft players positioned among volcanic rocks and brush",
  "/map_photos/Menan_Butte_Airsoft/menan_airsoft14.jpg": "Airsoft players aiming replicas from behind rocks and sagebrush",
  "/map_photos/Menan_Butte_Airsoft/menan_airsoft15.jpg": "Camouflaged airsoft player overlooking the valley",
  "/map_photos/Menan_Butte_Airsoft/menan_airsoft16.jpg": "Portrait of an airsoft player wearing camouflage and protective gear",
  "/map_photos/Menan_Butte_Airsoft/menan_airsoft17.jpg": "Portrait of an airsoft player wearing sunglasses and tactical gear",
  "/map_photos/Menan_Butte_Airsoft/menan_airsoft18.jpg": "Airsoft player kneeling beside a replica in an open field",
  "/map_photos/Menan_Butte_Airsoft/menan_airsoft19.jpg": "Group of airsoft players posing together in a sagebrush field",
  "/map_photos/Death_Valley/death_valley01.jpg": "Overland campsite with a rooftop tent and mountain range across a desert valley",
  "/map_photos/Death_Valley/death_valley02.jpg": "Hiker exploring a narrow, sunlit rock canyon",
  "/map_photos/Death_Valley/death_valley03.jpg": "Man in a blue jacket and cap standing in a desert landscape",
  "/map_photos/Death_Valley/death_valley04.jpg": "Close-up of densely packed cactus spines",
  "/map_photos/Death_Valley/death_valley05.jpg": "Small cactus growing among desert rocks",
  "/map_photos/Death_Valley/death_valley06.jpg": "White SUV and camping trailer silhouetted against a desert sunset",
  "/map_photos/Death_Valley/death_valley07.jpg": "Layers of desert mountains beneath a pink twilight sky",
  "/map_photos/Death_Valley/death_valley08.jpg": "White SUV towing an overland trailer through a rocky desert canyon",
  "/map_photos/Death_Valley/death_valley09.jpg": "Overland SUV and trailer on a desert track with mountains beyond",
  "/map_photos/Death_Valley/death_valley10.jpg": "Donkey standing on rocky ground in a desert valley",
  "/map_photos/Death_Valley/death_valley11.jpg": "White off-road SUV on a rocky desert road",
  "/map_photos/Death_Valley/death_valley12.jpg": "Open overland trailer and white SUV at a desert campsite",
  "/map_photos/Death_Valley/death_valley13.jpg": "Rear of an overland trailer on a narrow rocky trail",
  "/map_photos/Death_Valley/death_valley14.jpg": "White off-road SUV among desert canyon walls",
  "/map_photos/Death_Valley/death_valley15.jpg": "SUV and camping trailer crossing a desert valley beneath sand dunes",
  "/map_photos/Death_Valley/death_valley16.jpg": "SUV and trailer with a rooftop tent set up in a desert landscape",
  "/map_photos/Death_Valley/death_valley17.jpg": "Overland campsite beneath a starry night sky",
  "/map_photos/Death_Valley/death_valley18.jpg": "White SUV and trailer parked below snow-covered mountains",
  "/map_photos/Death_Valley/death_valley19.jpg": "Overland campsite beside water in an open desert landscape",
  "/map_photos/Death_Valley/death_valley20.jpg": "White SUV towing a trailer over boulders in a rocky canyon",
  "/map_photos/Death_Valley/death_valley21.jpg": "White off-road SUV and trailer negotiating a rocky desert trail",
  "/map_photos/Lake_Tahoe/lake_tahoe01.jpg": "White SUV and camping trailer parked in a pine forest",
  "/map_photos/Lake_Tahoe/lake_tahoe02.jpg": "Mountain bike standing among wildflowers and burned tree trunks",
  "/map_photos/Lake_Tahoe/lake_tahoe03.jpg": "White SUV with bicycles on its roof at a forest campsite",
  "/map_photos/Lake_Tahoe/lake_tahoe04.jpg": "Three hikers walking uphill across a rocky mountainside",
  "/map_photos/Lake_Tahoe/lake_tahoe05.jpg": "Mountain biker jumping along a forest trail",
  "/map_photos/Lake_Tahoe/lake_tahoe06.jpg": "Mountain biker jumping through a sunlit evergreen forest",
  "/map_photos/Lake_Tahoe/lake_tahoe07.jpg": "Mountain biker airborne above a wooden feature at Truckee Bike Park",
  "/map_photos/Lake_Tahoe/lake_tahoe08.jpg": "Two mountain bikers riding wooden features at Truckee Bike Park",
  "/map_photos/Lake_Tahoe/lake_tahoe09.jpg": "Two mountain bikers on a raised wooden platform at a bike park",
  "/map_photos/Lake_Tahoe/lake_tahoe10.jpg": "Mountain biker paused on a wooden trail feature",
  "/map_photos/Lake_Tahoe/lake_tahoe11.jpg": "Overland campsite with rooftop tent among pine trees",
  "/map_photos/Lake_Tahoe/lake_tahoe12.jpg": "Campfire burning in front of a rooftop tent at a forest campsite",
  "/map_photos/Lake_Tahoe/lake_tahoe13.jpg": "White SUV and camping trailer with a rooftop tent in the forest",
  "/map_photos/Lake_Tahoe/lake_tahoe14.jpg": "Two hikers holding a trail map in a snowy mountain landscape",
  "/map_photos/Lake_Tahoe/lake_tahoe15.jpg": "Backpackers walking beside a partly frozen mountain lake",
  "/map_photos/Lake_Tahoe/lake_tahoe16.jpg": "Backpackers walking across snow alongside a mountain lake",
  "/map_photos/Lake_Tahoe/lake_tahoe17.jpg": "Group of backpackers hiking through snow beneath a mountain",
  "/map_photos/Lake_Tahoe/lake_tahoe18.jpg": "Group of hikers standing together on a rock in a mountain forest",
  "/map_photos/Lake_Tahoe/lake_tahoe19.jpg": "Group of backpackers posing together in a snowy alpine landscape",
  "/map_photos/Lake_Tahoe/lake_tahoe20.jpg": "Two backpackers walking alongside a mountain lake",
  "/map_photos/Lake_Tahoe/lake_tahoe21.jpg": "Backpacker crossing a rushing stream on rocks and logs",
  "/map_photos/Lake_Tahoe/lake_tahoe22.jpg": "Backpacker stepping across a stream in a snowy forest",
  "/map_photos/Lake_Tahoe/lake_tahoe23.jpg": "Three backpackers walking beside a snow-covered mountain lake",
  "/map_photos/Lake_Tahoe/lake_tahoe24.jpg": "Two backpackers hiking uphill through rocky alpine terrain",
  "/map_photos/Lake_Tahoe/lake_tahoe25.jpg": "White SUV towing a trailer over a granite rock in a pine forest",
  "/map_photos/Lake_Tahoe/lake_tahoe26.jpg": "Rear view of an overland trailer overlooking a mountain lake",
  "/map_photos/Lake_Tahoe/lake_tahoe27.jpg": "White SUV and camping trailer driving through a sunlit forest",
  "/map_photos/Lake_Tahoe/lake_tahoe28.jpg": "Backpacker crossing a wooden suspension bridge in a mountain valley",
  "/map_photos/Lake_Tahoe/lake_tahoe29.jpg": "Backpacker walking along a forest trail past yellow wildflowers",
  "/map_photos/Lake_Tahoe/lake_tahoe30.jpg": "Backpacker descending a trail above a mountain lake",
  "/map_photos/Lake_Tahoe/lake_tahoe31.jpg": "Backpackers hiking beside an alpine meadow and granite mountains",
  "/map_photos/Lake_Tahoe/lake_tahoe32.jpg": "Backpackers walking through a sunlit mountain forest",
  "/map_photos/Lake_Tahoe/lake_tahoe33.jpg": "Backpacker approaching a grassy meadow beneath granite slopes",
  "/map_photos/Lake_Tahoe/lake_tahoe34.jpg": "Four backpackers standing on granite in an alpine meadow",
  "/map_photos/Lake_Tahoe/lake_tahoe35.jpg": "Stars above a dark mountain lake and forested ridges",
  "/map_photos/Lake_Tahoe/lake_tahoe36.jpg": "Milky Way rising above silhouetted evergreen trees",
  "/map_photos/Lake_Tahoe/lake_tahoe37.jpg": "Backpacker walking along a rocky trail beside a mountain lake",
  "/map_photos/Lake_Tahoe/lake_tahoe38.jpg": "Person seated in a camp chair overlooking a rocky mountain valley",
  "/map_photos/Lake_Tahoe/lake_tahoe39.jpg": "Golden light behind a mountain ridge and evergreen trees",
  "/map_photos/Mammoth/mammoth01.jpg": "Driftwood and rocks on the shore of a mountain lake at dusk",
  "/map_photos/Mammoth/mammoth02.jpg": "Mountain lake and driftwood framed through an opening in a log",
  "/map_photos/Mammoth/mammoth03.jpg": "Backpacker climbing a rocky trail beneath a jagged mountain",
  "/map_photos/Mammoth/mammoth04.jpg": "Backpacker hiking up a rocky mountain trail through wildflowers",
  "/map_photos/Mammoth/mammoth05.jpg": "Smiling hiker resting on a rock amid green vegetation",
  "/map_photos/Mammoth/mammoth06.jpg": "Backpacker hiking between trees beside a mountain lake",
  "/map_photos/Mammoth/mammoth07.jpg": "Mountain stream flowing through a rocky valley toward a distant peak",
  "/map_photos/Mammoth/mammoth08.jpg": "Backpackers hiking across granite toward a distant mountain",
  "/map_photos/Mammoth/mammoth09.jpg": "Orange tent overlooking a mountain lake and peak at dusk",
  "/map_photos/Mammoth/mammoth10.jpg": "Mountain lake and peak seen from inside an orange tent",
  "/map_photos/Mammoth/mammoth11.jpg": "Orange tent on a rocky overlook above alpine lakes at dusk",
  "/map_photos/Mammoth/mammoth12.jpg": "Person in a camp chair overlooking a mountain lake",
  "/map_photos/Mammoth/mammoth13.jpg": "Illuminated orange tent beneath stars and a dark mountain silhouette",
  "/map_photos/Mammoth/mammoth14.jpg": "Backpackers descending toward an alpine lake beneath jagged peaks",
  "/map_photos/Mammoth/mammoth15.jpg": "Hiker with a yellow backpack walking a green forest trail",
  "/map_photos/Mammoth/mammoth16.jpg": "Backpacker crossing a stream on a fallen log in a mountain forest",
  "/map_photos/Mammoth/mammoth17.jpg": "Backpackers walking beside an alpine lake beneath jagged peaks",
  "/map_photos/Mammoth/mammoth18.jpg": "Backpacker crossing a shallow stream in a granite mountain valley",
  "/map_photos/Mammoth/mammoth19.jpg": "Red and pink wildflowers growing among granite rocks and trees",
  "/map_photos/Mammoth/mammoth20.jpg": "Wildflowers beside a quiet mountain stream",
  "/map_photos/Mammoth/mammoth21.jpg": "Person fly fishing beside a mountain stream",
  "/map_photos/Mammoth/mammoth22.jpg": "Backpacker climbing a rocky trail high above a turquoise lake",
  "/map_photos/Mammoth/mammoth23.jpg": "Blue alpine lakes beneath jagged granite peaks",
  "/map_photos/Mammoth/mammoth24.jpg": "Backpackers hiking through a green mountain valley",
  "/map_photos/Mammoth/mammoth25.jpg": "Wooden trail sign pointing toward hiking destinations",
  "/map_photos/Mammoth/mammoth26.jpg": "Backpacker in an orange jacket standing in a rocky mountain basin",
  "/map_photos/PNW/pnw01.jpg": "Fireworks bursting above a dark landscape at night",
  "/map_photos/PNW/pnw02.jpg": "Red and gold fireworks illuminating the night sky",
  "/map_photos/PNW/pnw03.jpg": "Snow-covered mountain beyond a lake and autumn-colored meadow",
  "/map_photos/PNW/pnw04.jpg": "Snow-covered mountain beyond pink wildflowers and a forest",
  "/map_photos/PNW/pnw05.jpg": "Mountain biker airborne between trees on a forest trail",
  "/map_photos/PNW/pnw06.jpg": "Person walking up steps toward a forest waterfall",
  "/map_photos/PNW/pnw07.jpg": "Multnomah Falls and its bridge surrounded by forest",
  "/map_photos/PNW/pnw08.jpg": "Person walking up steps toward Multnomah Falls",
  "/map_photos/PNW/pnw09.jpg": "Two hikers on a rocky summit beneath a moonlit sky",
  "/map_photos/PNW/pnw10.jpg": "Snow-covered mountain rising above a sea of clouds",
  "/map_photos/PNW/pnw11.jpg": "Two mountaineers standing on a snowy slope above the clouds",
  "/map_photos/PNW/pnw12.jpg": "Backpacker looking out above clouds from a rocky mountain slope",
  "/map_photos/PNW/pnw13.jpg": "Mountaineer climbing a rocky slope above a sea of clouds",
  "/map_photos/PNW/pnw14.jpg": "Hiker on a rocky mountain trail among evergreen trees",
  "/map_photos/PNW/pnw15.jpg": "Hiker walking a sandy mountain trail lined with purple wildflowers",
  "/map_photos/PNW/pnw16.jpg": "Suspension bridge carrying a road through evergreen forest",
  "/map_photos/PNW/pnw17.jpg": "Sunset reflected in a river bordered by trees",
  "/map_photos/PNW/pnw18.jpg": "Purple wildflowers framing a pond beneath a colorful evening sky",
  "/map_photos/PNW/pnw19.jpg": "Waterfall flowing into a turquoise pool in a green forest",
  "/map_photos/PNW/pnw20.jpg": "Golden sunset above a trail through open grassland",
  "/map_photos/PNW/pnw21.jpg": "Weathered wooden structure on a beach at sunset",
  "/map_photos/PNW/pnw22.jpg": "Waves washing onto a beach beneath a colorful sunset",
  "/map_photos/PNW/pnw23.jpg": "Person sitting on a foggy overlook above colorful wildflowers",
  "/map_photos/PNW/pnw24.jpg": "Multnomah Falls flowing behind a stone pedestrian bridge",
  "/map_photos/Palisade_Lakes/palisade_lakes01.jpg": "Jagged rock spire rising above trees on a mountainside",
  "/map_photos/Palisade_Lakes/palisade_lakes02.jpg": "Backpacker descending a trail toward a turquoise mountain lake",
  "/map_photos/Palisade_Lakes/palisade_lakes03.jpg": "Turquoise lake and sandy shoreline below a forested mountain",
  "/map_photos/Palisade_Lakes/palisade_lakes04.jpg": "Turquoise mountain lake surrounded by forest and snowy peaks",
  "/map_photos/Palisade_Lakes/palisade_lakes05.jpg": "Two people sitting beside a mountain lake",
  "/map_photos/Palisade_Lakes/palisade_lakes06.jpg": "Backpacker walking a wooded trail above a mountain lake",
  "/map_photos/Palisade_Lakes/palisade_lakes07.jpg": "Pink twilight clouds above snow-covered mountains and pines",
  "/map_photos/Palisade_Lakes/palisade_lakes08.jpg": "Narrow waterfall descending a rocky canyon among trees",
  "/map_photos/Palisade_Lakes/palisade_lakes09.jpg": "Moose drinking in a pond beside a duck",
  "/map_photos/Point_Reyes/point_reyes01.jpg": "Blue lake surrounded by wooded hills under a clear sky",
  "/map_photos/Point_Reyes/point_reyes02.jpg": "Small coastal lagoon nestled between green hills",
  "/map_photos/Point_Reyes/point_reyes03.jpg": "Coastal hills overlooking the blue ocean beneath a bright sky",
  "/map_photos/Point_Reyes/point_reyes04.jpg": "Waterfall cascading down a cliff onto a beach",
  "/map_photos/Point_Reyes/point_reyes05.jpg": "Seagulls standing along a sandy beach beside ocean waves",
  "/map_photos/Point_Reyes/point_reyes06.jpg": "Person standing on a rock in shallow coastal water",
  "/map_photos/Point_Reyes/point_reyes07.jpg": "Person standing on a rock as an ocean wave breaks",
  "/map_photos/Point_Reyes/point_reyes08.jpg": "Three people posing beside a waterfall on a beach",
  "/map_photos/Point_Reyes/point_reyes09.jpg": "Small waterfall running between coastal rocks into a pool",
  "/map_photos/Southern_Utah_Grand_Caynon/southern_utah_grand_caynon01.jpg": "Red canyon cliffs reflected in a calm river beneath trees",
  "/map_photos/Southern_Utah_Grand_Caynon/southern_utah_grand_caynon02.jpg": "Red-rock canyon walls above a green forested valley",
  "/map_photos/Southern_Utah_Grand_Caynon/southern_utah_grand_caynon03.jpg": "Woodland path leading toward tall red canyon cliffs",
  "/map_photos/Southern_Utah_Grand_Caynon/southern_utah_grand_caynon04.jpg": "River winding through a green canyon beneath red cliffs",
  "/map_photos/Southern_Utah_Grand_Caynon/southern_utah_grand_caynon05.jpg": "Sunset illuminating a deep red-rock canyon",
  "/map_photos/Southern_Utah_Grand_Caynon/southern_utah_grand_caynon06.jpg": "Small tent pitched beneath tall red-rock cliffs",
  "/map_photos/Southern_Utah_Grand_Caynon/southern_utah_grand_caynon07.jpg": "Sunlit red-rock cliffs rising above a green canyon",
  "/map_photos/Southern_Utah_Grand_Caynon/southern_utah_grand_caynon08.jpg": "Orange hoodoos spread across Bryce Canyon beneath clouds",
  "/map_photos/Southern_Utah_Grand_Caynon/southern_utah_grand_caynon09.jpg": "Orange hoodoos and cliffs framed by rock formations",
  "/map_photos/Southern_Utah_Grand_Caynon/southern_utah_grand_caynon10.jpg": "Wide view of orange hoodoos in Bryce Canyon beneath storm clouds",
  "/map_photos/Southern_Utah_Grand_Caynon/southern_utah_grand_caynon11.jpg": "Natural sandstone arch spanning a rocky desert scene",
  "/map_photos/Southern_Utah_Grand_Caynon/southern_utah_grand_caynon12.jpg": "Hiker on a rocky overlook above the Grand Canyon",
  "/map_photos/Southern_Utah_Grand_Caynon/southern_utah_grand_caynon13.jpg": "Backpacker descending a trail into the Grand Canyon",
  "/map_photos/Southern_Utah_Grand_Caynon/southern_utah_grand_caynon14.jpg": "View through a rocky canyon toward the Grand Canyon",
  "/map_photos/Southern_Utah_Grand_Caynon/southern_utah_grand_caynon15.jpg": "Close-up of a cactus covered in pink flowers",
  "/map_photos/Southern_Utah_Grand_Caynon/southern_utah_grand_caynon16.jpg": "Backpacker standing on a desert ridge beneath a cloudy sky",
  "/map_photos/Southern_Utah_Grand_Caynon/southern_utah_grand_caynon17.jpg": "Backpacker walking into a desert canyon under a cloudy sky",
  "/map_photos/Southern_Utah_Grand_Caynon/southern_utah_grand_caynon18.jpg": "Hiker walking a desert trail below layered red canyon walls",
  "/map_photos/Southern_Utah_Grand_Caynon/southern_utah_grand_caynon19.jpg": "Yellow wildflowers growing among rocks in a desert canyon",
  "/map_photos/Southern_Utah_Grand_Caynon/southern_utah_grand_caynon20.jpg": "Suspension bridge crossing a green river in a steep canyon",
  "/map_photos/Southern_Utah_Grand_Caynon/southern_utah_grand_caynon21.jpg": "View along a wooden suspension bridge toward canyon walls",
  "/map_photos/Southern_Utah_Grand_Caynon/southern_utah_grand_caynon22.jpg": "Hiker crossing a scrub-covered valley beneath layered red cliffs",
  "/map_photos/Southern_Utah_Grand_Caynon/southern_utah_grand_caynon23.jpg": "Backpacker walking a desert trail past a spiky yucca plant",
  "/map_photos/Southern_Utah_Grand_Caynon/southern_utah_grand_caynon24.jpg": "Steep layered rock walls surrounding a deep desert canyon",
  "/map_photos/Southern_Utah_Grand_Caynon/southern_utah_grand_caynon25.jpg": "Yellow wildflowers beneath towering red canyon cliffs",
  "/map_photos/Southern_Utah_Grand_Caynon/southern_utah_grand_caynon26.jpg": "Horseshoe Bend curving around a sandstone formation beneath clouds",
  "/map_photos/Southern_Utah_Grand_Caynon/southern_utah_grand_caynon27.jpg": "Twin openings in a sandstone arch overlooking a desert valley",
  "/map_photos/Southern_Utah_Grand_Caynon/southern_utah_grand_caynon28.jpg": "Inside a sandstone arch overlooking trees and a desert road",
  "/map_photos/Southern_Utah_Grand_Caynon/southern_utah_grand_caynon29.jpg": "Narrow red sandstone spire rising beside a desert tree",
  "/map_photos/Southern_Utah_Grand_Caynon/southern_utah_grand_caynon30.jpg": "Red sandstone canyon walls above green desert shrubs",
  "/map_photos/Southern_Utah_Grand_Caynon/southern_utah_grand_caynon31.jpg": "Rocky red canyon peaks rising behind desert trees",
  "/map_photos/Southern_Utah_Grand_Caynon/southern_utah_grand_caynon32.jpg": "Person exploring a narrow, curved sandstone slot canyon",
  "/map_photos/Southern_Utah_Grand_Caynon/southern_utah_grand_caynon33.jpg": "Sunset glowing above canyon walls and a winding road",
  "/map_photos/Southern_Utah_Grand_Caynon/southern_utah_grand_caynon34.jpg": "Vehicle light trails winding through a dark canyon under stars",
  "/map_photos/Southern_Utah_Grand_Caynon/southern_utah_grand_caynon35.jpg": "Weathered tree silhouetted against a starry desert sky",
  "/map_photos/Teton_National_Park/teton_national_park01.jpg": "Snow-covered Teton Range rising above a broad meadow",
  "/map_photos/Teton_National_Park/teton_national_park02.jpg": "Mountain peak visible between evergreen trees on a green hillside",
  "/map_photos/Teton_National_Park/teton_national_park03.jpg": "Snow-capped mountain range beyond an evergreen-covered valley",
  "/map_photos/Teton_National_Park/teton_national_park04.jpg": "Pink wildflowers in a green meadow overlooking a mountain valley",
  "/map_photos/Teton_National_Park/teton_national_park05.jpg": "Hiker walking through a wildflower meadow toward mountain peaks",
  "/map_photos/Teton_National_Park/teton_national_park06.jpg": "Hiker walking through a green forest meadow toward mountains",
  "/map_photos/Teton_National_Park/teton_national_park07.jpg": "River winding through a green meadow beneath jagged mountain peaks",
  "/map_photos/Teton_National_Park/teton_national_park08.jpg": "Jagged mountain peaks beyond a pond and evergreen trees",
  "/map_photos/Teton_National_Park/teton_national_park09.jpg": "Meandering stream through a meadow beneath snowy mountains",
  "/map_photos/Teton_National_Park/teton_national_park10.jpg": "Mountain peaks and clouds reflected in a calm wetland",
  "/map_photos/Teton_National_Park/teton_national_park11.jpg": "Snow-capped mountains above a wide golden meadow",
  "/map_photos/Teton_National_Park/teton_national_park12.jpg": "Evergreen-lined lake beneath rugged mountain peaks",
  "/map_photos/Teton_National_Park/teton_national_park13.jpg": "Illuminated barn beneath the Milky Way",
  "/map_photos/Teton_National_Park/teton_national_park14.jpg": "Weathered wooden cabin beneath a star-filled sky",
  "/map_photos/Trinity_Alps/trinity_alps01.jpg": "Person sitting in a camp chair overlooking an alpine lake and mountain valley",
  "/map_photos/Trinity_Alps/trinity_alps02.jpg": "Milky Way rising between dark mountain slopes above an alpine lake",
  "/map_photos/Trinity_Alps/trinity_alps03.jpg": "Milky Way above an alpine lake framed by dark mountain slopes",
  "/map_photos/Trinity_Alps/trinity_alps04.jpg": "Group of hikers posing on a trail above an alpine lake",
  "/map_photos/Trinity_Alps/trinity_alps05.jpg": "Wind-rippled mountain lake bordered by bright grass and granite peaks",
  "/map_photos/Trinity_Alps/trinity_alps06.jpg": "Couple sitting together overlooking an alpine lake at dusk",
  "/map_photos/Trinity_Alps/trinity_alps07.jpg": "Person proposing to a partner beside an alpine lake",
  "/map_photos/Trinity_Alps/trinity_alps08.jpg": "Couple embracing beside an alpine lake",
  "/map_photos/Trinity_Alps/trinity_alps09.jpg": "Close-up of a person showing an engagement ring",
  "/map_photos/Trinity_Alps/trinity_alps10.jpg": "Man holding an open ring box beside an alpine lake",
  "/map_photos/Trinity_Alps/trinity_alps11.jpg": "Calm alpine lake reflecting surrounding granite mountains",
  "/map_photos/Trinity_Alps/trinity_alps12.jpg": "Two faint figures beneath the Milky Way above a dark mountain lake",
  "/map_photos/Trinity_Alps/trinity_alps13.jpg": "Two faint figures touching hands beneath the Milky Way",
  "/map_photos/Trinity_Alps/trinity_alps14.jpg": "Two silhouetted figures touching hands beneath the Milky Way above a lake",
  "/map_photos/Trinity_Alps/trinity_alps15.jpg": "Two faint figures reaching toward each other beneath a starry sky",
  "/map_photos/Trinity_Alps/trinity_alps16.jpg": "Two people forming a heart with their hands beneath the Milky Way",
  "/map_photos/Trinity_Alps/trinity_alps17.jpg": "Backpackers hiking along a rocky trail through a mountain valley",
  "/map_photos/Trinity_Alps/trinity_alps18.jpg": "Group of backpackers walking across a granite trail beneath cloudy mountains",
  "/map_photos/Trinity_Alps/trinity_alps19.jpg": "Backpacker walking through ferns in a sunlit forest",
  "/map_photos/Trinity_Alps/trinity_alps20.jpg": "Backpacker walking through a meadow of pink wildflowers",
  "/map_photos/Trinity_Alps/trinity_alps21.jpg": "Five hikers posing together in front of a cascading waterfall",
  "/map_photos/Trinity_Alps/trinity_alps22.jpg": "Water cascading over rocks into a forest pool",
  "/map_photos/Yellowstone/yellowstone01.jpg": "Bighorn sheep standing on a grassy slope beside trees",
  "/map_photos/Yellowstone/yellowstone02.jpg": "Communications tower on a mountaintop under a cloudy sky",
  "/map_photos/Yellowstone/yellowstone03.jpg": "Red squirrel perched on a lichen-covered rock",
  "/map_photos/Yellowstone/yellowstone04.jpg": "Whitewater rushing over the edge of a rocky waterfall",
  "/map_photos/Yellowstone/yellowstone05.jpg": "Waterfall rushing into the Grand Canyon of the Yellowstone",
  "/map_photos/Yellowstone/yellowstone06.jpg": "Distant waterfall in the Grand Canyon of the Yellowstone beneath dark clouds",
  "/map_photos/Yellowstone/yellowstone07.jpg": "Powerful waterfall plunging between steep canyon walls",
  "/map_photos/Yellowstone/yellowstone08.jpg": "Black bear walking along the edge of a green meadow",
  "/map_photos/Yellowstone/yellowstone09.jpg": "Waterfall and a bridge surrounded by evergreen forest",
  "/map_photos/Yellowstone/yellowstone10.jpg": "Waterfall plunging into a misty canyon",
  "/map_photos/Yellowstone/yellowstone11.jpg": "Waterfall and river winding through the Grand Canyon of the Yellowstone",
  "/map_photos/Yellowstone/yellowstone12.jpg": "Deep canyon and river beneath a bright blue sky",
  "/map_photos/Yellowstone/yellowstone13.jpg": "Steam rising from a geothermal area beside a winding road and forest",
  "/map_photos/Yellowstone/yellowstone14.jpg": "Yellow wildflowers bordering a lake beneath a cloudy sky",
  "/map_photos/Yellowstone/yellowstone15.jpg": "Small geothermal pools in a meadow surrounded by forest",
  "/map_photos/Yellowstone/yellowstone16.jpg": "Geyser erupting against a backdrop of evergreen forest",
  "/map_photos/Yellowstone/yellowstone17.jpg": "A tall column of water and steam rising from an erupting geyser",
  "/map_photos/Yellowstone/yellowstone18.jpg": "Colorful orange mineral deposits surrounding a hot spring",
  "/map_photos/Yellowstone/yellowstone19.jpg": "Steaming orange geothermal ground beneath a cloudy sky",
  "/map_photos/Yellowstone/yellowstone20.jpg": "Bear crossing a green meadow beneath a forested hillside",
  "/map_photos/Yellowstone/yellowstone21.jpg": "Turquoise hot spring surrounded by colorful mineral terraces and steam"
};

function describeMapPhoto(path, locationTitle) {
  return mapPhotoDescriptions[path] || `Photograph from ${locationTitle}`;
}

document.addEventListener("DOMContentLoaded", () => {
  const mapElement = document.getElementById("photography-map");
  const status = document.getElementById("map-status");
  const locationList = document.getElementById("location-list");
  const drawer = document.getElementById("location-drawer");
  const drawerClose = document.getElementById("drawer-close");
  const drawerCover = document.getElementById("drawer-cover");
  const drawerTitle = document.getElementById("drawer-title");
  const drawerDescription = document.getElementById("drawer-description");
  const drawerGallery = document.getElementById("drawer-gallery");
  const drawerViewPhotos = document.getElementById("drawer-view-photos");
  const drawerScroll = document.querySelector(".drawer-inner");
  const lightbox = document.getElementById("map-lightbox");
  const lightboxImage = document.getElementById("lightbox-image");
  const lightboxCounter = document.getElementById("lightbox-counter");
  const lightboxClose = document.getElementById("lightbox-close");
  const lightboxPrevious = document.getElementById("lightbox-previous");
  const lightboxNext = document.getElementById("lightbox-next");
  let map = null;
  let drawerOpener = null;
  let lightboxOpener = null;
  let activeGallery = [];
  let activeLocationTitle = "";
  let activeImageIndex = 0;

  if (!mapElement || typeof L === "undefined") {
    if (status) {
      status.textContent = "The interactive map could not load. Please use the location directory below.";
    }
  } else {
    map = L.map(mapElement, {
      center: [44.02, -110.95],
      zoom: 7,
      minZoom: 4,
      maxZoom: 18,
      zoomControl: true,
      scrollWheelZoom: true
    });

    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19
    }).addTo(map);

    const markerIcon = L.divIcon({
      className: "photo-marker",
      html: '<span class="photo-marker-pin" aria-hidden="true"></span>',
      iconSize: [36, 44],
      iconAnchor: [18, 42],
      tooltipAnchor: [0, -39]
    });

    const supportsClusters = typeof L.markerClusterGroup === "function";
    const markerLayer = supportsClusters
      ? L.markerClusterGroup({
          showCoverageOnHover: false,
          spiderfyOnMaxZoom: true,
          disableClusteringAtZoom: 12,
          maxClusterRadius: 54,
          iconCreateFunction(cluster) {
            return L.divIcon({
              className: "photo-cluster",
              html: `<div><span>${cluster.getChildCount()}</span></div>`,
              iconSize: [42, 42]
            });
          }
        })
      : L.layerGroup();

    const markers = [];

    photographyLocations.forEach((location, index) => {
      const marker = L.marker([location.latitude, location.longitude], {
        icon: markerIcon,
        title: location.title,
        alt: `Open photography from ${location.title}`,
        keyboard: true,
        riseOnHover: true
      });

      const tooltip = document.createElement("div");
      const tooltipImage = document.createElement("img");
      const tooltipTitle = document.createElement("strong");

      tooltipImage.src = location.coverImage;
      tooltipImage.alt = "";
      tooltipImage.loading = "lazy";
      tooltipTitle.textContent = location.title;
      tooltip.append(tooltipImage, tooltipTitle);

      marker.bindTooltip(tooltip, {
        className: "photo-tooltip",
        direction: "top",
        opacity: 1,
        offset: [0, -4]
      });

      marker.on("click", () => {
        openLocation(location, marker.getElement() || mapElement);
      });

      markerLayer.addLayer(marker);
      markers.push(marker);
    });

    markerLayer.addTo(map);

    if (markers.length) {
      const bounds = L.latLngBounds(
        photographyLocations.map((location) => [location.latitude, location.longitude])
      );
      map.fitBounds(bounds.pad(0.24), { maxZoom: 8 });
    }

    if (status) {
      status.textContent = `${photographyLocations.length} photography locations loaded.`;
      window.setTimeout(() => { status.hidden = true; }, 1100);
    }
    window.setTimeout(() => map.invalidateSize(), 120);
    window.addEventListener("resize", () => map.invalidateSize());
  }

  buildLocationDirectory();

  function buildLocationDirectory() {
    if (!locationList) {
      return;
    }

    locationList.replaceChildren();

    photographyLocations.forEach((location) => {
      const button = document.createElement("button");
      const image = document.createElement("img");
      const copy = document.createElement("span");
      const title = document.createElement("strong");
      const details = document.createElement("span");
      const arrow = document.createElement("span");

      button.type = "button";
      button.className = "location-card";
      button.setAttribute("aria-label", `Open ${location.title} photography gallery`);

      image.src = location.coverImage;
      image.alt = "";
      image.loading = "lazy";
      image.decoding = "async";

      title.textContent = location.title;
      details.textContent = `${location.galleryImages.length} photographs`;
      copy.append(title, details);

      arrow.className = "location-arrow";
      arrow.setAttribute("aria-hidden", "true");
      arrow.textContent = "→";

      button.append(image, copy, arrow);
      button.addEventListener("click", () => {
        if (map) {
          map.flyTo([location.latitude, location.longitude], 10, {
            duration: 0.8
          });
        }
        openLocation(location, button);
      });

      locationList.append(button);
    });
  }

  function openLocation(location, opener) {
    drawerOpener = opener;
    drawerCover.src = location.coverImage;
    drawerCover.alt = describeMapPhoto(location.coverImage, location.title);
    drawerTitle.textContent = location.title;
    drawerDescription.textContent = location.description;
    drawerViewPhotos.textContent = `View Photos (${location.galleryImages.length})`;
    drawerScroll.scrollTop = 0;
    drawerGallery.replaceChildren();

    location.galleryImages.forEach((imagePath, index) => {
      const button = document.createElement("button");
      const image = document.createElement("img");

      button.type = "button";
      button.setAttribute(
        "aria-label",
        `Open photograph ${index + 1} of ${location.galleryImages.length}: ${describeMapPhoto(imagePath, location.title)}`
      );

      image.src = imagePath;
      image.alt = describeMapPhoto(imagePath, location.title);
      image.loading = "lazy";
      image.decoding = "async";

      button.append(image);
      button.addEventListener("click", () => {
        openLightbox(location.galleryImages, index, location.title, button);
      });
      drawerGallery.append(button);
    });

    if (!drawer.open) {
      drawer.showModal();
    }
    updateBodyLock();
    window.setTimeout(() => drawerClose.focus(), 0);
  }

  function openLightbox(images, index, locationTitle, opener) {
    activeGallery = images;
    activeLocationTitle = locationTitle;
    activeImageIndex = index;
    lightboxOpener = opener;
    showLightboxImage();

    if (!lightbox.open) {
      lightbox.showModal();
    }
    updateBodyLock();
    window.setTimeout(() => lightboxClose.focus(), 0);
  }

  function showLightboxImage() {
    activeImageIndex =
      (activeImageIndex + activeGallery.length) % activeGallery.length;

    lightboxImage.src = activeGallery[activeImageIndex];
    lightboxImage.alt = describeMapPhoto(activeGallery[activeImageIndex], activeLocationTitle);
    lightboxCounter.textContent =
      `${activeImageIndex + 1} of ${activeGallery.length} | ${activeLocationTitle}`;

    const previousIndex =
      (activeImageIndex - 1 + activeGallery.length) % activeGallery.length;
    const nextIndex = (activeImageIndex + 1) % activeGallery.length;

    [activeGallery[previousIndex], activeGallery[nextIndex]].forEach((source) => {
      const preload = new Image();
      preload.src = source;
    });
  }

  function updateBodyLock() {
    document.body.classList.toggle(
      "map-dialog-open",
      drawer.open || lightbox.open
    );
  }

  drawerViewPhotos.addEventListener("click", () => {
    const top = drawerScroll.scrollTop + drawerGallery.getBoundingClientRect().top -
      drawerScroll.getBoundingClientRect().top - 16;
    drawerScroll.scrollTo({ top: Math.max(0, top), behavior: "auto" });
    drawerGallery.focus({ preventScroll: true });
  });
  drawerClose.addEventListener("click", () => drawer.close());

  drawer.addEventListener("click", (event) => {
    if (event.target === drawer) {
      drawer.close();
    }
  });

  drawer.addEventListener("close", () => {
    updateBodyLock();
    drawerCover.removeAttribute("src");
    if (drawerOpener && typeof drawerOpener.focus === "function") {
      drawerOpener.focus();
    }
  });

  lightboxPrevious.addEventListener("click", () => {
    activeImageIndex -= 1;
    showLightboxImage();
  });

  lightboxNext.addEventListener("click", () => {
    activeImageIndex += 1;
    showLightboxImage();
  });

  lightboxClose.addEventListener("click", () => lightbox.close());

  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
      lightbox.close();
    }
  });

  lightbox.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      activeImageIndex -= 1;
      showLightboxImage();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      activeImageIndex += 1;
      showLightboxImage();
    } else if (event.key === "Home") {
      event.preventDefault();
      activeImageIndex = 0;
      showLightboxImage();
    } else if (event.key === "End") {
      event.preventDefault();
      activeImageIndex = activeGallery.length - 1;
      showLightboxImage();
    }
  });

  lightbox.addEventListener("close", () => {
    updateBodyLock();
    lightboxImage.removeAttribute("src");
    if (lightboxOpener && typeof lightboxOpener.focus === "function") {
      lightboxOpener.focus();
    }
  });
});
