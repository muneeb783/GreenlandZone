/* Districts of Pakistan for "Find your sales representative". */
export const DISTRICTS = {
  Punjab: [
    'Attock', 'Bahawalnagar', 'Bahawalpur', 'Bhakkar', 'Chakwal', 'Chiniot', 'Dera Ghazi Khan', 'Faisalabad',
    'Gujranwala', 'Gujrat', 'Hafizabad', 'Jhang', 'Jhelum', 'Kasur', 'Khanewal', 'Khushab', 'Kot Addu', 'Lahore',
    'Layyah', 'Lodhran', 'Mandi Bahauddin', 'Mianwali', 'Multan', 'Murree', 'Muzaffargarh', 'Nankana Sahib',
    'Narowal', 'Okara', 'Pakpattan', 'Rahim Yar Khan', 'Rajanpur', 'Rawalpindi', 'Sahiwal', 'Sargodha',
    'Sheikhupura', 'Sialkot', 'Talagang', 'Taunsa', 'Toba Tek Singh', 'Vehari', 'Wazirabad',
  ],
  Islamabad: ['Islamabad'],
  Sindh: [
    'Badin', 'Dadu', 'Ghotki', 'Hyderabad', 'Jacobabad', 'Jamshoro', 'Karachi', 'Kashmore', 'Khairpur', 'Larkana',
    'Matiari', 'Mirpur Khas', 'Naushahro Feroze', 'Qambar Shahdadkot', 'Sanghar', 'Shaheed Benazirabad', 'Shikarpur',
    'Sujawal', 'Sukkur', 'Tando Allahyar', 'Tando Muhammad Khan', 'Tharparkar', 'Thatta', 'Umerkot',
  ],
  'Khyber Pakhtunkhwa': [
    'Abbottabad', 'Bajaur', 'Bannu', 'Battagram', 'Buner', 'Charsadda', 'Chitral', 'Dera Ismail Khan', 'Hangu',
    'Haripur', 'Karak', 'Khyber', 'Kohat', 'Kohistan', 'Kurram', 'Lakki Marwat', 'Lower Dir', 'Malakand', 'Mansehra',
    'Mardan', 'Mohmand', 'North Waziristan', 'Nowshera', 'Orakzai', 'Peshawar', 'Shangla', 'South Waziristan',
    'Swabi', 'Swat', 'Tank', 'Torghar', 'Upper Dir',
  ],
  Balochistan: [
    'Awaran', 'Barkhan', 'Chagai', 'Chaman', 'Dera Bugti', 'Duki', 'Gwadar', 'Harnai', 'Hub', 'Jafarabad',
    'Jhal Magsi', 'Kachhi', 'Kalat', 'Kech', 'Kharan', 'Khuzdar', 'Killa Abdullah', 'Killa Saifullah', 'Kohlu',
    'Lasbela', 'Loralai', 'Mastung', 'Musakhel', 'Nasirabad', 'Nushki', 'Panjgur', 'Pishin', 'Quetta', 'Sherani',
    'Sibi', 'Sohbatpur', 'Surab', 'Usta Muhammad', 'Washuk', 'Zhob', 'Ziarat',
  ],
  'Azad Jammu & Kashmir': [
    'Bagh', 'Bhimber', 'Haveli', 'Jhelum Valley', 'Kotli', 'Mirpur', 'Muzaffarabad', 'Neelum', 'Poonch', 'Sudhnoti',
  ],
  'Gilgit-Baltistan': [
    'Astore', 'Diamer', 'Ghanche', 'Ghizer', 'Gilgit', 'Hunza', 'Kharmang', 'Nagar', 'Shigar', 'Skardu',
  ],
};

/* Towns and short names people are likely to type, and the district they mean. */
const ALSO_KNOWN_AS = {
  'Ahmadpur East': 'Bahawalpur', Hasilpur: 'Bahawalpur', Chishtian: 'Bahawalnagar', Haroonabad: 'Bahawalnagar',
  'DG Khan': 'Dera Ghazi Khan', Jaranwala: 'Faisalabad', Samundri: 'Faisalabad', Tandlianwala: 'Faisalabad',
  Kamoke: 'Gujranwala', Kharian: 'Gujrat', Shorkot: 'Jhang', Chunian: 'Kasur', Pattoki: 'Kasur',
  Jahanian: 'Khanewal', Kabirwala: 'Khanewal', 'Mian Channu': 'Khanewal', Malakwal: 'Mandi Bahauddin',
  Phalia: 'Mandi Bahauddin', 'Jalalpur Pirwala': 'Multan', Shujabad: 'Multan', Shakargarh: 'Narowal',
  Depalpur: 'Okara', 'Renala Khurd': 'Okara', Arifwala: 'Pakpattan', Khanpur: 'Rahim Yar Khan',
  Liaquatpur: 'Rahim Yar Khan', Sadiqabad: 'Rahim Yar Khan', Jampur: 'Rajanpur', 'Gujar Khan': 'Rawalpindi',
  Taxila: 'Rawalpindi', Chichawatni: 'Sahiwal', Bhalwal: 'Sargodha', Ferozewala: 'Sheikhupura',
  Muridke: 'Sheikhupura', Daska: 'Sialkot', Pasrur: 'Sialkot', Sambrial: 'Sialkot', Gojra: 'Toba Tek Singh',
  Kamalia: 'Toba Tek Singh', Burewala: 'Vehari', Mailsi: 'Vehari', Nawabshah: 'Shaheed Benazirabad',
  'DI Khan': 'Dera Ismail Khan', Turbat: 'Kech',
};

const key = (text) => text.toLowerCase().replace(/[^a-z]/g, '');

const PLACES = [
  ...Object.entries(DISTRICTS).flatMap(([province, names]) => names.map((name) => ({ name, district: name, note: province }))),
  ...Object.entries(ALSO_KNOWN_AS).map(([name, district]) => ({ name, district, note: `${district} district` })),
].map((place) => ({ ...place, key: key(place.name) }));

/* Best matches first: names starting with the text, then names containing it. */
export function findPlaces(text, limit = 8) {
  const q = key(text);
  if (!q) return [];
  const starts = PLACES.filter((p) => p.key.startsWith(q));
  const contains = PLACES.filter((p) => !p.key.startsWith(q) && p.key.includes(q));
  const byName = (a, b) => a.name.localeCompare(b.name);
  return [...starts.sort(byName), ...contains.sort(byName)].slice(0, limit);
}
