export const claims = {
  E1: {
    text: 'Choking is a leading cause of death in infants and children. Most who die are under 5, and two-thirds are babies under 1',
    label: 'AAP parent site',
    url: 'https://www.healthychildren.org/English/health-issues/injuries-emergencies/Pages/Choking-Prevention.aspx',
  },
  E2: {
    text: '184 US children died in 2017 after objects (not food) blocked their airway',
    label: 'JAMA 2019',
    url: 'https://jamanetwork.com/journals/jama/fullarticle/10.1001/jama.2019.15375',
  },
  E3: {
    text: '23% of deaths from small objects involved things that passed the official test',
    label: 'Laryngoscope 2008',
    url: 'https://pubmed.ncbi.nlm.nih.gov/18641523',
  },
  E4: {
    text: 'Researchers proposed a stricter ring: 38.1 mm for ordinary objects and 44.5 mm for round ones',
    label: 'Laryngoscope 2008',
    url: 'https://pubmed.ncbi.nlm.nih.gov/18641523',
  },
  E5: {
    text: 'They estimated that a stricter standard could prevent over one-fifth of these injuries and deaths',
    label: 'Laryngoscope 2008',
    url: 'https://pubmed.ncbi.nlm.nih.gov/18641523',
  },
  E6: {
    text: 'CT scans: from the front teeth to the back of the hard palate, children under 3 measured 33.8 to 45.8 mm. The official tube is 31.75 mm wide and was developed from cadaver and accident data',
    label: 'Laryngoscope 2019',
    url: 'https://pubmed.ncbi.nlm.nih.gov/30284274/',
  },
  E7: {
    text: 'The official test tube is 31.7 mm wide and 25.4 to 57.1 mm deep',
    label: 'Health Canada',
    url: 'https://www.canada.ca/en/health-canada/services/consumer-product-safety/reports-publications/industry-professionals/industry-guide-safety-requirements-children-toys-related-products-summary/guidance-document.html',
  },
  E8: {
    text: 'In the US, a ball for under-3s must not pass through a 44.4 mm hole',
    label: 'US rule',
    url: 'https://www.law.cornell.edu/cfr/text/16/1500.18',
  },
  E9: {
    text: "In 2025, a five-year-old US boy died after choking on a one-inch rubber ball, and an 18-month-old girl died with a doll's shoe in her airway",
    label: 'US safety agency report, October 2026',
    url: 'https://www.cpsc.gov/s3fs-public/Toy_Related-Deaths-and-Injuries_2025-final.pdf',
  },
  E10: {
    text: 'Nearly 43,000 US children under 6 went to emergency rooms in 2015 after swallowing objects, about double 1995. Coins were 62%, toys 10%, jewellery 7%, batteries 7%',
    label: "Nationwide Children's",
    url: 'https://www.nationwidechildrens.org/newsroom/news-releases/2019/04/foreign-body-ingestions-study',
  },
  E11: {
    text: 'In our count, 51 of 576 US product recalls in 2026 mention choking or small parts',
    label: 'official recall service',
    url: 'https://www.saferproducts.gov/RestWebServices/Recall?format=json&RecallDateStart=2026-01-01',
  },
  E12: {
    text: "In a South Indian hospital study, groundnuts were the most common object removed from children's airways",
    label: 'Study, 2025',
    url: 'https://link.springer.com/article/10.1007/s42804-025-00277-9',
  },
  E13: {
    text: 'Cut food for young children into pieces no larger than half an inch',
    label: 'AAP parent site',
    url: 'https://www.healthychildren.org/English/health-issues/injuries-emergencies/Pages/Choking-Prevention.aspx',
  },
} as const

export const explanation = {
 text: 'It fits the stricter ring that researchers proposed. The official test is smaller, and 23% of deaths from small objects involved things that passed it.',
 url:claims.E3.url, label:claims.E3.label
}
export const dangers={
 Battery:{text:"Dangerous at any size. A swallowed button battery can burn a child's throat in as little as two hours.",urgent:'Swallowed? Get emergency care now.',after:'Keep these devices away unless the battery door has a screw.',url:'https://www.cpsc.gov/Safety-Education/Safety-Education-Centers/Button-Cell-Coin-Battery-Information-Center'},
 Magnet:{text:'Two swallowed magnets can pull together inside the body.',urgent:'Swallowed? Get medical help now.',url:'https://www.cpsc.gov/Safety-Education/Safety-Education-Centers/Magnets'},
 Balloon:{text:'The ring cannot judge a balloon. It moulds to the throat. Keep empty balloons away from children under 8. Throw broken pieces away at once.',url:'https://www.cpsc.gov/s3fs-public/5087.pdf'},
 'Water beads':{text:'They keep growing inside the body. Remove them from homes with children.',urgent:'Swallowed? Get medical help now.',url:'https://www.cpsc.gov/Safety-Education/Safety-Education-Centers/Water-Beads-Information-Center'},
 Food:{text:'Cut it to this size or smaller',after:'Under 4: no nuts, popcorn or hard sweets. Chop grapes and hot dogs into tiny pieces.',url:claims.E13.url},
}
export const emergency={
 title:'Cannot cry, cough or breathe? Shout for help. Have someone call emergency now.',
 steps:[
 ['Baby under 1','5 back blows, then 5 chest thrusts with the heel of one hand. Repeat.'],
 ['Child over 1','5 back blows, then 5 thrusts above the belly button. Repeat.'],
 ['Goes limp','start CPR, and call if nobody has.'],
 ],
 warning:'Do not put a finger in the mouth unless you can see the object.',
 calls:[['112','India, Europe'],['911','Canada, US'],['999','UK']],
 sources:[['American Heart Association, 2025','https://newsroom.heart.org/news/updated-cpr-guidelines-tackle-choking-response-opioid-related-emergencies-and-a-revised-chain-of-survival'],['Red Cross','https://www.redcross.org/take-a-class/resources/learn-first-aid/infant-choking']]
} as const
export const demoSources={
 Coin:'https://www.usmint.gov/learn/coins-and-medals/circulating-coins/dime/',
 'Golf ball':'https://www.usga.org/equipment-standards/equipment-rules-2019/equipment-rules/part-4-rule-4.html',
 'Small brick':'https://www.brickowl.com/help/lego-size-chart',
 Crayon:'https://www.crayola.com/faqs/where-can-i-buy-crayola-crayons-in-bulk-and-individual-single-colors-sizes-in-the-u-s-faq',
 Grape:'https://en.greekcompany.pl/grapes/',
 'Large block':'https://www.pk-pro.de/PK-Wooden-Display-Cube-60x60x60mm',
}
