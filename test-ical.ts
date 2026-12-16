import 'dotenv/config';
import ical from 'node-ical';
const url = process.env.AIRBNB_ICAL_URL as string;
async function run() {
  console.log("running");
  console.log("ical exists?", !!ical);
  console.log("ical.async exists?", !!(ical && ical.async));
  if (ical && ical.async) {
    const events = await ical.async.fromURL(url);
    console.log("events fetched!", Object.keys(events).length);
  }
}
run().catch(console.error);
