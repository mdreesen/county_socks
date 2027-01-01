// One entry per service page. `body` is the page text as HTML.
// Give a service a `top` number (1 to 6) to show it on the home page.
export interface Service {
  title: string
  path: string
  summary: string
  topic: string
  department: string // slug from departments.ts
  keywords: string[] // extra words people might search for
  top?: number
  hint?: string
  action: { label: string, url: string }
  facts: { label: string, value: string }[]
  source: string
  body: string
}

export const services: Service[] = [
  {
    title: 'Check zoning or divide land',
    path: '/services/zoning-and-subdivisions',
    summary: 'Find out what you can build and how to split a parcel.',
    topic: 'Land and building',
    department: 'planning-zoning',
    keywords: ['build', 'building permit', 'subdivision', 'plat', 'floodplain', 'setback', 'lot', 'house', 'code'],
    top: 7,
    hint: 'Talk to a planner first',
    action: { label: 'Go to Planning and Zoning', url: 'https://flatheadcounty.gov/department-directory/planning-zoning' },
    facts: [
      { label: 'Where', value: '40 11th Street West, Suite 220, Kalispell' },
      { label: 'Major subdivision', value: 'Six or more lots' },
    ],
    source: 'https://flatheadcounty.gov/department-directory/planning-zoning',
    body: `
      <h2>Start with a call</h2>
      <p>Have your address or parcel number ready. A planner can tell you which zoning rules apply and which application you need.</p>
      <h2>Dividing land</h2>
      <p>A subdivision with six or more lots counts as major and has its own application.</p>
      <h2>Inside a city</h2>
      <p>Kalispell, Whitefish and Columbia Falls have their own city governments. If your land is inside city limits, call the city first.</p>
    `,
  },
  {
    title: 'Find a dump or recycling site',
    path: '/services/trash-and-recycling',
    summary: 'Drop off household trash. Most sites are open every day.',
    topic: 'Trash and recycling',
    department: 'solid-waste',
    keywords: ['garbage', 'landfill', 'green box', 'container site', 'junk', 'waste', 'couch', 'cardboard', 'refuse'],
    top: 3,
    hint: 'Most open every day, 8 to 5',
    action: { label: 'Open the county’s site map', url: 'https://flatheadcounty.gov/department-directory/waste/drop-off-locations' },
    facts: [
      { label: 'Hours', value: '8 am to 5 pm, most sites every day' },
      { label: 'Landfill', value: '4098 Highway 93 North, Kalispell' },
      { label: 'Large items', value: 'Landfill only' },
    ],
    source: 'https://flatheadcounty.gov/department-directory/waste/drop-off-locations',
    body: `
      <h2>Sites that take recycling</h2>
      <table>
      <thead>
      <tr>
      <th>Site</th>
      <th>Address</th>
      </tr>
      </thead>
      <tbody><tr>
      <td>Landfill</td>
      <td>4098 Highway 93 North, Kalispell</td>
      </tr>
      <tr>
      <td>Bigfork</td>
      <td>133 MT-83, Bigfork</td>
      </tr>
      <tr>
      <td>Columbia Falls</td>
      <td>1073 Best Way, Columbia Falls</td>
      </tr>
      <tr>
      <td>Creston</td>
      <td>121 Broeder Loop, Kalispell</td>
      </tr>
      <tr>
      <td>Lakeside</td>
      <td>150 Soren Lane, Lakeside</td>
      </tr>
      <tr>
      <td>Somers</td>
      <td>1085 Highway 82, Somers</td>
      </tr>
      </tbody></table>
      <h2>Sites for trash only</h2>
      <table>
      <thead>
      <tr>
      <th>Site</th>
      <th>Address</th>
      <th>Hours</th>
      </tr>
      </thead>
      <tbody><tr>
      <td>Coram</td>
      <td>9626 Highway 2 East</td>
      <td>Every day, 8 am to 5 pm</td>
      </tr>
      <tr>
      <td>Kila</td>
      <td>6705 Highway 2 West</td>
      <td>Every day, 8 am to 5 pm</td>
      </tr>
      <tr>
      <td>Olney</td>
      <td>6118 Highway 93 North</td>
      <td>8 am to 5 pm. Closed Tuesday and Wednesday.</td>
      </tr>
      <tr>
      <td>Essex</td>
      <td>14521 Highway 2 East</td>
      <td>9 am to 6 pm on Tuesday, Thursday and Sunday. Closed in winter, from January 6 until snow melts in May.</td>
      </tr>
      </tbody></table>
      <h2>What you can leave</h2>
      <p>Container sites take household trash only. Take furniture and other large items to the landfill. Businesses cannot use the county sites for recycling.</p>
      <h2>Holidays</h2>
      <p>Every site closes on New Year’s Day, Memorial Day, the Fourth of July, Labor Day, Thanksgiving and Christmas Day.</p>
    `,
  },
  {
    title: 'Find a library',
    path: '/services/library-branches',
    summary: 'Branches in Kalispell, Bigfork and Columbia Falls.',
    topic: 'Health and family',
    department: 'library',
    keywords: ['books', 'imagineif', 'computer', 'wifi'],
    action: { label: 'Go to the library page', url: 'https://flatheadcounty.gov/department-directory/library' },
    facts: [
      { label: 'Kalispell', value: '(406) 758-5820' },
      { label: 'Bigfork', value: '(406) 837-6976' },
      { label: 'Columbia Falls', value: '(406) 892-5919' },
    ],
    source: 'https://flatheadcounty.gov/department-directory/library',
    body: `
      <h2>Before you visit</h2>
      <p>Hours differ by branch. Call the branch or check the library page.</p>
    `,
  },
  {
    title: 'Get a burn permit',
    path: '/services/burn-permit',
    summary: 'You need a free permit, and you must activate it each day you burn.',
    topic: 'Land and building',
    department: 'environmental-health',
    keywords: ['fire', 'burning', 'slash', 'brush', 'yard waste', 'smoke', 'open burning', 'campfire'],
    top: 4,
    hint: 'Free, and activated each day',
    action: { label: 'Get or activate a permit', url: 'https://app.egovmt.com/burnpermit' },
    facts: [
      { label: 'Cost', value: 'Free' },
      { label: 'Good for', value: 'The calendar year' },
      { label: 'Activate by phone', value: '1-866-207-2577' },
      { label: 'Closed season', value: 'July through September' },
    ],
    source: 'https://flatheadcounty.gov/department-directory/health/environmental-health/air-quality-and-ventilation',
    body: `
      <h2>How it works</h2>
      <ol>
      <li>Get your permit online. Keep the permit number.</li>
      <li>On the day you want to burn, activate the permit online or call 1-866-207-2577.</li>
      <li>If the system will not activate it, do not burn. Air or fire conditions are poor that day.</li>
      </ol>
      <p>Lost your number? Call Environmental Health instead of applying again.</p>
      <h2>When you do not need one</h2>
      <p>Recreational campfires under 48 inches high and wide do not need a permit.</p>
      <h2>Inside city limits</h2>
      <p>Some cities do not allow open burning. Check with your local fire department first.</p>
    `,
  },
  {
    title: 'Get a marriage license',
    path: '/services/marriage-license',
    summary: 'Start online, then sign together at the Clerk of Court in Kalispell.',
    topic: 'Records and licenses',
    department: 'clerk-of-court',
    keywords: ['wedding', 'married', 'marry', 'certificate', 'spouse'],
    top: 5,
    hint: 'Start online, sign in person',
    action: { label: 'Start your application', url: 'https://flatheadcounty.gov/department-directory/clerk_of_court/marriage_application_start' },
    facts: [
      { label: 'Where', value: '920 South Main, Suite 300, Kalispell' },
      { label: 'Hours', value: 'Business days, 8 am to 4:30 pm' },
      { label: 'Fee', value: '$53, or $55.31 by card' },
    ],
    source: 'https://flatheadcounty.gov/department-directory/clerk_of_court/marriage_application_start',
    body: `
      <h2>What to bring</h2>
      <p>Each person needs proof of age, such as a driver license or birth certificate. You must both be single.</p>
      <h2>What happens</h2>
      <ol>
      <li>Fill out the application online.</li>
      <li>Go to the Clerk of Court together before the ceremony. Sign the application and pay the fee.</li>
      <li>Use the license within 180 days.</li>
      </ol>
      <h2>Copies</h2>
      <p>Certified copies cost $7 each after you return the signed license. For questions, call (406) 758-5659.</p>
    `,
  },
  {
    title: 'Get a vaccine',
    path: '/services/immunizations',
    summary: 'Walk in on Wednesdays or book an appointment.',
    topic: 'Health and family',
    department: 'community-health',
    keywords: ['shot', 'flu', 'immunization', 'clinic', 'health department', 'kids'],
    action: { label: 'See immunization services', url: 'https://flatheadcounty.gov/department-directory/health/community-health/immunizations' },
    facts: [
      { label: 'Walk-ins', value: 'Wednesdays' },
      { label: 'Other days', value: 'By appointment' },
    ],
    source: 'https://flatheadcounty.gov/department-directory/health/community-health/immunizations',
    body: `
      <h2>How to book</h2>
      <p>Book online or by phone with Community Health. You can walk in on Wednesdays.</p>
    `,
  },
  {
    title: 'Get help for an older adult',
    path: '/services/services-for-older-adults',
    summary: 'Talk to the Agency on Aging about local support.',
    topic: 'Health and family',
    department: 'aging',
    keywords: ['senior', 'elderly', 'caregiver', 'meals', 'medicare', 'ride'],
    action: { label: 'Go to the Agency on Aging', url: 'https://flatheadcounty.gov/department-directory/agency-aging' },
    facts: [
      { label: 'Visits', value: 'Call ahead for an appointment' },
    ],
    source: 'https://flatheadcounty.gov/department-directory/agency-aging',
    body: `
      <h2>Start with a call</h2>
      <p>Tell the staff what is going on. They can explain what is available and set up an appointment.</p>
    `,
  },
  {
    title: 'Look up maps and parcels',
    path: '/services/maps-and-parcels',
    summary: 'Find county maps and property information.',
    topic: 'Land and building',
    department: 'gis',
    keywords: ['gis', 'parcel', 'property line', 'boundary', 'owner', 'address'],
    action: { label: 'Go to county maps', url: 'https://flatheadcounty.gov/department-directory/geographic-information-systems' },
    facts: [
      { label: 'Department', value: 'Geographic Information Systems' },
    ],
    source: 'https://flatheadcounty.gov/department-directory/geographic-information-systems',
    body: `
      <h2>What you can find</h2>
      <p>Use county maps to look up a property or find a county facility. Call the map staff if you need data or cannot find what you want.</p>
      <h2>Tax details for a parcel</h2>
      <p>Use the property tax search to see the bill for a parcel.</p>
    `,
  },
  {
    title: 'Order a birth or death certificate',
    path: '/services/birth-and-death-certificates',
    summary: 'Apply through the Clerk and Recorder with a valid ID.',
    topic: 'Records and licenses',
    department: 'clerk-recorder',
    keywords: ['vital records', 'born', 'died', 'certified copy'],
    action: { label: 'Go to the Clerk and Recorder', url: 'https://flatheadcounty.gov/department-directory/clerk-and-recorder' },
    facts: [
      { label: 'Where', value: '800 South Main, Kalispell' },
      { label: 'Bring', value: 'Valid ID' },
    ],
    source: 'https://flatheadcounty.gov/department-directory/clerk-and-recorder',
    body: `
      <h2>How to apply</h2>
      <p>Bring a valid ID to the Clerk and Recorder. You need one for either an informational or a certified copy.</p>
      <h2>Marriage and divorce records</h2>
      <p>The Clerk of Court keeps those, at 920 South Main.</p>
    `,
  },
  {
    title: 'Pay property tax',
    path: '/services/pay-property-tax',
    summary: 'Pay online, by mail or in person. Bills are split into two halves.',
    topic: 'Property and taxes',
    department: 'treasurer',
    keywords: ['taxes', 'bill', 'house', 'land', 'mobile home', 'installment', 'delinquent', 'late', 'escrow', 'echeck'],
    top: 1,
    hint: 'Due November 30 and May 31',
    action: { label: 'Look up your bill and pay', url: 'https://flatheadcounty.gov/department-directory/treasurer/property-tax' },
    facts: [
      { label: 'First half due', value: 'November 30' },
      { label: 'Second half due', value: 'May 31' },
      { label: 'Card fee', value: '3%' },
      { label: 'eCheck fee', value: 'None' },
    ],
    source: 'https://flatheadcounty.gov/department-directory/treasurer/property-tax',
    body: `
      <h2>Ways to pay</h2>
      <ul>
      <li><strong>Online.</strong> An eCheck costs nothing extra. Debit and credit cards add 3%.</li>
      <li><strong>By mail.</strong> Send a check to Flathead County Treasurer, 290 A North Main, Kalispell, MT 59901.</li>
      <li><strong>In person.</strong> Visit the Treasurer at the same address.</li>
      </ul>
      <p>The county does not take payments over the phone.</p>
      <h2>When it is due</h2>
      <p>If a due date lands on a weekend or holiday, you have until the next business day. Mobile homes run the other way round: the first half is due May 31 and the second half November 30.</p>
      <h2>If you pay late</h2>
      <p>The county adds a one-time 2% penalty, plus interest of 5/6 of 1% each month. Call for the exact amount before you mail a late payment.</p>
      <h2>If you need to spread it out</h2>
      <p>You can ask to pay for your primary home in seven monthly payments between November 30 and May 31. Apply by September 30 of the tax year.</p>
      <h2>If you disagree with the value</h2>
      <p>The Montana Department of Revenue sets property values. The county only bills and collects. Call the department at (406) 758-5700, or ask whether you qualify for the homestead or long-term rental exemption.</p>
    `,
  },
  {
    title: 'Register to vote',
    path: '/services/register-to-vote',
    summary: 'Register by form at least 30 days ahead, or in person up to election day.',
    topic: 'Voting',
    department: 'elections',
    keywords: ['election', 'ballot', 'absentee', 'voter', 'polling'],
    top: 6,
    hint: 'In person, up to election day',
    action: { label: 'Go to the Election Department', url: 'https://flatheadcounty.gov/department-directory/election' },
    facts: [
      { label: 'Where', value: '290 B North Main, Kalispell' },
      { label: 'Hours', value: 'Mon to Fri, 8 am to 5 pm' },
      { label: 'By form', value: '30 days before the election' },
    ],
    source: 'https://flatheadcounty.gov/department-directory/election',
    body: `
      <h2>Regular registration</h2>
      <p>Fill out a registration form and get it postmarked or delivered at least 30 days before the election. You can also register when you get or renew your driver license.</p>
      <h2>Missed the deadline?</h2>
      <p>Go to the Election Department in person. You can register there up to and including election day, and the staff will give you a ballot.</p>
    `,
  },
  {
    title: 'Renew vehicle tabs',
    path: '/services/renew-vehicle-registration',
    summary: 'Renew online, by mail, at the drop box or at the counter.',
    topic: 'Vehicles',
    department: 'motor-vehicles',
    keywords: ['car', 'truck', 'registration', 'plates', 'license plate', 'dmv', 'trailer', 'boat', 'sticker', 'decal'],
    top: 2,
    hint: 'Online, by mail or drop box',
    action: { label: 'Renew your registration', url: 'https://flatheadcounty.gov/department-directory/treasurer/motor-vehicles' },
    facts: [
      { label: 'Office', value: '290 A North Main, Kalispell' },
      { label: 'Counter hours', value: 'Mon to Fri, 8 am to 4:30 pm' },
      { label: 'Return postage', value: '$1.00' },
    ],
    source: 'https://flatheadcounty.gov/department-directory/treasurer/motor-vehicles',
    body: `
      <h2>Ways to renew</h2>
      <ul>
      <li><strong>Online.</strong> Follow the renewal link on the Motor Vehicles page.</li>
      <li><strong>Drop box.</strong> Leave your renewal in the black box to the right of the information window. It comes back to you by mail.</li>
      <li><strong>By mail.</strong> Include $1.00 for return postage. Without it, the office renews your tabs but holds them at the window for pickup.</li>
      <li><strong>In person.</strong> Use the Motor Vehicles counter.</li>
      </ul>
      <h2>Driver licenses are separate</h2>
      <p>The state issues driver licenses. The county handles registration, plates and titles.</p>
    `,
  },
  {
    title: 'Report a lost or found pet',
    path: '/services/lost-or-found-pet',
    summary: 'Contact the county Animal Shelter.',
    topic: 'Animals',
    department: 'animal-shelter',
    keywords: ['dog', 'cat', 'stray', 'adopt', 'animal control', 'bite'],
    top: 8,
    hint: 'Call the Animal Shelter',
    action: { label: 'See lost and found pets', url: 'https://flatheadcounty.gov/department-directory/animal/lost-found-pets' },
    facts: [
      { label: 'Where', value: '225 Cemetery Road, Kalispell' },
      { label: 'Visits', value: 'By appointment' },
      { label: 'Animal Control', value: '(406) 758-5610, option 1' },
    ],
    source: 'https://flatheadcounty.gov/department-directory/animal',
    body: `
      <h2>If you lost a pet</h2>
      <p>Call the shelter and check its lost and found page. If nobody answers, leave a voicemail.</p>
      <h2>If an animal is in danger or a threat</h2>
      <p>Call Animal Control through Sheriff’s Dispatch at (406) 758-5610 and press 1.</p>
      <h2>Visiting hours</h2>
      <p>Tuesday to Friday, noon to 5 pm. Saturday, 11 am to 4 pm. Make an appointment first.</p>
    `,
  },
  {
    title: 'Title a vehicle',
    path: '/services/title-a-vehicle',
    summary: 'Put a vehicle in your name or bring in an out-of-state title.',
    topic: 'Vehicles',
    department: 'motor-vehicles',
    keywords: ['bought a car', 'sell car', 'new resident', 'moved to montana', 'llc', 'transfer', 'plates', 'dmv'],
    action: { label: 'See title requirements', url: 'https://flatheadcounty.gov/department-directory/treasurer/motor-vehicles' },
    facts: [
      { label: 'Office', value: '290 A North Main, Kalispell' },
      { label: 'Counter hours', value: 'Mon to Fri, 8 am to 4:30 pm' },
      { label: 'Out-of-state LLC titles', value: 'MVD Express, 406-371-2000' },
    ],
    source: 'https://flatheadcounty.gov/department-directory/treasurer/motor-vehicles',
    body: `
      <h2>Before you go</h2>
      <p>Bring one proof that you live here: a current Montana driver license or state ID, or proof that you own property in the county. If you use property, title the vehicle in the same name.</p>
      <p>No ID or property? Bring two of these with your name and local address: a utility bill, paystub, Social Security or retirement check, or credit card statement. Leases and bank statements do not count.</p>
      <p>Call the office to check which papers you need, especially for an out-of-state title.</p>
      <h2>Vehicles owned by an out-of-state LLC</h2>
      <p>The county does not process these titles. Use a state-approved agent, such as MVD Express.</p>
    `,
  },
]
