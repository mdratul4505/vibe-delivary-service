export const users = [
  {
    id: 1,
    name: "Avery Stone",
    email: "customer@vube.com",
    password: "customer123",
    role: "customer",
  },
  {
    id: 2,
    name: "Sienna Park",
    email: "driver@vube.com",
    password: "driver123",
    role: "driver",
  },
  {
    id: 3,
    name: "Mason Reed",
    email: "admin@vube.com",
    password: "admin123",
    role: "admin",
  },
];

export const deliveries = [
  {
    id: "VUBE-1842",
    title: "Electronics from Seattle to Portland",
    status: "In transit",
    eta: "Today, 6:00 PM",
    progress: 72,
    origin: "Seattle, WA",
    destination: "Portland, OR",
  },
  {
    id: "VUBE-1843",
    title: "Fresh supplies from SF to San Jose",
    status: "Picked up",
    eta: "Tomorrow, 11:30 AM",
    progress: 38,
    origin: "San Francisco, CA",
    destination: "San Jose, CA",
  },
  {
    id: "VUBE-1844",
    title: "Office goods from Austin to Dallas",
    status: "Delivered",
    eta: "Delivered",
    progress: 100,
    origin: "Austin, TX",
    destination: "Dallas, TX",
  },
];

export const jobs = [
  {
    id: "JOB-702",
    pickup: "Brooklyn, NY",
    dropoff: "Queens, NY",
    scheduled: "Today, 1:30 PM",
    status: "Accepted",
  },
  {
    id: "JOB-703",
    pickup: "Cambridge, MA",
    dropoff: "Boston, MA",
    scheduled: "Tomorrow, 10:00 AM",
    status: "Pending",
  },
];

export const stats = {
  customers: 860,
  drivers: 74,
  packagesToday: 136,
  deliverySuccess: 97,
};
