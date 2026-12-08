import "server-only";
import type { AdventDayContent } from "@/lib/types";

/**
 * All 24 Newport, South Wales Christmas entries.
 * This module is strictly server-only; future days are never serialized
 * to the browser until midnight Europe/London on their respective day.
 *
 * To add your own archival scans from Newport Cornucopia, place images in
 * `public/images/days/day-01.jpg` etc. and set `illustration.imageUrl`.
 */
export const ADVENT_DAYS: readonly AdventDayContent[] = [
  {
    day: 1,
    category: "news",
    era: "December 1875",
    title: "Mud, Mirth, and Pantomime: Christmastide in 1875",
    location: "Newport",
    summary:
      "Despite muddy, unseasonably mild weather replacing the previous year's snow, Newport celebrated Christmas 1875 with bustling markets, pantomime at the Victoria Hall, and charity for the poor.",
    story: [
      'Unlike the snowy, ice-bound Christmas of 1874, December 1875 in Newport saw the "ice-king" vanquished by mud and mist. While Father Christmas\'s beard dripped with moisture rather than icicles, the mild, dry weather on Christmas Day itself was welcomed as a blessing that spared the town\'s poorest residents from biting winter hardship. Visitors poured into Newport by train—giving the local Tramway Company brisk business—while butchers, poulterers, and confectioners along Commercial Street, High Street, and Baneswell Road filled their shops with prime meats and festive treats. Even though "hill folk" arriving for the Friday Christmas market had little money to spare, good trade was done across the town.',
      'Entertainment and goodwill rounded out the holiday season. On Christmas Eve, a lively audience gathered at the Victoria Hall for a well-received performance of the pantomime "Little Lalla Rookh, or Harlequin Prince Feramorz," while Mr. Ernest Ewins performed a recital on the Grand Organ at the Royal Albert Hall. Meanwhile, the less fortunate were warmly remembered: at the Newport Workhouse, the master Mr. Needham oversaw a bountiful Christmas meal in a dining hall decked with evergreens, and Mrs. W. G. Cartwright gifted the children a Christmas tree laden with toys alongside oranges and sweets. Elsewhere, similar provisions were made at the Caerleon Schools, and Mr. G. W. Jones supplied beef for the Christmas dinners of the poor attending the Wesleyan chapel on Commercial Street.',
    ],
    sourceNote: "Monmouthshire Merlin, 31st December, 1875",
    sourceUrl: "https://newspapers.library.wales/view/3441592/3441597/36/",
    illustration: {
      motif: "theatre",
      accent: "#7ea8be",
      caption:
        'A festive audience fills the galleries of Newport\'s Victoria Hall on Christmas Eve 1875 for the pantomime "Little Lalla Rookh, or Harlequin Prince Feramorz."',
      imageUrl: "/images/days/day-04.jpg",
    },
  },
  {
    day: 2,
    category: "advert",
    era: "December 1856",
    title: "A Victorian Feast: Newport's Bountiful Christmas Market",
    location: "Commercial Street & High Street, Newport",
    summary:
      'Local butchers and merchants compete for the holiday trade, proudly advertising prime cuts, "prize" beasts, and festive game.',
    story: [
      'In December 1856, the newspaper columns of Newport were filled with festive announcements from local butchers and merchants vying for the town’s Christmas trade. Shopkeepers on Commercial Street and High Street, such as Isaac Moses of Bassaleg and Robert Duckham, proudly advertised a lavish abundance of "Christmas Fare" and "The Roast Beef of Old England." Rather than anonymous cuts, the merchants competed by naming the notable local breeders and estates their prime livestock came from—most notably including "prize animals" from the prestigious Tredegar Agricultural Show and beasts bred by prominent figures like Sir Charles Morgan and the Rev. Freke Lewis. From prize heifers and grass-fed oxen to "fat wether sheep" and prime pigs, the market offered the very best of local livestock.',
      'Beyond the butchers, merchants like Charles Townsend at 36 High Street were expanding the Christmas feast with his "Game, Poultry, Fish, & Fruit Warehouse," promising a fresh, constant supply direct from Hull and London. For those looking for smaller holiday delights, George Bateson, a pork butcher at 58 Commercial Street, even boasted of his "prize pig" alongside a "Ginger Beer and Lemonade" trade. These bustling advertisements paint a rich picture of Victorian holiday feasts, where provenance and prize-winning pedigree were everything, and Newport’s streets came alive with the sights and sounds of festive preparation.',
    ],
    sourceNote: "Monmouthshire Merlin, 20th December, 1856",
    sourceUrl: "https://newspapers.library.wales/view/3397139/3397143/25/",
    illustration: {
      motif: "market",
      accent: "#c94c4c",
      caption:
        "Bustling crowds gather on Newport's snow-dusted streets as local butchers and merchants proudly display their prize-winning Christmas meats and festive goods in December 1856.",
      imageUrl: "/images/days/day-02.jpg",
    },
  },
  {
    day: 3,
    category: "news",
    era: "December 1893",
    title: "A Christmas-Box Row and a Broken Leg",
    location: "Isca Public House, Clarence Place & East Usk Road, Newport",
    summary:
      "A dispute over a Christmas box on Christmas night 1892 escalated into a violent assault that left a fish dealer in the infirmary for six weeks—before he forgave his attacker in court.",
    story: [
      'Heard at Newport Borough Police Court in February 1893, the case stemmed from a confrontation on Christmas night 1892 when fish dealer William Rees Fry entered the Isca public house with Mr. Sheppard\'s son and asked fish salesman Charles Stagg, of Clarence Place, for a Christmas box. After Stagg said he had not earned one and later left the pub, Fry waited outside, followed him toward East Usk Road threatening to "make him rotten," and struck him heavily over the eye, leaving him unable to see out of it for some time and hitting Stagg\'s wife, Mary, several times when she intervened. As Stagg tried to get home, Fry allegedly struck him violently in the mouth and kicked his right leg, breaking it and resulting in a stay of six weeks and two days in the Infirmary, while P.S. Widcombe, Charles Lock, and Dr. Kitchin gave evidence and defence solicitor Mr. W. L. Moore called witnesses offering a very different account.',
      "Despite the severity of the injuries, Stagg told the magistrates he did not wish to press the charge, saying he had suffered enough and did not want to hurt the defendant, while suggesting his leg had been broken by the fall. The Mayor stated that Fry would be fined 40s. or serve a month's imprisonment, remarking that but for Stagg's kindness the Bench would have dealt severely with the case and Fry ought to be very thankful to him.",
    ],
    sourceNote: "South Wales Argus, 22nd December, 1893",
    sourceUrl: "https://www.newspapers.com/image/1382822097/",
    illustration: {
      motif: "highstreet",
      accent: "#a44a3f",
      caption:
        "Magistrates hear evidence at Newport Borough Police Court in February 1893 over a Christmas-night assault that began outside a Newport pub.",
      imageUrl: "/images/days/day-17.jpg",
    },
  },
  {
    day: 4,
    category: "news",
    era: "December 1897",
    title: "Songs, Banjos, and a Christmas Tree at Allt-yr-yn Hospital",
    location: "Allt-yr-yn Hospital, Newport",
    summary:
      "Thirty-one patients at Allt-yr-yn Hospital enjoyed a lively Christmas party featuring a gift-laden tree, a staff-and-visitor orchestra, and novelty acts.",
    story: [
      "In December 1897, thirty-one patients spent Christmas at Allt-yr-yn Hospital, where town council supporters and other friends helped make the holiday bright and welcoming. Two former patients working at Nettlefolds arrived on Christmas Eve with 384 pennies raised among their fellow workmen—one of whom had spent the previous Christmas on the ward and now helped decorate it—while Christmas morning brought Santa Claus, pavilion dinner parties, and prettily decorated wards.",
      'On Tuesday evening, 28 of the patients—mostly children, some in easy chairs, some two to a bed, and others up and about—gathered around a well-loaded Christmas tree alongside staff and visitors. After the tree was stripped and its treats handed out, the "Allt-yr-yn Orchestral Society," made up of non-professional staff and visitors led by women on the drum, pipes, and concertina, kicked off an entertainment featuring songs, Schottisches, a ventriloquist and facial contortionist, and banjo solos by a performer who held back from blackening his face only in case he was suddenly called away.',
    ],
    sourceNote: "South Wales Argus, 30th December, 1897",
    sourceUrl: "https://www.newspapers.com/image/1143495337/",
    illustration: {
      motif: "tree",
      accent: "#a44a3f",
      caption:
        "Patients, staff, and visitors gather around a decorated Christmas tree in a ward at Allt-yr-yn Hospital in December 1897.",
      imageUrl: "/images/days/day-12.jpg",
    },
  },
  {
    day: 5,
    category: "news",
    era: "December 1830",
    title: "The Forgotten Christmas Apple Tree",
    location: "Between Newport and Pontypool (Caerleon)",
    summary:
      "A nostalgic 1830 letter recalls a vanished local tradition of gifting a wooden tree adorned with holly, apples, oats, and raisins.",
    story: [
      'In a letter to the Monmouthshire Merlin, a writer signed "Viator" reminisces about an unusual Christmas tradition from their childhood in a small parish on the road between Newport and Pontypool. At Christmas-time, local villagers would present a humble, handcrafted offering at the door of the writer’s paternal mansion, receiving a generous bounty from the writer\'s father in return. This unique object was a slightly made wooden "tree"—resembling a coat-and-hat stand—with an apple fixed to each branch. Every apple was stuck full of oaten grains like a larded capon, with a small raisin attached to each grain, and the whole tree was ornamented with sprigs of holly.',
      "Having returned to the area after a twenty-year absence, the writer lamented that most of the older parishioners had passed away, and with them, all trace and recollection of this custom. Hoping to uncover its origins, the writer asked the paper’s readers if a similar offering was ever presented elsewhere in the country, or if it was the ingenious invention of a local villager—either as a gesture of gratitude for past favours, or as a dignified way to receive charity without having to beg.",
    ],
    sourceNote: "Monmouthshire Merlin, 25th December, 1830",
    sourceUrl: "https://newspapers.library.wales/view/3391011/3391014/25/",
    illustration: {
      motif: "tree",
      accent: "#6b9e78",
      caption:
        'Villagers present a traditional wooden "tree" adorned with holly and raisin-studded apples at a mansion doorstep in 1830.',
      imageUrl: "/images/days/day-01.jpg",
    },
  },
  {
    day: 6,
    category: "news",
    era: "January 1876",
    title: "Mischievous Carol Singers and the Stolen Thermometer",
    location: "Maindee, Newport",
    summary:
      "Two young Maindee carol singers found themselves before the magistrates after stealing, smashing, and discarding a neighbour's thermometer on Christmas Day.",
    story: [
      "Not every festive visit brought good cheer in Victorian Newport. In early January 1876, two youngsters—twelve-year-old Henry Day and ten-year-old William Loman—were brought before the magistrates following a bout of Christmas Day mischief in Maindee. While singing carols outside the residence of Mr. Samuel Batchelor, the pair took a fancy to a thermometer hanging beside the front door, promptly made off with it, smashed it, and tossed the remains into Mr. Earl’s garden.",
      "Fortunately for the young culprits, Mr. Batchelor showed seasonal goodwill and declined to press the charge. The boys' fathers also appeared before the bench to express their regret over their children's behaviour, though the court still made sure the escapade carried a sting—ordering both lads to pay five shillings each.",
    ],
    sourceNote: "Monmouthshire Merlin, 7th January, 1876",
    sourceUrl: "https://newspapers.library.wales/view/3441602/3441605/8/",
    illustration: {
      motif: "carols",
      accent: "#b56576",
      caption:
        "Two young carol singers make off with a thermometer from a Maindee doorstep on Christmas Day 1875.",
      imageUrl: "/images/days/day-05.jpg",
    },
  },
  {
    day: 7,
    category: "news",
    era: "December 1871",
    title: "Grotesque Toys and Fancy Goods Near the Town Hall",
    location: "Near the Town Hall, Newport",
    summary:
      "Writing in late December 1871, the Monmouthshire Merlin highlights Mr. F. Martin's window display of novel toys and practical fancy goods near Newport's Town Hall.",
    story: [
      'Near the Town Hall in December 1871, Mr. F. Martin filled his shop window with a wide and varied display of toys aimed at delighting younger shoppers. The notice describes these seasonal items as being of a "most grotesque and novel description," framing them as essential additions to Christmas festivities.',
      "Alongside the toys, the window showcased practical and decorative items suited to seasonal gift-buying. Stock included workboxes, desks, bags, plated goods, and a broad assortment of standard fancy-goods shop wares.",
    ],
    sourceNote: "Monmouthshire Merlin, 29th December, 1871",
    sourceUrl: "https://newspapers.library.wales/view/3403815/3403820/41",
    illustration: {
      motif: "arcade",
      accent: "#d4a853",
      caption:
        "A shop window near the Town Hall displays novel toys, workboxes, desks, bags, and plated goods during the Christmas season in December 1871.",
      imageUrl: "/images/days/day-11.jpg",
    },
  },
  {
    day: 8,
    category: "letter",
    era: "December 1875",
    title: 'Complaints Over Late-Night Christmas Street "Music"',
    location: "Newport",
    summary:
      'Writing to the Monmouthshire Merlin on 20th December 1875 (published 24th December), a correspondent signing himself "Watchful" complains about noisy late-night Christmas street bands in Newport and criticises residents and beerhouse-keepers who reward them with money or drink.',
    story: [
      'In a letter headed "Street \'Music\' in Newport" and dated 20th December 1875, "Watchful" objects to young men parading the town\'s streets for hours into the night during the Christmas season, making din that he likens—via a quotation from Captain Cook on drum-beating and horn-blowing—to rowdy revelry. He argues that much of the blame rests with householders who hand over beer or money simply to move the performers along, only for them to return before long.',
      '"Watchful" reserves sharper criticism for beerhouse-keepers who encourage the bands for trade, complaining that Christmas celebrations, smoking, drinking, swearing, quarrelling, and fighting go on together in the same room. He urges respectable residents and householders to withhold money and beer as a simple way to curb the disturbance, adding a postscript arguing that the example set by wealthier citizens matters more than lecturing people on education or the Free Library.',
    ],
    sourceNote: "Monmouthshire Merlin, 24th December, 1875",
    sourceUrl: "https://newspapers.library.wales/view/3441580/3441584/26/",
    illustration: {
      motif: "carols",
      accent: "#7ea8be",
      caption:
        "Late-night Christmas street musicians make a din in snowy Newport as neighbours look on in December 1875.",
      imageUrl: "/images/days/day-23.jpg",
    },
  },
  {
    day: 9,
    category: "news",
    era: "December 1883",
    title: "The Postman's Overwhelming Christmas Burden",
    location: "High Street (at the corner with Stow Hill), Newport",
    summary:
      "While Christmas is a time of rest for most, the booming fashion of sending beautiful holiday cards has made it a season of exhausting, relentless toil for over-extended postal workers.",
    story: [
      'In December 1883, an article reprinted in the Monmouthshire Merlin from the Bristol Times and Mirror highlights the "extraordinary toil and trouble" that Christmas has become for post office employees. Since the fashion of sending festive cards had grown to such immense proportions, the postal authorities almost felt the custom would be "more honoured in the breach than in the observance." Despite pleading with the public to post early, the appeal was ignored. After a slow start on Saturday, the "deluge" began on Sunday, and by Monday morning, letters pouring in by the thousands completely inundated the night mail dispatch. To cope with this unprecedented flood, special mail trains were run, every available hand was called up, and young boys were hired to help carry the loads, with many an over-worked postman seen "labouring under his burden like a modern Atlas" down the street.',
      'The volume of parcels also skyrocketed—with dispatches up three to one and deliveries five to one—necessitating six extra rural carts and fourteen conveyances running non-stop for three days to keep Newport\'s system from grinding to a halt. To make a difference, the paper argued that "if any set of men deserve good Christmas boxes, they are the postmen," a sentiment the Monmouthshire Merlin’s editor emphatically endorsed, assuring readers that this grueling portrait of exhausted "posties" was just as true for Newport and Cardiff as it was in Bristol.',
    ],
    sourceNote: "Monmouthshire Merlin, 28th December, 1883",
    illustration: {
      motif: "highstreet",
      accent: "#c94c4c",
      caption:
        "Overloaded postmen and young assistants struggle through snow and slush on Newport's High Street in 1883, battling a mountain of Christmas mail outside the busy Post Office and clock tower.",
      imageUrl: "/images/days/day-09.jpg",
    },
  },
  {
    day: 10,
    category: "news",
    era: "December 1892",
    title: "A Christmas Tree and Wax-Work Show at the Infirmary",
    location: "Newport Infirmary, Newport",
    summary:
      'Eleven young patients and former inmates enjoyed tea, gifts, and a lively "wax-work" entertainment staged by nurses and staff in a first-of-its-kind party at Newport Infirmary.',
    story: [
      "In December 1892, the eleven children currently in Newport Infirmary—joined by other youngsters treated there over the past year—were treated to tea and gifts from a Christmas tree, appreciating the warmth shown by matron Miss A. F. Flood and the nursing staff. The wards were brightly decorated with evergreens, Chinese lanterns, mural designs, and mottoes, while toys were provided for the children and suitable garments distributed to both young and adult patients.",
      'The celebration continued in a waiting room of the outpatients\' wing, where a stage had been set up for a musical and "wax-work" entertainment before a full audience. Led by "showman" Mr. T. H. Hazell and his "boy" Mr. H. Packer, nurses, doctors, and other performers posed as figures including a "Chinese giant," Red Riding Hood, Little Bo-peep, Jack Sprat and his wife, Sleeping Beauty and the Prince, Priscilla and John Alden, Pygmalion and Galatea, Babes in the Wood, and King Cophetua and the Beggar Maid—an inaugural event the paper felt deserved to become an annual tradition.',
    ],
    sourceNote: "South Wales Argus, 21st December, 1892",
    sourceUrl: "https://www.newspapers.com/image/1147736776/",
    illustration: {
      motif: "party",
      accent: "#6b9e78",
      caption:
        "Children and staff gather around a decorated Christmas tree and stage in Newport Infirmary in December 1892.",
      imageUrl: "/images/days/day-14.jpg",
    },
  },
  {
    day: 11,
    category: "news",
    era: "December 1891",
    title: "Lord Tredegar's Christmas Gift of Parkland",
    location: "Bellevue Lane, Waterloo Road & Cardiff Road, Newport",
    summary:
      "Writing on Christmas Eve 1891, the Western Mail welcomes Lord Tredegar's announcement at the mayoral banquet that he will gift land for a public park—widely taken to be around twenty-four acres of grazing ground between Bellevue Lane and Waterloo Road.",
    story: [
      "Announced at the Newport mayoral banquet in December 1891 as a major Christmas gift, Lord Tredegar pledged land near the town suitable for a public park, overcoming long-standing obstacles over site and cost—leaving Newport with only laying-out and upkeep expenses. Although his lordship had not yet formally named the spot, it was widely understood to be a triangular stretch of six or seven grazing fields between Bellevue Lane and Waterloo Road covering roughly twenty-four acres.",
      "Set along the hillside flanking the town end of Cardiff Road, the ground was praised for easy access and for commanding views over land, sea, a winding river, and busy commercial scenes from its higher reaches. The article also noted that the slope lent itself well to terraced landscaping, suggesting a few years of cultivation would make the park look very attractive.",
    ],
    sourceNote: "Western Mail, 24th December, 1891",
    sourceUrl: "https://newspapers.library.wales/view/3984039/3984043/63",
    illustration: {
      motif: "park",
      accent: "#6b9e78",
      caption:
        "Grazing fields along the hillside between Bellevue Lane and Waterloo Road overlook Newport in December 1891 ahead of plans for a public park.",
      imageUrl: "/images/days/day-20.jpg",
    },
  },
  {
    day: 12,
    category: "news",
    era: "December 1881",
    title: "A Victorian Christmas Feast: Puddings, Oysters, and Soup",
    location: "Newport",
    summary:
      "Recipes from the Monmouthshire Merlin show the elaborate preparation behind a Victorian Christmas dinner, from ten-hour plum puddings to oyster-stuffed roast turkey.",
    story: [
      "Published in December 1881, these festive recipes offer a detailed look at the sheer scale and labour of a Victorian Christmas table. Three plum pudding variations range from a modest five-hour boil to a rich ten-hour pudding calling for sixteen eggs, a glass of brandy, beef suet, raisins, currants, candied peel, and almonds, alongside a thrifty treacle-and-baking-powder version boiled for three hours. Roast turkey was prepared with painstaking care: boned from the back while keeping the breast skin intact, filled with a forcemeat of stale bread, butter/seasoning, and a quart of shell-stripped oysters, sewn up, draped with a slice of fat pork, and served hot with a vinegar-and-oil celery salad.",
      "Nothing in the kitchen went to waste, as shown by the accompanying soup recipes. Giblet soup began by frying giblets (excluding the tender-defying gizzard) and necks with bacon and onions before boiling and thickening the broth with pounded liver, butter, and flour. Meanwhile, the turkey carcass and cracked bones were simmered for at least four hours with three pounds of soup beef, turnip, carrot, a clove-studded onion, herbs, and spices to make turkey soup, served with rice dried near the fire, boiled briskly, and steamed under a dry towel on the back of the stove.",
    ],
    sourceNote: "Monmouthshire Merlin, 20th December, 1881",
    sourceUrl: "https://newspapers.library.wales/view/3440962/3440968/80/",
    illustration: {
      motif: "bakery",
      accent: "#d4a853",
      caption:
        "Cooks prepare a Victorian Christmas feast in a festive kitchen, working with oysters, poultry, and mixing bowls under evergreen garlands.",
      // Save your landscape image as public/images/days/day-10.jpg and uncomment:
      // imageUrl: "/images/days/day-10.jpg",
    },
  },
  {
    day: 13,
    category: "advert",
    era: "December 1881",
    title: "Cordey's Christmas Catalogue: Fruits, Cakes, and Curious Cosaques",
    location: "35 & 35a High Street, Newport",
    summary:
      "T. Cordey's December 1881 list from 35 & 35a High Street advertises a wide festive selection, dominated by dozens of bonbons and cosaques (Christmas crackers) packed with eccentric novelties.",
    story: [
      "Advertising from 35 & 35a High Street in December 1881, proprietor T. Cordey offered a broad festive range of provisions and gifts. Shoppers could buy Christmas biscuits in ornamented tins (some with pocket calendars), Christmas nuts, creams, ice creams, sugar wafers, iced or ornamented fruit cakes, almond cakes, snow cake, Genoa cake, and sponge loaf, alongside French plums, prunes, crystallised and glacé fruits, fancy Metz fruit boxes, perfumed and soap gift boxes, Christmas tree ornaments, magic buttonhole flowers, and perfumed violets.",
      'The standout feature of the list is a sprawling line-up of more than forty numbered boxes of bonbons and cosaques—the Victorian name for Christmas crackers—ranging from The Sixpenny Annual to Ma Fiancée and Popularity Cosaques. Among the most curious varieties were A peep into Futurity Cosaques (with "Electrical Matrimonial" amusements and twenty electrically answered questions), Mrs. Brown\'s Luggage from Paris and The Census Luggage Cosaque, The Pic-Nic (containing miniature plates of meat, fish, and bread), Darwinian Cosaques, Sea Serpent Crackers (with sea serpents, tortoises, and avengers), Rose Water Fountain Crackers, The Liberal Cosaque and The Conservative Cosaque, Anglo French Tunnel Cosaques with Game, and Baby Cosaques filled with baby shoes, bibs, bottles, puffs, tiny watches, and lockets.',
    ],
    sourceNote: "Monmouthshire Merlin, 22nd December, 1881",
    sourceUrl: "https://newspapers.library.wales/view/3407080/3407084/51/",
    illustration: {
      motif: "bakery",
      accent: "#d4a853",
      caption:
        "Festive shelves and counters at T. Cordey's High Street shop hold boxes of Christmas crackers, crystallised fruits, cakes, and tree ornaments in December 1881.",
      imageUrl: "/images/days/day-21.jpg",
    },
  },
  {
    day: 14,
    category: "news",
    era: "December 1849",
    title: "Puzzles, Music, and Prizes in The Family Friend",
    location: "Newport",
    summary:
      "Writing in late December 1849, the Monmouthshire Merlin promotes the January issue of The Family Friend, featuring a prize enigma, a willow-pattern puzzle, music, and domestic articles available in Newport.",
    story: [
      'In late December 1849, the Monmouthshire Merlin drew readers\' attention to the January issue of The Family Friend, highlighting a prize enigma with three awards—a gold watch first, followed by two sets of books—and the words and music to Alexander Lee\'s song and chorus, "There\'s a power can conquer the sword!" The number also included a Chinese puzzle based on the familiar willow-pattern blue plate, described as a lovers\' labyrinth and oracle, alongside chess problems and games by Herr Harrwitz.',
      'Readers could also expect a piece for housewives on the month\'s food and cookery with five engravings of animal joints, plus tales, sketches, papers on science, poetry, etiquette and good breeding, natural history notes, and a steel plate titled "Rustic Civility". The notice stated that Monmouthshire Merlin readers could buy the twopenny issue in Newport from stationer Mr. William Pitt and bookseller Mrs. Edwards.',
    ],
    sourceNote: "Monmouthshire Merlin, 29th December, 1849",
    sourceUrl: "https://newspapers.library.wales/view/3394776/3394778/15",
    illustration: {
      motif: "arcade",
      accent: "#6b9e78",
      caption:
        "Newport readers browse puzzles, sheet music, and domestic guides in the January issue of The Family Friend in December 1849.",
      imageUrl: "/images/days/day-19.jpg",
    },
  },
  {
    day: 15,
    category: "news",
    era: "January 1868",
    title: "Roast Beef, Plum Pudding, and Oranges at the Workhouse",
    location: "Newport Union Workhouse & Caerleon Industrial Schools",
    summary:
      "Inmates at the Newport Union Workhouse and children at the Caerleon Industrial Schools enjoyed a traditional Christmas dinner in 1867—with oranges replacing beer for the youngsters.",
    story: [
      'On Christmas Day 1867, the inmates of the Newport Union Workhouse and the children at the Industrial Schools in Caerleon were treated to a traditional festive dinner of roast beef, plum pudding, and beer. In keeping with Victorian temperance sensibilities for the young, however, the children were supplied with oranges instead of "the product of malt and hops".',
      'Even those confined to the workhouse hospital were not left out, being permitted to join in the seasonal treat under the direction of the medical officer. According to the Monmouthshire Merlin, all were "highly gratified" by the occasion, and the day passed harmoniously with nothing occurring to disturb the general enjoyment.',
    ],
    sourceNote: "Monmouthshire Merlin, 4th January, 1868",
    sourceUrl: "https://newspapers.library.wales/view/3442219/3442222/14/",
    illustration: {
      motif: "party",
      accent: "#a44a3f",
      caption:
        "Inmates at the Newport Union Workhouse sit down to a Christmas Day dinner of roast beef, plum pudding, and beer, while children receive oranges in 1867.",
      imageUrl: "/images/days/day-07.jpg",
    },
  },
  {
    day: 16,
    category: "advert",
    era: "December 1898",
    title: "Cordey's Christmas Stores: Fruit, Bon-Bons, Toys, and Gifts",
    location: "High Street & Cambrian Road, Newport",
    summary:
      "Cordey's Stores advertised a packed festive catalogue in December 1898, covering pudding fruits, cakes, biscuits, sweets, Christmas cards, toys, games, and fancy gifts.",
    story: [
      'Advertising its High Street and Cambrian Road branches in December 1898, Cordey\'s Stores listed a huge range of festive provisions, including Vostizza, Gulf, and other currants; Valencia raisins; sultanas; candied lemon, orange, and citron peel; mincemeat; muscatels; figs; Normandy pippins; dried apricots; apple rings; dates; apples, oranges, grapes, lemons, and nuts; French plums; crystallised angelica, apricots, cherries, figs, greengages, pears, and raspberries; Jordan, Valencia, and Sicilian almonds; special Christmas biscuits (including "Christone," "Universal," "Talisman," "Gaiety," and "Venetian Wafers"); Christmas cakes (including "Jewel Loaf," "Mayfair," "Balmoral," "Empress," and "Bedlington"); sweets, chocolates, and bon-bons (including Tom Smith\'s); sugar candy, red floral drops, and preserved and sugared ginger; pudding basins; and raisin seeders.',
      'For gifts and children\'s stockings, Cordey\'s offered Christmas cards by Raphael Tuck & Sons and private greeting cards, envelopes, Christmas stockings, toys, sweets, and crackers, plus mechanical, wood, steam, hot air, and walking toys, crying, speaking, black-hair, and Ankara-hair dolls, shilling and sixpenny games (such as "Gymnastic Bubbles," "Don Quacks," "Castle Land," "Loco and Nana," "Funny Families," and "Bag-o-Man"), draughts boards and men, a "Kinematograph complete," scrap books and scraps in packets, fitted plush ladies\' work cases, four-fold Japanese draught screens and Japanese lanterns, leather goods, writing cases, desks, jewel cases, work boxes, purses, cigar and cigarette cases, card cases, photo frames, toilet brushes in cases, footballs, perfumes in fancy cases, and nickel, silver, key-less, and oxidised watches.',
    ],
    sourceNote: "South Wales Argus, 15th December, 1898",
    sourceUrl: "https://www.newspapers.com/image/1145600022/",
    illustration: {
      motif: "hamper",
      accent: "#c94c4c",
      caption:
        "Festive shelves and counters at Cordey's Stores display Christmas fruits, bon-bons, cards, toys, games, and giftware in December 1898.",
      imageUrl: "/images/days/day-16.jpg",
    },
  },
  {
    day: 17,
    category: "advert",
    era: "December 1897",
    title: "Gifts from Baby to Grandparents at Reynolds's Bazaar",
    location: "Newport",
    summary:
      "Reynolds and Company Limited's Grand Christmas Bazaar advertised gifts for all ages, from toys and indoor games to leather goods, perfumes, and silk needlework.",
    story: [
      'Advertising its Grand Christmas Bazaar in December 1897, Reynolds and Company Limited promised "Useful Presents in Endless Variety for Everybody, from Baby to the Grand-parents". Younger shoppers and families could choose from Christmas cards, toy books, indoor games, "Toys of Every Description," and dressed and undressed dolls, alongside practical everyday items such as purses, albums, leather bags, writing cases, photograph frames, satin-lined work baskets, and needle cases.',
      'In the Lace and Fancy Department, festive gifts ranged from gilt or oxidised Russian belts, brooches, chains and charms, and hand-painted feather or gauze fans to ostrich and coque feather boas and ruffles for evening wear, fitted leather and plush companions, fitted dressing cases, leather razor cases, military brushes, scent sprays, perfumes, and plush scent cases with cut-glass bottles. The Art Needlework section offered cushions in new colourings, cosies, handkerchief sachets, tidies, silk-embroidered table centres, antimacassars, cushion squares, and items in "exquisite Art Shades".',
    ],
    sourceNote: "South Wales Argus, 8th December, 1897",
    sourceUrl: "https://www.newspapers.com/image/1143495263/",
    illustration: {
      motif: "department-store",
      accent: "#b56576",
      caption:
        "Shoppers browse shelves and counters packed with Christmas toys, leather goods, perfumes, and embroidered gifts at Reynolds and Company Limited's bazaar in December 1897.",
      imageUrl: "/images/days/day-13.jpg",
    },
  },
  {
    day: 18,
    category: "news",
    era: "January 1869",
    title: "Tea, Oranges, and Hymns at the Ragged School",
    location: "Melon Street / Lower Dock Street, Newport",
    summary:
      "One hundred children and parents enjoyed a festive Christmas tea at Newport's Wesleyan Methodist Sunday Ragged School, complete with prizes for perfect attendance and a missionary's address on China.",
    story: [
      "In late December 1868, around one hundred children and parents gathered at Newport's Wesleyan Methodist Sunday Ragged School for their annual Christmas treat of tea, cake, and oranges. Funded entirely through special subscriptions raised by members of the Methodist and other local congregations—rather than the school's ordinary funds—the evening was attended by several visitors. After tea, the children sang select pieces and listened to addresses from local figures including Messrs. Garrett, Sharland, Morris, and Sharem, alongside the town's Wesleyan minister, the Rev. J. S. Parkes.",
      "Having previously served as a missionary in China, the Rev. Parkes captivated the room by speaking on Chinese language and customs, drawing repeated rounds of loud applause—particularly when he sang a hymn demonstrating the tone, action, and language of the people. To round off the evening, Messrs. Sharland and Sharem presented Bibles and other rewards to seven pupils who had been the most regular attenders over the year, including two dedicated youngsters who had not missed a single morning or afternoon session.",
    ],
    sourceNote: "Monmouthshire Merlin, 2nd January, 1869",
    sourceUrl: "https://newspapers.library.wales/view/3438156/3438163/43/",
    illustration: {
      motif: "party",
      accent: "#d4a853",
      caption:
        "Families and pupils gather outside the steep-gabled Wesleyan Methodist Sunday Ragged School in Newport for its annual Christmas treat in 1868.",
      imageUrl: "/images/days/day-06.jpg",
    },
  },
  {
    day: 19,
    category: "news",
    era: "December 1870",
    title: "Decking the Churches: Newport's Victorian Christmas Tradition",
    location: "Churches across Newport and Maindee",
    summary:
      "A tour of Newport's churches in 1870 reveals how local congregations—led largely by the town's women—transformed their sanctuaries with evergreens, berries, and crimson-and-white scriptural banners.",
    story: [
      'By 1870, the elaborate Christmas decoration of churches had become a cherished seasonal spectacle across Newport and Maindee. Writing in December 1870, a local correspondent noted that while overall displays that year were slightly less ornate than in previous seasons, "willing hearts and ready hands—principally it must be admitted, of the fair sex" had ensured the town\'s places of worship were festively dressed with holly, ivy, everlasting flowers, and bold biblical texts.',
    ],
    highlights: [
      {
        heading: "St Woollos",
        text: 'Referred to as the "Mother Church," St Woollos had a more understated display than usual because the Vicar was away discharging Canon duties at Llandaff and several regular female decorators were unavailable. However, a small group of volunteer ladies—assisted by Mr Adams—stepped in at a late hour on Christmas Eve to complete part of the design. They wreathed the nave arches and column capitals in plain evergreens, placed two bold Maltese crosses over the nave arches, hung a white star on a blue ground at the apex of the chancel arch flanked by Pastoral Crosses, and decorated the gas standards and lectern—the latter dressed in holly and ivy on red cloth.',
      },
      {
        heading: "St Mark's Church",
        text: 'Decorated "quietly, but effectively" by school teachers and pupils under the direction of the Misses Middleton and Misses Berrill, despite initial trouble sourcing enough evergreens. The chancel was panelled in evergreens with a central scroll reading "For the Word was made flesh," while the windows were bordered with laurel and the pulpit and reading desk featured white wool lettering on a scarlet ground. Agnes Price and Pasher Porter took charge of neatly dressing the organ.',
      },
      {
        heading: "St Paul's Church",
        text: 'Praised for its "delicate taste and discrimination," the work of a large committee of local ladies aided by the Rev. J. T. Wrenford and several gentlemen. Long texts in white letters on a deep crimson ground ran along the gallery walls, while evergreen festoons alternated with shields bearing crowns, stars, and the Greek Alpha and Omega. The baptistry was a particular highlight, with water lilies springing from an evergreen-covered font above the words "Feed my lambs".',
      },
      {
        heading: "Trinity Church, Pillgwenlly",
        text: 'Decorated in the traditional style, with evergreen-framed windows, "The Bright and Morning Star" inscribed over the chancel arch, and a blue banner bearing a red cross and gold stars hanging from the reading desk. Further banners and scriptural texts adorned the singers\' gallery, organ, and baptismal font.',
      },
      {
        heading: "St John's, Maindee",
        text: 'Hailed for sustaining its local fame for "artistic elaboration," thanks to Mrs Logan, Mrs and Miss Newman, and their fellow decorators. The church was richly embellished with evergreen trellis work, variegated holly, scarlet berries, everlasting flowers, and even dyed rice. A large Star of Bethlehem hung from the chancel arch, gas lamps were encircled with wreaths, and the east window was framed with illuminated ribbons, crosses, and a deep blue anchor.',
      },
      {
        heading: "The Roman Catholic Church",
        text: 'Noted briefly at the close of the report as being "adorned with the profuseness and taste customary at this season of the year," presenting "a very imposing appearance" especially when lit up.',
      },
    ],
    sourceNote: "Monmouthshire Merlin, 29th December, 1866",
    sourceUrl: "https://newspapers.library.wales/view/3439410/3439414/49/",
    illustration: {
      motif: "cathedral",
      accent: "#6b9e78",
      caption:
        "The Norman nave of St Woollos Church dressed for Christmas in 1870, with evergreen-wreathed arches, Maltese crosses, and illuminated gas standards.",
      imageUrl: "/images/days/day-03.jpg",
    },
  },
  {
    day: 20,
    category: "news",
    era: "December 1871",
    title: "Coal, Beef, Tea, and Sugar for the Poor at Christmas",
    location: "Alms House, Stow Hill, Newport",
    summary:
      "Writing in late December 1871, the Monmouthshire Merlin reports on festive charitable gifts of coal, beef, tea, and sugar distributed to residents of the Stow Hill Alms House and other poor folk in Newport.",
    story: [
      "During the festive season in December 1871, the Mayor and other local benefactors provided Christmas relief for the poor in Newport. Each resident of the Alms House on Stow Hill received a supply of coal from the Mayor, while his sister, Miss Harrhy, added gifts of tea and sugar.",
      "Dr. Woollett followed his usual custom by supplying orders for beef, enabling the Alms House residents to enjoy a special Christmas meal alongside better-off neighbours. Separately, Mr. G. W. Jones continued a practice he had maintained for several years by handing out beef orders to a number of poor people.",
    ],
    sourceNote: "Monmouthshire Merlin, 29th December, 1871",
    sourceUrl: "https://newspapers.library.wales/view/3403815/3403820/41",
    illustration: {
      motif: "hamper",
      accent: "#6b9e78",
      caption:
        "Residents of the Stow Hill Alms House receive winter coal, tea, sugar, and beef orders for Christmas in December 1871.",
      imageUrl: "/images/days/day-18.jpg",
    },
  },
  {
    day: 21,
    category: "news",
    era: "December 1895",
    title: "Festive Shopping Across Newport's Christmas Stores",
    location:
      "Tredegar Place, Station Street, High Street, Commercial Street & Maindee, Newport",
    summary:
      '"The Wanderer" tours Newport shops in December 1895, highlighting everything from musical instruments and guinea hampers to perfumes, cameras, cigars, and toys.',
    story: [
      'Writing in December 1895 under the pen name "The Wanderer," a reporter toured Newport\'s seasonal shops to see what was on offer for Christmas buyers. At the Victoria Music Warehouse in Tredegar Place, Mr. J. Davies stocked pianos by Collard and Collards, Brinsmeads, and Bords, alongside banjos, flutes, violins, Jew\'s harps, mandolines, tin whistles, auto-harps, bones, sheet music, and "Ariel" hand-organs with tunes from a penny upwards, while nearby in Station Street Messrs. Phillips and Son offered spirits, choice wines, cigars, brewing goods, and their popular guinea Christmas hamper.',
      'Further through town, shoppers could find Christmas pudding fruit, biscuits, cakes, sweets, bon-bons, "Cordey\'s Annual," books, dolls, mechanical toys, and games at Mr. Cordey\'s Monmouthshire Supply Stores ("Cordey\'s") on High Street. At Central Drug Stores (33 Commercial Street), Messrs. Garrett and Atkins displayed rose, violet, heliotrope, and Indian perfumes, cut-glass smelling-salt bottles, fancy puff-boxes, brushes, Balsam of Benzoin, mineral waters, and photographic hand or stand cameras, while jeweller Mr. Lerwill on High Street offered silver and electro-plate gifts from five shillings to £50, and Mr. W. E. Robertson\'s Maindee shops on Church Road and Chepstow Road stocked pipes, cigar and cigarette holders and cases, tobaccos, and "Supremacy" cigars.',
    ],
    sourceNote: "South Wales Argus, 17th December, 1895",
    sourceUrl: "https://www.newspapers.com/image/1147736579",
    illustration: {
      motif: "highstreet",
      accent: "#d4a853",
      caption:
        "Shoppers browse festive counters lined with musical instruments, hampers, perfumes, toys, and cigars across Newport in December 1895.",
      imageUrl: "/images/days/day-15.jpg",
    },
  },
  {
    day: 22,
    category: "news",
    era: "December 1900",
    title: 'Christmas "Hot-Pots" for Newport Families in 1900',
    location: "Midland Bank Chambers & Newport Cattle Market, Newport",
    summary:
      'Across mid- and late December 1900, the South Wales Argus follows the Newport Christmas "Hot Pot" Fund as it gathers subscriptions and provisions—including 150 lbs of beef and 50 lbs of suet from Messrs. Duckham Bros—before guests inspect the prepared beef-and-potato hot-pots and plum puddings at Newport Cattle Market ahead of Christmas distribution.',
    story: [
      "Earlier in December 1900, the campaign to provide a hot Christmas Day dinner for 1,000 poor families in Newport was steadily gaining ground, with the subscription list growing and collection boxes available via Midland Bank Chambers for collectors and suggested workplace collections. Early food pledges included 150 lbs of beef and 50 lbs of suet from Messrs. Duckham Bros, alongside hopes that other local firms would supply flour and fruit for the puddings.",
      'By Monday, 24th December 1900, the Newport Christmas "Hot Pot" Fund committee invited guests—including Dr. Harris, M.P., and Mrs. Harris, Colonel Wallis, Councillor J. Liscombe, local J.P.s, and honorary secretaries Messrs. A. S. and R. F. Williams—to inspect the provisions at Newport Cattle Market. In the well-stocked poultry shed, women peeled onions, butchers cut meat, and Mr. G. Dowdall oversaw sample cooking of tins of beef, potatoes, and onions under paste (made in sizes for families of three, six, and nine) paired with plum puddings weighing from 1 lb to 3 lbs. After tasting and approving the samples, the pots were to go out to local bakehouses overnight for baking the next morning and collection by ticket holders—with tickets issued to 316 carefully selected families representing over 2,000 people.',
    ],
    sourceNote: "South Wales Argus, 24th December, 1900",
    sourceUrl: "https://www.newspapers.com/image/1143519476",
    illustration: {
      motif: "market",
      accent: "#a44a3f",
      caption:
        'Preparations and committee inspection of Christmas "hot-pots" and plum puddings at Newport Cattle Market ahead of Christmas 1900.',
      imageUrl: "/images/days/day-22.jpg",
    },
  },
  {
    day: 23,
    category: "news",
    era: "January 1867",
    title: "Silent Bells and a Sidelong Dig at the Six Bells",
    location: "St Woolos Church & Stow Hill, Newport",
    summary:
      "An irate Newport resident complains that St Woolos's bell-ringers gladly took his Christmas-box donation—then failed to ring in the New Year, possibly having been distracted by the pub across the road.",
    story: [
      'On New Year\'s Day 1867, an exasperated resident signing off as "A Stickler for our Good Old Customs" wrote to the Monmouthshire Merlin to lament the sudden abandonment of a cherished tradition at St Woolos Church: ringing the old year out and the new year in. What particularly irked the correspondent was that the bell-ringers had shown no hesitation in keeping up another seasonal custom—collecting their annual "Christmas-box". Shortly before midnight on New Year\'s Eve, when the merry peals were supposed to drive away "ghosts and hobgoblins," a loud knock came at the writer\'s door with a subscription book headed "Christmas-box for the bell-ringers of St Woolos". Having willingly paid his contribution, the writer and his family sat up waiting for the first music of 1867, only to listen in vain for over an hour before retiring to bed feeling thoroughly swindled.',
      'Vowing it would be a very long time before the St Woolos ringers got another Christmas-box out of him—and urging fellow townsfolk to follow suit—the writer closed with a wry theory about where the men had actually ended up. "Possibly the ringers may have mistaken the \'Six Bells\' for the seven," he remarked, a pointed nod to the Six Bells inn standing directly opposite the church gates on Stow Hill.',
    ],
    sourceNote: "Monmouthshire Merlin, 5th January, 1867",
    sourceUrl: "https://newspapers.library.wales/view/3402552/3402562/69/",
    illustration: {
      motif: "bells",
      accent: "#6b9e78",
      caption:
        "While the tower of St Woolos stands silent on New Year's Eve 1866, the bell-ringers head instead toward the welcoming glow of the Six Bells pub across Stow Hill.",
      imageUrl: "/images/days/day-08.jpg",
    },
  },
  {
    day: 24,
    category: "news",
    era: "December 1842",
    title: "Music, Mayhem, and Pugilistic Police: Christmas in Monmouth, 1842",
    location: "Monmouth",
    summary:
      "Christmas Eve and morning in Monmouth proved an unusually wakeful and disorderly affair, echoing with Methodist hymns, juvenile carols, a town band, and street scuffles that swept up one of the town's newly appointed constables.",
    story: [
      "Christmas Eve and morning in 1842 proved an exceptionally wakeful occasion for the inhabitants of Monmouth, as the town's traditional holiday celebrations descended into a cacophony of music, merriment, and late-night uproar. On Saturday and Sunday morning, the streets filled with a competing symphony of seasonal sounds, ranging from the pious melodies of the 'Primitives' (Primitive Methodists) and the eager carols of juvenile singers to the more harmonious tunes of the town band. Yet as night fell, the festive air was heavily punctuated by the 'boisterous revelries of their Bacchanalian sons,' ensuring few in the borough got much sleep.",
      "As the hours progressed, the holiday spirit gave way to more than usual noise and disorder, with rows and fistfights succeeding each other throughout the night in the snowy streets. Most disgraceful among these disturbances, however, was a brawl in which one of Monmouth's newly appointed police constables—meant to keep the peace—instead abandoned his duty and figured as the primary 'pugilistic hero' of the fray. In the aftermath of the chaotic Christmas weekend, local commentators dryly noted that the civic authorities would do well to bring their over-enthusiastic officer to book.",
    ],
    sourceNote: "Monmouthshire Merlin, 31st December, 1842",
    sourceUrl: "https://newspapers.library.wales/view/3393843/3393846",
    illustration: {
      motif: "carols",
      accent: "#9c3b3b",
      caption:
        "A wakeful Christmas Eve and early morning in Monmouth, 1842, where caroling juveniles and band musicians share the snowy streets with carousing revelers and a pugilistic constable.",
      imageUrl: "/images/days/day-24.jpg",
    },
  },
];

export function getAdventDay(day: number): AdventDayContent | undefined {
  return ADVENT_DAYS.find((entry) => entry.day === day);
}
