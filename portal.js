let accounts = [
  { email: 'customer@avwcleaning.co.uk', password: 'customer123', role: 'customer', firstName: 'Priya', lastName: 'Singh', name: 'Priya Singh', customerId: 1 },
  { email: 'cleaner@avwcleaning.co.uk', password: 'cleaner123', role: 'cleaner', firstName: 'Maya', lastName: 'Reed', name: 'Maya Reed', cleanerId: 1 },
  { email: 'manager@avwcleaning.co.uk', password: 'manager123', role: 'manager', firstName: 'Alex', lastName: 'Morgan', name: 'Alex Morgan' },
  { email: 'admin@avwcleaning.co.uk', password: 'admin123', role: 'admin', firstName: 'Sam', lastName: 'Taylor', name: 'Sam Taylor' },
];

const londonBoroughs = [
  'Barking and Dagenham', 'Barnet', 'Bexley', 'Brent', 'Bromley', 'Camden', 'Croydon', 'Ealing',
  'Enfield', 'Greenwich', 'Hackney', 'Hammersmith and Fulham', 'Haringey', 'Harrow', 'Havering',
  'Hillingdon', 'Hounslow', 'Islington', 'Kensington and Chelsea', 'Kingston upon Thames',
  'Lambeth', 'Lewisham', 'Merton', 'Newham', 'Redbridge', 'Richmond upon Thames', 'Southwark',
  'Sutton', 'Tower Hamlets', 'Waltham Forest', 'Wandsworth', 'Westminster',
];

const ukCounties = [
  'Aberdeen City', 'Aberdeenshire', 'Anglesey', 'Angus', 'Antrim', 'Argyll and Bute', 'Armagh',
  'Bedfordshire', 'Berkshire', 'Blaenau Gwent', 'Bridgend', 'Bristol', 'Buckinghamshire',
  'Caerphilly', 'Cambridgeshire', 'Cardiff', 'Carmarthenshire', 'Ceredigion', 'Cheshire',
  'City of Edinburgh', 'City of London', 'Clackmannanshire', 'Conwy', 'Cornwall', 'County Down',
  'County Durham', 'County Fermanagh', 'County Londonderry', 'County Tyrone', 'Cumbria',
  'Denbighshire', 'Derbyshire', 'Devon', 'Dorset', 'Dumfries and Galloway', 'Dundee City',
  'East Ayrshire', 'East Dunbartonshire', 'East Lothian', 'East Renfrewshire',
  'East Riding of Yorkshire', 'East Sussex', 'Essex', 'Falkirk', 'Fife', 'Flintshire',
  'Glasgow City', 'Gloucestershire', 'Greater London', 'Greater Manchester', 'Gwynedd',
  'Hampshire', 'Herefordshire', 'Hertfordshire', 'Highland', 'Inverclyde', 'Isle of Wight',
  'Kent', 'Lancashire', 'Leicestershire', 'Lincolnshire', 'Merseyside', 'Merthyr Tydfil',
  'Midlothian', 'Monmouthshire', 'Moray', 'Neath Port Talbot', 'Newport', 'Norfolk',
  'North Ayrshire', 'North Lanarkshire', 'North Yorkshire', 'Northamptonshire',
  'Northumberland', 'Nottinghamshire', 'Orkney', 'Oxfordshire', 'Pembrokeshire',
  'Perth and Kinross', 'Powys', 'Renfrewshire', 'Rhondda Cynon Taf', 'Rutland',
  'Scottish Borders', 'Shetland', 'Shropshire', 'Somerset', 'South Ayrshire',
  'South Lanarkshire', 'South Yorkshire', 'Staffordshire', 'Stirling', 'Suffolk', 'Surrey',
  'Swansea', 'Torfaen', 'Tyne and Wear', 'Vale of Glamorgan', 'Warwickshire',
  'West Dunbartonshire', 'West Lothian', 'West Midlands', 'West Sussex', 'West Yorkshire',
  'Western Isles', 'Wiltshire', 'Worcestershire', 'Wrexham',
];

const addressTypes = ['Home', 'Work', 'Billing', 'Rental property', 'Commercial property', 'Other'];

let jobServices = [
  { id: 1, name: 'Regular Domestic Cleaning', estimatedMinutes: 120 },
  { id: 2, name: 'Deep Cleaning', estimatedMinutes: 240 },
  { id: 3, name: 'End of Tenancy', estimatedMinutes: 360 },
  { id: 4, name: 'Commercial Cleaning', estimatedMinutes: 180 },
  { id: 5, name: 'After Builders Cleaning', estimatedMinutes: 300 },
  { id: 6, name: 'Carpet & Upholstery', estimatedMinutes: 150 },
];

const postcodeAreas = {
  E: 'Tower Hamlets',
  EC: 'Islington',
  N: 'Barnet',
  NW: 'Camden',
  SE: 'Southwark',
  SW: 'Wandsworth',
  W: 'Ealing',
  WC: 'Westminster',
  BR: 'Bromley',
  CR: 'Croydon',
  EN: 'Enfield',
  HA: 'Harrow',
  IG: 'Redbridge',
  KT: 'Kingston upon Thames',
  RM: 'Havering',
  SM: 'Sutton',
  TW: 'Richmond upon Thames',
  UB: 'Hillingdon',
};

const cleaners = [
  {
    id: 1,
    active: true,
    firstName: 'Maya',
    lastName: 'Reed',
    phone: '07555 100 201',
    email: 'cleaner@avwcleaning.co.uk',
    address: '18 Green Lane, London E2 8AA',
    startDate: '2026-01-08',
    terminationDate: '',
    photo: 'MR',
    boroughs: ['Tower Hamlets', 'Hackney', 'Islington'],
    services: ['Regular Domestic Cleaning', 'Deep Cleaning', 'End of Tenancy'],
    score: 4.9,
    workingDays: [1, 2, 3, 4, 5],
    unavailable: ['2026-07-14', '2026-07-27', '2026-08-04', '2026-09-16'],
    availableOverrides: [],
  },
  {
    id: 2,
    active: true,
    firstName: 'Daniel',
    lastName: 'Brooks',
    phone: '07555 100 202',
    email: 'daniel@avwcleaning.co.uk',
    address: '44 North Road, London SW12 9TT',
    startDate: '2026-02-14',
    terminationDate: '',
    photo: 'DB',
    boroughs: ['Wandsworth', 'Lambeth', 'Merton'],
    services: ['Commercial Cleaning', 'Regular Domestic Cleaning', 'Carpet & Upholstery'],
    score: 4.7,
    workingDays: [1, 2, 3, 4, 5, 6],
    unavailable: ['2026-07-16', '2026-08-20', '2026-10-05'],
    availableOverrides: [],
  },
  {
    id: 3,
    active: true,
    firstName: 'Leah',
    lastName: 'Patel',
    phone: '07555 100 203',
    email: 'leah@avwcleaning.co.uk',
    address: '9 Station Road, Croydon CR0 2RB',
    startDate: '2026-03-20',
    terminationDate: '',
    photo: 'LP',
    boroughs: ['Croydon', 'Bromley', 'Sutton'],
    services: ['After Builders Cleaning', 'End of Tenancy', 'Deep Cleaning'],
    score: 4.8,
    workingDays: [1, 2, 3, 4, 5],
    unavailable: ['2026-07-22', '2026-08-13'],
    availableOverrides: [],
  },
  {
    id: 4,
    active: false,
    firstName: 'Owen',
    lastName: 'Clark',
    phone: '07555 100 204',
    email: 'owen@avwcleaning.co.uk',
    address: '73 Park Avenue, London N10 1AB',
    startDate: '2025-09-01',
    terminationDate: '2026-06-30',
    photo: 'OC',
    boroughs: ['Barnet', 'Haringey', 'Enfield'],
    services: ['Regular Domestic Cleaning', 'Commercial Cleaning'],
    score: 4.4,
    workingDays: [2, 3, 4],
    unavailable: [],
    availableOverrides: [],
  },
];

let customers = [
  {
    id: 1,
    active: true,
    email: 'customer@avwcleaning.co.uk',
    firstName: 'Priya',
    lastName: 'Singh',
    phone: '07555 200 301',
  },
];

let customerAddresses = [
  {
    id: 1,
    customerId: 1,
    nameOrNumber: '22',
    addressLine1: 'River Street',
    addressLine2: '',
    addressLine3: '',
    townCity: 'London',
    county: 'Greater London',
    postcode: 'E1 6AN',
    specialInstructions: '',
    addressType: 'Home',
  },
  {
    id: 2,
    customerId: 1,
    nameOrNumber: '5',
    addressLine1: 'Grove Road',
    addressLine2: '',
    addressLine3: '',
    townCity: 'London',
    county: 'Greater London',
    postcode: 'E2 7AA',
    specialInstructions: '',
    addressType: 'Rental property',
  },
  {
    id: 3,
    customerId: 1,
    nameOrNumber: '14',
    addressLine1: 'Old Street',
    addressLine2: '',
    addressLine3: '',
    townCity: 'London',
    county: 'Greater London',
    postcode: 'E1 8AA',
    specialInstructions: '',
    addressType: 'Home',
  },
];

let cleans = [
  {
    id: 1001,
    customerEmail: 'customer@avwcleaning.co.uk',
    customerName: 'Priya Singh',
    service: 'Regular Domestic Cleaning',
    estimatedMinutes: 120,
    address: '22 River Street, London E1 6AN',
    addressId: 1,
    postcode: 'E1 6AN',
    area: 'Tower Hamlets',
    preferredTime: '2026-07-15T09:00',
    status: 'Pending',
    cleanerId: 1,
    requestedAt: '2026-07-06T10:15',
  },
  {
    id: 1002,
    customerEmail: 'customer@avwcleaning.co.uk',
    customerName: 'Priya Singh',
    service: 'Deep Cleaning',
    estimatedMinutes: 240,
    address: '22 River Street, London E1 6AN',
    addressId: 1,
    postcode: 'E1 6AN',
    area: 'Tower Hamlets',
    preferredTime: '2026-07-26T13:00',
    status: 'Upcoming',
    cleanerId: 1,
    requestedAt: '2026-07-01T12:20',
  },
  {
    id: 1003,
    customerEmail: 'customer@avwcleaning.co.uk',
    customerName: 'Priya Singh',
    service: 'End of Tenancy',
    estimatedMinutes: 360,
    address: '5 Grove Road, London E2 7AA',
    addressId: 2,
    postcode: 'E2 7AA',
    area: 'Tower Hamlets',
    preferredTime: '2026-06-18T11:00',
    status: 'Completed',
    cleanerId: 1,
    requestedAt: '2026-06-01T09:35',
    completedAt: '2026-06-18T15:00',
    review: 'Excellent finish and very friendly.',
    reviewSubmittedAt: '2026-07-05T12:00',
    reviewStatus: 'approved',
    score: 10,
    customerMedia: { photos: [], videos: [] },
  },
  {
    id: 1004,
    customerEmail: 'customer@avwcleaning.co.uk',
    customerName: 'Priya Singh',
    service: 'Regular Domestic Cleaning',
    estimatedMinutes: 120,
    address: '14 Old Street, London E1 8AA',
    addressId: 3,
    postcode: 'E1 8AA',
    area: 'Tower Hamlets',
    preferredTime: '2026-07-31T10:00',
    status: 'Upcoming',
    cleanerId: 1,
    requestedAt: '2026-07-02T11:10',
    media: { beforePhotos: [], beforeVideos: [], afterPhotos: [], afterVideos: [] },
  },
  {
    id: 1005,
    customerEmail: 'customer@avwcleaning.co.uk',
    customerName: 'Priya Singh',
    service: 'Regular Domestic Cleaning',
    estimatedMinutes: 120,
    address: '22 River Street, London E1 6AN',
    addressId: 1,
    postcode: 'E1 6AN',
    area: 'Tower Hamlets',
    preferredTime: '2026-07-06T09:00',
    status: 'Upcoming',
    cleanerId: 1,
    requestedAt: '2026-07-03T09:10',
    media: { beforePhotos: [], beforeVideos: [], afterPhotos: [], afterVideos: [] },
  },
  {
    id: 1006,
    customerEmail: 'customer@avwcleaning.co.uk',
    customerName: 'Priya Singh',
    service: 'Deep Cleaning',
    estimatedMinutes: 240,
    address: '5 Grove Road, London E2 7AA',
    addressId: 2,
    postcode: 'E2 7AA',
    area: 'Tower Hamlets',
    preferredTime: '2026-07-07T10:00',
    status: 'Upcoming',
    cleanerId: 1,
    requestedAt: '2026-07-03T09:20',
    media: { beforePhotos: [], beforeVideos: [], afterPhotos: [], afterVideos: [] },
  },
  {
    id: 1007,
    customerEmail: 'customer@avwcleaning.co.uk',
    customerName: 'Priya Singh',
    service: 'Commercial Cleaning',
    estimatedMinutes: 180,
    address: '14 Old Street, London E1 8AA',
    addressId: 3,
    postcode: 'E1 8AA',
    area: 'Tower Hamlets',
    preferredTime: '2026-07-08T13:00',
    status: 'Upcoming',
    cleanerId: 1,
    requestedAt: '2026-07-03T09:30',
    media: { beforePhotos: [], beforeVideos: [], afterPhotos: [], afterVideos: [] },
  },
  {
    id: 1008,
    customerEmail: 'customer@avwcleaning.co.uk',
    customerName: 'Priya Singh',
    service: 'End of Tenancy',
    estimatedMinutes: 360,
    address: '22 River Street, London E1 6AN',
    addressId: 1,
    postcode: 'E1 6AN',
    area: 'Tower Hamlets',
    preferredTime: '2026-07-09T08:30',
    status: 'Upcoming',
    cleanerId: 1,
    requestedAt: '2026-07-03T09:40',
    media: { beforePhotos: [], beforeVideos: [], afterPhotos: [], afterVideos: [] },
  },
  {
    id: 1009,
    customerEmail: 'customer@avwcleaning.co.uk',
    customerName: 'Priya Singh',
    service: 'Regular Domestic Cleaning',
    estimatedMinutes: 120,
    address: '22 River Street, London E1 6AN',
    addressId: 1,
    postcode: 'E1 6AN',
    area: 'Tower Hamlets',
    preferredTime: '2026-07-10T08:00',
    status: 'Today',
    cleanerId: 1,
    requestedAt: '2026-07-03T09:50',
    media: { beforePhotos: [], beforeVideos: [], afterPhotos: [], afterVideos: [] },
  },
  {
    id: 1010,
    customerEmail: 'customer@avwcleaning.co.uk',
    customerName: 'Priya Singh',
    service: 'Deep Cleaning',
    estimatedMinutes: 240,
    address: '5 Grove Road, London E2 7AA',
    addressId: 2,
    postcode: 'E2 7AA',
    area: 'Tower Hamlets',
    preferredTime: '2026-07-10T11:30',
    status: 'Today',
    cleanerId: 1,
    requestedAt: '2026-07-03T10:00',
    media: { beforePhotos: [], beforeVideos: [], afterPhotos: [], afterVideos: [] },
  },
  {
    id: 1011,
    customerEmail: 'customer@avwcleaning.co.uk',
    customerName: 'Priya Singh',
    service: 'Regular Domestic Cleaning',
    estimatedMinutes: 120,
    address: '14 Old Street, London E1 8AA',
    addressId: 3,
    postcode: 'E1 8AA',
    area: 'Tower Hamlets',
    preferredTime: '2026-07-10T16:00',
    status: 'Today',
    cleanerId: 1,
    requestedAt: '2026-07-03T10:10',
    media: { beforePhotos: [], beforeVideos: [], afterPhotos: [], afterVideos: [] },
  },
];

const offers = [
  { title: '10% off your next deep clean', expires: '2026-08-31', detail: 'Available for returning customers.' },
  { title: 'Free oven add-on', expires: '2026-07-31', detail: 'Add to any end of tenancy booking.' },
];

let notifications = [];
let errorLogs = [];
let currentUser;
let selectedCalendarDay = '';
let scheduleBoardStartDate = '';
let lastUserTask = 'Page load';

const storageKey = 'avw-cleaning-portal-state-v1';

const mergeBy = (seedItems, savedItems, key) => {
  if (!Array.isArray(savedItems)) return seedItems;
  const savedByKey = new Map(savedItems.map((item) => [item[key], item]));
  const merged = seedItems.map((item) => savedByKey.get(item[key]) || item);
  savedItems.forEach((item) => {
    if (!merged.some((existing) => existing[key] === item[key])) merged.push(item);
  });
  return merged;
};

const replaceArray = (target, items) => {
  target.splice(0, target.length, ...items);
};

const hydrateState = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || 'null');
    if (!saved) return;
    accounts = mergeBy(accounts, saved.accounts, 'email');
    jobServices = mergeBy(jobServices, saved.jobServices, 'id');
    replaceArray(cleaners, mergeBy(cleaners, saved.cleaners, 'id'));
    customers = mergeBy(customers, saved.customers, 'id');
    customerAddresses = mergeBy(customerAddresses, saved.customerAddresses, 'id');
    cleans = mergeBy(cleans, saved.cleans, 'id');
    notifications = Array.isArray(saved.notifications) ? saved.notifications : notifications;
    notifications = notifications.map((notification, index) => ({
      id: notification.id || `${notification.createdAt || 'saved'}-${index + 1}`,
      type: notification.type || 'Email',
      text: notification.text || notification.body || '',
      ...notification,
    }));
    errorLogs = Array.isArray(saved.errorLogs) ? saved.errorLogs : errorLogs;
  } catch (error) {
    console.warn('Unable to load AVW Cleaning portal state', error);
  }
};

const saveState = () => {
  try {
    localStorage.setItem(storageKey, JSON.stringify({
      accounts,
      jobServices,
      cleaners,
      customers,
      customerAddresses,
      cleans,
      notifications,
      errorLogs,
      currentUserEmail: currentUser?.email || '',
      savedAt: new Date().toISOString(),
    }));
  } catch (error) {
    console.warn('Unable to save AVW Cleaning portal state', error);
  }
};

const queueStateSave = () => window.setTimeout(saveState, 0);

hydrateState();

const actionTaskLabels = {
  'accept-clean': 'accept clean',
  'add-address-row': 'add address row',
  'add-job-service': 'open create job service form',
  'admin-notifications': 'open notification log',
  'admin-users': 'open admin users',
  'approve-review': 'approve review',
  'back-cleaner-scheduled': 'return to upcoming jobs',
  'book-clean': 'book a job',
  'booking-done': 'finish booking confirmation',
  'calendar-day': 'open calendar day',
  'cancel-clean': 'cancel clean',
  'cancel-reassign': 'cancel reassign job',
  'cancel-status-dialog': 'cancel job status update',
  'cleaner-calendar': 'open cleaner calendar',
  'cleaner-new': 'open new cleans',
  'cleaner-reviews': 'open cleaner reviews',
  'cleaner-scheduled': 'open upcoming jobs',
  'complete-clean': 'complete clean',
  'confirm-clean-status': 'confirm job status update',
  dashboard: 'open dashboard',
  'inactive-cleaners': 'show inactive cleaners',
  'manager-cleaners': 'open cleaners',
  'manager-customers': 'open customers',
  'manager-new': 'open new cleans',
  'manager-completed': 'open completed jobs',
  'manager-reviews': 'open all reviews',
  'manager-schedule-board': 'open schedule board',
  'manager-services': 'open job services',
  'manager-upcoming': 'open upcoming cleans',
  'new-cleaner': 'create cleaner',
  'new-customer': 'create customer',
  'new-user': 'create user',
  'open-cleaner': 'open cleaner profile',
  'open-cleaner-job': 'open cleaner job',
  'open-customer-clean': 'open customer clean',
  'open-customer-profile': 'open customer profile',
  'open-en-route': 'set job en route',
  'open-in-progress': 'set job in progress',
  'open-reassign': 'reassign job',
  'open-schedule-cleaner-calendar': 'open cleaner calendar from schedule board',
  'reject-clean': 'reject clean',
  'reject-review': 'reject review',
  'remove-address-row': 'remove address',
  'save-clean-time': 'change clean time',
  'save-job-service': 'save job service',
  'save-reassign': 'save reassign job',
  'save-review-edit': 'save review edit',
  'save-user': 'save user',
  'schedule-board-range': 'change schedule board range',
  'schedule-board-shift': 'move schedule board date range',
  'set-working-date': 'change cleaner availability',
  'show-forgot-password': 'open forgot password',
  'show-login': 'open login form',
  'show-register': 'open create account form',
  'toggle-customer-active': 'activate or deactivate customer',
};

const formTaskLabels = {
  'booking-form': 'book a job',
  'customer-profile-form': 'save customer profile',
  'customer-review-form': 'submit customer review',
  'forgot-password-form': 'request password reset',
  'login-form': 'log in',
  'new-cleaner-form': 'create cleaner',
  'new-customer-form': 'create customer',
  'new-job-service-form': 'create job service',
  'new-user-form': 'create user',
  'reset-cleaner-password-form': 'reset cleaner password',
  'reset-customer-password-form': 'reset customer password',
  'self-register-form': 'create customer account',
};

const describeUserTask = (event) => {
  const actionTarget = event.target.closest?.('[data-action]');
  const action = actionTarget?.dataset.action;
  if (action) {
    const id = actionTarget.dataset.id ? ` #${actionTarget.dataset.id}` : '';
    return `${actionTaskLabels[action] || action}${id}`;
  }
  const form = event.target.closest?.('form');
  if (form?.id) return formTaskLabels[form.id] || form.id;
  if (event.target.classList?.contains('profile-form')) return 'save cleaner profile';
  return lastUserTask || 'Unknown task';
};

const recordUserTask = (event) => {
  lastUserTask = describeUserTask(event);
};

const errorMessageForChat = (task, error, extra = '') => {
  const message = error?.message || String(error || 'Unknown error');
  const stack = error?.stack ? ` Stack: ${error.stack}` : '';
  return `Task: ${task}. Error: ${message}.${extra ? ` Details: ${extra}.` : ''}${stack}`;
};

const logError = (task, error, extra = '') => {
  const entry = {
    id: `${Date.now()}-${errorLogs.length + 1}`,
    createdAt: new Date().toISOString(),
    task: task || lastUserTask || 'Unknown task',
    message: errorMessageForChat(task || lastUserTask || 'Unknown task', error, extra),
  };
  errorLogs.push(entry);
  saveState();
  console.error('AVW Cleaning error log', entry, error);
  return entry;
};

window.addEventListener('error', (event) => {
  logError(lastUserTask || 'Browser runtime error', event.error || event.message, `${event.filename || 'unknown file'}:${event.lineno || 0}:${event.colno || 0}`);
});

window.addEventListener('unhandledrejection', (event) => {
  logError(lastUserTask || 'Unhandled promise rejection', event.reason || 'Unhandled promise rejection');
});

const loginScreen = document.querySelector('#login-screen');
const loginError = document.querySelector('#login-error');
const loginPanel = document.querySelector('.login-panel');
const appShell = document.querySelector('#app-shell');
const portalRoot = document.querySelector('#portal-root');
const portalTitle = document.querySelector('#portal-title');
const roleLabel = document.querySelector('#role-label');
const welcomeKicker = document.querySelector('#welcome-kicker');
const splash = document.querySelector('#splash');
const reassignDialog = document.querySelector('#reassign-dialog');
const reassignContent = document.querySelector('#reassign-content');
let reassignCleanId = null;
let statusDialogCleanId = null;
let statusDialogAction = '';

const formatDate = (value) =>
  new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(value));

const editableDateTime = (value) => value ? value.slice(0, 16) : '';

const escapeHtml = (value) =>
  String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));

const getCleaner = (id) => cleaners.find((cleaner) => cleaner.id === id);

const getCustomer = (id) => customers.find((customer) => customer.id === Number(id));

const getCurrentCustomer = () => currentUser?.customerId ? getCustomer(currentUser.customerId) : customers.find((customer) => customer.email === currentUser?.email);

const serviceNames = () => jobServices.map((service) => service.name);

const getJobService = (name) => jobServices.find((service) => service.name === name);

const getServiceEstimate = (name) => getJobService(name)?.estimatedMinutes || 120;

const formatDuration = (minutes) => {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (!hours) return `${mins} min`;
  if (!mins) return `${hours} hr${hours === 1 ? '' : 's'}`;
  return `${hours} hr ${mins} min`;
};

const getCleanEstimatedMinutes = (clean) => clean.estimatedMinutes || getServiceEstimate(clean.service);

const liveCleanStatuses = ['Upcoming', 'Today', 'En Route', 'In Progress'];

const isVisibleClean = (clean) => !['Rejected', 'Cancelled'].includes(clean.status);

const isLiveClean = (clean) => liveCleanStatuses.includes(clean.status);

const cleanStartDeltaMs = (clean) => new Date(clean.preferredTime) - new Date();

const cleanCountdownText = (clean) => {
  if (!isTodayClean(clean)) return '';
  const diff = cleanStartDeltaMs(clean);
  if (diff <= 0) return 'Start time reached';
  const hours = Math.floor(diff / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  return `${hours}h ${String(minutes).padStart(2, '0')}m until start`;
};

const isCleanEscalated = (clean) => {
  if (!isTodayClean(clean)) return false;
  const diff = cleanStartDeltaMs(clean);
  if (['Upcoming', 'Today'].includes(clean.status) && diff <= 3600000) return true;
  if (clean.status === 'En Route' && diff <= 0) return true;
  return false;
};

const cleanVisualClass = (clean, cleaner) => {
  if (isCleanEscalated(clean)) return 'alert';
  if (cleaner && cleanOverlapsUnavailable(cleaner, clean)) return 'conflict';
  if (clean.status === 'En Route') return 'en-route';
  if (clean.status === 'In Progress') return 'in-progress';
  if (clean.status === 'Upcoming' || clean.status === 'Today') return 'upcoming';
  return '';
};

const formatOptionalDate = (value) => value ? formatDate(value) : '';

const serviceOptionList = () => jobServices
  .map((service) => `<option value="${escapeHtml(service.name)}">${escapeHtml(service.name)} - ${formatDuration(service.estimatedMinutes)}</option>`)
  .join('');

const getCustomerAddresses = (customerId) => customerAddresses.filter((address) => address.customerId === customerId);

const getCleanAddress = (clean) => customerAddresses.find((address) => address.id === clean.addressId);

const formatAddress = (address) => {
  if (!address) return '';
  return [
    address.nameOrNumber,
    address.addressLine1,
    address.addressLine2,
    address.addressLine3,
    address.townCity,
    address.county,
    address.postcode,
  ].filter(Boolean).join(', ');
};

const cleanAddressText = (clean) => formatAddress(getCleanAddress(clean)) || clean.address || '';

const countyOptions = (selected = '') => `
  <option value="">Select county</option>
  ${ukCounties.map((county) => `<option value="${escapeHtml(county)}" ${county === selected ? 'selected' : ''}>${escapeHtml(county)}</option>`).join('')}
`;

const addressTypeOptions = (selected = '') => `
  <option value="">Select type</option>
  ${addressTypes.map((type) => `<option value="${escapeHtml(type)}" ${type === selected ? 'selected' : ''}>${escapeHtml(type)}</option>`).join('')}
`;

const blankAddress = (customerId = '') => ({
  id: '',
  customerId,
  nameOrNumber: '',
  addressLine1: '',
  addressLine2: '',
  addressLine3: '',
  townCity: '',
  county: '',
  postcode: '',
  specialInstructions: '',
  addressType: '',
});

const addressRow = (address = blankAddress(), index = 0, selectable = true) => `
  <tr class="address-row" data-address-id="${address.id || ''}">
    ${selectable ? `<td><input class="address-select" type="radio" name="selectedAddressRow" aria-label="Select address row ${index + 1}" /></td>` : ''}
    <td><input name="addressNameOrNumber" value="${escapeHtml(address.nameOrNumber || '')}" placeholder="Flat 2, 22" /></td>
    <td><input name="addressLine1" value="${escapeHtml(address.addressLine1 || '')}" required placeholder="Street address" /></td>
    <td><input name="addressLine2" value="${escapeHtml(address.addressLine2 || '')}" /></td>
    <td><input name="addressLine3" value="${escapeHtml(address.addressLine3 || '')}" /></td>
    <td><input name="townCity" value="${escapeHtml(address.townCity || '')}" required placeholder="Town or city" /></td>
    <td><select name="county" required>${countyOptions(address.county || '')}</select></td>
    <td><input name="postcode" value="${escapeHtml(address.postcode || '')}" required placeholder="E1 6AN" /></td>
    <td><input name="specialInstructions" value="${escapeHtml(address.specialInstructions || '')}" placeholder="Access notes" /></td>
    <td><select name="addressType">${addressTypeOptions(address.addressType || '')}</select></td>
  </tr>
`;

const addressTable = (addresses = [], { selectable = true, minRows = 1 } = {}) => {
  const rows = addresses.length ? addresses : Array.from({ length: minRows }, () => blankAddress());
  return `
    <section class="address-section">
      <div class="address-table-header">
        <h2>Addresses</h2>
        <div class="address-actions">
          ${selectable ? '<button class="mini-btn ghost remove-address-button" type="button" data-action="remove-address-row" hidden>Remove address</button>' : ''}
          <button class="mini-btn" type="button" data-action="add-address-row">Add new row</button>
        </div>
      </div>
      <div class="table-wrap address-table-wrap">
        <table class="address-table">
          <thead>
            <tr>
              ${selectable ? '<th>Select</th>' : ''}
              <th>Address Name or Number</th>
              <th>Address line 1</th>
              <th>Address line 2</th>
              <th>Address line 3</th>
              <th>Town/City</th>
              <th>County</th>
              <th>Postcode</th>
              <th>Special instructions</th>
              <th>Address type</th>
            </tr>
          </thead>
          <tbody>${rows.map((address, index) => addressRow(address, index, selectable)).join('')}</tbody>
        </table>
      </div>
    </section>
  `;
};

const collectAddressRows = (form, customerId) =>
  Array.from(form.querySelectorAll('.address-row')).map((row) => ({
    id: Number(row.dataset.addressId) || nextId(customerAddresses),
    customerId,
    nameOrNumber: row.querySelector('[name="addressNameOrNumber"]').value.trim(),
    addressLine1: row.querySelector('[name="addressLine1"]').value.trim(),
    addressLine2: row.querySelector('[name="addressLine2"]').value.trim(),
    addressLine3: row.querySelector('[name="addressLine3"]').value.trim(),
    townCity: row.querySelector('[name="townCity"]').value.trim(),
    county: row.querySelector('[name="county"]').value,
    postcode: row.querySelector('[name="postcode"]').value.trim().toUpperCase(),
    specialInstructions: row.querySelector('[name="specialInstructions"]').value.trim(),
    addressType: row.querySelector('[name="addressType"]').value,
  }));

const saveCustomerAddresses = (customerId, addresses) => {
  customerAddresses = customerAddresses.filter((address) => address.customerId !== customerId);
  addresses.forEach((address) => {
    address.id = address.id && !customerAddresses.some((item) => item.id === address.id) ? address.id : nextId(customerAddresses);
    address.customerId = customerId;
    customerAddresses.push(address);
  });
};

const getCleanerApprovedReviews = (cleanerId) =>
  cleans.filter((clean) => clean.cleanerId === cleanerId && clean.reviewStatus === 'approved' && Number.isFinite(clean.score));

const getCleanerScoreAverage = (cleanerId) => {
  const approvedReviews = getCleanerApprovedReviews(cleanerId);
  if (!approvedReviews.length) return 0;
  return approvedReviews.reduce((sum, clean) => sum + clean.score, 0) / approvedReviews.length;
};

const todayDate = () => new Date().toISOString().slice(0, 10);

const dateOnly = (value) => value.slice(0, 10);

const isTodayClean = (clean) => dateOnly(clean.preferredTime) === todayDate();

const addMinutesIso = (value, minutes) => new Date(new Date(value).getTime() + (minutes * 60000)).toISOString();

const reviewPool = [
  'Great service and the clean was completed to a very high standard.',
  'Arrived promptly and left everything fresh and tidy.',
  'Really pleased with the finish and attention to detail.',
  'Excellent work, friendly service, and a spotless result.',
  'Very professional and the property looked fantastic afterwards.',
  'Reliable cleaner and a strong result throughout the whole clean.',
];

const backfillCompletedClean = (clean) => {
  let changed = false;
  if (!clean.enRouteAt) {
    clean.enRouteAt = addMinutesIso(clean.preferredTime, -30 - (clean.id % 4) * 5);
    changed = true;
  }
  if (!clean.inProgressAt) {
    clean.inProgressAt = addMinutesIso(clean.preferredTime, (clean.id % 3) * 5);
    changed = true;
  }
  if (!clean.completedAt) {
    clean.completedAt = addMinutesIso(clean.preferredTime, getCleanEstimatedMinutes(clean));
    changed = true;
  }
  if (!clean.review) {
    clean.review = reviewPool[clean.id % reviewPool.length];
    changed = true;
  }
  if (!Number.isFinite(clean.score)) {
    clean.score = 8 + (clean.id % 3);
    changed = true;
  }
  if (clean.reviewStatus !== 'approved') {
    clean.reviewStatus = 'approved';
    changed = true;
  }
  if (!clean.reviewSubmittedAt) {
    clean.reviewSubmittedAt = addMinutesIso(clean.completedAt, 1440 + (clean.id % 5) * 60);
    changed = true;
  }
  if (clean.pendingReview) {
    delete clean.pendingReview;
    changed = true;
  }
  clean.customerMedia ||= { photos: [], videos: [] };
  clean.media ||= { beforePhotos: [], beforeVideos: [], afterPhotos: [], afterVideos: [] };
  return changed;
};

const refreshCleanStatuses = () => {
  let changed = false;
  const now = new Date();
  cleans.forEach((clean) => {
    if (!['Cancelled', 'Rejected', 'En Route', 'In Progress'].includes(clean.status) && new Date(clean.preferredTime) < now) {
      if (clean.status !== 'Completed') {
        clean.status = 'Completed';
        changed = true;
      }
      if (backfillCompletedClean(clean)) changed = true;
      return;
    }
    if (clean.status === 'Upcoming' && isTodayClean(clean)) {
      clean.status = 'Today';
      changed = true;
    }
  });
  if (changed) saveState();
};

const refreshCleanerStatuses = () => {
  const today = todayDate();
  cleaners.forEach((cleaner) => {
    cleaner.active = !(cleaner.terminationDate && cleaner.terminationDate <= today);
  });
  refreshCleanStatuses();
};

const nextId = (items) => (items.length ? Math.max(...items.map((item) => item.id)) + 1 : 1);

const syncAccountName = (account) => {
  account.name = `${account.firstName || ''} ${account.lastName || ''}`.trim() || account.email;
};

const setAccountPassword = (email, password) => {
  const account = accounts.find((item) => item.email === email);
  if (account) account.password = password;
};

const getPostcodeArea = (postcode) => {
  const outward = postcode.trim().toUpperCase().split(/\s+/)[0] || '';
  const letters = outward.match(/^[A-Z]+/)?.[0] || '';
  return postcodeAreas[letters] || 'Unmapped London area';
};

const availabilityLabels = {
  'all-day': 'All day',
  am: 'AM',
  pm: 'PM',
  off: 'Off',
};

const getCleanerAvailability = (cleaner, date) => {
  cleaner.availabilityOverrides ||= {};
  if (cleaner.availabilityOverrides[date]) return cleaner.availabilityOverrides[date];
  if (cleaner.availableOverrides?.includes(date)) return 'all-day';
  if (cleaner.unavailable?.includes(date)) return 'off';
  const weekday = new Date(`${date}T12:00`).getDay();
  return cleaner.workingDays.includes(weekday) ? 'all-day' : 'off';
};

const unavailableRangesFor = (availability) => {
  if (availability === 'am') return [[720, 1440]];
  if (availability === 'pm') return [[0, 720]];
  if (availability === 'off') return [[0, 1440]];
  return [];
};

const rangesOverlap = ([startA, endA], [startB, endB]) => startA < endB && endA > startB;

const cleanOverlapsUnavailable = (cleaner, clean) => {
  const date = dateOnly(clean.preferredTime);
  const availability = getCleanerAvailability(cleaner, date);
  const start = new Date(clean.preferredTime);
  const startMinutes = start.getHours() * 60 + start.getMinutes();
  const endMinutes = Math.min(1440, startMinutes + getCleanEstimatedMinutes(clean));
  return unavailableRangesFor(availability).some((range) => rangesOverlap([startMinutes, endMinutes], range));
};

const isWorkingDate = (cleaner, date) => {
  return getCleanerAvailability(cleaner, date) !== 'off';
};

const isCleanerAvailable = (cleaner, dateValue) => {
  const date = dateOnly(dateValue);
  const availability = getCleanerAvailability(cleaner, date);
  const hour = new Date(dateValue).getHours();
  if (availability === 'off') return false;
  if (availability === 'am' && hour >= 12) return false;
  if (availability === 'pm' && hour < 12) return false;
  const hasClean = cleans.some((clean) => clean.cleanerId === cleaner.id && clean.preferredTime.slice(0, 10) === date && isVisibleClean(clean));
  return !hasClean;
};

const allocateCleaner = (area, service, preferredTime) =>
  cleaners
    .filter((cleaner) => cleaner.active)
    .filter((cleaner) => cleaner.boroughs.includes(area))
    .filter((cleaner) => cleaner.services.includes(service))
    .filter((cleaner) => isCleanerAvailable(cleaner, preferredTime))
    .sort((a, b) => getCleanerScoreAverage(b.id) - getCleanerScoreAverage(a.id))[0];

const sendNotification = (recipient, subject, body, type = 'Email') => {
  const notification = {
    id: `${Date.now()}-${notifications.length + 1}`,
    type,
    recipient,
    subject,
    body,
    text: body,
    createdAt: new Date().toISOString(),
  };
  notifications.push(notification);
  saveState();
  console.log('AVW Cleaning notification', notification);
};

const setLoginMessage = (title, message) => {
  loginPanel.insertAdjacentHTML('beforeend', `
    <div class="login-message" role="status">
      <strong>${escapeHtml(title)}</strong>
      <span>${escapeHtml(message)}</span>
    </div>
  `);
};

const sendCleanerNewCleanEmail = (clean, cleaner) => {
  sendNotification(
    cleaner.email,
    'New clean awaiting confirmation',
    `Please confirm availability for ${clean.service} at ${cleanAddressText(clean)} on ${formatDate(clean.preferredTime)}. Login: login.html`
  );
};

const showError = () => {
  loginError.hidden = false;
};

const closeError = () => {
  loginError.hidden = true;
};

const openReassignDialog = (cleanId) => {
  reassignCleanId = Number(cleanId);
  const clean = cleans.find((item) => item.id === reassignCleanId);
  document.querySelector('#reassign-title').textContent = 'Reassign clean';
  reassignContent.innerHTML = `
    <p><strong>${escapeHtml(clean.service)}</strong></p>
    <p>${escapeHtml(cleanAddressText(clean))}</p>
    <p>${formatDate(clean.preferredTime)}</p>
    <label class="dialog-field">
      Cleaner
      ${reassignControl(clean, 'modal-assign-cleaner')}
    </label>
    <div class="dialog-actions">
      <button class="btn" type="button" data-action="save-reassign">Save</button>
      <button class="btn ghost" type="button" data-action="cancel-reassign">Cancel</button>
    </div>
  `;
  reassignDialog.hidden = false;
};

const closeReassignDialog = () => {
  reassignCleanId = null;
  reassignDialog.hidden = true;
  reassignContent.innerHTML = '';
};

const openStatusDialog = (cleanId, nextStatus) => {
  statusDialogCleanId = Number(cleanId);
  statusDialogAction = nextStatus;
  const clean = cleans.find((item) => item.id === statusDialogCleanId);
  const title = nextStatus === 'En Route' ? 'Confirm en route' : 'Confirm in progress';
  reassignContent.innerHTML = `
    <p><strong>${escapeHtml(clean.service)}</strong></p>
    <p>${escapeHtml(cleanAddressText(clean))}</p>
    <p>${formatDate(clean.preferredTime)}</p>
    ${
      nextStatus === 'En Route'
        ? `<label class="dialog-field">
            ETA
            <input type="time" data-status-eta required />
          </label>`
        : '<p>Please confirm you are on site and beginning to clean.</p>'
    }
    <div class="dialog-actions">
      <button class="btn" type="button" data-action="confirm-clean-status">${nextStatus === 'En Route' ? 'Confirm on the way' : 'Confirm on site'}</button>
      <button class="btn ghost" type="button" data-action="cancel-status-dialog">Cancel</button>
    </div>
  `;
  document.querySelector('#reassign-title').textContent = title;
  reassignDialog.hidden = false;
};

const closeStatusDialog = () => {
  statusDialogCleanId = null;
  statusDialogAction = '';
  document.querySelector('#reassign-title').textContent = 'Reassign clean';
  reassignDialog.hidden = true;
  reassignContent.innerHTML = '';
};

const showSplashThen = (callback) => {
  splash.classList.add('show');
  setTimeout(() => {
    callback();
    requestAnimationFrame(() => {
      appShell.classList.add('visible');
    });
    splash.classList.add('fade');
    setTimeout(() => {
      splash.classList.remove('show', 'fade');
    }, 650);
  }, 3300);
};

const setPortalTitle = (title, kicker = 'Welcome back') => {
  portalTitle.textContent = title;
  welcomeKicker.textContent = kicker;
};

const renderLoginPanel = () => {
  loginPanel.innerHTML = `
    <h1 id="login-title">Login</h1>
    <p>Use your AVW Cleaning account details to continue.</p>
    <form id="login-form" class="login-form">
      <label>
        Email address
        <input id="login-email" type="email" autocomplete="email" required />
      </label>
      <label>
        Password
        <input id="login-password" type="password" autocomplete="current-password" required />
      </label>
      <button class="plain-action" type="submit">Login</button>
    </form>
    <div class="login-links" aria-label="Account options">
      <button class="link-button" type="button" data-action="show-register">Create an account</button>
      <button class="link-button" type="button" data-action="show-forgot-password">Forgot your password?</button>
    </div>
    <div class="demo-logins" aria-label="Demo accounts">
      <strong>Demo accounts</strong>
      <span>customer@avwcleaning.co.uk / customer123</span>
      <span>cleaner@avwcleaning.co.uk / cleaner123</span>
      <span>manager@avwcleaning.co.uk / manager123</span>
      <span>admin@avwcleaning.co.uk / admin123</span>
    </div>
  `;
};

const renderRegisterPanel = () => {
  loginPanel.innerHTML = `
    <h1 id="login-title">Create account</h1>
    <p>Create a customer account so you can book and review cleans.</p>
    <form id="self-register-form" class="login-form">
      <label>First name <input name="firstName" autocomplete="given-name" required /></label>
      <label>Last name <input name="lastName" autocomplete="family-name" required /></label>
      <label>Email address <input name="email" type="email" autocomplete="email" required /></label>
      <label>Phone number <input name="phone" autocomplete="tel" required /></label>
      <label>Password <input name="password" type="password" autocomplete="new-password" required minlength="6" /></label>
      <label>Confirm password <input name="passwordConfirm" type="password" autocomplete="new-password" required minlength="6" /></label>
      <button class="plain-action" type="submit">Create account</button>
    </form>
    <div class="login-links">
      <button class="link-button" type="button" data-action="show-login">Back to login</button>
    </div>
  `;
};

const renderForgotPasswordPanel = () => {
  loginPanel.innerHTML = `
    <h1 id="login-title">Forgot password</h1>
    <p>Enter your email and a manager reset note will be generated for this prototype.</p>
    <form id="forgot-password-form" class="login-form">
      <label>Email address <input name="email" type="email" autocomplete="email" required /></label>
      <button class="plain-action" type="submit">Request reset</button>
    </form>
    <div class="login-links">
      <button class="link-button" type="button" data-action="show-login">Back to login</button>
    </div>
  `;
};

const showApp = (user, revealImmediately = true) => {
  currentUser = user;
  loginScreen.hidden = true;
  document.body.classList.remove('login-page');
  document.body.classList.add('portal-page');
  appShell.hidden = false;
  appShell.classList.remove('visible');
  if (revealImmediately) appShell.classList.add('visible');
  roleLabel.textContent = `${user.role[0].toUpperCase()}${user.role.slice(1)} portal`;
  renderDashboard();
  saveState();
};

const dial = (label, value, action, extraClass = '') => `
  <button class="dial ${extraClass}" type="button" data-action="${action}">
    <span class="dial-value">${value}</span>
    <span class="dial-label">${label}</span>
  </button>
`;

const topLabelDial = (label, value, action, extraClass = '') => `
  <button class="dial top-label-dial ${extraClass}" type="button" data-action="${action}">
    <span class="dial-label">${label}</span>
    <span class="dial-value">${value}</span>
  </button>
`;

const calendarDial = (day, month) => `
  <button class="dial calendar-dial" type="button" data-action="cleaner-calendar">
    <span class="dial-label">Calendar</span>
    <span class="dial-value">${day}</span>
    <span class="dial-label month-label">${month}</span>
  </button>
`;

const table = (columns, rows) => `
  <div class="table-wrap">
    <table>
      <thead><tr>${columns.map((column) => `<th>${column}</th>`).join('')}</tr></thead>
      <tbody>
        ${
          rows.length
            ? rows.join('')
            : `<tr><td colspan="${columns.length}" class="empty-cell">No results to show.</td></tr>`
        }
      </tbody>
    </table>
  </div>
`;

const canManageCleaners = () => ['manager', 'admin'].includes(currentUser?.role);

const cleanerOptions = (selectedId) =>
  cleaners
    .filter((cleaner) => cleaner.active)
    .sort((a, b) => getCleanerScoreAverage(b.id) - getCleanerScoreAverage(a.id))
    .map((cleaner) => `
      <option value="${cleaner.id}" ${cleaner.id === selectedId ? 'selected' : ''}>
        ${escapeHtml(cleaner.firstName)} ${escapeHtml(cleaner.lastName)} - ${getCleanerScoreAverage(cleaner.id).toFixed(1)}/10
      </option>
    `)
    .join('');

const reassignControl = (clean, action = 'assign-cleaner') => `
  <select class="assign-select" data-action="${action}" data-id="${clean.id}" aria-label="Assign cleaner for booking ${clean.id}">
    <option value="">Unassigned</option>
    ${cleanerOptions(clean.cleanerId)}
  </select>
`;

const cleanerInitials = (cleaner) =>
  cleaner.photo || `${cleaner.firstName?.[0] || ''}${cleaner.lastName?.[0] || ''}`.toUpperCase();

const cleanerAvatar = (cleaner, extraClass = '') => `
  <span class="avatar ${extraClass}">
    ${
      cleaner.photoData
        ? `<img src="${escapeHtml(cleaner.photoData)}" alt="${escapeHtml(`${cleaner.firstName} ${cleaner.lastName}`)} profile picture" />`
        : escapeHtml(cleanerInitials(cleaner))
    }
  </span>
`;

const weekdayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const availabilityOptions = (selected) => ['all-day', 'am', 'pm', 'off']
  .map((value) => `<option value="${value}" ${selected === value ? 'selected' : ''}>${availabilityLabels[value]}</option>`)
  .join('');

const isReviewLocked = (clean) => {
  if (!clean.reviewSubmittedAt) return false;
  const lockDate = new Date(clean.reviewSubmittedAt);
  lockDate.setDate(lockDate.getDate() + 7);
  return new Date() > lockDate;
};

const isThisWeek = (value) => {
  const date = new Date(value);
  const now = new Date();
  const weekStart = new Date(now);
  weekStart.setHours(0, 0, 0, 0);
  weekStart.setDate(now.getDate() - now.getDay());
  const weekEnd = new Date(weekStart);
  weekEnd.setDate(weekStart.getDate() + 7);
  return date >= weekStart && date < weekEnd;
};

const isPendingCleanerRequest = (clean, cleanerId) => clean.cleanerId === cleanerId && clean.status === 'Pending';

const renderDashboard = () => {
  refreshCleanerStatuses();
  if (currentUser.role === 'customer') renderCustomerDashboard();
  if (currentUser.role === 'cleaner') renderCleanerDashboard();
  if (currentUser.role === 'manager') renderManagerDashboard();
  if (currentUser.role === 'admin') renderAdminDashboard();
};

const renderCustomerDashboard = () => {
  const customerCleans = cleans.filter((clean) => clean.customerEmail === currentUser.email);
  const upcoming = customerCleans.filter((clean) => clean.status === 'Pending' || isLiveClean(clean)).length;
  const completed = customerCleans.filter((clean) => clean.status === 'Completed').length;
  const customer = getCurrentCustomer();
  const canBook = customer?.active !== false;
  setPortalTitle('Customer dashboard', `Hello ${currentUser.name}`);
  portalRoot.innerHTML = `
    <div class="dial-grid three">
      ${dial('Upcoming Cleans', upcoming, 'customer-upcoming')}
      ${dial('Completed Cleans', completed, 'customer-completed')}
      ${dial('Special Offers', offers.length, 'customer-offers')}
    </div>
    ${
      canBook
        ? '<button class="book-clean-button" type="button" data-action="book-clean">Book a Clean</button>'
        : '<div class="booking-disabled-panel"><h2>Booking unavailable</h2><p>Your customer account is inactive. Please contact AVW Cleaning to reactivate booking access.</p></div>'
    }
  `;
};

const customerRows = (status, includeDetails = false) => {
  const source = cleans
    .filter((clean) => clean.customerEmail === currentUser.email)
    .filter((clean) => status.includes(clean.status))
    .sort((a, b) => new Date(b.preferredTime) - new Date(a.preferredTime));
  return source.map((clean) => `
    <tr>
      <td>${formatDate(clean.requestedAt)}</td>
      <td>${escapeHtml(clean.service)}</td>
      <td>${escapeHtml(cleanAddressText(clean))}</td>
      <td>${formatDate(clean.preferredTime)}</td>
      <td>${escapeHtml(clean.status)}</td>
      ${includeDetails ? `<td>${
        clean.pendingReview || clean.reviewStatus
          ? '<span class="status-note">Review submitted</span>'
          : `<button class="mini-btn" type="button" data-action="open-customer-clean" data-id="${clean.id}">To Be Reviewed</button>`
      }</td>` : ''}
    </tr>
  `);
};

const renderCustomerTable = (title, status) => {
  refreshCleanStatuses();
  setPortalTitle(title, 'Customer records');
  const includeDetails = status.length === 1 && status[0] === 'Completed';
  const columns = includeDetails
    ? ['Request made', 'Service', 'Address', 'Preferred time', 'Status', 'To Be Reviewed']
    : ['Request made', 'Service', 'Address', 'Preferred time', 'Status'];
  portalRoot.innerHTML = `
    ${table(columns, customerRows(status, includeDetails))}
  `;
};

const renderOffers = () => {
  setPortalTitle('Special Offers', 'Customer rewards');
  portalRoot.innerHTML = table(
    ['Offer', 'Expires', 'Details'],
    offers.map((offer) => `
      <tr>
        <td>${escapeHtml(offer.title)}</td>
        <td>${escapeHtml(offer.expires)}</td>
        <td>${escapeHtml(offer.detail)}</td>
      </tr>
    `)
  );
};

const renderCustomerCleanDetail = (id) => {
  const clean = cleans.find((item) => item.id === Number(id));
  clean.customerMedia ||= { photos: [], videos: [] };
  if (clean.pendingReview || clean.reviewStatus) {
    setPortalTitle(`Completed clean ${clean.id}`, 'Past clean details');
    portalRoot.innerHTML = `
      <div class="confirmation-panel">
        <h2>Thank you for your review.</h2>
        <button class="btn invert-hover" type="button" data-action="customer-review-ok">Okay</button>
      </div>
    `;
    return;
  }
  const locked = isReviewLocked(clean);
  const lockCopy = clean.reviewSubmittedAt
    ? `Review editable until ${new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium' }).format(new Date(new Date(clean.reviewSubmittedAt).getTime() + 7 * 24 * 60 * 60 * 1000))}.`
    : 'Review editable for one week after submission.';
  setPortalTitle(`Completed clean ${clean.id}`, 'Past clean details');
  portalRoot.innerHTML = `
    <div class="job-detail">
      <div class="job-summary">
        <h2>${escapeHtml(clean.service)}</h2>
        <p><strong>Estimated time:</strong> ${formatDuration(getCleanEstimatedMinutes(clean))}</p>
        <p><strong>Address:</strong> ${escapeHtml(cleanAddressText(clean))}</p>
        <p><strong>Completed:</strong> ${formatDate(clean.completedAt || clean.preferredTime)}</p>
        <p><strong>Cleaner:</strong> ${escapeHtml(getCleaner(clean.cleanerId)?.firstName || 'Unassigned')}</p>
      </div>
      <div class="media-sections">
        <section class="media-panel media-stage">
          <h3>Photos</h3>
          <label>
            Upload photos
            <input type="file" multiple accept="image/*" data-action="customer-media-photos" data-id="${clean.id}" />
          </label>
          ${mediaList(clean.customerMedia.photos)}
        </section>
        <section class="media-panel media-stage">
          <h3>Videos</h3>
          <label>
            Upload videos
            <input type="file" multiple accept="video/*" data-action="customer-media-videos" data-id="${clean.id}" />
          </label>
          ${mediaList(clean.customerMedia.videos)}
        </section>
      </div>
      <form id="customer-review-form" class="review-panel" data-id="${clean.id}">
        <h3>Review and score</h3>
        ${locked ? `<p class="notice-text">This review can no longer be updated because the one-week edit window has ended.</p>` : `<p class="notice-text">${lockCopy}</p>`}
        <label>
          Score 1-10
          <input name="score" type="number" min="1" max="10" step="1" value="${clean.score || ''}" ${locked ? 'disabled' : ''} required />
        </label>
        <label>
          Review
          <textarea name="review" rows="5" ${locked ? 'disabled' : ''} required>${escapeHtml(clean.review || '')}</textarea>
        </label>
        ${locked ? '' : `<button class="btn" type="submit">${clean.reviewSubmittedAt ? 'Update review' : 'Submit review'}</button>`}
      </form>
    </div>
  `;
};

const renderBookingWorkflow = () => {
  if (getCurrentCustomer()?.active === false) {
    setPortalTitle('Book a Clean', 'Booking unavailable');
    portalRoot.innerHTML = `
      <div class="confirmation-panel">
        <h2>Booking unavailable</h2>
        <p>Your customer account is inactive. Please contact AVW Cleaning to reactivate booking access.</p>
        <button class="btn invert-hover" type="button" data-action="booking-done">Done</button>
      </div>
    `;
    return;
  }
  setPortalTitle('Book a Clean', 'Request a preferred slot');
  portalRoot.innerHTML = `
    <form id="booking-form" class="workflow-panel">
      ${addressTable([], { selectable: false })}
      <label>
        Service
        <select name="service" required>
          ${serviceOptionList()}
        </select>
      </label>
      <label>
        Preferred time
        <input name="preferredTime" type="datetime-local" required />
      </label>
      <button class="btn" type="submit">Request booking</button>
    </form>
  `;
};

const submitBooking = (event) => {
  event.preventDefault();
  if (getCurrentCustomer()?.active === false) {
    renderBookingWorkflow();
    return;
  }
  const data = new FormData(event.currentTarget);
  const customer = customers.find((item) => item.email === currentUser.email);
  const address = collectAddressRows(event.currentTarget, customer.id)[0];
  address.id = nextId(customerAddresses);
  customerAddresses.push(address);
  const service = data.get('service');
  const preferredTime = data.get('preferredTime');
  const area = getPostcodeArea(address.postcode);
  const cleaner = allocateCleaner(area, service, preferredTime);
  const booking = {
    id: Math.max(...cleans.map((clean) => clean.id)) + 1,
    customerEmail: currentUser.email,
    customerName: currentUser.name,
    service,
    estimatedMinutes: getServiceEstimate(service),
    address: formatAddress(address),
    addressId: address.id,
    postcode: address.postcode,
    area,
    preferredTime,
    status: 'Pending',
    cleanerId: cleaner?.id || null,
    requestedAt: new Date().toISOString(),
  };
  cleans.push(booking);

  if (cleaner) {
    sendNotification('all-managers@avwcleaning.co.uk', 'New booking assigned', `Booking ${booking.id} has been assigned to ${cleaner.firstName} ${cleaner.lastName}. Please confirm with the cleaner. Login: login.html`);
    sendNotification(cleaner.email, 'New clean awaiting confirmation', `Please confirm availability for ${booking.service} at ${cleanAddressText(booking)} on ${formatDate(booking.preferredTime)}. Login: login.html`);
  } else {
    sendNotification('all-managers@avwcleaning.co.uk', 'New booking needs manual assignment', `Booking ${booking.id} in ${booking.area} has no available cleaner match. Please assign one manually.`);
  }

  portalRoot.innerHTML = `
    <div class="confirmation-panel">
      <h2>Booking requested</h2>
      <p>Your booking has been requested and we will be in contact shortly to confirm it.</p>
      <p><strong>Status:</strong> Pending</p>
      <p><strong>Area:</strong> ${escapeHtml(area)}</p>
      <p><strong>Cleaner:</strong> ${cleaner ? `${escapeHtml(cleaner.firstName)} ${escapeHtml(cleaner.lastName)}` : 'Manual assignment needed'}</p>
      <button class="btn invert-hover" type="button" data-action="booking-done">Done</button>
    </div>
  `;
};

const renderCleanerDashboard = () => {
  const cleaner = getCleaner(currentUser.cleanerId);
  const assigned = cleans.filter((clean) => clean.cleanerId === cleaner.id);
  const scheduled = assigned.filter((clean) => isLiveClean(clean)).length;
  const newCleans = cleans.filter((clean) => isPendingCleanerRequest(clean, cleaner.id)).length;
  const oldReviews = assigned.filter((clean) => clean.reviewStatus === 'approved' && clean.review).length;
  const completedThisWeek = assigned.filter((clean) => clean.status === 'Completed' && isThisWeek(clean.completedAt || clean.preferredTime)).length;
  const now = new Date();
  setPortalTitle('Cleaner dashboard', `Hello ${currentUser.name}`);
  portalRoot.innerHTML = `
    <div class="dial-grid four">
      ${topLabelDial('Scheduled Cleans', scheduled, 'cleaner-scheduled')}
      ${topLabelDial('New Cleans', newCleans, 'cleaner-new')}
      ${topLabelDial('Old Clean Reviews', oldReviews, 'cleaner-reviews')}
      ${calendarDial(now.getDate(), now.toLocaleString('en-GB', { month: 'long' }))}
    </div>
    <div class="static-dial-row">
      <div class="dial static-dial" aria-label="Completed cleans this week">
        <span class="dial-value">${completedThisWeek}</span>
        <span class="dial-label">Completed Cleans This Week</span>
      </div>
    </div>
  `;
};

const renderCleanerNew = () => {
  const rows = cleans
    .filter((clean) => isPendingCleanerRequest(clean, currentUser.cleanerId))
    .sort((a, b) => new Date(a.requestedAt) - new Date(b.requestedAt))
    .map((clean) => `
      <tr>
        <td>${clean.id}</td>
        <td>${escapeHtml(clean.service)}</td>
        <td>${escapeHtml(cleanAddressText(clean))}</td>
        <td>${formatDate(clean.preferredTime)}</td>
        <td>${formatDate(clean.requestedAt)}</td>
        <td class="row-actions">
          <button class="mini-btn" type="button" data-action="accept-clean" data-id="${clean.id}">Accept</button>
          <button class="mini-btn ghost" type="button" data-action="reject-clean" data-id="${clean.id}">Reject</button>
        </td>
      </tr>
    `);
  setPortalTitle('New Cleans', '');
  portalRoot.innerHTML = table(['Booking', 'Service', 'Address', 'Preferred time', 'Waiting since', 'Response'], rows);
};

const renderCleanerScheduled = () => {
  refreshCleanStatuses();
  const rows = cleans
    .filter((clean) => clean.cleanerId === currentUser.cleanerId && isLiveClean(clean))
    .sort((a, b) => new Date(a.preferredTime) - new Date(b.preferredTime))
    .map((clean) => `
      <tr>
        <td>${clean.id}</td>
        <td>${escapeHtml(clean.service)}</td>
        <td>${escapeHtml(cleanAddressText(clean))}</td>
        <td>${formatDate(clean.preferredTime)}</td>
        <td>${escapeHtml(clean.status)}</td>
        <td><button class="mini-btn" type="button" data-action="open-cleaner-job" data-id="${clean.id}">Open</button></td>
      </tr>
    `);
  setPortalTitle('Upcoming Jobs', 'Next clean first');
  portalRoot.innerHTML = table(['Booking', 'Service', 'Address', 'Time', 'Status', 'Details'], rows);
};

const mediaList = (items) =>
  items?.length ? `<ul>${items.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>` : '<p>No files selected.</p>';

const cleanerJobAction = (clean) => {
  if (clean.status === 'Today') {
    return `<button class="btn job-status-button" type="button" data-action="open-en-route" data-id="${clean.id}">En Route</button>`;
  }
  if (clean.status === 'En Route') {
    return `<button class="btn job-status-button" type="button" data-action="open-in-progress" data-id="${clean.id}">In progress</button>`;
  }
  return '';
};

const renderCleanerJobDetail = (id) => {
  refreshCleanStatuses();
  const clean = cleans.find((item) => item.id === Number(id));
  const hasPassed = new Date(clean.preferredTime) <= new Date();
  const countdown = cleanCountdownText(clean);
  clean.media ||= { beforePhotos: [], beforeVideos: [], afterPhotos: [], afterVideos: [] };
  setPortalTitle(`Booking ${clean.id}`, clean.status === 'Completed' ? 'Completed clean' : 'Upcoming job');
  portalRoot.innerHTML = `
    <div class="job-detail">
      <button class="btn ghost detail-back" type="button" data-action="back-cleaner-scheduled">Back</button>
      <div class="job-summary">
        <div class="job-status-line">
          <h2>${escapeHtml(clean.service)}</h2>
          <span class="job-countdown">${escapeHtml(countdown)}</span>
          ${cleanerJobAction(clean)}
        </div>
        <p><strong>Customer:</strong> ${escapeHtml(clean.customerName)}</p>
        <p><strong>Address:</strong> ${escapeHtml(cleanAddressText(clean))}</p>
        <p><strong>Time:</strong> ${formatDate(clean.preferredTime)}</p>
        <p><strong>Estimated time:</strong> ${formatDuration(getCleanEstimatedMinutes(clean))}</p>
        <p><strong>Status:</strong> ${escapeHtml(clean.status)}</p>
        ${clean.eta ? `<p><strong>ETA:</strong> ${escapeHtml(clean.eta)}</p>` : ''}
        ${
          clean.status === 'In Progress' && hasPassed
            ? `<button class="btn" type="button" data-action="complete-clean" data-id="${clean.id}">Mark as Clean Complete</button>`
            : ''
        }
        ${
          clean.status !== 'Completed' && clean.status !== 'In Progress' && !hasPassed
            ? '<p class="notice-text">This clean can be marked complete once the scheduled date and time has passed.</p>'
            : ''
        }
      </div>
      <div class="media-sections">
        <section class="media-panel media-stage">
          <h3>Before</h3>
          <label>
            Photos
            <input type="file" multiple accept="image/*" data-action="media-beforePhotos" data-id="${clean.id}" />
          </label>
          ${mediaList(clean.media.beforePhotos)}
          <label>
            Videos
            <input type="file" multiple accept="video/*" data-action="media-beforeVideos" data-id="${clean.id}" />
          </label>
          ${mediaList(clean.media.beforeVideos)}
        </section>
        <section class="media-panel media-stage">
          <h3>After</h3>
          <label>
            Photos
            <input type="file" multiple accept="image/*" data-action="media-afterPhotos" data-id="${clean.id}" />
          </label>
          ${mediaList(clean.media.afterPhotos)}
          <label>
            Videos
            <input type="file" multiple accept="video/*" data-action="media-afterVideos" data-id="${clean.id}" />
          </label>
          ${mediaList(clean.media.afterVideos)}
        </section>
      </div>
    </div>
  `;
};

const renderCleanerReviews = () => {
  const reviewCleans = cleans.filter((clean) => clean.cleanerId === currentUser.cleanerId && clean.reviewStatus === 'approved' && clean.review);
  const average = reviewCleans.length ? (reviewCleans.reduce((sum, clean) => sum + clean.score, 0) / reviewCleans.length).toFixed(1) : '0.0';
  setPortalTitle('Old Clean Reviews', `Average score ${average}`);
  portalRoot.innerHTML = `
    <div class="average-score">Total average score: <strong>${average}</strong></div>
    ${table(['Booking', 'Customer', 'Service', 'Completed', 'Review', 'Score'], reviewCleans.map((clean) => `
      <tr>
        <td>${clean.id}</td>
        <td>${escapeHtml(clean.customerName)}</td>
        <td>${escapeHtml(clean.service)}</td>
        <td>${formatDate(clean.completedAt)}</td>
        <td>${escapeHtml(clean.review)}</td>
        <td>${clean.score}</td>
      </tr>
    `))}
  `;
};

const renderManagerDashboard = (title = 'Manager dashboard') => {
  refreshCleanerStatuses();
  const upcoming = cleans.filter((clean) => isLiveClean(clean)).length;
  const newCleans = cleans.filter((clean) => clean.status === 'Pending').length;
  const completedJobs = cleans.filter((clean) => clean.status === 'Completed').length;
  const reviews = cleans.filter((clean) => clean.pendingReview || clean.review).length;
  setPortalTitle(title, `Hello ${currentUser.name}`);
  portalRoot.innerHTML = `
    <div class="dial-grid four">
      ${dial('Upcoming Cleans', upcoming, 'manager-upcoming')}
      ${dial('New Cleans', newCleans, 'manager-new')}
      ${dial('Completed Jobs', completedJobs, 'manager-completed')}
      ${dial('All Reviews', reviews, 'manager-reviews')}
      ${dial('Cleaners', '<span class="person-icon" aria-hidden="true"></span>', 'manager-cleaners', 'icon-dial')}
      ${dial('Customers', customers.length, 'manager-customers')}
      ${dial('Job Services', jobServices.length, 'manager-services')}
      ${dial('Schedule Board', upcoming + newCleans, 'manager-schedule-board')}
    </div>
  `;
};

const renderAdminDashboard = () => {
  renderManagerDashboard('Admin dashboard');
  const existing = portalRoot.querySelector('.dial-grid');
  existing?.insertAdjacentHTML('beforeend', dial('Users', accounts.length, 'admin-users'));
  existing?.insertAdjacentHTML('beforeend', dial('Notification Log', notifications.length, 'admin-notifications'));
  existing?.insertAdjacentHTML('beforeend', dial('Error Log', errorLogs.length, 'admin-errors'));
};

const renderNotificationLog = () => {
  setPortalTitle('Notification Log', 'Admin records');
  const rows = [...notifications]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .map((notification) => `
      <tr>
        <td>${formatDate(notification.createdAt)}</td>
        <td>${escapeHtml(notification.type || 'Email')}</td>
        <td>${escapeHtml(notification.recipient)}</td>
        <td>${escapeHtml(notification.subject || '')}</td>
        <td>${escapeHtml(notification.text || notification.body || '')}</td>
      </tr>
    `);
  portalRoot.innerHTML = table(['Sent', 'Type', 'Recipient', 'Subject', 'Text sent'], rows);
};

const renderErrorLog = () => {
  setPortalTitle('Error Log', 'Admin records');
  const rows = [...errorLogs]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .map((error) => `
      <tr>
        <td>${error.createdAt ? formatDate(error.createdAt) : ''}</td>
        <td>${escapeHtml(error.task || 'Unknown task')}</td>
        <td>${escapeHtml(error.message || '')}</td>
      </tr>
    `);
  portalRoot.innerHTML = table(['Time', 'Task user was trying to complete', 'Useful error message'], rows);
};

const renderManagerReviews = () => {
  const reviewCleans = cleans
    .filter((clean) => clean.pendingReview || clean.review)
    .sort((a, b) => {
      const statusOrder = { pending: 0, approved: 1, rejected: 2 };
      return (statusOrder[a.reviewStatus] ?? 3) - (statusOrder[b.reviewStatus] ?? 3)
        || new Date(b.completedAt || b.preferredTime) - new Date(a.completedAt || a.preferredTime);
    });
  setPortalTitle('All Reviews', 'Historic reviews from all cleaners');
  portalRoot.innerHTML = table(
    ['Booking', 'Customer', 'Cleaner', 'Service', 'Completed', 'Review', 'Score', 'Status', 'Decision'],
    reviewCleans.map((clean) => `
      <tr>
        <td>${clean.id}</td>
        <td>${escapeHtml(clean.customerName)}</td>
        <td>${escapeHtml(getCleaner(clean.cleanerId)?.firstName || 'Unassigned')}</td>
        <td>${escapeHtml(clean.service)}</td>
        <td>${formatDate(clean.completedAt)}</td>
        <td>
          <textarea class="manager-review-input" data-review-field="review" data-id="${clean.id}" rows="4">${escapeHtml(clean.pendingReview?.review || clean.review || '')}</textarea>
        </td>
        <td>
          <input class="manager-score-input" data-review-field="score" data-id="${clean.id}" type="number" min="1" max="10" step="1" value="${clean.pendingReview?.score || clean.score || ''}" />
        </td>
        <td>${escapeHtml(clean.reviewStatus || 'pending')}</td>
        <td class="row-actions">
          <button class="mini-btn" type="button" data-action="save-review-edit" data-id="${clean.id}">Save</button>
          ${
            clean.reviewStatus === 'pending'
              ? `<button class="mini-btn" type="button" data-action="approve-review" data-id="${clean.id}">Approve</button>
                 <button class="mini-btn ghost" type="button" data-action="reject-review" data-id="${clean.id}">Reject</button>`
              : 'Reviewed'
          }
        </td>
      </tr>
    `)
  );
};

const renderManagerTable = (title, rows, options = {}) => {
  const settings = typeof options === 'boolean' ? { includeReassign: options } : options;
  setPortalTitle(title, 'Manager view');
  const columns = ['Booking', 'Customer', 'Service', 'Address', 'Time', 'Cleaner'];
  if (settings.includeReassign) columns.push('Reassign');
  columns.push('Status');
  if (settings.includeLifecycleTimes || settings.includeCompletedTime) columns.push('En Route', 'In Progress');
  if (settings.includeCompletedTime) columns.push('Completed');
  if (settings.includeActions) columns.push('Actions');
  portalRoot.innerHTML = table(columns, rows);
};

const renderManagerUpcomingCleans = () => {
  refreshCleanStatuses();
  renderManagerTable(
    'Upcoming Cleans',
    cleans
      .filter((clean) => isLiveClean(clean))
      .map((clean) => managerCleanRow(clean, { includeReassign: true, allowCancel: true, includeLifecycleTimes: true })),
    { includeReassign: true, includeActions: true, includeLifecycleTimes: true }
  );
};

const renderManagerNewCleans = () => renderManagerTable(
  'New Cleans',
  cleans
    .filter((clean) => clean.status === 'Pending')
    .map((clean) => managerCleanRow(clean, { includeReassign: true, allowTimeEdit: true })),
  { includeReassign: true }
);

const renderManagerCompletedJobs = () => {
  refreshCleanStatuses();
  renderManagerTable(
    'Completed Jobs',
    cleans
      .filter((clean) => clean.status === 'Completed')
      .sort((a, b) => new Date(b.completedAt || b.preferredTime) - new Date(a.completedAt || a.preferredTime))
      .map((clean) => managerCleanRow(clean, { includeReassign: true, includeLifecycleTimes: true, includeCompletedTime: true })),
    { includeReassign: true, includeLifecycleTimes: true, includeCompletedTime: true }
  );
};

const refreshManagerCleanList = (clean) => {
  if (portalTitle.textContent === 'New Cleans' || clean?.status === 'Pending') {
    renderManagerNewCleans();
  } else {
    renderManagerUpcomingCleans();
  }
};

const renderJobServices = () => {
  setPortalTitle('Job Services', 'Manager setup');
  portalRoot.innerHTML = `
    <div class="filter-bar">
      <button class="btn" type="button" data-action="add-job-service">Create Job Service</button>
    </div>
    ${table(
      ['Service', 'Estimated time', 'Action'],
      jobServices.map((service) => `
        <tr>
          <td>
            <input class="manager-score-input" data-service-field="name" data-id="${service.id}" data-original="${escapeHtml(service.name)}" value="${escapeHtml(service.name)}" />
          </td>
          <td>
            <input class="manager-score-input" data-service-field="estimatedMinutes" data-id="${service.id}" type="number" min="15" step="15" value="${service.estimatedMinutes}" />
            <small class="status-note">${formatDuration(service.estimatedMinutes)}</small>
          </td>
          <td><button class="mini-btn" type="button" data-action="save-job-service" data-id="${service.id}">Save</button></td>
        </tr>
      `)
    )}
    <form id="new-job-service-form" class="workflow-panel compact-panel" hidden>
      <h2>Create job service</h2>
      <label>
        Service name
        <input name="name" required />
      </label>
      <label>
        Estimated time in minutes
        <input name="estimatedMinutes" type="number" min="15" step="15" value="120" required />
      </label>
      <button class="btn" type="submit">Create Service</button>
    </form>
  `;
};

const addDays = (date, days) => {
  const next = new Date(`${date}T12:00`);
  next.setDate(next.getDate() + days);
  return next.toISOString().slice(0, 10);
};

const scheduleBoardDates = (days, startDate = todayDate()) => {
  const start = new Date(`${startDate}T12:00`);
  return Array.from({ length: days }, (_, index) => {
    const date = new Date(start);
    date.setDate(start.getDate() + index);
    return date.toISOString().slice(0, 10);
  });
};

const scheduleWeekDates = (startDate = todayDate()) => {
  const selected = new Date(`${startDate}T12:00`);
  const sunday = new Date(selected);
  sunday.setDate(selected.getDate() - selected.getDay());
  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(sunday);
    date.setDate(sunday.getDate() + index);
    return date.toISOString().slice(0, 10);
  });
};

const scheduleTimeHeaders = () => [0, 3, 6, 9, 12, 15, 18, 21].map((hour) => `
  <span>${hour}</span>
`).join('');

const scheduleRangeHeaders = (dates, mode = 'three-day') => dates.map((date) => {
  const day = new Intl.DateTimeFormat('en-GB', { weekday: 'short' }).format(new Date(`${date}T12:00`));
  if (mode === 'week') return `<span>${day}</span>`;
  return `<span>${day}</span><span>12</span>`;
}).join('');

const scheduleBoardBlock = (cleaner, clean, dateIndex = 0, totalDays = 1) => {
  const start = new Date(clean.preferredTime);
  const startMinutes = start.getHours() * 60 + start.getMinutes();
  const duration = getCleanEstimatedMinutes(clean);
  const totalMinutes = 1440 * totalDays;
  const offsetMinutes = (dateIndex * 1440) + startMinutes;
  const left = Math.max(0, Math.min(99, (offsetMinutes / totalMinutes) * 100));
  const width = Math.max(totalDays === 1 ? 2.5 : 1.4, Math.min(100 - left, (duration / totalMinutes) * 100));
  const visualClass = cleanVisualClass(clean, cleaner);
  const conflicts = visualClass === 'conflict' || visualClass === 'alert';
  return `
    <div class="schedule-job ${visualClass}" style="left: ${left}%; width: ${width}%;" title="${escapeHtml(clean.customerName)} - ${escapeHtml(clean.service)} - ${escapeHtml(clean.status)} - ${formatDuration(duration)}${conflicts ? ' - needs attention' : ''}">
      <strong>${escapeHtml(clean.service)}</strong>
      <span>${new Intl.DateTimeFormat('en-GB', { timeStyle: 'short' }).format(start)} • ${formatDuration(duration)}</span>
    </div>
  `;
};

const scheduleAvailabilitySegments = (cleaner, dates) => dates.map((date, index) => `
  <span class="schedule-availability-segment availability-${getCleanerAvailability(cleaner, date)}" style="left: ${(index / dates.length) * 100}%; width: ${(1 / dates.length) * 100}%;"></span>
`).join('');

const scheduleBoardTitle = (title, days, startDate) => `
  <div class="schedule-title-row">
    <h2>${title}</h2>
    <div class="schedule-arrow-actions">
      <button class="mini-btn ghost" type="button" data-action="schedule-board-shift" data-days="${days}" data-start="${startDate}" data-direction="-1" aria-label="Previous schedule range">&larr;</button>
      <button class="mini-btn ghost" type="button" data-action="schedule-board-shift" data-days="${days}" data-start="${startDate}" data-direction="1" aria-label="Next schedule range">&rarr;</button>
    </div>
  </div>
`;

const renderScheduleDay = (date) => {
  const activeCleaners = cleaners.filter((cleaner) => cleaner.active);
  return `
    <section class="schedule-day">
      ${scheduleBoardTitle(new Intl.DateTimeFormat('en-GB', { dateStyle: 'full' }).format(new Date(`${date}T12:00`)), 1, date)}
      <div class="schedule-table">
        <div class="schedule-head cleaner-name-head">Cleaner</div>
        <div class="schedule-head schedule-time-head">
          <div class="schedule-hours">${scheduleTimeHeaders()}</div>
        </div>
        ${activeCleaners.map((cleaner) => {
          const dayCleans = cleans
            .filter((clean) => clean.cleanerId === cleaner.id && dateOnly(clean.preferredTime) === date && isVisibleClean(clean))
            .sort((a, b) => new Date(a.preferredTime) - new Date(b.preferredTime));
          return `
            <div class="schedule-cleaner">
              <a href="#" data-action="open-schedule-cleaner-calendar" data-id="${cleaner.id}">${escapeHtml(cleaner.firstName)} ${escapeHtml(cleaner.lastName)}</a>
            </div>
            <div class="schedule-timeline availability-${getCleanerAvailability(cleaner, date)}">
              <div class="schedule-grid-lines">${scheduleTimeHeaders()}</div>
              ${dayCleans.map((clean) => scheduleBoardBlock(cleaner, clean)).join('')}
            </div>
          `;
        }).join('')}
      </div>
    </section>
  `;
};

const renderScheduleRange = (dates, mode = 'three-day') => {
  const activeCleaners = cleaners.filter((cleaner) => cleaner.active);
  const weekMode = mode === 'week';
  const dayCount = dates.length;
  const title = dates.map((date) => new Intl.DateTimeFormat('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }).format(new Date(`${date}T12:00`))).join(' - ');
  return `
    <section class="schedule-day">
      ${scheduleBoardTitle(title, dayCount, dates[0])}
      <div class="schedule-table schedule-table-range">
        <div class="schedule-head cleaner-name-head">Cleaner</div>
        <div class="schedule-head schedule-time-head">
          <div class="schedule-hours ${weekMode ? 'schedule-week-hours' : 'schedule-range-hours'}">${scheduleRangeHeaders(dates, mode)}</div>
        </div>
        ${activeCleaners.map((cleaner) => {
          const rangeCleans = dates.flatMap((date, dateIndex) => cleans
            .filter((clean) => clean.cleanerId === cleaner.id && dateOnly(clean.preferredTime) === date && isVisibleClean(clean))
            .map((clean) => ({ clean, dateIndex }))
          ).sort((a, b) => new Date(a.clean.preferredTime) - new Date(b.clean.preferredTime));
          return `
            <div class="schedule-cleaner">
              <a href="#" data-action="open-schedule-cleaner-calendar" data-id="${cleaner.id}">${escapeHtml(cleaner.firstName)} ${escapeHtml(cleaner.lastName)}</a>
            </div>
            <div class="schedule-timeline schedule-range-timeline">
              ${scheduleAvailabilitySegments(cleaner, dates)}
              <div class="schedule-grid-lines ${weekMode ? 'schedule-week-grid' : 'schedule-range-grid'}">${scheduleRangeHeaders(dates, mode)}</div>
              ${rangeCleans.map(({ clean, dateIndex }) => scheduleBoardBlock(cleaner, clean, dateIndex, dates.length)).join('')}
            </div>
          `;
        }).join('')}
      </div>
    </section>
  `;
};

const renderScheduleBoard = (days = 1) => {
  refreshCleanStatuses();
  const selectedDays = Number(days) || 1;
  const baseDate = scheduleBoardStartDate || todayDate();
  const dates = selectedDays === 7 ? scheduleWeekDates(baseDate) : scheduleBoardDates(selectedDays, baseDate);
  scheduleBoardStartDate = dates[0];
  setPortalTitle('Schedule Board', selectedDays === 1 ? 'Today' : selectedDays === 3 ? 'Next three days' : 'Full week');
  portalRoot.innerHTML = `
    <div class="filter-bar">
      <button class="btn ${selectedDays === 1 ? '' : 'ghost'}" type="button" data-action="schedule-board-range" data-days="1">1 day</button>
      <button class="btn ${selectedDays === 3 ? '' : 'ghost'}" type="button" data-action="schedule-board-range" data-days="3">Next 3 days</button>
      <button class="btn ${selectedDays === 7 ? '' : 'ghost'}" type="button" data-action="schedule-board-range" data-days="7">Full week</button>
    </div>
    <div class="schedule-board">
      ${selectedDays === 3 ? renderScheduleRange(dates) : selectedDays === 7 ? renderScheduleRange(dates, 'week') : dates.map(renderScheduleDay).join('')}
    </div>
  `;
};

const renderManagerCustomers = () => {
  setPortalTitle('Customers', 'Customer records');
  portalRoot.innerHTML = `
    <div class="filter-bar">
      <button class="btn" type="button" data-action="new-customer">Create Customer</button>
    </div>
    <div class="cleaner-list">
      ${customers.map((customer) => `
        <button class="cleaner-row" type="button" data-action="open-customer-profile" data-id="${customer.id}">
          <span class="avatar">${escapeHtml(`${customer.firstName[0] || ''}${customer.lastName[0] || ''}`.toUpperCase())}</span>
          <span><strong>${escapeHtml(customer.firstName)} ${escapeHtml(customer.lastName)}</strong><small>${customer.active === false ? 'Inactive' : 'Active'} • ${escapeHtml(customer.email)} • ${getCustomerAddresses(customer.id).length} address${getCustomerAddresses(customer.id).length === 1 ? '' : 'es'}</small></span>
        </button>
      `).join('')}
    </div>
  `;
};

const renderCustomerProfile = (id) => {
  const customer = customers.find((item) => item.id === Number(id));
  const addresses = getCustomerAddresses(customer.id);
  setPortalTitle(`${customer.firstName} ${customer.lastName}`, 'Customer profile');
  portalRoot.innerHTML = `
    <form id="customer-profile-form" class="profile-form" data-id="${customer.id}">
      <div class="profile-toolbar">
        <div>
          <h2>Customer details</h2>
          <p class="status-note">${customer.active === false ? 'Inactive - booking access disabled' : 'Active - booking access enabled'}</p>
        </div>
        <button class="btn ghost" type="button" data-action="toggle-customer-active" data-id="${customer.id}">
          ${customer.active === false ? 'Reactivate customer' : 'Deactivate customer'}
        </button>
      </div>
      <div class="form-grid">
        <label>Email address <input name="email" type="email" value="${escapeHtml(customer.email)}" required /></label>
        <label>First name <input name="firstName" value="${escapeHtml(customer.firstName)}" required /></label>
        <label>Last name <input name="lastName" value="${escapeHtml(customer.lastName)}" required /></label>
        <label>Phone number <input name="phone" value="${escapeHtml(customer.phone)}" required /></label>
      </div>
      ${addressTable(addresses)}
      <button class="btn" type="submit">Save Customer</button>
    </form>
    <form id="reset-customer-password-form" class="workflow-panel compact-panel" data-id="${customer.id}">
      <h2>Reset customer password</h2>
      <label>
        New password
        <input name="password" type="text" required minlength="6" />
      </label>
      <button class="btn" type="submit">Reset Password</button>
    </form>
  `;
};

const renderNewCustomerForm = () => {
  setPortalTitle('Create Customer', 'Customer setup');
  portalRoot.innerHTML = `
    <form id="new-customer-form" class="profile-form">
      <div class="form-grid">
        <label>Email address <input name="email" type="email" required /></label>
        <label>Password <input name="password" type="text" required /></label>
        <label>First name <input name="firstName" required /></label>
        <label>Last name <input name="lastName" required /></label>
        <label>Phone number <input name="phone" required /></label>
      </div>
      ${addressTable([])}
      <button class="btn" type="submit">Create Customer</button>
    </form>
  `;
};

const renderAdminUsers = () => {
  setPortalTitle('Users', 'Admin user management');
  portalRoot.innerHTML = `
    <div class="filter-bar">
      <button class="btn" type="button" data-action="new-user">Create User</button>
    </div>
    ${table(
      ['Email', 'Role', 'First name', 'Last name', 'New password', 'Action'],
      accounts.map((account, index) => `
        <tr>
          <td><input class="manager-score-input user-field" data-user-field="email" data-index="${index}" value="${escapeHtml(account.email)}" /></td>
          <td>
            <select class="assign-select" data-user-field="role" data-index="${index}">
              ${['customer', 'cleaner', 'manager', 'admin'].map((role) => `<option value="${role}" ${account.role === role ? 'selected' : ''}>${role}</option>`).join('')}
            </select>
          </td>
          <td><input class="manager-score-input user-field" data-user-field="firstName" data-index="${index}" value="${escapeHtml(account.firstName || '')}" /></td>
          <td><input class="manager-score-input user-field" data-user-field="lastName" data-index="${index}" value="${escapeHtml(account.lastName || '')}" /></td>
          <td><input class="manager-score-input user-field" data-user-field="password" data-index="${index}" type="text" placeholder="Leave blank to keep" /></td>
          <td><button class="mini-btn" type="button" data-action="save-user" data-index="${index}">Save</button></td>
        </tr>
      `)
    )}
  `;
};

const renderNewUserForm = () => {
  setPortalTitle('Create User', 'Admin user setup');
  portalRoot.innerHTML = `
    <form id="new-user-form" class="profile-form">
      <div class="form-grid">
        <label>Email address <input name="email" type="email" required /></label>
        <label>Password <input name="password" type="text" required /></label>
        <label>Role
          <select name="role" required>
            <option value="customer">customer</option>
            <option value="cleaner">cleaner</option>
            <option value="manager">manager</option>
            <option value="admin">admin</option>
          </select>
        </label>
        <label>First name <input name="firstName" required /></label>
        <label>Last name <input name="lastName" required /></label>
      </div>
      <button class="btn" type="submit">Create User</button>
    </form>
  `;
};

const renderManagerCleaners = (showInactive = false) => {
  refreshCleanerStatuses();
  setPortalTitle('Cleaners', showInactive ? 'Inactive cleaners included' : 'Active cleaners');
  const visible = cleaners.filter((cleaner) => showInactive || cleaner.active);
  portalRoot.innerHTML = `
    <div class="filter-bar">
      <button class="btn ghost" type="button" data-action="${showInactive ? 'active-cleaners' : 'inactive-cleaners'}">
        ${showInactive ? 'Show active only' : 'Open filter: include inactive cleaners'}
      </button>
      <button class="btn" type="button" data-action="new-cleaner">Create Cleaner</button>
    </div>
    <div class="cleaner-list">
      ${visible.map((cleaner) => `
        <button class="cleaner-row" type="button" data-action="open-cleaner" data-id="${cleaner.id}">
          ${cleanerAvatar(cleaner)}
          <span><strong>${escapeHtml(cleaner.firstName)} ${escapeHtml(cleaner.lastName)}</strong><small>${cleaner.active ? 'Active' : 'Inactive'} • ${getCleanerScoreAverage(cleaner.id).toFixed(1)}/10 score from ${getCleanerApprovedReviews(cleaner.id).length} confirmed review${getCleanerApprovedReviews(cleaner.id).length === 1 ? '' : 's'} • Started ${escapeHtml(cleaner.startDate || 'Not set')}${cleaner.terminationDate ? ` • Terminated ${escapeHtml(cleaner.terminationDate)}` : ''}</small></span>
        </button>
      `).join('')}
    </div>
  `;
};

const checkboxSet = (name, options, selected) => `
  <div class="check-grid">
    ${options.map((option) => `
      <label class="check-option">
        <input type="checkbox" name="${name}" value="${escapeHtml(option)}" ${selected.includes(option) ? 'checked' : ''} />
        <span>${escapeHtml(option)}</span>
      </label>
    `).join('')}
  </div>
`;

const weekdayCheckboxSet = (selected) => `
  <div class="weekday-grid">
    ${weekdayNames.map((day, index) => `
      <label class="weekday-option">
        <input type="checkbox" name="workingDays" value="${index}" ${selected.includes(index) ? 'checked' : ''} />
        <span>${day}</span>
      </label>
    `).join('')}
  </div>
`;

const renderCleanerProfile = (id) => {
  const cleaner = getCleaner(Number(id));
  setPortalTitle(`${cleaner.firstName} ${cleaner.lastName}`, 'Cleaner profile');
  portalRoot.innerHTML = `
    <form class="profile-form" data-cleaner-id="${cleaner.id}">
      <div class="profile-head">
        ${cleanerAvatar(cleaner, 'large')}
        <label>
          Profile picture
          <input name="profilePicture" type="file" accept="image/*" data-action="profile-photo-upload" data-id="${cleaner.id}" />
        </label>
      </div>
      <div class="form-grid">
        <label>First name <input name="firstName" value="${escapeHtml(cleaner.firstName)}" /></label>
        <label>Last name <input name="lastName" value="${escapeHtml(cleaner.lastName)}" /></label>
        <label>Phone number <input name="phone" value="${escapeHtml(cleaner.phone)}" /></label>
        <label>Email address <input name="email" type="email" value="${escapeHtml(cleaner.email)}" /></label>
        <label>Start date <input name="startDate" type="date" value="${escapeHtml(cleaner.startDate || '')}" /></label>
        <label>Termination date <input name="terminationDate" type="date" value="${escapeHtml(cleaner.terminationDate || '')}" /></label>
        <label class="wide">Address <textarea name="address" rows="3">${escapeHtml(cleaner.address)}</textarea></label>
      </div>
      <h2>London borough coverage</h2>
      ${checkboxSet('boroughs', londonBoroughs, cleaner.boroughs)}
      <h2>Cleaning services</h2>
      ${checkboxSet('services', serviceNames(), cleaner.services)}
      <h2>Standard working days</h2>
      ${weekdayCheckboxSet(cleaner.workingDays)}
      <div class="profile-actions">
        <button class="btn" type="submit">Save profile</button>
        <button class="btn ghost" type="button" data-action="cleaner-calendar" data-id="${cleaner.id}">Open calendar</button>
      </div>
    </form>
    <form id="reset-cleaner-password-form" class="workflow-panel compact-panel" data-id="${cleaner.id}">
      <h2>Reset cleaner password</h2>
      <label>
        New password
        <input name="password" type="text" required />
      </label>
      <button class="btn" type="submit">Reset Password</button>
    </form>
  `;
};

const renderNewCleanerForm = () => {
  setPortalTitle('Create Cleaner', 'Cleaner setup');
  portalRoot.innerHTML = `
    <form id="new-cleaner-form" class="profile-form">
      <div class="form-grid">
        <label>First name <input name="firstName" required /></label>
        <label>Last name <input name="lastName" required /></label>
        <label>Phone number <input name="phone" required /></label>
        <label>Email address <input name="email" type="email" required /></label>
        <label>Password <input name="password" type="text" required /></label>
        <label>Start date <input name="startDate" type="date" value="${todayDate()}" /></label>
        <label>Termination date <input name="terminationDate" type="date" /></label>
        <label class="wide">Address <textarea name="address" rows="3" required></textarea></label>
      </div>
      <h2>London borough coverage</h2>
      ${checkboxSet('boroughs', londonBoroughs, [])}
      <h2>Cleaning services</h2>
      ${checkboxSet('services', serviceNames(), [])}
      <h2>Standard working days</h2>
      ${weekdayCheckboxSet([1, 2, 3, 4, 5])}
      <button class="btn" type="submit">Create Cleaner</button>
    </form>
  `;
};

const renderCalendar = (cleanerId) => {
  refreshCleanStatuses();
  const cleaner = getCleaner(Number(cleanerId));
  setPortalTitle(`${cleaner.firstName}'s calendar`, '');
  const start = new Date(2026, 6, 1);
  const months = Array.from({ length: 7 }, (_, index) => new Date(start.getFullYear(), start.getMonth() + index, 1));
  portalRoot.innerHTML = `
    <div class="calendar-stack" data-cleaner-id="${cleaner.id}">
      ${canManageCleaners() ? `
        <div class="calendar-controls">
          <h2>Standard working days</h2>
          ${weekdayNames.map((day, index) => `
            <label class="weekday-option compact">
              <input type="checkbox" data-action="calendar-working-day" data-id="${cleaner.id}" value="${index}" ${cleaner.workingDays.includes(index) ? 'checked' : ''} />
              <span>${day}</span>
            </label>
          `).join('')}
        </div>
      ` : ''}
      ${months.map((month) => monthCalendar(cleaner, month)).join('')}
    </div>
  `;
};

const calendarBookingBlock = (cleaner, clean) => {
  const start = new Date(clean.preferredTime);
  const startMinutes = start.getHours() * 60 + start.getMinutes();
  const duration = getCleanEstimatedMinutes(clean);
  const top = Math.max(0, Math.min(96, (startMinutes / 1440) * 100));
  const height = Math.max(8, Math.min(100 - top, (duration / 1440) * 100));
  const visualClass = cleanVisualClass(clean, cleaner);
  const conflicts = visualClass === 'conflict' || visualClass === 'alert';
  return `
    <span class="calendar-booking-block ${visualClass}" style="top: ${top}%; height: ${height}%;" title="${escapeHtml(clean.service)} - ${escapeHtml(clean.status)} - ${formatDuration(duration)}${conflicts ? ' - needs attention' : ''}"></span>
  `;
};

const monthCalendar = (cleaner, month) => {
  const year = month.getFullYear();
  const monthIndex = month.getMonth();
  const firstDay = new Date(year, monthIndex, 1).getDay();
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const selectedPrefix = `${year}-${String(monthIndex + 1).padStart(2, '0')}`;
  const selectedDay = selectedCalendarDay.startsWith(selectedPrefix) ? Number(selectedCalendarDay.slice(8, 10)) : 0;
  const selectedRow = selectedDay ? Math.floor((firstDay + selectedDay - 1) / 7) : -1;
  const cells = [];
  for (let i = 0; i < firstDay; i += 1) cells.push('<div class="calendar-cell empty"></div>');
  for (let day = 1; day <= daysInMonth; day += 1) {
    const date = `${year}-${String(monthIndex + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const dayCleans = cleans.filter((clean) => clean.cleanerId === cleaner.id && dateOnly(clean.preferredTime) === date && ['Pending', 'Completed', ...liveCleanStatuses].includes(clean.status));
    const availability = getCleanerAvailability(cleaner, date);
    const row = Math.floor((firstDay + day - 1) / 7);
    cells.push(`
      <button class="calendar-cell availability-${availability} ${dayCleans.length ? 'has-clean' : ''} ${selectedCalendarDay === date ? 'selected' : ''}" type="button" data-action="calendar-day" data-date="${date}" data-id="${cleaner.id}">
        <span class="calendar-day-number">${day}</span>
        ${dayCleans.map((clean) => calendarBookingBlock(cleaner, clean)).join('')}
      </button>
    `);
    if (row === selectedRow && ((firstDay + day) % 7 === 0 || day === daysInMonth)) {
      cells.push(dayPanel(cleaner, selectedCalendarDay));
    }
  }
  return `
    <section class="month-block">
      <h2>${month.toLocaleString('en-GB', { month: 'long', year: 'numeric' })}</h2>
      <div class="weekdays"><span>Sunday</span><span>Monday</span><span>Tuesday</span><span>Wednesday</span><span>Thursday</span><span>Friday</span><span>Saturday</span></div>
      <div class="calendar-grid">${cells.join('')}</div>
    </section>
  `;
};

const dayPanel = (cleaner, date) => {
  const dayCleans = cleans.filter((clean) => clean.cleanerId === cleaner.id && dateOnly(clean.preferredTime) === date && isVisibleClean(clean));
  const availability = getCleanerAvailability(cleaner, date);
  return `
    <div class="day-panel">
      <h3>${new Intl.DateTimeFormat('en-GB', { dateStyle: 'full' }).format(new Date(`${date}T12:00`))}</h3>
      <div class="working-toggle-row">
        <label>
          Availability
          <select class="availability-select" data-action="set-working-date" data-id="${cleaner.id}" data-date="${date}">
            ${availabilityOptions(availability)}
          </select>
        </label>
        <span class="availability-note">${availabilityLabels[availability]}</span>
      </div>
      ${
        dayCleans.length
          ? `<div class="day-jobs">
              ${dayCleans.map((clean) => `
                <article class="day-job">
                  <p><strong>${escapeHtml(clean.service)}</strong> at ${escapeHtml(cleanAddressText(clean))}</p>
                  <p>${formatDate(clean.preferredTime)} • ${formatDuration(getCleanEstimatedMinutes(clean))} • ${escapeHtml(clean.status)}</p>
                  ${canManageCleaners() ? `<label>Cleaner ${reassignControl(clean)}</label>` : ''}
                </article>
              `).join('')}
            </div>`
          : ''
      }
    </div>
  `;
};

loginScreen.addEventListener('submit', (event) => {
  event.preventDefault();
  if (event.target.id === 'login-form') {
    const email = document.querySelector('#login-email').value.trim().toLowerCase();
    const password = document.querySelector('#login-password').value;
    const user = accounts.find((account) => account.email === email && account.password === password);
    if (!user) {
      showError();
      return;
    }
    showSplashThen(() => showApp(user, false));
    return;
  }

  if (event.target.id === 'self-register-form') {
    const data = new FormData(event.target);
    const email = data.get('email').trim().toLowerCase();
    const password = data.get('password').trim();
    const passwordConfirm = data.get('passwordConfirm').trim();
    if (accounts.some((account) => account.email === email)) {
      setLoginMessage('Email already exists', 'Please log in or use forgot password for this email address.');
      return;
    }
    if (password !== passwordConfirm) {
      setLoginMessage('Passwords do not match', 'Please check both password fields and try again.');
      return;
    }
    const firstName = data.get('firstName').trim();
    const lastName = data.get('lastName').trim();
    const id = nextId(customers);
    customers.push({
      id,
      active: true,
      email,
      firstName,
      lastName,
      phone: data.get('phone').trim(),
    });
    accounts.push({ email, password, role: 'customer', firstName, lastName, name: `${firstName} ${lastName}`, customerId: id });
    sendNotification('all-managers@avwcleaning.co.uk', 'New customer account created', `${firstName} ${lastName} created a customer account for ${email}.`);
    renderLoginPanel();
    setLoginMessage('Account created', 'You can now log in and add your address when booking your first clean.');
    return;
  }

  if (event.target.id === 'forgot-password-form') {
    const email = new FormData(event.target).get('email').trim().toLowerCase();
    const account = accounts.find((item) => item.email === email);
    if (account) {
      sendNotification('all-managers@avwcleaning.co.uk', 'Password reset requested', `${account.name || account.email} requested a password reset for ${account.email}. A manager can reset it from the customer profile or admin users area.`);
    }
    renderLoginPanel();
    setLoginMessage('Reset requested', 'If the email exists, AVW Cleaning has been notified to reset the password.');
    return;
  }
});

[loginScreen, portalRoot, reassignDialog].forEach((target) => {
  ['submit', 'change', 'click'].forEach((eventName) => {
    target.addEventListener(eventName, recordUserTask, true);
  });
});

loginScreen.addEventListener('click', (event) => {
  const button = event.target.closest('[data-action]');
  if (!button) return;
  if (button.dataset.action === 'show-register') renderRegisterPanel();
  if (button.dataset.action === 'show-forgot-password') renderForgotPasswordPanel();
  if (button.dataset.action === 'show-login') renderLoginPanel();
});

loginError.addEventListener('click', (event) => {
  if (event.target.closest('.error-close, .error-ok')) closeError();
});

reassignDialog.addEventListener('click', (event) => {
  const button = event.target.closest('[data-action]');
  if (!button) return;
  if (button.dataset.action === 'cancel-status-dialog') {
    closeStatusDialog();
    return;
  }
  if (button.dataset.action === 'confirm-clean-status') {
    const clean = cleans.find((item) => item.id === statusDialogCleanId);
    if (!clean) return;
    if (statusDialogAction === 'En Route') {
      const eta = reassignContent.querySelector('[data-status-eta]')?.value;
      if (!eta) return;
      clean.eta = eta;
      clean.status = 'En Route';
      clean.enRouteAt = new Date().toISOString();
    }
    if (statusDialogAction === 'In Progress') {
      clean.status = 'In Progress';
      clean.inProgressAt = new Date().toISOString();
    }
    const cleanId = clean.id;
    closeStatusDialog();
    renderCleanerJobDetail(cleanId);
    return;
  }
  if (button.dataset.action === 'cancel-reassign') closeReassignDialog();
  if (button.dataset.action === 'save-reassign') {
    const clean = cleans.find((item) => item.id === reassignCleanId);
    const select = reassignContent.querySelector('[data-action="modal-assign-cleaner"]');
    clean.cleanerId = select.value ? Number(select.value) : null;
    if (clean.status === 'Rejected') clean.status = 'Pending';
    const cleaner = getCleaner(clean.cleanerId);
    if (cleaner) sendCleanerNewCleanEmail(clean, cleaner);
    closeReassignDialog();
    refreshManagerCleanList(clean);
  }
});

document.querySelector('#logout-button').addEventListener('click', () => {
  currentUser = null;
  appShell.hidden = true;
  appShell.classList.remove('visible');
  document.body.classList.remove('portal-page');
  document.body.classList.add('login-page');
  loginScreen.hidden = false;
  renderLoginPanel();
  saveState();
});

document.querySelector('#home-button').addEventListener('click', renderDashboard);

portalRoot.addEventListener('submit', (event) => {
  if (event.target.id === 'booking-form') submitBooking(event);
  if (event.target.id === 'customer-review-form') {
    event.preventDefault();
    const form = event.target;
    const clean = cleans.find((item) => item.id === Number(form.dataset.id));
    if (isReviewLocked(clean)) {
      renderCustomerCleanDetail(clean.id);
      return;
    }
    const data = new FormData(form);
    clean.pendingReview = {
      score: Number(data.get('score')),
      review: data.get('review').trim(),
      submittedAt: new Date().toISOString(),
    };
    clean.reviewStatus = 'pending';
    clean.reviewSubmittedAt = clean.pendingReview.submittedAt;
    renderCustomerCleanDetail(clean.id);
    return;
  }
  if (event.target.id === 'new-cleaner-form') {
    event.preventDefault();
    const data = new FormData(event.target);
    const id = nextId(cleaners);
    const firstName = data.get('firstName').trim();
    const lastName = data.get('lastName').trim();
    const email = data.get('email').trim().toLowerCase();
    const cleaner = {
      id,
      active: true,
      firstName,
      lastName,
      phone: data.get('phone').trim(),
      email,
      address: data.get('address').trim(),
      startDate: data.get('startDate'),
      terminationDate: data.get('terminationDate'),
      photo: `${firstName[0] || ''}${lastName[0] || ''}`.toUpperCase(),
      boroughs: data.getAll('boroughs'),
      services: data.getAll('services'),
      score: 0,
      workingDays: data.getAll('workingDays').map(Number),
      unavailable: [],
      availableOverrides: [],
    };
    cleaners.push(cleaner);
    accounts.push({ email, password: data.get('password'), role: 'cleaner', firstName, lastName, name: `${firstName} ${lastName}`, cleanerId: id });
    refreshCleanerStatuses();
    renderCleanerProfile(id);
    return;
  }
  if (event.target.id === 'reset-cleaner-password-form') {
    event.preventDefault();
    const cleaner = getCleaner(Number(event.target.dataset.id));
    const data = new FormData(event.target);
    setAccountPassword(cleaner.email, data.get('password'));
    renderCleanerProfile(cleaner.id);
    return;
  }
  if (event.target.id === 'reset-customer-password-form') {
    event.preventDefault();
    const customer = getCustomer(event.target.dataset.id);
    const data = new FormData(event.target);
    setAccountPassword(customer.email, data.get('password'));
    sendNotification(customer.email, 'Password reset', 'Your AVW Cleaning customer password has been reset by a manager.');
    renderCustomerProfile(customer.id);
    return;
  }
  if (event.target.id === 'new-customer-form') {
    event.preventDefault();
    if (!event.target.reportValidity()) return;
    const data = new FormData(event.target);
    const id = nextId(customers);
    const email = data.get('email').trim().toLowerCase();
    const firstName = data.get('firstName').trim();
    const lastName = data.get('lastName').trim();
    const customer = {
      id,
      active: true,
      email,
      firstName,
      lastName,
      phone: data.get('phone').trim(),
    };
    customers.push(customer);
    saveCustomerAddresses(id, collectAddressRows(event.target, id));
    accounts.push({ email, password: data.get('password'), role: 'customer', firstName, lastName, name: `${firstName} ${lastName}`, customerId: id });
    renderCustomerProfile(id);
    return;
  }
  if (event.target.id === 'new-job-service-form') {
    event.preventDefault();
    const data = new FormData(event.target);
    const name = data.get('name').trim();
    const estimatedMinutes = Number(data.get('estimatedMinutes'));
    if (!name || !estimatedMinutes || estimatedMinutes < 15) return;
    if (jobServices.some((service) => service.name.toLowerCase() === name.toLowerCase())) return;
    jobServices.push({ id: nextId(jobServices), name, estimatedMinutes });
    renderJobServices();
    return;
  }
  if (event.target.id === 'customer-profile-form') {
    event.preventDefault();
    if (!event.target.reportValidity()) return;
    const form = event.target;
    const data = new FormData(form);
    const customer = customers.find((item) => item.id === Number(form.dataset.id));
    const previousEmail = customer.email;
    customer.email = data.get('email').trim().toLowerCase();
    customer.firstName = data.get('firstName').trim();
    customer.lastName = data.get('lastName').trim();
    customer.phone = data.get('phone').trim();
    const addresses = collectAddressRows(form, customer.id);
    saveCustomerAddresses(customer.id, addresses);
    cleans
      .filter((clean) => clean.customerEmail === previousEmail)
      .forEach((clean) => {
        clean.customerEmail = customer.email;
        clean.customerName = `${customer.firstName} ${customer.lastName}`;
        const linkedAddress = getCleanAddress(clean);
        if (linkedAddress) {
          clean.address = formatAddress(linkedAddress);
          clean.postcode = linkedAddress.postcode;
        }
      });
    const account = accounts.find((item) => item.customerId === customer.id);
    if (account) {
      account.email = customer.email;
      account.firstName = customer.firstName;
      account.lastName = customer.lastName;
      syncAccountName(account);
    }
    renderCustomerProfile(customer.id);
    return;
  }
  if (event.target.id === 'new-user-form') {
    event.preventDefault();
    const data = new FormData(event.target);
    const role = data.get('role');
    const firstName = data.get('firstName').trim();
    const lastName = data.get('lastName').trim();
    const email = data.get('email').trim().toLowerCase();
    const account = {
      email,
      password: data.get('password'),
      role,
      firstName,
      lastName,
    };
    if (role === 'customer') {
      const customerId = nextId(customers);
      customers.push({ id: customerId, active: true, email, firstName, lastName, phone: '' });
      account.customerId = customerId;
    }
    if (role === 'cleaner') {
      const cleanerId = nextId(cleaners);
      cleaners.push({
        id: cleanerId,
        active: true,
        firstName,
        lastName,
        phone: '',
        email,
        address: '',
        startDate: todayDate(),
        terminationDate: '',
        photo: `${firstName[0] || ''}${lastName[0] || ''}`.toUpperCase(),
        boroughs: [],
        services: [],
        score: 0,
        workingDays: [1, 2, 3, 4, 5],
        unavailable: [],
        availableOverrides: [],
      });
      account.cleanerId = cleanerId;
    }
    syncAccountName(account);
    accounts.push(account);
    renderAdminUsers();
    return;
  }
  if (event.target.classList.contains('profile-form')) {
    event.preventDefault();
    const form = event.target;
    const cleaner = getCleaner(Number(form.dataset.cleanerId));
    const data = new FormData(form);
    cleaner.firstName = data.get('firstName').trim();
    cleaner.lastName = data.get('lastName').trim();
    cleaner.photo = cleaner.photo || `${cleaner.firstName[0] || ''}${cleaner.lastName[0] || ''}`.toUpperCase();
    cleaner.phone = data.get('phone').trim();
    cleaner.email = data.get('email').trim();
    cleaner.address = data.get('address').trim();
    cleaner.startDate = data.get('startDate');
    cleaner.terminationDate = data.get('terminationDate');
    cleaner.boroughs = data.getAll('boroughs');
    cleaner.services = data.getAll('services');
    cleaner.workingDays = data.getAll('workingDays').map(Number);
    const account = accounts.find((item) => item.cleanerId === cleaner.id);
    if (account) {
      account.email = cleaner.email;
      account.firstName = cleaner.firstName;
      account.lastName = cleaner.lastName;
      syncAccountName(account);
    }
    refreshCleanerStatuses();
    renderCleanerProfile(cleaner.id);
  }
});

portalRoot.addEventListener('change', (event) => {
  const control = event.target.closest('[data-action]');
  if (event.target.classList.contains('address-select')) {
    const section = event.target.closest('.address-section');
    const removeButton = section?.querySelector('.remove-address-button');
    if (removeButton) removeButton.hidden = !section.querySelector('.address-select:checked');
  }
  if (!control) return;
  const action = control.dataset.action;

  if (action === 'assign-cleaner') {
    const clean = cleans.find((item) => item.id === Number(control.dataset.id));
    clean.cleanerId = control.value ? Number(control.value) : null;
    if (clean.status === 'Rejected') clean.status = 'Pending';
    const cleaner = getCleaner(clean.cleanerId);
    sendNotification(
      cleaner?.email || 'all-managers@avwcleaning.co.uk',
      cleaner ? 'Clean reassigned' : 'Clean unassigned',
      cleaner
        ? `Booking ${clean.id} has been assigned to ${cleaner.firstName} ${cleaner.lastName}.`
        : `Booking ${clean.id} has been left unassigned.`
    );
    if (selectedCalendarDay) {
      renderCalendar(control.closest('.calendar-stack')?.dataset.cleanerId || clean.cleanerId || cleaners[0].id);
    } else if (portalTitle.textContent === 'New Cleans') {
      renderManagerNewCleans();
    } else {
      renderManagerUpcomingCleans();
    }
  }

  if (action === 'calendar-working-day') {
    const cleaner = getCleaner(Number(control.dataset.id));
    const weekday = Number(control.value);
    if (control.checked && !cleaner.workingDays.includes(weekday)) {
      cleaner.workingDays.push(weekday);
    }
    if (!control.checked) {
      cleaner.workingDays = cleaner.workingDays.filter((day) => day !== weekday);
    }
    cleaner.workingDays.sort((a, b) => a - b);
    renderCalendar(cleaner.id);
  }

  if (action === 'set-working-date') {
    const cleaner = getCleaner(Number(control.dataset.id));
    const date = control.dataset.date;
    cleaner.availabilityOverrides ||= {};
    cleaner.unavailable = cleaner.unavailable.filter((item) => item !== date);
    cleaner.availableOverrides = cleaner.availableOverrides.filter((item) => item !== date);
    cleaner.availabilityOverrides[date] = control.value;
    renderCalendar(cleaner.id);
  }

  if (action === 'profile-photo-upload') {
    const cleaner = getCleaner(Number(control.dataset.id));
    const file = control.files?.[0];
    if (!cleaner || !file) return;
    const reader = new FileReader();
    reader.addEventListener('load', () => {
      cleaner.photoData = reader.result;
      saveState();
      renderCleanerProfile(cleaner.id);
    });
    reader.addEventListener('error', () => {
      logError('upload cleaner profile picture', reader.error || 'Unable to read selected profile picture');
    });
    reader.readAsDataURL(file);
  }

  if (action?.startsWith('media-')) {
    const clean = cleans.find((item) => item.id === Number(control.dataset.id));
    clean.media ||= { beforePhotos: [], beforeVideos: [], afterPhotos: [], afterVideos: [] };
    clean.media[action.replace('media-', '')] = Array.from(control.files).map((file) => file.name);
    renderCleanerJobDetail(clean.id);
  }

  if (action?.startsWith('customer-media-')) {
    const clean = cleans.find((item) => item.id === Number(control.dataset.id));
    clean.customerMedia ||= { photos: [], videos: [] };
    clean.customerMedia[action.replace('customer-media-', '')] = Array.from(control.files).map((file) => file.name);
    renderCustomerCleanDetail(clean.id);
  }
});

portalRoot.addEventListener('click', (event) => {
  const button = event.target.closest('[data-action]');
  if (!button) return;
  const action = button.dataset.action;
  const id = button.dataset.id;

  if (action === 'dashboard') renderDashboard();
  if (action === 'customer-upcoming') renderCustomerTable('Upcoming Cleans', ['Pending', ...liveCleanStatuses]);
  if (action === 'customer-completed') renderCustomerTable('Completed Cleans', ['Completed']);
  if (action === 'customer-offers') renderOffers();
  if (action === 'open-customer-clean') renderCustomerCleanDetail(id);
  if (action === 'customer-review-ok') renderCustomerTable('Completed Cleans', ['Completed']);
  if (action === 'book-clean') renderBookingWorkflow();
  if (action === 'booking-done') renderCustomerDashboard();
  if (action === 'cleaner-new') renderCleanerNew();
  if (action === 'cleaner-scheduled') renderCleanerScheduled();
  if (action === 'back-cleaner-scheduled') renderCleanerScheduled();
  if (action === 'cleaner-reviews') renderCleanerReviews();
  if (action === 'cleaner-calendar') {
    selectedCalendarDay = '';
    renderCalendar(id || currentUser.cleanerId);
  }
  if (action === 'accept-clean' || action === 'reject-clean') {
    const clean = cleans.find((item) => item.id === Number(id));
    clean.status = action === 'accept-clean' ? 'Upcoming' : 'Rejected';
    if (clean.status === 'Upcoming' && isTodayClean(clean)) clean.status = 'Today';
    renderCleanerNew();
  }
  if (action === 'open-en-route') openStatusDialog(id, 'En Route');
  if (action === 'open-in-progress') openStatusDialog(id, 'In Progress');
  if (action === 'manager-upcoming') {
    renderManagerUpcomingCleans();
  }
  if (action === 'manager-new') {
    renderManagerNewCleans();
  }
  if (action === 'manager-completed') {
    renderManagerCompletedJobs();
  }
  if (action === 'save-clean-time') {
    const clean = cleans.find((item) => item.id === Number(id));
    const input = button.closest('tr')?.querySelector(`[data-clean-time][data-id="${id}"]`);
    if (!clean || clean.status !== 'Pending' || !input?.value) return;
    clean.preferredTime = input.value;
    const cleaner = getCleaner(clean.cleanerId);
    sendNotification(
      cleaner?.email || 'all-managers@avwcleaning.co.uk',
      'Clean time updated',
      `Booking ${clean.id} has been moved to ${formatDate(clean.preferredTime)}.`
    );
    renderManagerNewCleans();
  }
  if (action === 'cancel-clean') {
    const clean = cleans.find((item) => item.id === Number(id));
    if (!clean || !isLiveClean(clean)) return;
    if (!window.confirm(`Cancel booking ${clean.id}?`)) return;
    clean.status = 'Cancelled';
    clean.cancelledAt = new Date().toISOString();
    sendNotification(clean.customerEmail, 'Clean cancelled', `Booking ${clean.id} for ${clean.service} has been cancelled.`);
    const cleaner = getCleaner(clean.cleanerId);
    if (cleaner) sendNotification(cleaner.email, 'Clean cancelled', `Booking ${clean.id} at ${cleanAddressText(clean)} has been cancelled.`);
    renderManagerUpcomingCleans();
  }
  if (action === 'manager-reviews') renderManagerReviews();
  if (action === 'manager-schedule-board') {
    scheduleBoardStartDate = todayDate();
    renderScheduleBoard(1);
  }
  if (action === 'schedule-board-range') renderScheduleBoard(button.dataset.days);
  if (action === 'schedule-board-shift') {
    const days = Number(button.dataset.days) || 1;
    const direction = Number(button.dataset.direction) || 1;
    scheduleBoardStartDate = addDays(button.dataset.start, days * direction);
    renderScheduleBoard(days);
  }
  if (action === 'open-schedule-cleaner-calendar') {
    event.preventDefault();
    selectedCalendarDay = '';
    renderCalendar(id);
  }
  if (action === 'open-reassign') openReassignDialog(id);
  if (action === 'cancel-reassign') closeReassignDialog();
  if (action === 'save-reassign') {
    const clean = cleans.find((item) => item.id === reassignCleanId);
    const select = reassignContent.querySelector('[data-action="modal-assign-cleaner"]');
    clean.cleanerId = select.value ? Number(select.value) : null;
    if (clean.status === 'Rejected') clean.status = 'Pending';
    const cleaner = getCleaner(clean.cleanerId);
    if (cleaner) sendCleanerNewCleanEmail(clean, cleaner);
    closeReassignDialog();
    refreshManagerCleanList(clean);
  }
  if (action === 'manager-customers') renderManagerCustomers();
  if (action === 'manager-services') renderJobServices();
  if (action === 'new-customer') renderNewCustomerForm();
  if (action === 'open-customer-profile') renderCustomerProfile(id);
  if (action === 'toggle-customer-active') {
    const customer = getCustomer(id);
    customer.active = customer.active === false;
    sendNotification(
      customer.email,
      customer.active ? 'Customer account reactivated' : 'Customer account deactivated',
      customer.active
        ? 'Your AVW Cleaning booking access has been reactivated.'
        : 'Your AVW Cleaning booking access has been deactivated. Please contact AVW Cleaning for support.'
    );
    renderCustomerProfile(customer.id);
  }
  if (action === 'add-job-service') {
    const form = portalRoot.querySelector('#new-job-service-form');
    if (form) form.hidden = !form.hidden;
  }
  if (action === 'save-job-service') {
    const service = jobServices.find((item) => item.id === Number(id));
    const nameInput = portalRoot.querySelector(`[data-service-field="name"][data-id="${id}"]`);
    const estimateInput = portalRoot.querySelector(`[data-service-field="estimatedMinutes"][data-id="${id}"]`);
    const previousName = service.name;
    const nextName = nameInput.value.trim();
    const nextEstimate = Number(estimateInput.value);
    if (!nextName || !nextEstimate || nextEstimate < 15) return;
    if (jobServices.some((item) => item.id !== service.id && item.name.toLowerCase() === nextName.toLowerCase())) return;
    service.name = nextName;
    service.estimatedMinutes = nextEstimate;
    cleaners.forEach((cleaner) => {
      cleaner.services = cleaner.services.map((item) => item === previousName ? nextName : item);
    });
    cleans.forEach((clean) => {
      if (clean.service === previousName) {
        clean.service = nextName;
        clean.estimatedMinutes = nextEstimate;
      }
    });
    renderJobServices();
  }
  if (action === 'add-address-row') {
    const tbody = button.closest('.address-section')?.querySelector('.address-table tbody');
    const selectable = Boolean(button.closest('.address-section')?.querySelector('.address-select'));
    tbody?.insertAdjacentHTML('beforeend', addressRow(blankAddress(), tbody.children.length, selectable));
  }
  if (action === 'remove-address-row') {
    const section = button.closest('.address-section');
    const selected = section?.querySelector('.address-select:checked');
    selected?.closest('.address-row')?.remove();
    button.hidden = true;
  }
  if (action === 'new-cleaner') renderNewCleanerForm();
  if (action === 'admin-users') renderAdminUsers();
  if (action === 'admin-notifications') renderNotificationLog();
  if (action === 'admin-errors') renderErrorLog();
  if (action === 'new-user') renderNewUserForm();
  if (action === 'save-user') {
    const index = Number(button.dataset.index);
    const account = accounts[index];
    account.email = portalRoot.querySelector(`[data-user-field="email"][data-index="${index}"]`).value.trim().toLowerCase();
    account.role = portalRoot.querySelector(`[data-user-field="role"][data-index="${index}"]`).value;
    account.firstName = portalRoot.querySelector(`[data-user-field="firstName"][data-index="${index}"]`).value.trim();
    account.lastName = portalRoot.querySelector(`[data-user-field="lastName"][data-index="${index}"]`).value.trim();
    const password = portalRoot.querySelector(`[data-user-field="password"][data-index="${index}"]`).value;
    if (password) account.password = password;
    syncAccountName(account);
    renderAdminUsers();
  }
  if (action === 'save-review-edit') {
    const clean = cleans.find((item) => item.id === Number(id));
    const reviewInput = portalRoot.querySelector(`[data-review-field="review"][data-id="${id}"]`);
    const scoreInput = portalRoot.querySelector(`[data-review-field="score"][data-id="${id}"]`);
    const editedReview = reviewInput.value.trim();
    const editedScore = Number(scoreInput.value);
    if (!editedReview || editedScore < 1 || editedScore > 10) return;
    if (clean.reviewStatus === 'approved') {
      clean.review = editedReview;
      clean.score = editedScore;
    } else {
      clean.pendingReview ||= { submittedAt: new Date().toISOString() };
      clean.pendingReview.review = editedReview;
      clean.pendingReview.score = editedScore;
      clean.reviewStatus = clean.reviewStatus === 'rejected' ? 'pending' : clean.reviewStatus || 'pending';
    }
    renderManagerReviews();
  }
  if (action === 'approve-review' || action === 'reject-review') {
    const clean = cleans.find((item) => item.id === Number(id));
    const reviewInput = portalRoot.querySelector(`[data-review-field="review"][data-id="${id}"]`);
    const scoreInput = portalRoot.querySelector(`[data-review-field="score"][data-id="${id}"]`);
    const editedReview = reviewInput?.value.trim();
    const editedScore = Number(scoreInput?.value);
    if (editedReview && editedScore >= 1 && editedScore <= 10) {
      clean.pendingReview ||= { submittedAt: clean.reviewSubmittedAt || new Date().toISOString() };
      clean.pendingReview.review = editedReview;
      clean.pendingReview.score = editedScore;
    }
    if (action === 'approve-review' && clean.pendingReview) {
      clean.review = clean.pendingReview.review;
      clean.score = clean.pendingReview.score;
      clean.reviewSubmittedAt = clean.pendingReview.submittedAt;
      clean.reviewStatus = 'approved';
      delete clean.pendingReview;
    }
    if (action === 'reject-review') {
      clean.reviewStatus = 'rejected';
      delete clean.review;
      delete clean.score;
    }
    renderManagerReviews();
  }
  if (action === 'manager-cleaners') renderManagerCleaners(false);
  if (action === 'inactive-cleaners') renderManagerCleaners(true);
  if (action === 'active-cleaners') renderManagerCleaners(false);
  if (action === 'open-cleaner') renderCleanerProfile(id);
  if (action === 'calendar-day') {
    selectedCalendarDay = selectedCalendarDay === button.dataset.date ? '' : button.dataset.date;
    renderCalendar(id);
  }
  if (action === 'open-cleaner-job') renderCleanerJobDetail(id);
  if (action === 'complete-clean') {
    const clean = cleans.find((item) => item.id === Number(id));
    clean.status = 'Completed';
    clean.completedAt = new Date().toISOString();
    renderCleanerJobDetail(id);
  }
});

[loginScreen, portalRoot, reassignDialog].forEach((target) => {
  ['submit', 'change', 'click'].forEach((eventName) => {
    target.addEventListener(eventName, queueStateSave);
  });
});

const restoreLoggedInUser = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || 'null');
    const user = saved?.currentUserEmail
      ? accounts.find((account) => account.email === saved.currentUserEmail)
      : null;
    if (user?.role) {
      showApp(user);
    } else if (saved?.currentUserEmail) {
      currentUser = null;
      saveState();
      loginScreen.hidden = false;
    }
  } catch (error) {
    console.warn('Unable to restore AVW Cleaning portal session', error);
    loginScreen.hidden = false;
  }
};

restoreLoggedInUser();

const managerCleanRow = (clean, options = {}) => {
  const settings = typeof options === 'boolean' ? { includeReassign: options } : options;
  const timeCell = settings.allowTimeEdit
    ? `<div class="table-inline-edit">
        <input class="table-time-input" type="datetime-local" data-clean-time data-id="${clean.id}" value="${editableDateTime(clean.preferredTime)}" />
        <button class="mini-btn" type="button" data-action="save-clean-time" data-id="${clean.id}">Save</button>
      </div>`
    : formatDate(clean.preferredTime);
  return `
    <tr>
      <td>${clean.id}</td>
      <td>${escapeHtml(clean.customerName)}</td>
      <td>${escapeHtml(clean.service)}</td>
      <td>${escapeHtml(cleanAddressText(clean))}</td>
      <td>${timeCell}</td>
      <td>${escapeHtml(getCleaner(clean.cleanerId)?.firstName || 'Unassigned')}</td>
      ${settings.includeReassign ? `<td><button class="mini-btn" type="button" data-action="open-reassign" data-id="${clean.id}">Reassign</button></td>` : ''}
      <td>${escapeHtml(clean.status)}</td>
      ${
        settings.includeLifecycleTimes
          ? `<td>${formatOptionalDate(clean.enRouteAt) || '-'}</td>
             <td>${formatOptionalDate(clean.inProgressAt) || '-'}</td>`
          : ''
      }
      ${settings.includeCompletedTime ? `<td>${formatOptionalDate(clean.completedAt) || '-'}</td>` : ''}
      ${settings.allowCancel ? `<td><button class="mini-btn ghost" type="button" data-action="cancel-clean" data-id="${clean.id}">Cancel</button></td>` : ''}
    </tr>
  `;
};
